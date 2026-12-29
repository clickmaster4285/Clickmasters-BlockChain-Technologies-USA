# Perpetual DEX Liquidation Engine Architecture: Risk Engine, Margin and MEV Protection

A trader holds a 40 ETH long and a small BTC short in one cross-margin account with $9,000 of collateral. In the worked example later in this guide, the account becomes liquidatable when ETH reaches about $2,871 and is bankrupt at $2,790. That is a gap of 2.8% of price. If the liquidation engine acts at the first tick below maintenance, it can close about a third of the ETH position and leave the trader with a healthy account. If it acts $70 later, no partial close is enough, and every dollar of further delay is a loss that someone else will have to absorb.

That gap is the whole design problem. Perpetual exchanges, whether a centralized venue or a perp DEX, rarely fail because the matching engine is slow. They fail when the code that decides an account is unsafe, the code that closes it, and the transaction path that carries the close do not agree on prices, timing and order. This guide treats those three parts as one system:

- **The risk engine** decides whether an account can safely keep its positions.
- **The liquidation engine** acts when an account breaks its maintenance requirement.
- **The execution protection layer** keeps orders and liquidations from being undermined by stale prices, transaction reordering or poor fills.

It is written for DeFi founders, perpetual DEX teams, protocol architects and CTOs who are specifying these components. Where a mechanism is documented by a live protocol (Hyperliquid, dYdX v4, GMX v2, Synthetix), we say so and link the source. Everything else is labelled as our recommendation. Our [perpetual DEX development](/services/defi-perpetuals-architecture) service covers the protocol build; this article covers how its risk, liquidation and execution parts fit together.

## Three Systems, One Solvency Guarantee

A perpetual future is a leveraged position with no expiry. Unlike a spot trade, which settles and ends, a perpetual position stays open, carries profit or loss as the price moves, and pays or receives funding. The exchange is solvent only if every account's losses stay covered by its own collateral, and when they are not, by something else that has been planned in advance.

The three systems share that job:

| System | Question it answers | Main inputs | Output | What goes wrong if it is weak |
|---|---|---|---|---|
| Risk engine | Is this account safe, and can it take on more? | Positions, collateral, open orders, mark price, funding index, margin parameters | Equity, margin ratio, free collateral, liquidation price, order accept or reject | Accounts open more risk than their collateral supports |
| Liquidation engine | How do we reduce an unsafe account, and who absorbs any loss? | Risk-engine state, order book or pool depth, insurance fund balance, liquidation parameters | Liquidation orders, backstop transfers, ADL fills | Healthy accounts are closed, or unhealthy accounts become bad debt |
| Execution protection | Will the order or liquidation land at the price and time the risk engine assumed? | Oracle updates, transaction route, slippage bounds, ordering rules | Settled trades and liquidations within limits | Front-run orders, stale-price liquidations, missed liquidations during congestion |

The rule that binds them is simple to state: **the on-chain settlement path must recheck everything the off-chain components computed.** AWS's reference architecture for perpetual DEXs puts it this way: the off-chain margin check "exists for user experience", while "the on-chain check cannot be bypassed" ([AWS](https://aws.amazon.com/blogs/web3/building-decentralized-perpetual-futures-exchanges-on-aws/)). Fast off-chain services find work and build transactions; the contract or chain state machine decides.

## Perpetual DEX Architecture Models and Where the Risk Engine Runs

Where matching happens decides where the risk engine has to run and how fast it must be. Three models cover most production designs.

| Dimension | On-chain order book (app-chain) | Off-chain matching, on-chain settlement | AMM or oracle-priced pool |
|---|---|---|---|
| Example | Hyperliquid (HyperCore), dYdX v4 | Hybrid designs on an L2 or L1 | GMX v2 (Synthetics) |
| Where matching runs | In validator software, as part of block production | An operator-run matching engine | No matching; trades fill against a liquidity pool at oracle prices plus price impact |
| Where the risk check runs | In the chain's state machine every block | Off-chain for speed, repeated in the settlement contract | In the contract at execution, with keepers supplying signed prices |
| Counterparty | Other traders; protocol vault as backstop | Other traders | The liquidity pool |
| Transparency | Every order, match and liquidation is chain state | Settlement is auditable; matching is not independently verifiable | Every execution is on-chain; price source is the oracle |
| Liquidity needs | Market makers on the book | Market makers on the book | Pool deposits sized to open interest |
| Main engineering burden | Building and operating a chain; validator-level determinism | Keeping off-chain and on-chain state identical | Pool risk (traders' profit is the pool's loss), oracle integrity, open-interest caps |

### On-chain versus off-chain execution: what has to be verifiable

The trade-off is between latency, decentralization and verifiability, and it is not symmetric. An off-chain matching engine can be very fast, but external observers cannot check that it matched fairly. A chain that runs the book can be checked by anyone running a node, but its speed is bounded by block production. A pool model avoids matching altogether and moves the hard problem into oracle pricing and pool exposure.

For the risk engine, the consequence is practical. In an app-chain design the margin check is part of consensus, so it must be deterministic: the same inputs on every validator must produce the same liquidations. In a hybrid design, the off-chain risk service and the settlement contract are two implementations of the same rules, and any difference between them is a bug you will find in production. In a pool design, the risk engine also has to protect the pool, so position limits and open-interest caps are as important as individual account margin.

## Margin and Risk Engine Architecture

The risk engine is a function from account state and prices to a small set of numbers. Getting those numbers right, and computing them from the right prices, is most of the work.

### Initial margin and maintenance margin

**Initial margin** is the collateral an account needs to open or increase a position. **Maintenance margin** is the lower amount it needs to keep it. The gap between them is the buffer that lets a position survive normal price moves without being liquidated the moment it opens.

dYdX v4 defines both per market as fractions of position value: initial margin requirement = abs(size × oracle price × initial margin fraction), and maintenance margin requirement uses the maintenance fraction in the same way ([dYdX margin](https://docs.dydx.xyz/concepts/trading/margin)). Hyperliquid sets maintenance margin at "half of the initial margin at max leverage", which for its 3x to 40x markets gives maintenance rates from 16.7% to 1.25% ([Hyperliquid liquidations](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/liquidations)).

Account-level numbers follow from those per-position requirements:

```text
equity            = collateral + unrealized PnL (at mark) - funding owed
maintenance req.  = sum over positions of  size × mark × maintenance fraction
initial req.      = sum over positions of  size × mark × initial fraction
                    + reserve for resting orders that add exposure
free collateral   = equity - initial req.
liquidatable when   equity < maintenance req.
```

dYdX states the free-collateral rule directly: an account cannot open or increase a position if that would take its total account value below its total initial margin requirement ([dYdX margin](https://docs.dydx.xyz/concepts/trading/margin)).

### Mark price, index price and oracle price

Three prices appear in every perpetual DEX, and mixing them up is a classic bug.

- **Index or oracle price:** an external reference, usually a weighted median of spot prices from several venues. Hyperliquid's oracle is a weighted median of CEX prices that "does not depend on hyperliquid's market data at all" and is used to compute funding ([Hyperliquid price indices](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/robust-price-indices)).
- **Mark price:** the price used to value positions, check margin and trigger liquidations. It blends the external reference with the exchange's own market so it is hard to push with one venue or one trade.
- **Last trade price:** what the exchange's own book last printed. It should never drive liquidations on its own, because a single thin trade can move it.

Hyperliquid's mark price is the median of three inputs: the oracle price plus a 150-second moving average of the gap between the book's mid price and the oracle; the median of best bid, best ask and last trade; and a weighted median of perpetual mid prices on five centralized exchanges ([Hyperliquid price indices](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/robust-price-indices)). dYdX v4 values positions at the oracle price ([dYdX liquidations](https://docs.dydx.xyz/concepts/trading/liquidations)). Both choices are defensible. What matters is that the same price drives margin checks, liquidation eligibility and unrealized PnL, so a position cannot be healthy by one measure and liquidatable by another.

### How unrealized PnL, funding and open orders enter the margin check

Three inputs are often handled inconsistently between the off-chain service and the contract.

**Unrealized PnL.** In cross margin, open profit usually counts toward equity. Hyperliquid makes cross-margin unrealized PnL available as initial margin for new positions, while for isolated positions it is applied as extra margin for that position only, and withdrawals of unrealized PnL are limited by a transfer margin requirement ([Hyperliquid margining](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/margining)). GMX v2 counts a position's PnL as collateral in its liquidation check, so "a position in profit should not be liquidated if the pnl is sufficient to cover the position's fees" ([GMX v2 PositionUtils.sol](https://github.com/gmx-io/gmx-synthetics/blob/main/contracts/position/PositionUtils.sol)).

**Funding.** Funding owed but not yet settled must reduce equity in the margin check. A common pattern is a global cumulative funding index per market: each position stores the index value when it was last touched, and accrued funding is size × (current index − stored index). AWS describes exactly this, with funding "realized when a position is next touched" and carried as accrued funding in the margin check until then ([AWS](https://aws.amazon.com/blogs/web3/building-decentralized-perpetual-futures-exchanges-on-aws/)). If the off-chain engine includes accrued funding and the contract does not, the two will disagree about which accounts are liquidatable.

**Open orders.** None of the protocol pages we reviewed gives a public formula for resting orders, so this part is our recommendation. A resting order that would increase exposure should reserve initial margin at its limit price, so an account cannot place orders it could not afford if they all filled. Reduce-only orders reserve nothing. Open orders should not count toward maintenance margin, because they are not yet risk. In the worked example below, one 10 ETH resting buy reserves $1,450 and cuts the account's free collateral from $2,250 to $800. When an account falls below initial margin, cancel or block exposure-increasing orders first: that is the cheapest risk reduction available.

### Funding rate calculation and settlement

Funding pulls the perpetual price towards the index. When the perpetual trades above the index, longs pay shorts; below it, shorts pay longs. Hyperliquid pays funding every hour. Its rate is an average premium (sampled every 5 seconds and averaged over the hour) plus a clamped interest component, and payments use the oracle price, not the mark price, to convert size to notional ([Hyperliquid funding](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/funding)). GMX v2 uses an imbalance model where "the side with the larger open interest pays a funding fee to the side with the smaller open interest" ([GMX v2 README](https://github.com/gmx-io/gmx-synthetics)).

For the risk engine, the settlement method matters more than the formula. Pushing funding into every position every interval is expensive on-chain, and it creates a burst of state changes exactly when markets are busy. The cumulative-index pattern above avoids that, as long as every margin check includes accrued funding.

## Cross-Margin vs Isolated Margin in a Perpetual DEX

Cross margin shares one pool of collateral across all of an account's positions. Isolated margin assigns a fixed amount to one position. The choice changes how liquidations happen, not just how users manage collateral.

| | Isolated margin | Cross margin |
|---|---|---|
| Collateral allocation | Fixed amount assigned to one position | One shared balance backs every position |
| Risk isolation | A loss in this position cannot touch other collateral | A loss in one position reduces the margin for all of them |
| Capital efficiency | Lower: idle collateral elsewhere cannot defend the position | Higher: profits and spare collateral support other positions |
| Liquidation unit | The single position and its margin | The whole account |
| Liquidation price | Depends on that position alone | Moves when any other position's PnL changes |
| Risk-engine cost | Simple per-position check | Account-level aggregation on every price update |
| Documented examples | Hyperliquid isolated positions; dYdX child subaccounts holding one position each | Hyperliquid default mode; dYdX parent subaccounts |

Hyperliquid notes that in isolated mode, "liquidations in that asset do not affect other isolated positions or cross positions" ([Hyperliquid margining](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/margining)). On dYdX v4, isolation is built from subaccounts: subaccounts above number 127 hold at most one position, and the docs state that these types are enforced by the front end, not the protocol ([dYdX isolated positions](https://docs.dydx.xyz/concepts/trading/isolated-positions)). That is a reasonable way to build isolation, as long as the team knows where the guarantee actually lives.

In our example, moving the ETH long to isolated margin with $6,000 assigned lifts its liquidation price from about $2,871 (cross) to about $2,923. The BTC short's loss can no longer pull ETH towards liquidation, but the other $3,000 can no longer defend it either.

### Collateral haircuts, position limits and open-interest caps

Three controls limit how much risk any account or market can build up.

- **Collateral haircuts.** If the exchange accepts collateral other than the settlement stablecoin, value it below market: collateral value = amount × price × (1 − haircut). Volatile or thinly traded collateral gets a larger haircut, and it should be valued at a price that is harder to manipulate than the one it is liquidated against. This is our recommendation; the haircut schedule is a risk parameter for your own markets.
- **Position limits that scale with size.** dYdX v4 raises a market's effective initial margin fraction linearly as open interest moves between a lower and an upper cap, up to 100% ([dYdX margin](https://docs.dydx.xyz/concepts/trading/margin)). Larger positions need more margin per dollar, which reflects how much harder they are to liquidate.
- **Open-interest caps.** In a pool model, open interest is the pool's exposure. GMX v2 caps it with a maximum open interest per market and a reserve factor, the "maximum allowed ratio of (worth of tokens reserved for positions) / (tokens in the pool)" ([GMX v2 README](https://github.com/gmx-io/gmx-synthetics)).

## A Worked Example: One Account Through a Falling Market

The numbers below come from a script in this article's package (code/risk-engine-example.mjs.txt). The parameters are illustrative, not any live protocol's: ETH has 5% initial and 2.5% maintenance margin, BTC 2.5% and 1.25%. The account holds $9,000 of USDC, a 40 ETH long from $3,000, a 0.5 BTC short from $60,000, and a resting buy for 10 ETH at $2,900. The backstop threshold is 2/3 of maintenance margin, a shape Hyperliquid documents.

| Step | ETH mark | BTC mark | Equity | Maintenance req. | Equity ÷ maintenance | State |
|---|---|---|---|---|---|---|
| 0 | $3,000 | $60,000 | $9,000 | $3,375 | 2.67 | Healthy |
| 1 | $2,940 | $60,400 | $6,400 | $3,318 | 1.93 | Below initial (incl. order): reduce-only |
| 2 | $2,890 | $60,900 | $4,150 | $3,271 | 1.27 | Below initial (incl. order): reduce-only |
| 3 | $2,868 | $61,200 | $3,120 | $3,251 | 0.96 | Liquidatable |
| 4 | $2,840 | $61,200 | $2,000 | $3,223 | 0.62 | Backstop threshold crossed |
| 5 | $2,800 | $61,200 | $400 | $3,183 | 0.13 | Backstop; close to bankruptcy |

### What the example shows

**Partial liquidation at the first liquidatable tick.** At step 3 the engine needs to close 35.4% of the ETH long (14.14 ETH) to bring equity back to 125% of maintenance, assuming 0.3% slippage and a 0.5% liquidation fee. The trader pays $325 and keeps $2,795 of equity and most of the position. A full liquidation at the same moment would close $145,320 of notional and cost the trader $1,163.

**Late detection removes the partial option.** At step 5 the required fraction is 137% of the ETH position: no partial close can restore the target, and the only remaining tools are the backstop and, if the close fills worse than $2,790, the insurance fund and ADL.

**The gap is small.** With BTC held at $61,200, the liquidation price is $2,871.35, the backstop price $2,843.77 and the bankruptcy price $2,790.00. In a fast market, 2.8% can pass between two oracle updates. If the whole account had to be closed at $2,700 after a gap, it would end $3,600 below zero.

The design lesson: detection latency and liquidation sizing are one decision. A partial-liquidation policy only works if the engine reliably acts close to the threshold.

## Automated Liquidation Architecture

A liquidation is an action the protocol takes on its own when maintenance margin is breached, with no trader involved. Designing it means answering five questions: when an account becomes eligible, who finds it, how much is closed, who executes and is paid, and who absorbs any loss that is left.

### Liquidation eligibility and trigger conditions

Write the trigger as one strict inequality, evaluated on-chain at execution with the same prices and the same accrued funding the off-chain engine used: equity below maintenance requirement. Hyperliquid liquidates cross positions "when the account value (including unrealized pnl) is less than the maintenance margin times the total open notional position" ([Hyperliquid margining](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/margining)). dYdX uses the same rule at account level ([dYdX liquidations](https://docs.dydx.xyz/concepts/trading/liquidations)). GMX v2 includes the fees the position would pay to close, and caps negative price impact for liquidations "to prevent cascading liquidations" ([GMX v2 PositionUtils.sol](https://github.com/gmx-io/gmx-synthetics/blob/main/contracts/position/PositionUtils.sol)).

Two details matter more than they look. First, the check must be repeated in the liquidation transaction itself. An account flagged off-chain may have been topped up, partly closed or repriced by the time the transaction lands. Second, decide how fees and price impact enter the check. GMX's approach means a position is liquidatable if it could not pay its own closing costs, which protects the pool from closing positions at a loss.

### Position discovery: how liquidation bots find eligible accounts

Scanning every position on every price update, as simple keepers do, works until it does not. Production discovery is usually built from three parts. This is our recommended design; the protocols above do not publish their internal indexing.

1. **An event-sourced position store.** Consume settlement events (position opened, modified, liquidated, funding paid) and rebuild account state from them, so the store can be replayed and checked against chain state.
2. **An index by liquidation price.** For each market, keep accounts sorted by the price at which they become liquidatable. When the mark moves from P1 to P2, only accounts whose liquidation price lies between them need a full check. Cross-margin accounts move in this index whenever any of their positions reprices, so recompute them when any of their markets updates.
3. **A periodic full rescan.** Indexes drift because of bugs, missed events and reorgs. A slower full sweep catches what the fast path misses and measures how often that happens.

The keeper side of this, including node access, simulation before submission and latency budgets, is covered on our [liquidation keeper infrastructure](/services/defi-liquidation-bot-architecture) page. From the protocol's side, the requirement is that discovery is not a single point of failure: anyone should be able to run it.

### Partial liquidation vs full liquidation

| Approach | What happens | Advantage | Cost or risk | Documented example |
|---|---|---|---|---|
| Partial liquidation | Close enough of the position to restore a buffer above maintenance | Smaller market impact; trader keeps the rest | Needs fast detection; repeated partial closes in a falling market | Hyperliquid: positions over 100k USDC send 20% as a market liquidation order, then a 30-second cooldown |
| Full liquidation | Close the entire position or account | Simple; removes all risk at once | Large orders into thin books; trader loses more | Hyperliquid first attempts to close positions entirely through the book for smaller sizes |
| Liquidator-driven execution | Protocol or external liquidators close positions against the book or pool at a bounded price | Uses existing liquidity; competitive execution | Liquidators need capital and incentives; MEV exposure | dYdX v4 liquidation orders use a calculated fillable price as their limit against resting orders |
| Backstop vault | A protocol vault takes over the position and margin | Works when the book is too thin | The vault takes on the position's risk | Hyperliquid liquidator vault below 2/3 of maintenance |
| Insurance fund, then ADL | The fund covers negative equity; if it cannot, profitable opposing positions are reduced | Contains bad debt | ADL closes healthy traders' positions | dYdX deleverages at the bankruptcy price; Synthetix and Hyperliquid rank by profit and leverage |

Sources: [Hyperliquid liquidations](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/liquidations), [dYdX liquidations](https://docs.dydx.xyz/concepts/trading/liquidations), [Synthetix ADL](https://docs.synthetix.io/trading/adl).

Partial liquidation is generally preferred for large positions, but it has a failure mode: a falling market can produce a series of partial closes, each pushing the price lower. A cooldown like Hyperliquid's limits how often one account can be hit, and a cap on liquidation volume per block or interval limits how much the whole system dumps at once. Both are parameters to simulate, not constants to copy.

### Liquidator incentives and who is allowed to liquidate

Someone has to pay for the gas, capital and speed liquidations need. The options are a fee paid to the liquidator, a protocol-run liquidator whose profit goes to a vault, or both. Hyperliquid charges no clearance fee on liquidations and sends the liquidator vault's PnL to its community vault ([Hyperliquid liquidations](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/liquidations)). dYdX v4 takes a liquidation penalty of up to 1.5% by default, paid to the insurance fund and adjustable by governance ([dYdX liquidations](https://docs.dydx.xyz/concepts/trading/liquidations)).

The incentive has to be large enough that liquidations happen during a crash, when gas is expensive and every liquidator is busy, and small enough that it does not reward pushing accounts over the line. A permissionless liquidator path, even if the protocol also runs its own keeper, removes the single point of failure.

## The Liquidation Waterfall: Insurance Fund and Auto-Deleveraging

When an account cannot be closed above its bankruptcy price, its loss has to go somewhere. The documented order is the same across major venues: market close, then backstop, then insurance fund, then auto-deleveraging.

- **Insurance fund.** dYdX v4 sends liquidation profits and losses to the insurance fund, and the docs note that governance must fund it from the community treasury at the start ([dYdX liquidations](https://docs.dydx.xyz/concepts/trading/liquidations)). In the dYdX code, a liquidation that would take the fund below zero is not a valid insurance-fund delta ([dYdX v4 deleveraging.go](https://github.com/dydxprotocol/v4-chain/blob/main/protocol/x/clob/keeper/deleveraging.go)).
- **Auto-deleveraging.** If the fund cannot cover the loss, opposing positions are closed against the bankrupt account. dYdX deleverages subaccounts with negative collateral at the bankruptcy price, iterating opposing positions from a random starting subaccount, and gates withdrawals while a negative-collateral subaccount exists. Hyperliquid ranks opposing traders by unrealized PnL and leverage and closes them "at the previous mark price" ([Hyperliquid ADL](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/auto-deleveraging)). Synthetix scores positions by PnL ratio × effective leverage, publishes five buckets, and reduces positions at the failing account's bankruptcy price ([Synthetix ADL](https://docs.synthetix.io/trading/adl)).
- **Pool models.** GMX v2's ADL works at pool level: it is enabled when a side's pending profit relative to the pool (the "pnl to pool factor") exceeds a configured maximum, and any order keeper can disable it once prices have moved back ([GMX v2 AdlUtils.sol](https://github.com/gmx-io/gmx-synthetics/blob/main/contracts/adl/AdlUtils.sol)).

ADL is the last resort because it closes positions that did nothing wrong. Make the ranking public, show each trader where they sit in it, and record every ADL event so it can be explained afterwards.

### Handling network congestion and failed transactions

Liquidations are most needed when blocks are fullest. Plan for it:

- **Separate the queues.** Liquidation transactions must never wait behind ordinary settlement. AWS recommends separate queues per transaction class with their own nonce management and gas repricing ([AWS](https://aws.amazon.com/blogs/web3/building-decentralized-perpetual-futures-exchanges-on-aws/)).
- **Make liquidations idempotent.** Retrying a liquidation that already partly executed must not close more than intended. Key each attempt to the account's state version, so a retry against new state is rechecked from scratch.
- **Expect reverts.** Another liquidator may get there first, or the account may be topped up. A revert is not an error to page someone about; a run of reverts against the same account is.
- **Bound the cascade.** Cap liquidation volume per interval per market, and model what happens when the cap holds liquidations back: the insurance fund must be sized for the delay you allow.

## Oracle and Price Integrity

Every number the risk engine produces is only as good as the price behind it. A manipulated or stale price can liquidate healthy accounts or keep insolvent ones open.

### External price feeds and mark-price construction

Use several independent sources and a median, and include the exchange's own market only as one input among several. Hyperliquid's three-input median is a documented example. AWS describes an aggregator that drops sources older than about 10 seconds, takes the median, rejects outliers more than 1% from it, and blends 70% oracle with 30% book midpoint for the mark price ([AWS](https://aws.amazon.com/blogs/web3/building-decentralized-perpetual-futures-exchanges-on-aws/)). Those are AWS's example thresholds, not standards; tune them per market.

The main manipulation risk is a market whose underlying asset trades thinly elsewhere. If an attacker can move the reference price cheaply, they can make their own position profitable or push others into liquidation. Limit open interest on such markets to what the reference price's liquidity can support, and require larger margins.

### Freshness, divergence and confidence

- **Freshness is the integrator's job.** Pyth's integration guidance states that its `verifyUpdate` "checks the signature and fee but does not check the update's age", so "integrators must enforce a freshness threshold" ([Pyth best practices](https://docs.pyth.network/pro/best-practices)). Reject stale prices in the contract, not only in the keeper.
- **Watch confidence.** Pyth publishes a confidence interval with each price and suggests pausing activity that depends on the asset when confidence divided by price exceeds a threshold ([Pyth best practices](https://docs.pyth.network/pro/best-practices)).
- **Handle L2 sequencer downtime.** On rollups, prices can stop updating while the sequencer is down. Chainlink's sequencer uptime feeds let contracts detect this, and its guidance is to "implement a grace period to prevent mass liquidations" when the sequencer comes back ([Chainlink L2 sequencer feeds](https://docs.chain.link/data-feeds/l2-sequencer-feeds)).
- **Compare sources.** When two independent sources diverge by more than a set band, treat the price as uncertain rather than picking one.

### Circuit breakers and protective controls

Define degraded modes before launch, and decide for each what happens to liquidations. Our recommended order, from mildest to strongest: widen spreads and raise margin for new positions; reduce-only mode (no new exposure); pause new orders while liquidations continue; full market halt. Pausing liquidations is the most dangerous control on the list, because losses keep growing while they are paused. If you allow it, tie it to a specific failure (such as no valid price) and to a grace period like Chainlink's when prices return.

## MEV-Resistant Execution for Perpetual Exchanges

On a public chain, whoever orders transactions can profit from that order. For a leveraged exchange, ordering affects whether an order fills at the price the trader expected, and whether a liquidation happens at the right price, at the right time, by the right party. The goal is to reduce that exposure, not to promise to remove it.

### How transaction ordering affects leveraged positions

- **Order front-running.** If a trader's order is visible before it executes and fills at a price set at execution, someone who sees it can trade ahead and leave the trader a worse fill.
- **Stale-price trading.** If a user or keeper can choose which signed price to submit, they can pick one that favours them. Pyth warns that "transaction submitters choose which signed Pyth Pro update to include" ([Pyth best practices](https://docs.pyth.network/pro/best-practices)).
- **Liquidation ordering.** A liquidation that lands one block early or late against a moving price changes how much the trader loses and how much bad debt is created. Keepers with control over ordering can extract value: GMX's own README lists that order keepers "could potentially extract value through transaction ordering, delayed transaction execution, ADL execution" ([GMX v2 README](https://github.com/gmx-io/gmx-synthetics)).

### Two-step execution and delayed settlement

The strongest defence is to separate the commitment to trade from the price it executes at. GMX v2 makes "most actions require two steps": the user submits a request, then keepers execute it with signed oracle prices from after the request was created, "to avoid front-running issues" ([GMX v2 README](https://github.com/gmx-io/gmx-synthetics)). Pyth recommends the same idea for derivatives, delayed settlement and commit-reveal to "separate the commitment to a trade from its execution" ([Pyth best practices](https://docs.pyth.network/pro/best-practices)).

The cost is latency and complexity: a pending-order state, keeper infrastructure, timeouts for orders that are not executed, and rules for what happens if the price moves past a trader's limit while the order waits.

### Private transaction submission and what it does not guarantee

Routing transactions privately keeps them out of the public mempool. Flashbots Protect sends transactions to a private mempool "where they will be hidden from frontrunning and sandwich bots", and only includes them if they do not revert ([Flashbots Protect](https://docs.flashbots.net/flashbots-protect/overview)). That helps both traders and liquidators. It does not make the route trustless: you depend on the relay and builders, inclusion is not guaranteed, and it does nothing about ordering by the sequencer on an L2 or by keepers in a two-step design. Treat private submission as one layer, not the defence. Our [MEV-resistant execution design](/services/defi-mev-protection) work covers commit-reveal, private routing, slippage bounds and batch execution in more detail.

### Slippage limits and execution safeguards

Every order and every liquidation should carry a bound the contract enforces: a limit price or maximum slippage, and a deadline after which it cannot execute. dYdX v4's liquidation orders carry a calculated fillable price as their limit ([dYdX liquidations](https://docs.dydx.xyz/concepts/trading/liquidations)), and GMX v2 caps the negative price impact a liquidation can take ([GMX v2 PositionUtils.sol](https://github.com/gmx-io/gmx-synthetics/blob/main/contracts/position/PositionUtils.sol)). Bounds stop the worst fills; they also mean some liquidations will not execute in a gap, which is why the backstop exists.

### Trade-offs between transparency, fairness and latency

A public mempool is transparent and exposed. A private route is less exposed and less transparent. Two-step execution is fairer and slower. A chain that runs its own book controls ordering in its own consensus rules, which moves the fairness question to the validator set. There is no free option; pick the combination your users and markets can accept, and write down which risk each layer is there to reduce.

## Keeping Off-Chain Calculations and On-Chain Settlement Consistent

In any design with off-chain components, the risk engine exists twice. These rules keep the two copies honest. They are our recommendations, built on the AWS principle that the on-chain check is final.

- **One specification, two implementations, shared test vectors.** Write the margin and liquidation rules once, in a document with worked numbers, and run the same vectors against both the off-chain service and the contract in CI.
- **Same rounding.** Fix the decimal precision and rounding direction for every calculation. Round margin requirements up and equity down, so the off-chain engine is never more lenient than the contract.
- **Version the state.** Every off-chain decision records the block, price update and account state version it was based on, so a mismatch can be traced.
- **Reconcile continuously.** Compare off-chain positions, collateral, open interest and insurance fund balance with chain state on a schedule, and alert on any difference above rounding.
- **Plan for reorgs.** Treat state as final only after the chain's finality rule, and make the event-sourced store able to roll back.

## Production Readiness: Testing, Simulation and Operations

### Smart-contract security, invariant and fuzz testing

Unit tests show that the code does what the author expected. Invariant tests show that it never does what nobody expected. Foundry's invariant testing "runs random sequences of function calls and checks invariants after each call" ([Foundry](https://getfoundry.sh/forge/invariant-testing)). Useful invariants for a perpetual DEX:

- The sum of all collateral, pool balances and the insurance fund equals the tokens the contracts hold, plus or minus rounding.
- Total long open interest equals total short open interest in a book model; in a pool model, open interest never exceeds the cap.
- Funding is zero-sum: what longs pay equals what shorts receive, less any protocol share.
- An account above maintenance margin can never be liquidated.
- A liquidation never leaves an account with lower equity ÷ maintenance than before, unless it was fully closed.
- The insurance fund never goes below zero; any shortfall beyond it goes to ADL, not to an unrecorded deficit.

Independent audits sit on top of this, not instead of it. Our [blockchain QA and testing strategy](/services/blockchain-qa-testing-strategy) service sets these suites up before an audit starts.

### Risk-engine simulation and stress testing

Run the actual risk and liquidation code against price paths: historical crash days, synthetic gaps larger than anything recorded, oracle outages, and a market where the book has a fraction of its normal depth. Measure bad debt, insurance fund drawdown, the number of ADL events, and how long accounts stay between liquidation and bankruptcy prices. Use the results to set margin fractions, open-interest caps, liquidation caps and the insurance fund target, then rerun the simulations whenever a parameter changes.

### Monitoring, alerting and reconciliation

Monitor what predicts a loss, not only what records one:

- accounts and notional between their liquidation and bankruptcy prices;
- time from threshold breach to liquidation landing, per market;
- oracle age, source divergence and confidence;
- insurance fund balance against the simulated worst case;
- liquidation revert rates and keeper health;
- reconciliation differences between off-chain and on-chain state.

### Fault tolerance, upgradeability and emergency controls

Run keepers in more than one region and with more than one RPC or node source, and keep a permissionless liquidation path so a failure in your own infrastructure does not stop liquidations. Put upgrades behind a timelock and a multisig, document which roles can pause what, and rehearse the emergency procedure with the people who will run it. Every emergency power is also an attack surface: list each one, who holds it, and what it can and cannot do.

## Frequently Asked Questions

### How does a perpetual DEX liquidation engine work?

It watches account health using the risk engine's equity and maintenance margin figures. When equity falls below maintenance, it closes part or all of the position through the order book or pool within a price bound, and charges a fee. If the account still ends below zero, the loss goes to a backstop vault or insurance fund, and if those cannot cover it, to auto-deleveraging of profitable opposing positions.

### What is the difference between cross margin and isolated margin in a perpetual DEX?

Cross margin uses one collateral balance for all of an account's positions, so profit in one supports another, and the whole account is liquidated together. Isolated margin assigns collateral to a single position, so its liquidation cannot touch anything else, but other collateral cannot defend it either.

### Why do perpetual DEXs use mark price instead of last traded price for liquidations?

The last trade on one venue can be moved by one thin trade. A mark price built from several external sources plus the exchange's own market is much harder to push, so it is used for margin checks, liquidations and unrealized PnL.

### What is auto-deleveraging (ADL)?

It is the last stage of the liquidation waterfall. When a bankrupt account's loss cannot be covered by the insurance fund or backstop, opposing positions are closed against it, usually ranked by profit and leverage, at the bankrupt account's bankruptcy price or a recent mark price, depending on the protocol.

### How do oracle problems cause unfair liquidations?

A stale, manipulated or divergent price can make healthy accounts look unhealthy, or hide insolvent ones. Contracts should reject stale prices, compare independent sources, pause or degrade when confidence is low, and allow a grace period after an L2 sequencer outage.

### Can MEV be eliminated from a perpetual DEX?

No. It can be reduced: two-step execution with later oracle prices, private transaction submission, enforced slippage bounds and deadlines, and public, rule-based liquidation all narrow what ordering can extract. Each layer has limits, and some depend on trusting a relay, sequencer or keeper.

## Where ClickMasters Fits

We design and build the risk, liquidation and execution layers of perpetual exchanges: margin specifications with test vectors, risk engines in contracts and off-chain services, liquidation and backstop logic, keeper infrastructure, oracle integration with freshness and divergence controls, MEV-aware order flow, and the simulation, invariant tests and monitoring around them. We work from your market model and parameters, and we do not promise that any design removes liquidation losses or MEV; we build it so you can measure and limit them.

## Related Guides and Services

- [DeFi perpetuals protocol architecture](/services/defi-perpetuals-architecture) for pool-based and order-book perpetual designs and their trade-offs.
- [Liquidation bot architecture](/services/defi-liquidation-bot-architecture) for keeper nodes, private submission, simulation and latency.
- [How to build a liquidation bot for DeFi lending](/blogs/how-to-build-a-liquidation-bot) if your users borrow against collateral instead of trading with leverage.
- [MEV protection architecture](/services/defi-mev-protection) for commit-reveal, private routing and slippage controls.
- [Blockchain oracle integration](/process/blockchain-oracle-integration) for price feed selection and integration.
- [DeFi development company](/services/defi-development-company) for the wider DeFi build, from lending markets to vaults.
- [How to scope a DeFi protocol MVP](/blogs/how-to-scope-a-defi-protocol-mvp) for deciding what a first release needs.
- [Institutional crypto exchange architecture](/blogs/institutional-crypto-exchange-architecture) for matching, custody and settlement in centralized venues.

## Plan Your Perpetual DEX Risk Architecture

Tell us your architecture model, markets, target leverage and the chain you are building on. On a free strategy call we will go through the margin model, liquidation waterfall, oracle design and execution path with you, and show where the main risks sit before any code is written.

## Sources

- Hyperliquid docs: [Liquidations](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/liquidations), [Auto-deleveraging](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/auto-deleveraging), [Margining](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/margining), [Robust price indices](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/robust-price-indices), [Funding](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/funding).
- dYdX v4 docs: [Margin](https://docs.dydx.xyz/concepts/trading/margin), [Liquidations](https://docs.dydx.xyz/concepts/trading/liquidations), [Isolated positions](https://docs.dydx.xyz/concepts/trading/isolated-positions); source: [deleveraging.go](https://github.com/dydxprotocol/v4-chain/blob/main/protocol/x/clob/keeper/deleveraging.go).
- GMX v2: [gmx-synthetics README](https://github.com/gmx-io/gmx-synthetics), [PositionUtils.sol](https://github.com/gmx-io/gmx-synthetics/blob/main/contracts/position/PositionUtils.sol), [AdlUtils.sol](https://github.com/gmx-io/gmx-synthetics/blob/main/contracts/adl/AdlUtils.sol).
- Synthetix docs: [Liquidations](https://docs.synthetix.io/trading/liquidations), [Auto-Deleveraging (ADL)](https://docs.synthetix.io/trading/adl).
- AWS Web3 Blog: [Building decentralized perpetual futures exchanges on AWS](https://aws.amazon.com/blogs/web3/building-decentralized-perpetual-futures-exchanges-on-aws/) (October 2026).
- Pyth: [Best practices](https://docs.pyth.network/pro/best-practices).
- Chainlink: [L2 sequencer uptime feeds](https://docs.chain.link/data-feeds/l2-sequencer-feeds).
- Flashbots: [Flashbots Protect overview](https://docs.flashbots.net/flashbots-protect/overview).
- Foundry: [Invariant testing](https://getfoundry.sh/forge/invariant-testing).
