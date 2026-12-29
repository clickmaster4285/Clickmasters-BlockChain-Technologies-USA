<!--
PAGE METADATA (for implementation — not visible copy)
Page type: blog post (/blogs/on-chain-options-protocol-design). Research in 00-research-report.md; facts and sources in 06-fact-check-and-evidence.md.
SEO title: On-Chain Options Protocol Design | ClickMasters
Meta description: On-chain options protocol design: exercise style, pricing and oracles, collateral and margin, expiry settlement, emergency controls and testing.
Primary keyword: on-chain options protocol. Secondary: DeFi options protocols, decentralized options trading platform, on-chain options pricing, options settlement oracle, options protocol collateral, European vs American options DeFi, DeFi options vaults.
Not targeted (owned elsewhere): "DeFi options protocol architecture" (/services/defi-options-protocol-architecture), "DeFi protocol upgradeability" (/services/defi-protocol-upgradeability).
Company claims: none beyond approved ones. Not financial or investment advice.
-->

# On-Chain Options Protocol Design: Exercise, Pricing, Collateral and Settlement

An on-chain options protocol has to answer five questions that a spot exchange or a lending market never faces. When can the holder exercise? Where does the price of a right to buy or sell come from? How much must a writer lock so every outcome is paid? Which single price decides who is paid at expiry? And who may stop or change the system while positions are open?

The answers decide the contracts you write, the oracles you depend on and the ways the protocol can fail. This guide works through each decision with the designs that live protocols have chosen, two pieces of tested code, and a worked pricing example. It is written for founders, protocol engineers and technical leads scoping an options exchange, an options vault or an options layer on top of an existing protocol.

It does not repeat the vault strategy basics (covered calls, DOV rounds) on our [DeFi options protocol architecture](/services/defi-options-protocol-architecture) page. Nothing here is financial or investment advice, and options protocols may be regulated as derivatives venues in some jurisdictions; that question belongs with counsel.

## The Components of an On-Chain Options Protocol

Every design, whatever its trading model, splits into the same parts. Writing down which contract owns each job is the first design decision, because most incidents happen at the boundaries between them.

| Component | Responsibility | What goes wrong if it is weak |
|---|---|---|
| Series registry | Defines each option: underlying, quote and collateral assets, strike, expiry, call or put | Two series with the same terms; a series created with an expiry the oracle cannot price |
| Trading layer | Matches buyers and writers: an order book, signed quotes (RFQ) or a pool | Stale quotes filled at old prices |
| Pricing module | Turns spot, implied volatility and time into a premium, if the protocol prices on-chain | A stale input becomes free money for arbitrageurs |
| Margin engine | Decides how much collateral each writer locks and when a position is unsafe | Undercollateralised writers, bad debt |
| Collateral vault | Holds writers' assets until settlement | Collateral released twice, or never |
| Position tokens | Represent long and short positions | Positions that cannot be transferred, composed or counted |
| Expiry oracle | Fixes one settlement price per expiry | The most attacked point in the system |
| Settlement | Pays holders and returns the rest to writers, once | Double payment, stuck funds |
| Controls | Timelock, guardian, pauser, disputer | An admin who can change prices or block withdrawals |

Position tokens are a real choice. Opyn's Gamma protocol issues one ERC-20 "oToken" per series, which makes every series tradable on any DEX. Premia's pools use the [ERC-1155](https://eips.ethereum.org/EIPS/eip-1155) multi-token standard, so one contract holds many series. Hegic's v8888 contracts mint an ERC-721 per option, which suits unique, non-fungible positions and makes secondary markets harder.

## Five Designs in Production, and What Each Chose

The best way to see the trade-offs is to compare protocols that made different choices. Statuses change quickly in this market; the table reflects public documentation and source code as read on 28 December 2026. On that date Panoptic's homepage said it had paused its V2 markets, with trading paused and withdrawals open, so treat it as a design reference rather than a live venue.

| Protocol | Exercise | Pricing | Collateral | Settlement price |
|---|---|---|---|---|
| Opyn Gamma (v2) | European, cash-settled, automatic at expiry | Any venue; oTokens are plain ERC-20s | Full (max-loss) and spreads, plus partially collateralised "naked margin" vaults with liquidation | A pricer submits the first oracle round after expiry; locking and dispute periods follow |
| Lyra v1 (now Derive) | European | On-chain Black-Scholes with a volatility surface (base IV × skew), pool delta-hedged on Synthetix and GMX | Pool as writer, delta-hedged | Spot price at expiry, cash-settled |
| Derive V3 (Oct 2026) | European | Off-chain order book matching | Standard and portfolio margin managers | Settlement and risk proven with ZK proofs verified on Ethereum |
| Premia v3 | European | Concentrated-liquidity pools per series, plus signed RFQ quotes | Full collateral on the base layer; a separate margin layer lends capital | Spot oracle at maturity; exercise any time after |
| Panoptic | Perpetual, no expiry | Streaming premium ("streamia") computed on-chain from Uniswap pool activity | Partial, scaled by moneyness and pool utilisation | No expiry price; no pricing oracle |

Older pool designs show the other end of the range. Hegic v8888 and Premia v2 sold American-style vanilla options from a pool, priced from a volatility input adjusted for how much of the pool was already committed. Lyra rebranded as Derive in August 2024, and Dopex became Stryke in 2024 with options built on concentrated liquidity. Ribbon Finance merged into Aevo after a governance vote in July 2023.

The pattern is clear. Pricing has moved off-chain toward order books and signed quotes. Settlement stays on-chain. Collateral models range from fully backed to portfolio margin. Each of those moves traded simplicity for capital efficiency.

## European or American Exercise: An Engineering Choice

Exercise style is usually presented as a product feature. For the engineer it decides how often the protocol needs a trusted price.

| | European | American |
|---|---|---|
| When the holder can exercise | Only at expiry | Any time before expiry |
| Prices the protocol must trust | One per expiry | One at every exercise |
| Settlement | Batch, automatic for in-the-money options | Per exercise, on demand |
| Writer collateral | Locked until expiry, then released at once | Can be called away at any time |
| Margin | Checked against one known date | Must also cover early exercise |
| Manipulation surface | One moment, and it is known in advance | Every block in which the spot price can be pushed |

A European option needs exactly one price per series, which can be checked, delayed and disputed before anyone is paid. An American option needs a price whenever a holder chooses, so a single manipulated block can be enough. Every design with an expiry in the table above uses European exercise. Hegic v8888 and Premia v2 are the older American examples. Perpetual options such as Panoptic's have no expiry and replace the settlement price with a continuous premium stream. That removes one oracle dependency and adds another: the protocol now relies on the underlying pool's own price and activity.

Choose American exercise only if the product needs it and you can afford a per-exercise oracle check, with a maximum age and deviation, at every exercise.

## Pricing: On-Chain Formula, Pool Curve or Off-Chain Quotes

There are four ways to put a price on an option in a protocol, and they move different amounts of trust off-chain.

| Model | Used by | Strength | What you must trust |
|---|---|---|---|
| On-chain Black-Scholes with a volatility surface | Lyra v1 | Every trade priced by public code | The implied volatility input and the approximation precision |
| Pool pricing from volatility and utilisation | Hegic v8888, Premia v2 | Simple, always quotes | An admin-set volatility; the pool absorbs mispricing |
| Concentrated-liquidity range orders | Premia v3, Stryke | Liquidity providers choose price ranges | Providers' own pricing; thin ranges |
| Order book or signed quotes (RFQ), on-chain settlement | Derive, Aevo, Premia RFQ | Professional market makers price the risk | The matching operator and quote expiry rules |

On-chain Black-Scholes is often described as too expensive to compute. Lyra v1 computed full Black-Scholes prices and Greeks in fixed-point arithmetic for every trade on Optimism and Arbitrum, so it is feasible, especially on a rollup. The hard parts are elsewhere: a trusted implied-volatility input, the precision of the logarithm, exponential and normal-distribution approximations, and keeping spot and volatility fresh. That is one reason later protocols moved pricing to market makers and kept only settlement on-chain.

### A worked example: why freshness matters

Take ETH at $3,000 and a call with a $3,200 strike, seven days to expiry, 60% implied volatility and a zero interest rate. The figures below come from the Black-Scholes module in this article's code package, whose tests reproduce the textbook case and put-call parity.

| Scenario | Call value | What it means for the protocol |
|---|---|---|
| Inputs as above | $32.22 (delta 0.23) | The fair premium |
| Spot moves 2% to $3,060, oracle still shows $3,000 | $48.39 | A buyer pays $32.22 for an option worth $48.39: a 50% gift from the pool |
| Implied volatility rises to 80%, pricer still uses 60% | $59.51 | The pool sells volatility at the old price |
| One day left instead of seven | $0.71 | Time to expiry must come from block time, not a cached value |

An out-of-the-money option is a leveraged bet on small moves, so small input errors become large pricing errors. Any on-chain pricer therefore needs a maximum age for spot and volatility inputs, a maximum deviation between sources, and a refusal to quote when either check fails. Signed-quote systems need the same rule in another form: every quote carries a short expiry and the spot price it assumed.

```js
// Excerpt from the article's code package (10 tests, Node.js 24).
export function blackScholes({ type, spot, strike, years, vol, rate = 0 }) {
  if (years <= 0) return payoff({ type, strike, price: spot });
  const sd = vol * Math.sqrt(years);
  const d1 = (Math.log(spot / strike) + (rate + (vol * vol) / 2) * years) / sd;
  const d2 = d1 - sd;
  const df = Math.exp(-rate * years);
  if (type === "call") return spot * normCdf(d1) - strike * df * normCdf(d2);
  return strike * df * normCdf(-d2) - spot * normCdf(-d1);
}
```

A contract version uses fixed-point integers; test it against a reference implementation like this one across strikes, expiries and volatilities, including deep in- and out-of-the-money cases where approximations are weakest.

## Collateral and Margin: From Fully Backed to Portfolio Margin

The margin model decides whether the protocol can ever owe more than it holds. The four common models trade safety for capital efficiency:

| Model | What the writer locks | Liquidations | Used by |
|---|---|---|---|
| Fully collateralised | Put: the strike in the quote asset. Call: one unit of the underlying (a covered call) | None needed | Opyn Gamma, Premia v3 base layer |
| Spreads | The width between strikes, plus the long option deposited | None needed | Opyn Gamma |
| Partial collateral | A formula of price shock, time to expiry and volatility | Required: keepers or auctions | Opyn Gamma naked margin vaults, Panoptic |
| Portfolio margin | Enough to survive stress scenarios across the whole account | Required, with a backstop for shortfalls | Derive |

A call cannot be fully collateralised in the quote asset, because its loss has no upper bound in dollars. Full backing for a call means locking the underlying itself. Settlement then pays the holder in units of the underlying. The tested settlement module shows the outcomes for single options:

| Position | Expiry price | Holder receives | Writer gets back |
|---|---|---|---|
| Covered $3,200 call (1 ETH locked) | $3,500 | 0.0857 ETH (worth $300) | 0.9143 ETH |
| Cash-secured $2,800 put ($2,800 locked) | $2,500 | $300 | $2,500 |
| $3,200 call written against a long $3,400 call plus $200 | $3,600 | $400 ($200 cash + $200 from the long call) | $0 |
| Same spread | $3,300 | $100 | $100 |

Partial collateral and portfolio margin need an oracle during the option's life, not only at expiry, and a liquidation path that works in a falling, illiquid market. Liquidation engines, insurance funds and their oracle checks are covered in our guide to [perpetual DEX liquidation engines](/blogs/perpetual-dex-liquidation-engine); options add one twist: margin depends on volatility as well as price, so a volatility spike can make a writer unsafe without any move in spot.

## Liquidity: Who Is on the Other Side

An options protocol needs a counterparty for every buyer. There are three sources, each with a risk the protocol has to design around:

- **A pool or vault that writes options.** Liquidity providers earn premiums and carry the writer's risk. Lyra v1 delta-hedged its pool on perpetual exchanges to reduce that risk. Pools need a utilisation cap, so the last depositors are not left holding all the open risk, and withdrawals that respect locked collateral until expiry.
- **Concentrated-liquidity ranges.** Providers quote within price ranges they choose, as on Premia v3 and Stryke. Liquidity is sharper but thinner; a series with no range covering the current price cannot trade.
- **Market makers via an order book or RFQ.** Professional desks quote and hedge off-chain; the protocol only checks signatures, collateral and settlement. Liquidity depends on a few firms and on the operator that matches orders.

Fees are part of this design: who pays what, to whom, and how much goes to the treasury. Our page on [DeFi protocol revenue models](/services/defi-protocol-revenue-models) covers fee architecture across protocol types.

## Expiry and Settlement: Fixing One Price

For European options, the whole protocol converges on one number per expiry. Opyn's Gamma protocol shows a careful pattern. A pricer contract submits a price for an expiry from a specific Chainlink round and checks that it is the first round after expiry. The oracle then applies a locking period before accepting it and a dispute period during which a designated disputer can correct it. Only after the dispute period can holders redeem and writers settle their vaults. Both periods are set per pricer by the protocol owner.

The sketch below implements the same idea in one contract: anyone can submit a round, the contract checks it is the first round at or after expiry, a disputer can correct the price once within two hours, and settlement reads the price only after that.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

interface AggregatorV3Interface {
    function getRoundData(uint80 roundId)
        external
        view
        returns (uint80, int256 answer, uint256 startedAt, uint256 updatedAt, uint80);
}

/// Illustrative sketch, not audited.
contract ExpiryPriceOracle {
    AggregatorV3Interface public immutable feed;
    address public immutable disputer; // e.g. a security council multisig
    uint256 public constant DISPUTE_WINDOW = 2 hours;
    uint256 public constant MAX_ROUND_DELAY = 1 hours;

    struct ExpiryPrice { uint256 price; uint256 setAt; bool disputed; }
    mapping(uint256 => ExpiryPrice) public expiryPrice; // expiry -> price

    constructor(AggregatorV3Interface feed_, address disputer_) {
        feed = feed_;
        disputer = disputer_;
    }

    function setExpiryPrice(uint256 expiry, uint80 roundId) external {
        require(block.timestamp >= expiry, "not expired");
        require(expiryPrice[expiry].setAt == 0, "already set");
        (, int256 answer,, uint256 updatedAt,) = feed.getRoundData(roundId);
        require(answer > 0, "bad answer");
        require(updatedAt >= expiry && updatedAt <= expiry + MAX_ROUND_DELAY, "round not at expiry");
        // the previous round must be from before expiry (IDs are consecutive only within one phase)
        (,,, uint256 prevUpdatedAt,) = feed.getRoundData(roundId - 1);
        require(prevUpdatedAt != 0, "no previous round"); // e.g. the first round of a phase
        require(prevUpdatedAt < expiry, "not the first round after expiry");
        expiryPrice[expiry] = ExpiryPrice(uint256(answer), block.timestamp, false);
    }

    function dispute(uint256 expiry, uint256 newPrice) external {
        require(msg.sender == disputer, "not disputer");
        ExpiryPrice storage p = expiryPrice[expiry];
        require(p.setAt != 0 && !p.disputed, "nothing to dispute");
        require(block.timestamp < p.setAt + DISPUTE_WINDOW, "window closed");
        require(newPrice > 0, "bad price");
        p.price = newPrice;
        p.disputed = true;
    }

    function finalPrice(uint256 expiry) external view returns (uint256) {
        ExpiryPrice memory p = expiryPrice[expiry];
        require(p.setAt != 0, "price not set");
        require(block.timestamp >= p.setAt + DISPUTE_WINDOW, "dispute window open");
        return p.price;
    }
}
```

Eleven tests run it against a mock feed on a local Hardhat network. They confirm that:

- a price cannot be set before expiry, and is set only once;
- rounds from before expiry, or long after it, are rejected, and so is any round that is not the first after expiry;
- settlement is blocked during the dispute window;
- only the disputer can dispute, once, and the final price reflects it.

It compiles with Solidity 0.8.28 and has not been audited. Design around three limits:

- **It can fail to set a price.** If no round lands within an hour of expiry, nobody can submit one and settlement waits. Set the delay from the feed's own heartbeat, and add a slow, timelocked route for this case that is published in advance.
- **Feed upgrades break the round check.** Chainlink round IDs are not consecutive across feed phases ([Chainlink historical data](https://docs.chain.link/data-feeds/historical-data)). The sketch refuses a round with no earlier round to compare, so it needs the same slow route.
- **The disputer is trusted.** Its keys need the same care as any admin key.

Other settlement designs average instead of sampling. Hypercall's documentation describes a 30-minute window ending at expiry, at least 500 samples, the top and bottom 5% trimmed, and a median of bucket means; it does not settle on a partial window ([Hypercall settlement docs](https://docs.hypercall.xyz/docs/margining/settlement/)). Averaging makes a last-minute push on the spot price far more expensive. It also means the settlement price can differ from the spot price at the exact expiry time, which the product documentation must say plainly.

If a contract settles on a real-world event with no price feed, someone has to report the result and others need a way to challenge it. Our [prediction market architecture](/blogs/decentralized-prediction-market-development) guide covers that case.

Whatever the method, three rules hold:

1. **Settlement is idempotent.** Each holder redeems once and each writer's vault settles once, enforced by state, not by off-chain bookkeeping.
2. **Settlement never uses a fallback price.** Margin checks and liquidations may switch to a secondary source when the primary feed is stale; settlement waits for a final expiry price. If the feed never supplies one, use only the slow route described above.
3. **Expired series stop trading.** No new positions after expiry, and no transfers that let someone sell an option whose value is already known.

## Oracle Failures and Manipulation

Expiry prices are where options protocols have lost money. In December 2025 legacy Ribbon options vaults operated by Aevo, built on the Gamma model, lost about $2.7 million after an oracle upgrade on 6 December let anyone set prices for new assets, and expiry prices were manipulated ([The Block](https://www.theblock.co/post/382461)). Treat any change to a pricer, feed or settlement source as a high-risk release: it needs its own timelock, an access-control review and a test that an unauthorised account cannot set a price.

The controls that matter:

- **Staleness.** Chainlink advises tracking `updatedAt` and pausing or switching mode when a feed has not updated within its heartbeat; heartbeats and deviation thresholds differ per feed ([Chainlink data feeds](https://docs.chain.link/data-feeds)).
- **Rollup sequencer status.** On L2s, check the sequencer uptime feed and wait a grace period after it comes back before trusting prices ([Chainlink L2 sequencer feeds](https://docs.chain.link/data-feeds/l2-sequencer-feeds)).
- **Deviation between sources.** Refuse to price or liquidate when two sources disagree beyond a limit.
- **Manipulation near the strike.** The incentive to push the price is largest when an expiry is close and the open interest near the strike is large. Use averaged settlement or delayed, disputable prices for large series.
- **"Oracle-free" is not risk-free.** Designs that read a pool's own price swap an external oracle for the pool's liquidity and their own accounting. In August 2025 Panoptic needed a white-hat rescue of about $400,000 after a position-fingerprint scheme built on XOR-ed hashes allowed forged position lists to pass a health check ([BlockSec analysis](https://blocksec.com/blog/panoptic-incident-xor-linearity-breaks-the-position-fingerprint-scheme)).

## Upgrades, Pauses and Emergency Controls

Options add one hard constraint to the usual upgrade and pause design: positions have a fixed life, and holders are owed money at a known time. Emergency controls must never stand between an in-the-money holder and their payoff after the price is final.

| Control | What it should do | What it must not do |
|---|---|---|
| Guardian pause | Stop new series, new positions and new writing | Block redemption and vault settlement after the price is final |
| Partial vs full pause | Separate roles, as Opyn's Gamma has with partial and full pausers | Give one key both powers |
| Timelock | Delay changes to pricers, feeds, margin parameters and implementations | Allow an instant pricer swap |
| Disputer | Correct one expiry price inside the window | Change a price after it is final |
| Upgrade | Fix bugs for new series | Change the terms of open series silently |

Open series make upgrades harder than in most DeFi protocols. A change to margin or settlement code applies to positions written under the old rules. Many teams pin each series to the code version it was created with, or migrate by letting old series run to expiry while new series use new contracts. Our [DeFi protocol upgradeability](/services/defi-protocol-upgradeability) page covers proxies, timelocks and governance; for the release process itself, see our guide to [shipping DeFi protocol upgrades safely](/blogs/defi-protocol-upgrades) and our guide to [admin keys and multisig governance](/blogs/smart-contract-admin-keys-multisig-governance).

## Testing an Options Protocol

Most of the testing effort belongs at expiry and at the boundaries between components. Invariants worth fuzzing:

- Collateral locked is at least the maximum payout for every fully collateralised series.
- For every expiry: total paid to holders plus total returned to writers equals total collateral, to the smallest unit.
- Each option redeems once; each vault settles once.
- No price is accepted from before expiry, and none is read before it is final.
- Pausing never blocks redemption after the price is final.
- Pricing refuses stale or deviating inputs.

Scenarios to run before launch:

- A series expiring at the exact boundary second, and one whose first post-expiry oracle round arrives late.
- A disputed price, and a dispute attempted after the window.
- A feed phase change between expiry and price submission.
- A feed that publishes no round in the hour after expiry.
- A volatility spike with no spot move, for partial and portfolio margin.
- A spread settled above both strikes, between them and below both.
- Fork tests against the real feed you will use, at a historical expiry.

Opyn's first version lost 371,260 USDC in August 2020 to a bug that let the same oTokens be exercised against several vaults' collateral ([Opyn post-mortem](https://medium.com/opyn/opyn-eth-put-exploit-post-mortem-1a009e3347a8); [The Block](https://www.theblock.co/post/73935/opyn-uniswap-liquidity-exploit-eth)). Exercise-once and settle-once invariants catch exactly that class of bug. Our guide to [smart contract testing before deployment](/blogs/smart-contract-testing-before-deployment) covers fuzzing, invariants and fork testing in general.

## Design Decisions Checklist

| Decision | Options | Ask before choosing |
|---|---|---|
| Exercise style | European, American, perpetual | Can we afford a trusted price at every exercise? |
| Trading layer | Pool, concentrated liquidity, order book, RFQ | Who will make markets on day one? |
| Pricing | On-chain formula, pool curve, off-chain quotes | Where does implied volatility come from, and how fresh must it be? |
| Collateral | Full, spreads, partial, portfolio | Who absorbs bad debt if a liquidation fails? |
| Settlement price | First round after expiry with dispute, averaged window | What does manipulating it cost compared with open interest near the strike? |
| Position tokens | ERC-20 per series, ERC-1155, ERC-721 | Must positions trade elsewhere? |
| Controls | Pauser roles, timelock, disputer | Can any key block a holder's payoff? |
| Upgrades | Proxy, per-series versioning, migration | What happens to open series? |

## Frequently Asked Questions

### How do on-chain options protocols work?

A protocol lists option series, matches buyers with writers through a pool, an order book or signed quotes, holds writers' collateral in contracts, and at expiry fixes one settlement price from an oracle. Holders of in-the-money options are then paid from the collateral and writers get the rest back, all enforced by smart contracts.

### Why do most DeFi options protocols use European options?

Because a European option needs one trusted price per expiry, which can be delayed, checked and disputed before anyone is paid. American options need a trusted price at every exercise, which widens the manipulation surface and complicates margin.

### Can Black-Scholes run on-chain?

Yes. Lyra v1 priced every trade with an on-chain Black-Scholes implementation on Optimism and Arbitrum. The harder problems are a trusted implied-volatility input, approximation precision and keeping inputs fresh, which is why many newer protocols price off-chain and settle on-chain.

### How are option writers collateralised in DeFi?

Fully (the strike for a put, the underlying for a call), with spreads (the width plus the long option), with partial collateral and liquidations, or with portfolio margin across an account. Each step toward efficiency adds an oracle dependency during the option's life and a liquidation path.

### What is the biggest security risk in an options protocol?

The settlement price at expiry, followed by double exercise or double settlement bugs. Use the first oracle round after expiry or an averaged window, a dispute period, timelocks on any pricer change, and invariants that every option and vault settles exactly once.

## Related Guides and Services

- [DeFi options protocol architecture](/services/defi-options-protocol-architecture): options vaults, covered-call rounds and LP risk.
- [DeFi protocol upgradeability](/services/defi-protocol-upgradeability): proxies, timelocks and governance-controlled upgrades.
- [Perpetual DEX liquidation engines](/blogs/perpetual-dex-liquidation-engine): margin, liquidations and insurance funds.
- [Shipping DeFi protocol upgrades safely](/blogs/defi-protocol-upgrades): upgrade, migrate or fork, and emergency procedures.
- [How to scope a DeFi protocol MVP](/blogs/how-to-scope-a-defi-protocol-mvp): deciding what belongs in the first release.

## Where ClickMasters Fits

We have been building blockchain systems since 2022 and have delivered more than 1,000 projects. For options protocols we design and build the parts this guide covers: series and position tokens, pricing modules or quote verification, margin and collateral vaults, expiry oracles with dispute windows, settlement, and the pause, timelock and upgrade controls around them. We recommend an independent audit of the final contracts before launch, and you own the code, contracts and keys.

## Plan Your Options Protocol

Tell us which exercise style, trading model and collateral model you are considering, and which oracle you plan to use. A protocol architect will walk through the settlement path, the failure cases and the controls your design needs.

**[Book a Free Strategy Call](/contact)**

## Sources

- Opyn: [Gamma protocol source](https://github.com/opynfinance/GammaProtocol) (Oracle, ChainlinkPricer, MarginCalculator, Controller actions) and [documentation](https://opyn.gitbook.io/opyn); [ETH put exploit post-mortem](https://medium.com/opyn/opyn-eth-put-exploit-post-mortem-1a009e3347a8) (August 2020).
- Lyra / Derive: [Lyra v1 protocol source](https://github.com/lyra-finance/lyra-protocol) (BlackScholes, OptionMarketPricer, pool hedgers); [Derive documentation](https://docs.derive.xyz/getting-started/introduction); ["Lyra is now Derive"](https://insights.derive.xyz/derive/) (August 2024).
- Premia: [v3 base layer documentation](https://docs.premia.blue/the-premia-protocol/key-protocol-features/base-layer-exchange); [v3 contracts](https://github.com/Premian-Labs/v3-contracts).
- Panoptic: [streamia research](https://panoptic.xyz/research/streamia-panoptic-pricing-perpetual-options); [BlockSec incident analysis](https://blocksec.com/blog/panoptic-incident-xor-linearity-breaks-the-position-fingerprint-scheme) (August 2025).
- Hegic: [v8888 contracts](https://github.com/hegic/Hegic-v8888).
- Stryke: [documentation](https://docs.stryke.xyz/). Aevo: [documentation](https://www.aevo.xyz/docs/); [The Block on the December 2025 legacy vault incident](https://www.theblock.co/post/382461).
- Hypercall: [settlement and expiry](https://docs.hypercall.xyz/docs/margining/settlement/).
- Chainlink: [data feeds](https://docs.chain.link/data-feeds), [L2 sequencer uptime feeds](https://docs.chain.link/data-feeds/l2-sequencer-feeds), [historical data](https://docs.chain.link/data-feeds/historical-data).
- Standards: [ERC-1155](https://eips.ethereum.org/EIPS/eip-1155).
