<!--
PAGE METADATA (for implementation — not visible copy)
Source: research in 00-research-report.md (site overlap, keyword evidence, SERP and competitor review, gap); fact-check in 06-fact-check-and-evidence.md
Page type: blog post (engineering guide for DeFi protocol teams, LP desks, DAO treasuries and smart contract engineers), category Guides
SEO title: Automated Liquidity Management for DeFi LPs (renders as "Automated Liquidity Management for DeFi LPs | ClickMasters", 58 chars, 545px)
Meta description: Automated liquidity management for concentrated liquidity: when to rebalance, how much to swap, safe execution, keeper limits and monitoring.
URL: /blogs/automated-liquidity-management-concentrated-liquidity
Breadcrumb: Home › Blog › Automated Liquidity Management for Concentrated Liquidity
Primary keyword: automated liquidity management; secondary: concentrated liquidity management, automated liquidity manager, automated liquidity management crypto, concentrated liquidity strategy, concentrated liquidity pools, Uniswap v3 position manager, impermanent loss concentrated liquidity, protocol owned liquidity
Supports: /services/concentrated-liquidity-market-making (keeps "concentrated liquidity market making"), /services/defi-impermanent-loss-deep-dive (keeps "impermanent loss"), /services/defi-yield-strategy-optimization (keeps "DeFi yield strategy optimization")
Not targeted (owned elsewhere): choosing range width (/blogs/uniswap-v3-price-range), backtesting and strategy comparison (/blogs/concentrated-liquidity-strategy-backtesting), vault exploit history and US regulation (/services/concentrated-liquidity-market-making), the IL formula (/services/defi-impermanent-loss-deep-dive), MEV protection design (/services/defi-mev-protection)
Code: content/blog-automated-liquidity-management-concentrated-liquidity-seo/code/ (14 node:test tests pass; KeeperBounds.sol compiles with solc 0.8.28). Not deployed and not audited.
-->

# Automated Liquidity Management: How to Build a Concentrated Liquidity Rebalancer

A concentrated liquidity position earns fees only while the price sits inside its range. When the price drifts out, someone has to move the range. That means removing the liquidity, swapping to the token mix the new range needs and adding it back, without losing more than the move is worth. Automated liquidity management (ALM) is concentrated liquidity management done by software and contracts instead of a person watching the chart.

Most writing on the topic lists strategies (narrow, wide, passive, aggressive) or compares ALM providers. This guide covers the engineering inside the rebalancer:

- the decision policy that says when to move;
- the swap-to-ratio calculation that says how much to swap;
- the integer math the transaction needs;
- the execution path that keeps searchers from taking the swap;
- the limits a vault contract should place on its keeper;
- the monitoring that tells you whether the system is working.

The code excerpts come from a small reference engine we wrote and tested for this article. It uses JavaScript for the off-chain logic and Solidity for the on-chain limits. Two related topics have their own guides: [how to choose a Uniswap v3 price range](/blogs/uniswap-v3-price-range) covers range width, and [backtesting concentrated liquidity strategies](/blogs/concentrated-liquidity-strategy-backtesting) covers how to judge whether a strategy makes money.

## What an Automated Liquidity Manager Does

An ALM holds one or more liquidity positions for its owner, often a vault with many depositors, and keeps them where they earn fees. Under any brand name, it has the same six parts:

| Part | Runs | Job |
|---|---|---|
| Observer | Off-chain | Reads pool state (price, tick, liquidity, fees), a time-weighted average price (TWAP), an external reference price and the position's inventory |
| Policy | Off-chain | Decides whether to act now, and if not, records why |
| Planner | Off-chain | Computes the new ticks, the swap size and direction, the price limit and the minimum amounts |
| Executor | Off-chain | Simulates the transaction on a fork, sends it through a private route and handles failures |
| Vault contract | On-chain | Holds the funds, mints and burns positions, and enforces hard limits on what the keeper may do |
| Monitor | Off-chain | Indexes events, tracks costs and range health, and alerts |

The important line in that table is between the off-chain parts and the vault contract. The off-chain code can be as clever as you like, but the contract must assume it might be wrong, slow or compromised. Everything the keeper does has to stay inside limits the contract checks.

## Where Rebalancing Loses Money

A rebalancer exists to capture fees, but every part of the loop also costs something. Each cost below is something the policy has to price in:

- **Loss-versus-rebalancing (LVR).** Arbitrageurs trade against the pool at stale prices. [Milionis, Moallemi, Roughgarden and Zhang (2022)](https://arxiv.org/abs/2208.06046) showed that an LP's market risk can be separated out. What is left is the loss to those arbitrageurs, which grows with volatility and with how concentrated the liquidity is. A rebalancer cannot remove LVR. It can only decide where to stand while it happens.
- **Locked-in impermanent loss.** While the price is inside the range, the position's loss against holding is unrealised. Re-centring crystallises it: the position has drifted towards the token that fell, and the rebalance sells part of it. Our [impermanent loss math and mitigation](/services/defi-impermanent-loss-deep-dive) page covers the formula itself.
- **Swap fee and price impact** on the swap that restores the token ratio.
- **Gas** for collecting, removing, swapping and adding. This matters most for small positions and on Ethereum mainnet.
- **MEV.** A keeper transaction that is predictable and sent publicly can be sandwiched.
- **Idle inventory.** If the swap is sized wrongly, part of the balance cannot be added to the new range and earns nothing until the next move.

[Cartea, Drissi and Monga (2023)](https://arxiv.org/abs/2309.08431) give closed-form optimal range strategies that include rebalancing costs. [Urusov et al. (2025, revised 2026)](https://arxiv.org/abs/2505.15338) study reset-style strategies with machine-learning tuning and report results on historical pools. Both are useful reading. Both are models under stated assumptions, not results you should expect from a live vault. The rest of this guide is about building a system that can run whatever concentrated liquidity strategy you choose without leaking value through the gaps.

## The Decision Policy: When to Rebalance

The policy runs on every new block or on a timer. It returns either REBALANCE with a new range, or HOLD with a reason. The checks run in a fixed order, and the order is the design:

```js
export function decide(st, cfg, econ) {
  // 1. Guards: never act on a price we cannot trust.
  if (Math.abs(st.tick - st.twapTick) > cfg.maxTwapDeviationTicks)
    return { action: "HOLD", reason: "GUARD_TWAP_DEVIATION" };
  if (st.refTick !== undefined && Math.abs(st.tick - st.refTick) > cfg.maxRefDeviationTicks)
    return { action: "HOLD", reason: "GUARD_ORACLE_DEVIATION" };
  if (st.poolLiquidityOk === false)
    return { action: "HOLD", reason: "GUARD_THIN_POOL" };

  // 2. Rate limits.
  if (st.now - st.lastRebalance < cfg.cooldownSec)
    return { action: "HOLD", reason: "COOLDOWN" };
  if (st.rebalancesToday >= cfg.maxRebalancesPerDay)
    return { action: "HOLD", reason: "DAILY_LIMIT" };

  // 3. Triggers, with an edge buffer for hysteresis.
  const width = st.upper - st.lower;
  const buffer = Math.floor(width * cfg.edgeBufferFraction);
  const outOfRange = st.tick < st.lower || st.tick >= st.upper;
  const nearEdge = st.tick < st.lower + buffer || st.tick >= st.upper - buffer;
  const stale = cfg.maxAgeSec && st.now - st.lastRebalance > cfg.maxAgeSec;
  const trigger = outOfRange ? "OUT_OF_RANGE" : nearEdge ? "NEAR_EDGE" : stale ? "MAX_AGE" : null;
  if (!trigger) return { action: "HOLD", reason: "IN_BAND" };

  // 4. Cost gate: move only if the extra fees cover the full cost.
  const gain = econ.expectedFeesNew - econ.expectedFeesStay;
  const cost = econ.costGas + econ.costSwap;
  if (gain < cost * cfg.costMargin)
    return { action: "HOLD", reason: "COST_EXCEEDS_GAIN", trigger, gain, cost };

  // 5. New range centred on the TWAP, snapped to tick spacing.
  const w = Math.min(Math.max(cfg.targetWidthTicks, cfg.minWidthTicks), cfg.maxWidthTicks);
  const centre = Math.round(st.twapTick / cfg.tickSpacing) * cfg.tickSpacing;
  const half = Math.ceil(w / 2 / cfg.tickSpacing) * cfg.tickSpacing;
  return { action: "REBALANCE", trigger, lower: centre - half, upper: centre + half, gain, cost };
}
```

### Guards come before triggers

The most dangerous moment to rebalance is right after a large price move. That is also the moment every trigger fires. If an attacker pushes the pool price within a block, or a flash loan distorts it, a naive keeper will dutifully re-centre at the manipulated price and swap into it. The guards stop that. They compare the spot tick with a TWAP and, where one exists, with an external reference price such as a [Chainlink](/partners/blockchain-partner-chainlink) feed. If either gap is too large, the policy holds, even when the position is fully out of range. Our tests check exactly that case: out of range and worth moving, but blocked because the spot price is far from the TWAP.

Charm's open-source Alpha Vault strategy does the same on-chain. Its `rebalance()` reverts with `maxTwapDeviation` when the current tick is too far from the TWAP. It also refuses to act when the tick is near the protocol's minimum or maximum, because, in the code's own comment, "price shouldn't be this extreme unless something was wrong with the pool" ([AlphaStrategy.sol](https://github.com/charmfinance/alpha-vaults-contracts/blob/main/contracts/AlphaStrategy.sol)).

### Hysteresis stops the keeper from chasing noise

If the only trigger is "out of range", a price that oscillates around the edge causes a rebalance every few minutes. Each one pays the full cost and earns very little. The edge buffer gives the policy two zones:

- inside the inner band it never moves;
- near the edges, it is allowed to consider a move, but the cost gate still decides.

A cooldown and a daily cap put a hard ceiling on churn. The maximum-age trigger does the opposite job: it re-centres a position that has drifted to one side of its range and stayed there, even though it never crossed the edge.

## Tuning the Cost Gate From Logged Decisions

The gate compares the extra fees the new range is expected to earn over a horizon with the gas and swap cost of moving. Both sides are estimates. Fee forecasts come from recent volume and the share of in-range liquidity the position would hold, and they are often wrong. The defence is to log every decision with its gain and cost figures. Then you can compare the forecasts with what actually happened and tune `costMargin`. A strategy whose holds are mostly `COST_EXCEEDS_GAIN` is telling you its range is too narrow for the pool's fees. The [price range guide](/blogs/uniswap-v3-price-range) shows how to set width from volatility and fees.

| HOLD reason | What it usually means | What to look at |
|---|---|---|
| `GUARD_TWAP_DEVIATION` | Fast move or manipulation attempt | Volatility, pool depth, TWAP window length |
| `GUARD_ORACLE_DEVIATION` | Pool price differs from the wider market | Arbitrage lag, oracle staleness, depeg |
| `GUARD_THIN_POOL` | Not enough active liquidity for the swap | Route the swap elsewhere or reduce size |
| `COOLDOWN` / `DAILY_LIMIT` | Policy wants to move more often than allowed | Range too narrow, or limits too tight |
| `IN_BAND` | Healthy position | Nothing |
| `COST_EXCEEDS_GAIN` | Moving would not pay | Range width, gas price, fee tier |

## Swap-to-Ratio: How Much to Swap Before Adding Liquidity

After the old position is removed, the vault holds some amount of each token. A Uniswap v3 position over a range needs the two tokens in a ratio that depends on where the current price sits in the range:

- below the range: only token0;
- above the range: only token1;
- in between: a mix set by the square-root prices at the range edges.

The planner's job is to swap just enough to hit that ratio.

### The closed form without price impact

Let R be the token1-per-token0 ratio the new range needs at price p, and f the pool fee. If the vault holds too much token0, selling d of it gives (x1 + d·p·(1 − f)) = R·(x0 − d), so:

d = (R·x0 − x1) / (p·(1 − f) + R)

There is a symmetric formula for selling token1. Our tests confirm that, when the swap does not move the price, this leaves less than one part in a trillion of the balance idle.

### Price impact moves the target

The closed form assumes the price stays put. If the swap goes through the same pool the position is about to join, the swap moves the price, and the ratio the range needs moves with it. A swap sized for the old price leaves the new range off-centre, and part of the inventory cannot be added. The planner fixes this by searching for the swap size at which the balances after the swap match the range's ratio at the price after the swap (abridged):

```js
export function planRebalance({ x0, x1, s, sa, sb, fee, Lp, slippage = 0.003 }) {
  const first = swapToRatioNoImpact({ x0, x1, s, sa, sb, fee });
  const dir = first.zeroForOne;
  const residual = (amt) => {
    const { amountOut, sAfter } = simulateSwap({ s, Lp, fee, zeroForOne: dir, amountIn: amt });
    const n0 = dir ? x0 - amt : x0 + amountOut;
    const n1 = dir ? x1 + amountOut : x1 - amt;
    const R = targetRatio(sAfter, sa, sb);
    return { r: dir ? n0 * R - n1 : n1 - n0 * R, sAfter, amountOut };
  };
  let lo = 0, hi = dir ? x0 : x1;
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2;
    if (residual(mid).r > 0) lo = mid; else hi = mid;
  }
  const amountIn = (lo + hi) / 2;
  const out = residual(amountIn);
  return {
    zeroForOne: dir,
    amountIn,
    minOut: out.amountOut * (1 - slippage),
    sqrtPriceLimit: dir ? out.sAfter * (1 - slippage) : out.sAfter * (1 + slippage),
  };
}
```

`simulateSwap` here models a swap within a single band of liquidity. In production, the executor replaces it with a quote from the pool's own code on a fork of the current chain state, which handles tick crossings and real liquidity.

## Worked Example: Price Impact and Idle Inventory

A vault holds 100 ETH and no USDC after its position fell out of range. It wants to re-centre a range from 2,850 to 3,150 (about ±5%) around a price of 3,000, in a 0.05% fee pool. We varied the pool's active liquidity L. The second column gives L/√P, the pool's virtual ETH reserve at the current price, to show the scale. The last column shows what happens if the swap is sized with the closed form and executed in the same pool anyway.

| Active liquidity L | Virtual ETH reserve (L/√P) | Swap sized with impact (ETH) | Closed-form swap (ETH) | Price impact of sized swap | Idle if impact is ignored |
|---|---|---|---|---|---|
| 40,000 | 730 | 13.82 | 51.25 | 3.68% | 52.93% |
| 200,000 | 3,651 | 33.18 | 51.25 | 1.79% | 36.58% |
| 2,000,000 | 36,515 | 48.59 | 51.25 | 0.27% | 5.44% |
| 20,000,000 | 365,148 | 50.97 | 51.25 | 0.03% | 0.57% |

These are outputs of our model for one hypothetical pool and position, not measurements of a live pool. They show three things:

1. **In deep pools the closed form is fine.** At 20 million L, ignoring impact leaves under 1% idle.
2. **In thin pools it is badly wrong.** Up to half the vault ends up sitting outside the position.
3. **Sizing for impact is not free either.** In the thinnest pool, the correctly sized swap moves the price 3.68% by itself, so the vault is now centred on a price it pushed there. Arbitrageurs will pull that price back, and the vault takes the other side.

Large positions in thin pools therefore usually do one of three things:

- route the swap through other venues (an aggregator, a deeper pool of the same pair) so the target pool's price does not move;
- split the move across blocks;
- avoid the swap altogether.

## Rebalancing Without a Swap: Base and Limit Orders

Charm's Alpha Vaults take the third route. Their vault places two orders:

- a **base order** centred on the current price, with as much liquidity as the balances allow;
- a **limit order** just above or just below the price, holding the leftover token as a single-sided position. When the price trades through it, the leftover converts into the other token and earns fees as it does.

The vault's `rebalance()` accepts a swap amount, but the open-source strategy calls it with zero ([AlphaVault.sol](https://github.com/charmfinance/alpha-vaults-contracts/blob/main/contracts/AlphaVault.sol)). The trade-off is inventory: the example vault above, holding only ETH, would place almost nothing in its base order and nearly everything in an ask above the price until the market traded through it. No swap fee, no price impact, no sandwich target, but also no balanced position until the market obliges.

## Getting the Integer Math Right

Planning can use floating point. Calldata cannot. Ticks, price limits and minimum amounts end up in a transaction that the pool checks with Uniswap's own integer libraries, [TickMath](https://github.com/Uniswap/v3-core/blob/main/contracts/libraries/TickMath.sol) and [LiquidityAmounts](https://github.com/Uniswap/v3-periphery/blob/main/contracts/libraries/LiquidityAmounts.sol). Our reference engine has an exact BigInt port of both, and the tests measure how far the floating-point version drifts:

- **Square-root price from tick:** floats agree with TickMath to about 2 parts in 10¹² for ticks within ±200,000. The drift grows to about 2 parts in 10¹⁰ near the protocol limits (ticks −887,272 and 887,272).
- **Liquidity from amounts:** over 300 random positions, float and exact results agree to better than 1 part in 10⁹.

That precision is enough to decide what to do. It is not enough to fill in a price limit, because a value off by one unit can revert or fail to protect you. The rules we follow:

- **Snap every tick to the pool's tick spacing** before computing anything else. The pool rejects ticks that are not multiples of it.
- **Compute `sqrtPriceLimitX96` and minimum amounts with the exact libraries**, rounding against yourself. A minimum output rounds down; a maximum input rounds up.
- **Keep away from the tick limits.** Clamp ranges well inside them, as Charm's strategy does.
- **Run differential tests** of any math you port or rewrite against the reference implementation, across the full tick range. One of the largest concentrated liquidity losses, KyberSwap Elastic in November 2023, came from rounding at a tick boundary; our [concentrated liquidity market making](/services/concentrated-liquidity-market-making) page lists them.

## Executing the Rebalance Safely

A rebalance is one atomic transaction sent by the keeper to the vault, which does the rest:

1. **Collect** the fees owed to the old position.
2. **Remove** its liquidity (`burn` on a v3 pool, or `decreaseLiquidity` and `collect` through Uniswap v3's NonfungiblePositionManager).
3. **Swap** the amount the planner computed. Pass the exact `sqrtPriceLimitX96` and check the output against the minimum. If a searcher pushes the price first, the swap stops at the limit (or reverts if the price is already past it) and the minimum-output check fails the whole transaction, so the searcher cannot profit from your fill.
4. **Add** liquidity to the new range, with minimum amounts for each token.
5. **Check** that whatever could not be added is below a tolerance.
6. **Emit** an event with the old and new range, the swap figures and the costs.

On Uniswap v4, the [PositionManager](https://github.com/Uniswap/v4-periphery/blob/main/src/interfaces/IPositionManager.sol) batches these as a list of actions in one `modifyLiquidities` call. The actions include `DECREASE_LIQUIDITY`, `BURN_POSITION`, `MINT_POSITION` and `SETTLE_PAIR`; swaps go through the router. Read the [v4 documentation](https://docs.uniswap.org/contracts/v4/overview) for the current action set, as it changes between releases.

Around that transaction, the executor:

- **Simulates it on a fork** of the latest block, using the exact calldata it will send. If the result differs from the plan by more than a tolerance, it does not send.
- **Sends it privately.** A keeper's rebalance is predictable: same contract, similar timing, a large swap. Sending it through a private route such as [Flashbots Protect](https://docs.flashbots.net/flashbots-protect/overview), or a builder bundle, keeps it out of the public mempool. Some chains have no private route, and then the price limit and minimum output are the only protection. Our [DeFi MEV protection](/services/defi-mev-protection) page compares the options.
- **Sets a short deadline** so a delayed transaction cannot land at a stale price.
- **Treats reverts as information.** A revert from the price limit means the market moved. Log it, wait for the cooldown and let the policy decide again. Do not resend at a looser limit.

If an external network such as [Chainlink Automation](https://docs.chain.link/chainlink-automation) calls the keeper function, everything above still applies. The automation network decides when to call. The contract must still decide whether the call is allowed.

## On-Chain Limits for the Keeper

The keeper key is the weakest point in most ALMs. It is a hot key that signs transactions all day, and it moves pooled funds. The vault contract should limit what that key can do, so that a stolen key or a buggy planner can only make moves the contract would accept anyway. This abridged contract compiles with solc 0.8.28 and shows the checks we put in front of every rebalance:

```solidity
function twapTick() public view returns (int24) {
    uint32[] memory ago = new uint32[](2);
    ago[0] = twapWindow;
    ago[1] = 0;
    (int56[] memory cum, ) = pool.observe(ago);
    int56 delta = cum[1] - cum[0];
    int24 t = int24(delta / int56(uint56(twapWindow)));
    if (delta < 0 && (delta % int56(uint56(twapWindow)) != 0)) t--; // round down, as OracleLibrary does
    return t;
}

function _checkRebalance(int24 newLower, int24 newUpper) internal {
    if (msg.sender != keeper) revert NotKeeper();
    if (block.timestamp < lastRebalance + cooldown) revert Cooldown();

    (, int24 spot, , , , , ) = pool.slot0();
    int24 twap = twapTick();
    if (_abs(spot - twap) > maxTwapDeviation) revert PriceMoved();

    int24 width = newUpper - newLower;
    if (
        newLower % tickSpacing != 0 ||
        newUpper % tickSpacing != 0 ||
        width < minWidth ||
        width > maxWidth ||
        _abs((newLower + newUpper) / 2 - twap) > maxCentreOffset
    ) revert BadRange();

    lastRebalance = uint64(block.timestamp);
}
```

Together with the swap's price limit and minimum output, these checks mean a malicious keeper cannot:

- re-centre the vault far from the TWAP;
- choose an absurdly narrow or wide range;
- rebalance repeatedly to bleed fees.

Two operational points:

- **The pool's observation buffer must cover the window.** A v3 pool stores one observation by default. `observe()` reverts for a window older than its oldest observation until someone calls `increaseObservationCardinalityNext` to grow the buffer ([UniswapV3Pool reference](https://docs.uniswap.org/contracts/v3/reference/core/UniswapV3Pool)).
- **A TWAP is not manipulation-proof on its own.** It only makes manipulation expensive in proportion to the window and the pool's depth. For thin pools, add the external reference check.

The limits themselves (window, deviation, widths, cooldown) should change only through governance, behind a timelock. A keeper that can loosen its own limits has no limits. Share pricing on deposit and withdrawal is the other half of vault safety; the [service page](/services/concentrated-liquidity-market-making) covers it alongside the incidents that taught those rules.

## Uniswap v4: Hooks and Oracles

Uniswap v4 changes three things for an ALM:

- **No built-in oracle.** The v4-core libraries contain no oracle library equivalent to v3's `observe()`. If your guard needs a TWAP, it has to come from a hook that records one, or from an external feed. Check which one a pool has before you rely on it.
- **Hooks can run your logic inside the pool.** A hook's `afterSwap` callback can see every price change and, in principle, rebalance a position the hook controls. It reacts with no keeper delay. But every swapper then pays the gas for your logic, a bug sits in the path of every trade, and the hook must accept calls only from the pool manager.
- **One singleton contract.** All pools live in one PoolManager, and all position changes emit a single `ModifyLiquidity` event that carries the pool id, the ticks and the liquidity change. Indexing is simpler than v3's separate `Mint` and `Burn` events.

Many teams keep the decision off-chain even on v4. They use hooks for narrow, testable jobs, such as recording a TWAP or charging dynamic fees, rather than for the whole strategy.

## Monitoring an ALM in Production

An ALM fails quietly. A stuck keeper, a guard that always fires or a slowly widening gap between expected and actual swap output all look like "nothing happened". Monitoring has to make that visible.

**Events to index.** On v3:

- the pool's `Swap` events, for price and volume;
- its `Mint`, `Burn` and `Collect` events, for your own position changes;
- your vault's own rebalance event.

On v4, index `Swap` and `ModifyLiquidity` from the PoolManager, filtered by pool id.

**Metrics worth a dashboard:**

| Metric | Why it matters |
|---|---|
| Time in range (per day, per week) | The fee-earning share of the clock |
| Idle inventory share after each rebalance | Shows planner errors and thin-pool problems |
| HOLD reasons by count | Tells you which limit is binding |
| Cost per rebalance (gas + swap fee + impact) | Compare with the gain the cost gate predicted |
| Realised versus expected swap output | Slippage and MEV leakage |
| Fees earned versus an LVR estimate | Whether the position is paid for the risk it carries |
| Spot versus TWAP and versus the reference price | Early warning of manipulation or depeg |
| Keeper liveness and balance | A keeper out of gas cannot rebalance |
| Vault value versus a simple hold of the deposits | The number depositors care about |

**Alerts that should page someone:**

- the position out of range for longer than the policy allows;
- the keeper failing several transactions in a row;
- guards firing continuously;
- realised swap output below the minimum more than once;
- any change to the vault's limits or roles.

Before the first rebalance with real money, run the policy in **shadow mode**. It reads live state, makes decisions and logs them, but sends nothing. A week of shadow logs shows how often it would move, which guards fire and what it would have spent. That is a better input to the cost gate than any assumption. Compare the shadow results with the [backtesting guide's](/blogs/concentrated-liquidity-strategy-backtesting) methods before trusting either.

## Testing Before It Holds Funds

The reference engine's test suite gives a sense of what "tested" means for an ALM. It is a minimum, not a certificate:

- **Constants:** the TickMath constants match the Uniswap v3-core source.
- **Precision:** float drift against exact math, measured across the full tick range, with the bounds asserted.
- **Differential:** float liquidity math against an exact port of LiquidityAmounts.
- **Planner correctness:** with no price impact it leaves essentially nothing idle. With impact, it leaves under one part in a million idle, where the closed form leaves over half a percent. It also handles a direction flip when the vault holds the other token, and a range wholly above the price.
- **Execution bounds:** the minimum output and price limit cap what a searcher can take.
- **Policy:** it holds when centred, rebalances around the TWAP, triggers near the edge, holds when spot is far from the TWAP or the oracle, and respects the cooldown, the daily cap and the cost gate.

A production system adds more:

- fork tests of the full rebalance transaction against real pools;
- fuzz and invariant tests on the vault (shares never mint value, withdrawals never exceed a depositor's share, the keeper cannot move funds outside its limits);
- an independent audit of the vault contracts before they hold user funds.

Our [DeFi protocol security](/process/defi-protocol-security) process covers that path.

## Build Your Own ALM or Use an Existing Manager

Several ALM protocols manage positions in concentrated liquidity pools across many DEXs and chains. For a protocol that wants liquidity for its own token, renting an existing manager is often faster and cheaper than building one. Building makes more sense when:

- the strategy is the product (a market-making desk, a structured vault);
- the pool is on a venue or chain the managers do not support;
- the treasury needs custody, reporting or limits the managers cannot provide;
- the position is protocol-owned liquidity, large enough that a manager's fee outweighs the build cost.

When you evaluate an existing manager, ask the questions this guide raises:

- What guards stop a rebalance at a manipulated price?
- What can the keeper do on-chain, and who can change those limits?
- How is the swap sized, and through which route is it sent?
- How are deposits priced?
- What does the manager publish about time in range and cost per rebalance?

An ALM changes how fees and costs are realised. It does not remove market risk, impermanent loss or LVR, and no manager can promise a return. If your treasury spreads capital across lending, staking and LP positions, the [DeFi yield strategy optimization](/services/defi-yield-strategy-optimization) page covers the allocation layer above the rebalancer.

## Frequently Asked Questions

### What is automated liquidity management in DeFi?

Automated liquidity management is software and smart contracts that keep concentrated liquidity positions in range without manual work. It watches the pool and decides when to move the range. It computes the swap needed to restore the token ratio and executes the move within limits the vault contract enforces.

### How often should a concentrated liquidity position be rebalanced?

Only when the extra fees from moving are expected to exceed the full cost of the move: gas, swap fee, price impact and the loss locked in by re-centring. A fixed schedule ignores those costs. Use a trigger with an edge buffer, a cooldown, a daily cap and a cost gate, and tune them from logged decisions.

### How much should I swap when rebalancing a Uniswap v3 position?

Enough that, at the price after the swap, your balances match the ratio the new range needs. In deep pools a closed-form formula is close enough. In thin pools the swap moves the price, so size it against a simulation of the pool, or route it through another venue.

### Can an automated liquidity manager prevent impermanent loss?

No. Rebalancing turns unrealised impermanent loss into realised loss each time it re-centres. An ALM can improve how much fee income covers that loss and LVR, but it cannot remove either.

### How do ALMs protect rebalances from MEV and price manipulation?

With a TWAP check and, where available, an external price check before acting. Then with a swap price limit and minimum output in the transaction, private transaction routing, and on-chain limits that stop the keeper re-centring far from the TWAP.

### Does Uniswap v4 change how liquidity managers work?

Yes, in three ways. There is no built-in TWAP oracle, so guards need a hook or an external feed. Hooks can run logic inside the pool, which removes keeper delay but puts gas cost and bug risk on every swap. And all positions are managed through one PoolManager, which simplifies indexing.

## Sources

- Milionis, Moallemi, Roughgarden and Zhang, [Automated Market Making and Loss-Versus-Rebalancing](https://arxiv.org/abs/2208.06046) (2022).
- Cartea, Drissi and Monga, [Decentralised Finance and Automated Market Making: Predictable Loss and Optimal Liquidity Provision](https://arxiv.org/abs/2309.08431) (2023).
- Urusov et al., [Dynamic Liquidity Provision in Decentralized Markets: Strategy Optimization and Performance Evaluation in Concentrated Liquidity AMMs](https://arxiv.org/abs/2505.15338) (2025, revised 2026).
- Uniswap: [TickMath.sol](https://github.com/Uniswap/v3-core/blob/main/contracts/libraries/TickMath.sol), [LiquidityAmounts.sol](https://github.com/Uniswap/v3-periphery/blob/main/contracts/libraries/LiquidityAmounts.sol), [UniswapV3Pool reference](https://docs.uniswap.org/contracts/v3/reference/core/UniswapV3Pool), [v4 overview](https://docs.uniswap.org/contracts/v4/overview), [v4 IPositionManager](https://github.com/Uniswap/v4-periphery/blob/main/src/interfaces/IPositionManager.sol).
- Charm Finance, [Alpha Vaults contracts](https://github.com/charmfinance/alpha-vaults-contracts) (AlphaVault.sol, AlphaStrategy.sol).
- [Flashbots Protect overview](https://docs.flashbots.net/flashbots-protect/overview); [Chainlink Automation](https://docs.chain.link/chainlink-automation).

## Related Guides and Services

- [Concentrated liquidity market making](/services/concentrated-liquidity-market-making): range strategies, vault design and the failures that shaped it
- [Impermanent loss deep dive](/services/defi-impermanent-loss-deep-dive): the formula, worked examples and mitigation
- [DeFi yield strategy optimization](/services/defi-yield-strategy-optimization): allocating capital across protocols and positions
- [How to choose a Uniswap v3 price range](/blogs/uniswap-v3-price-range): width, time in range and the cost of moving
- [Backtesting concentrated liquidity strategies](/blogs/concentrated-liquidity-strategy-backtesting): fees, IL, LVR and rebalancing costs over history
- [DeFi MEV protection](/services/defi-mev-protection): private order flow and slippage design

## Plan Your Liquidity Manager

If you are deciding whether to build a liquidity manager or rent one, or need a rebalancer, vault and monitoring built for your pools, we can work through it with you from your own pool data. We build and test the technology. Strategy, risk limits and any regulatory questions stay with you and your advisers, and we do not promise returns.

**[Book a Free Strategy Call](/contact)**
