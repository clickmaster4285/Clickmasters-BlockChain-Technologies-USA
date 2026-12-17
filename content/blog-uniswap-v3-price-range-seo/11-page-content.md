<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research in docs/concentrated-liquidity-blog-keyword-research-2026-12-11.md and files 01–07; fact-check in 06)
Page type: blog post (guide for LPs, DeFi teams and liquidity managers), category Guides
SEO title: How to Choose a Uniswap v3 Price Range | Clickmasters
Meta description: How to choose a Uniswap v3 price range: capital efficiency, time in range from volatility, fees vs LVR, rebalancing costs and ticks, with worked numbers.
URL: /blogs/uniswap-v3-price-range
Breadcrumb: Home › Blog › Uniswap v3 Price Range
Primary keyword: uniswap v3 price range; secondary: how to choose a uniswap v3 range, uniswap v3 range strategy, concentrated liquidity range width, uniswap v3 out of range, liquidity range optimization, uniswap v3 rebalancing cost
Supports: /services/concentrated-liquidity-market-making (keeps "concentrated liquidity market making", "concentrated liquidity management", "LP vault development"). Not targeted: impermanent loss (/services/defi-impermanent-loss-deep-dive), MEV protection (/services/defi-mev-protection), DeFi yield (/calculators/defi-yield-calculator), token launch liquidity (/howto/how-to-launch-a-token), crypto market making services (not offered).
Author: Clickmasters Blockchain Team · Published 11 December 2026
Numbers: computed 11 December 2026 (scratch Python; time-in-range formula checked by Monte Carlo); all volatility, fee and cost inputs are illustrative, not market data or forecasts. Code runs on Node 24 (type stripping). Company claim: "since 2022". No APY, return or performance claims. Not investment advice.
-->

# How to Choose a Uniswap v3 Price Range: Width, Volatility, Time in Range and Rebalancing Costs

**To choose a Uniswap v3 price range, start from the pair's volatility, not from a favourite width. A narrower range multiplies your share of fees while the price is inside it, but it multiplies your loss to arbitrage by the same factor, and the price leaves it sooner: halve the width and the expected time in range falls to about a quarter. A range only pays if the pool's fees beat that arbitrage loss, and the right width is the one where the extra fee share stops covering the cost of moving the range. There is no universal "best" range; there is a method.**

This guide is for liquidity providers, DeFi founders, token teams and protocol engineers who set or automate concentrated liquidity positions. It gives the four numbers that decide a range (capital efficiency, time in range, fee margin over LVR, and rebalancing cost), shows how to combine them, and converts the result into valid ticks, with code.

> - **Capital efficiency:** a ±10% range needs about 1/20 of the capital of a full-range position for the same depth; ±1% about 1/200. Uniswap's "4,000x" is a single 0.10% range.
> - **Time in range:** for a pair with 60% annual volatility, a ±10% range lasts about 10 days on average, ±5% about 2.5 days and ±1% about 2.4 hours.
> - **Fees vs LVR:** inside the range, fees and loss-versus-rebalancing both scale with capital efficiency. If a pool's fees do not beat LVR at full range, a narrower range loses faster, not slower.
> - **Rebalancing:** costs grow roughly with 1/width². At ±1% on that pair, swap fees alone from re-centring would cost around 90% of the position a year.

---

## What the Range Controls

A Uniswap v3 position supplies liquidity only between two prices, a lower and an upper tick. While the pool price is inside, the position earns its share of swap fees. When the price leaves, the position holds only one of the two tokens and earns nothing until the price returns or the position is moved ([Uniswap docs: concentrated liquidity](https://developers.uniswap.org/docs/get-started/concepts/liquidity-providers/concentrated-liquidity)).

The range therefore sets four things at once:

1. **How much depth each dollar provides** (capital efficiency).
2. **How long the position stays active** (time in range).
3. **How much the position loses to arbitrageurs per day while active** (loss-versus-rebalancing).
4. **How often someone has to pay to move it** (rebalancing cost).

Our [concentrated liquidity market making](/services/concentrated-liquidity-market-making#how-concentrated-liquidity-works) page explains the mechanics: ticks, `sqrtPriceX96`, NFT positions and fee collection. This guide is about the decision.

## Step 1: Capital Efficiency by Range Width

Capital efficiency compares the capital a range needs with the capital a full-range position needs to provide the same depth at the current price. For a range centred on the price, it is 1 / (1 − (Pa/Pb)^¼), derived from the v3 reserve formulas.

| Range around the current price | Capital efficiency vs full range |
|---|---|
| ±50% | 4.2x |
| ±25% | 8.3x |
| ±10% | 20.4x |
| ±5% | 40.5x |
| ±1% | 200.5x |
| One 0.10% range (Pb/Pa = 1.001) | about 4,000x |

Uniswap's launch post put it precisely: "capital efficiency gains will max out at 4000x for LPs providing liquidity within a single 0.10% price range" ([Uniswap, 23 March 2021](https://blog.uniswap.org/uniswap-v3)). That figure is the extreme case and holds only while the price stays inside the band. It is a statement about depth per dollar, not about returns.

For small widths a useful shortcut is: **capital efficiency ≈ 2 ÷ half-width**. A ±10% range is about 2 ÷ 0.10 = 20x.

## Step 2: Estimate How Long the Price Stays in Range

If the log-price moves like a random walk with volatility σ, the expected time before it leaves a range from −a to +b (measured in log terms from the current price) is:

**E[time in range] = a × b ÷ σ²**

For a symmetric range of ±w, a ≈ b ≈ w, so the expected time is roughly **w² ÷ σ²**. Two consequences follow:

- **Halve the width and the expected time in range falls to about a quarter.**
- **Double the volatility and it also falls to about a quarter.**

| Range | 30% annual volatility | 60% annual volatility |
|---|---|---|
| ±25% | about 260 days | about 65 days |
| ±10% | about 41 days | about 10 days |
| ±5% | about 10 days | about 2.5 days |
| ±1% | about 10 hours | about 2.4 hours |

These are averages under a simple model (no drift, constant volatility). We checked the formula with a Monte Carlo simulation of the same model, which gave 2.6 and 10.3 days for the ±5% and ±10% rows. Real prices trend, jump and change volatility, which usually shortens time in range, so treat the table as an upper-bound intuition, not a forecast. The volatility figures are illustrative inputs, not measurements of any pair.

## Step 3: Check That the Pool's Fees Beat LVR

Concentrating liquidity does not only multiply fees. It also multiplies what arbitrageurs take when the pool price lags the market.

**Loss-versus-rebalancing (LVR)** measures that loss. Milionis, Moallemi, Roughgarden and Zhang define the instantaneous rate as ℓ = (σ²P²/2) × |x′(P)|, where |x′(P)| is the pool's marginal liquidity at the current price, and show that for a constant-product (full-range) pool it equals σ²/8 of the pool's value per unit time ([arXiv 2208.06046](https://arxiv.org/abs/2208.06046)). Their base model assumes geometric Brownian motion, arbitrageurs who pay no trading or gas fees, and continuous monitoring.

Apply the same formula to a v3 range and, at the centre of the range, the LVR per dollar is **σ²/8 multiplied by the range's capital efficiency** (our derivation from the paper's formula and the v3 reserve curves). Fees per dollar are multiplied by the same factor, because both scale with the liquidity each dollar provides. So while the price is in range:

- **Narrowing the range does not change the ratio of fees to LVR.** It scales both.
- **If the pool's fees are below LVR at full range, every narrower range loses faster.** Concentration amplifies a bad pool as much as a good one.

The first check for any pool is therefore:

**Full-range-equivalent fee yield > σ²/8**

At 60% annual volatility, σ²/8 is 4.5% a year. At 30%, it is about 1.1%.

To estimate the full-range-equivalent fee yield, take the fees paid to LPs over a period, annualise them, and divide by the value a full-range position would have with the pool's current active liquidity L, which is 2 × L × √P in units of token1. Use fees net of any protocol fee: since Uniswap governance switched protocol fees on in December 2025, the LP share on affected v2 and v3 pools is lower than older backtests assume ([Uniswap, UNIfication](https://blog.uniswap.org/unification)).

In practice, arbitrageurs do pay fees and gas and act only between blocks, so realised LVR is usually below the base-model figure. That makes this a conservative test, not an exact one. The evidence is still sobering: one study of 17 Uniswap v3 pools from May to September 2021 found that LPs earned $199.3 million in fees and lost more than $260.1 million to impermanent loss, "leaving half (49.5 %) of liquidity providers with negative returns" ([Loesch et al., 2021](https://arxiv.org/abs/2111.09192)).

## Step 4: Add the Cost of Moving the Range

Every time the price leaves the range, an active strategy re-centres it. That costs:

- **Swap fees.** The out-of-range position is all one token; re-centring usually means swapping around half of it.
- **Price impact** on that swap.
- **Gas** for removing, swapping and adding liquidity, which matters most for small positions and on Ethereum mainnet.
- **MEV exposure.** A visible rebalance can be sandwiched unless it is sent privately with a price limit; see our [MEV protection](/services/defi-mev-protection) page.

Rebalances per year are roughly 365 divided by the expected days in range from Step 2. For the 60% volatility pair, counting only the swap fee on half the position through a 0.05% pool (0.025% of the position per rebalance):

| Range | Rebalances a year | Swap fees a year, as a share of the position |
|---|---|---|
| ±25% | about 6 | about 0.14% |
| ±10% | about 36 | about 0.9% |
| ±5% | about 144 | about 3.6% |
| ±1% | about 3,600 | about 90% |

Price impact, gas and MEV come on top. This is why very narrow ranges on volatile pairs are usually run by systems that rebalance without swapping (for example a base range plus a one-sided limit range), or only on stable and correlated pairs.

## Step 5: Put the Numbers Together

A simple model ties the four steps together. Let:

- **w** = the half-width of the range (0.05 for ±5%),
- **m** = the pool's full-range-equivalent fee yield minus σ²/8, a year (the margin from Step 3),
- **c** = the all-in cost of one rebalance, as a share of the position (Step 4),
- **σ²** = the annual variance.

Then, per year, the position earns about **(2 ÷ w) × m** while in range and pays about **(σ² ÷ w²) × c** to stay in range. Setting the derivative to zero gives a width where the extra fee share from narrowing stops covering the extra rebalancing:

**w\* ≈ c × σ² ÷ m**

Worked examples at 60% volatility (σ² = 0.36). These inputs are illustrative, not measurements of any pool:

| Fee margin m | Cost per rebalance c | Width w\* | Model result per year, before other costs |
|---|---|---|---|
| 0.50% | 0.10% | about ±7% | about 7% |
| 0.50% | 0.30% | about ±21% | about 2.5% |
| 0.25% | 0.10% | about ±14% | about 1.9% |

(We checked the formula against a numerical search over widths; they agree to within a fraction of a percentage point.)

What the model says, beyond the numbers:

- **Higher costs push the range wider.** Triple the cost per rebalance and the best width roughly triples.
- **A thinner fee margin pushes the range wider**, and the result shrinks fast.
- **If m is zero or negative, no width works.** The model's answer is not to provide liquidity in that pool on these terms, or to change the terms: a different fee tier, a venue with incentives, or a hedge.

What it leaves out: price trends and jumps, volatility that changes, just-in-time liquidity taking fees from resting positions, other LPs moving their ranges, incentives and emissions, protocol fees that change, and the gap between rebalancing instantly and rebalancing on a schedule. Rigorous treatments exist, for example Cartea, Drissi and Monga's optimal liquidity provision under predictable loss ([arXiv 2309.08431](https://arxiv.org/abs/2309.08431)). The point of the simple model is to make the trade-off visible, not to set a production range. For that, backtest candidate widths on the actual pool, net of every cost, against a hold benchmark and a rebalanced-portfolio benchmark.

## Step 6: Convert the Range to Valid Ticks

Prices in v3 live on ticks, where tick i corresponds to a price of 1.0001^i, and a position's bounds must be multiples of the pool's tick spacing: 1, 10, 60 and 200 for the 0.01%, 0.05%, 0.30% and 1% fee tiers. One spacing step is therefore about 0.1% on a 0.05% pool and about 2% on a 1% pool, which is also the narrowest range those pools allow.

Two details cause most mistakes:

- **Token order and decimals.** The pool price is token1 per token0, in raw units, where token0 is the token with the lower address. On Ethereum, USDC is token0 and WETH token1 in the USDC/WETH pools, so a USD price for ETH has to be inverted and adjusted for 6 and 18 decimals.
- **Rounding direction.** Round the lower tick down and the upper tick up, so snapping to the spacing widens the range rather than narrowing it.

```ts
// Convert a human price range to Uniswap v3 ticks.
// price = units of token1 per 1 unit of token0 (token0 is the token with the lower address).
const LOG_BASE = Math.log(1.0001);

export function priceToTick(price: number, decimals0: number, decimals1: number): number {
  const raw = price * 10 ** (decimals1 - decimals0); // price in the pool's raw units
  return Math.log(raw) / LOG_BASE;
}

export function rangeToTicks(
  lowerPrice: number,
  upperPrice: number,
  decimals0: number,
  decimals1: number,
  tickSpacing: number,
): { tickLower: number; tickUpper: number } {
  const a = priceToTick(lowerPrice, decimals0, decimals1);
  const b = priceToTick(upperPrice, decimals0, decimals1);
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  // Widen, never narrow: round the lower tick down and the upper tick up.
  return {
    tickLower: Math.floor(lo / tickSpacing) * tickSpacing,
    tickUpper: Math.ceil(hi / tickSpacing) * tickSpacing,
  };
}

// Example: a USDC/WETH 0.05% pool (tick spacing 10). USDC (6 decimals) is token0,
// WETH (18 decimals) is token1, so the pool price is WETH per USDC.
// A range of 2,700–3,300 USDC per WETH becomes 1/3,300–1/2,700 WETH per USDC.
const ticks = rangeToTicks(1 / 3300, 1 / 2700, 6, 18, 10);
console.log(ticks); // { tickLower: 195300, tickUpper: 197320 }
```

This runs as shown on Node 24. Floating-point maths is fine for choosing ticks; for amounts and liquidity, use the integer `sqrtPriceX96` arithmetic in Uniswap's SDK or contracts.

On **Uniswap v4**, the pool creator sets the tick spacing when the pool is initialised (the core library allows 1 to 32,767), and whether a pool uses dynamic fees is fixed at creation ([Uniswap v4 docs](https://developers.uniswap.org/docs/protocols/v4/concepts/poolmanager)). Read both from the pool rather than assuming v3's fee-tier table.

## Starting Points by Pair Type

These are where the method usually lands, not recommendations for any pool:

| Pair type | Volatility | What the steps usually show |
|---|---|---|
| Stablecoins and closely correlated pairs | Very low, with depeg risk | Narrow ranges can last; the main risk is a depeg moving the whole position into the weaker asset, so add monitoring and a pause |
| Major pairs (for example ETH/USDC) | Medium to high | The fee margin is thin in competitive pools; width depends heavily on rebalancing cost and the fee tier |
| Long-tail and new tokens | High, with jumps | Higher fee tiers, wider ranges; time in range is short and jumps break the model |
| Token launches | Undefined | A single-sided range is a distribution decision as much as a liquidity one; see [how to launch a token](/howto/how-to-launch-a-token) |

Our service page's [strategy patterns](/services/concentrated-liquidity-market-making#strategy-patterns-we-implement) table covers the systems behind each: wide passive ranges, base-plus-limit ranges, laddered liquidity, hedged LP and v4 hooks.

## Pre-Deployment Checklist

- Volatility estimated from recent data, with a stressed case.
- Full-range-equivalent fee yield measured net of protocol fees, and compared with σ²/8.
- All-in rebalancing cost measured: swap fee, price impact, gas, and MEV protection.
- Width chosen from a backtest on the actual pool, against hold and rebalanced benchmarks.
- Ticks computed with the right token order, decimals and rounding.
- Out-of-range behaviour decided: wait, re-centre, or switch to a one-sided range.
- Limits in the contracts: maximum rebalance frequency, price-deviation guard against manipulation, and a pause.
- Monitoring for time in range, fees, LVR estimate and inventory drift.

## Frequently Asked Questions

### What is the best price range for Uniswap v3?

There is no single best range. It depends on the pair's volatility, the pool's fees net of protocol fees, the cost of each rebalance and how actively the position is managed. Estimate the time in range from volatility, check that the pool's fees beat loss-versus-rebalancing, then pick the width where extra fee share stops covering extra rebalancing cost, and confirm it with a backtest.

### Is a narrower Uniswap v3 range always better?

No. A narrower range earns a larger share of fees while the price is inside it, but it also takes proportionally larger losses to arbitrage, leaves the range sooner and needs more rebalancing. If the pool's fees do not beat its LVR, a narrower range loses money faster.

### What happens when the price goes out of my Uniswap v3 range?

The position converts entirely into one of the two tokens, the one that has fallen in value relative to the other, and stops earning fees. It stays that way until the price comes back into the range or you remove the liquidity and open a new position.

### How long will my Uniswap v3 position stay in range?

Under a simple random-walk model, the expected time is roughly the half-width squared divided by the variance. For a pair with 60% annual volatility, a ±10% range lasts about 10 days on average and a ±5% range about 2.5 days. Trends and jumps usually make it shorter.

### How often should I rebalance a Uniswap v3 position?

Only when the expected gain from moving the range covers the full cost of moving it: swap fees, price impact, gas and MEV exposure. Rebalancing on a timer or on every exit can cost more than the fees earned, especially for narrow ranges on volatile pairs.

### Does a concentrated range reduce impermanent loss?

No. For the same price move, a concentrated position has larger divergence loss per dollar than a full-range position, because it provides more liquidity per dollar. Our [impermanent loss](/services/defi-impermanent-loss-deep-dive) guide covers the formula.

### Should I use full range or a concentrated range?

Full range needs no management and stays active at every price, but earns the smallest share of fees per dollar. A concentrated range earns more per dollar while in range, at the cost of monitoring, rebalancing and larger losses when the price moves. Passive holders and treasuries often prefer wide ranges; active strategies use narrow ones with automation.

### Is choosing a range different on Uniswap v4?

The maths of a range is the same, but v4 pools can use any tick spacing the creator sets and can have dynamic fees set by a hook. That changes the narrowest possible range and makes fee income depend on the hook's rules, so read both from the pool before choosing.

## Sources

- Uniswap, [Introducing Uniswap v3](https://blog.uniswap.org/uniswap-v3), 23 March 2021, and the [Uniswap v3 whitepaper](https://app.uniswap.org/whitepaper-v3.pdf).
- Uniswap docs, [Concentrated liquidity](https://developers.uniswap.org/docs/get-started/concepts/liquidity-providers/concentrated-liquidity) and [v4 PoolManager](https://developers.uniswap.org/docs/protocols/v4/concepts/poolmanager); v4-core [TickMath.sol](https://github.com/Uniswap/v4-core/blob/main/src/libraries/TickMath.sol) (MIN_TICK_SPACING, MAX_TICK_SPACING).
- Milionis, Moallemi, Roughgarden and Zhang, [Automated Market Making and Loss-Versus-Rebalancing](https://arxiv.org/abs/2208.06046).
- Cartea, Drissi and Monga, [Decentralised Finance and Automated Market Making: Predictable Loss and Optimal Liquidity Provision](https://arxiv.org/abs/2309.08431).
- Loesch et al., [Impermanent Loss in Uniswap v3](https://arxiv.org/abs/2111.09192), November 2021.
- Uniswap, [UNIfication proposal](https://blog.uniswap.org/unification), November 2025.

## Related Guides and Services

- [Concentrated liquidity market making](/services/concentrated-liquidity-market-making): range strategies, LP vaults, rebalancing keepers and v4 hooks we build
- [Impermanent loss deep dive](/services/defi-impermanent-loss-deep-dive): the divergence-loss formula and mitigation
- [MEV protection](/services/defi-mev-protection): keeping rebalances from being sandwiched
- [How to backtest concentrated liquidity strategies](/blogs/concentrated-liquidity-strategy-backtesting): testing a range strategy against hold and rebalancing benchmarks, with every cost
- [DeFi development company](/services/defi-development-company): AMMs, lending, yield and perpetuals
- [DeFi yield calculator](/calculators/defi-yield-calculator): quick yield estimates
- [How to launch a token](/howto/how-to-launch-a-token): launch liquidity and single-sided ranges

## Get Help Choosing and Automating Ranges

Tell us your pairs, venues and how the liquidity is meant to behave. We will backtest candidate widths on your pools net of every cost, and design the automated liquidity management around the result: the vault or position manager, the keeper, its limits and its monitoring. We build and audit the system; we do not trade it or promise returns.

**[Book a Free Strategy Call](/contact)** · [See our concentrated liquidity market making services](/services/concentrated-liquidity-market-making)

*This guide is general technical information, current to 11 December 2026. It is not investment advice. The numbers are illustrative outputs of simple models. Clickmasters Blockchain Technologies, building blockchain systems since 2022.*
