<!--
PAGE METADATA (for implementation — not visible copy)
Page type: service page (/services/defi-impermanent-loss-deep-dive). Research in 00-research-report.md; facts in 06-fact-check-and-evidence.md.
Primary keyword: impermanent loss. Secondary: impermanent loss formula, impermanent loss calculator, impermanent loss example, impermanent loss concentrated liquidity, loss-versus-rebalancing (LVR), how to reduce impermanent loss.
Not targeted (owned elsewhere): concentrated liquidity market making, LP vault development (/services/concentrated-liquidity-market-making); uniswap v3 price range (/blogs/uniswap-v3-price-range); backtesting LP strategies (/blogs/concentrated-liquidity-strategy-backtesting); automated liquidity management (/blogs/automated-liquidity-management-concentrated-liquidity).
Company claims: approved only ("since 2022", "1,000+ projects", client owns code, free strategy call). Independent audit recommended for contracts we write, priced by the audit firm. No price published (none exists on the site for this service).
All tables on this page were computed for this page; the script is code/il.cjs. Checked 31 December 2026.
-->

# Impermanent Loss: Formula, Examples and Loss Modelling for DeFi Teams

**Impermanent loss is the gap between the value of tokens held in a liquidity pool and the value of the same tokens simply held in a wallet. It appears whenever the two prices move apart, in either direction. This page gives the formula, checked tables for standard, weighted and concentrated pools, and the loss modelling we build for teams that design pools, run liquidity vaults or put treasury funds into a pool.**

**[Book a Free Strategy Call](/contact)** · [See what we build](#what-we-build)

- Building blockchain systems since 2022
- 1,000+ projects delivered
- You own the models, the code and the data

> - **Who this is for:** teams designing an AMM or fee model, token issuers funding their own liquidity, and builders of liquidity vaults.
> - **The short version:** the loss is known in advance for any price move. The open question is whether fees and incentives will cover it, and that needs a model built on your pool's real trading data.
> - **What to expect from us:** numbers you can check yourself, with every assumption written down.

---

## What Is Impermanent Loss?

An automated market maker (AMM) pool holds two tokens and lets traders swap between them. When the market price of one token rises, traders buy it from the pool until the pool's price matches the market. The pool ends up with less of the token that rose and more of the one that did not.

The liquidity provider (LP) therefore holds less of the winner than at the start. Impermanent loss measures that shortfall against a wallet that kept the original tokens.

Three points are often misread:

- **Direction does not matter.** A token that doubles and a token that halves produce the same loss.
- **It is a comparison, not a balance.** An LP can be up in dollars and still behind the wallet that held.
- **"Impermanent" means reversible, not small.** The gap closes only if the price ratio returns to where it started. Withdrawing at any other price makes it final.

## The Impermanent Loss Formula

For a standard pool with equal value in each token, the loss depends only on the price ratio *r*, the new price divided by the entry price:

**Impermanent loss = 2 × √r ÷ (1 + r) − 1**

Pools can also hold unequal weights, such as 80% in one token and 20% in the other. With weight *w* in the token whose price changes:

**Impermanent loss = r^w ÷ (w × r + 1 − w) − 1**

| Price change | 50/50 pool | 80/20 pool |
|---|---|---|
| ÷10 (down 90%) | −42.5% | −43.4% |
| ÷4 (down 75%) | −20.0% | −17.5% |
| ÷2 (down 50%) | −5.7% | −4.3% |
| ×1.25 | −0.6% | −0.4% |
| ×1.5 | −2.0% | −1.2% |
| ×2 | −5.7% | −3.3% |
| ×3 | −13.4% | −7.4% |
| ×5 | −25.5% | −13.7% |
| ×10 | −42.5% | −23.1% |

A heavier weight in the volatile token cuts the loss when its price rises, because the pool sells less of it. The cost is thinner trading depth for the same deposit, and the benefit fades when the price falls hard. Balancer's documentation describes the same [opportunity cost against holding](https://docs.balancer.fi/concepts/explore-available-balancer-pools/weighted-pool/impermanent-loss.html) for its weighted pools.

## A Worked Impermanent Loss Example

You deposit $10,000 into an ETH/USDC pool: $5,000 of ETH and $5,000 of USDC. ETH then doubles.

| | Value |
|---|---|
| Holding the tokens in a wallet | $15,000 |
| The same deposit in the pool | $14,142 |
| Gap | $858, or 5.7% of the wallet value |

The LP still gained $4,142. The loss is the $858 it gave up compared with holding. A common mistake is to apply the 5.7% to the $10,000 deposit, which gives $570 and understates the gap by a third.

If the position earns $20 a day in fees, it needs about 43 days of fees to cover the gap. This short function reproduces both numbers, and it handles weighted pools:

```javascript
// ratio  = new price / entry price of the first asset
// weight = share of the pool held in the first asset (0.5 for a standard pool)
function impermanentLoss(ratio, weight = 0.5) {
  const pool = Math.pow(ratio, weight);
  const hold = weight * ratio + (1 - weight);
  return pool / hold - 1;
}

// Days of fee income needed to cover the gap to simply holding.
function breakEvenDays(depositUsd, ratio, feesPerDayUsd, weight = 0.5) {
  const holdUsd = depositUsd * (weight * ratio + (1 - weight));
  const gapUsd = -impermanentLoss(ratio, weight) * holdUsd;
  return gapUsd / feesPerDayUsd;
}

impermanentLoss(2);            // -0.0572
impermanentLoss(2, 0.8);       // -0.0327
breakEvenDays(10000, 2, 20);   // 42.9
```

## Impermanent Loss in Concentrated Liquidity

Uniswap v3 and similar pools let an LP place funds inside a price range. The same deposit then earns more fees while the price stays in range, and it loses more when the price moves. Inside the range, the loss is a fixed multiple of the standard formula.

| Range around the entry price | Loss compared with a full-range pool |
|---|---|
| ÷4 to ×4 | 2.0 times |
| ÷2 to ×2 | 3.4 times |
| ÷1.5 to ×1.5 | 5.4 times |
| ÷1.25 to ×1.25 | 9.5 times |
| ÷1.1 to ×1.1 | about 21 times |

Fee income per dollar rises by the same multiple, so a range magnifies both sides of the trade. It does not improve the odds by itself.

Once the price leaves the range, the position [holds only one token and stops earning fees](https://developers.uniswap.org/concepts/protocol/concentrated-liquidity). Moving the range to follow the price then turns the loss into a real one. Our guides on [choosing a Uniswap v3 price range](/blogs/uniswap-v3-price-range) and [automated liquidity management](/blogs/automated-liquidity-management-concentrated-liquidity) cover those decisions.

## Stablecoin Pairs Are Low Risk, Not No Risk

Guides often say stablecoin pairs have no impermanent loss. While both tokens hold their peg, the loss is close to zero. The risk sits in the rare case where one of them does not.

Stable pools place almost all their liquidity in a narrow band around $1. If one token falls to $0.90, traders sell it into the pool until the pool holds almost nothing else. Our calculation for a position concentrated within 0.1% of $1:

| Position | Loss against holding, after a fall to $0.90 |
|---|---|
| Standard full-range pool | 0.14% |
| Tightly concentrated stable position | 5.2% |

The LP ends up holding nearly all of its deposit in the token that broke. The same applies to pairs that usually move together, such as ETH and a staked ETH token. A model for these pools needs a depeg scenario, not only the normal case.

## Impermanent Loss vs Loss-Versus-Rebalancing (LVR)

Impermanent loss looks only at the start and end prices. If a token rises 20% and falls back, the formula reports no loss, although the pool traded at stale prices both ways and arbitrage traders took the difference.

Loss-versus-rebalancing, or LVR, measures that cost along the whole path. It compares the pool with a portfolio that makes the same trades at market prices. In the [paper that defined it](https://arxiv.org/abs/2208.06046), the cost for a standard pool runs at one-eighth of the price variance per unit of time.

| Yearly volatility of the pair | LVR per year, standard pool |
|---|---|
| 40% | 2.0% of pool value |
| 60% | 4.5% |
| 80% | 8.0% |
| 100% | 12.5% |

The two measures have the same average and very different spreads. [Later work](https://arxiv.org/html/2502.04097v1) found that most price paths give a very small impermanent loss and a few give a very large one, while LVR builds up steadily. For design work, LVR is the better number: it tells you how much fee income a pool needs each day to stand still.

## Do Fees Cover the Loss?

Sometimes, and it must be measured for each pool.

- A study of 17 Uniswap v3 pools found $199.3 million in fees earned against $260.1 million of impermanent loss, leaving LPs [$60.8 million worse off than holding](https://arxiv.org/abs/2111.09192). It covers the first months of v3 in 2021 and is not a general rate.
- The LVR authors found that an LP who hedges the price risk keeps roughly fees minus LVR, and that their data matched that prediction.
- Fees reduce the damage from informed traders, but the same later work found they do little to change the average impermanent loss.

Advertised yield figures count fees and rewards and leave the loss out. We compare every position against two benchmarks: a wallet that held, and a portfolio that rebalanced at market prices.

## How Protocol Design Can Reduce LP Losses

No design removes the loss. Each one moves it, shrinks it, or pays LPs more for carrying it.

| Design choice | What it does | What to check |
|---|---|---|
| **Unequal weights** | Less of the rising token is sold | Thinner depth; little help on a sharp fall |
| **Dynamic fees** | Fees rise when volatility or one-sided flow rises | Uniswap v4 allows a fee set by a hook [per block or per swap](https://developers.uniswap.org/contracts/v4/concepts/dynamic-fees). High fees also push ordinary traders away |
| **Batch auctions** | Outside traders bid to rebalance the pool, and the pool keeps the surplus | [CoW AMM](https://cow.fi/cow-amm) runs this on Balancer. Its results are the vendor's own figures |
| **Auctioned pool management** | The right to set fees and trade first is sold, and LPs receive the proceeds | Proposed in the [am-AMM paper](https://arxiv.org/abs/2403.03367); it proves its result under stated assumptions |
| **Ranges and active management** | More fees per dollar inside the range | Larger loss per price move, plus the cost of each rebalance |
| **Hedging** | Removes price exposure with a short position | Leaves fees minus LVR, minus funding costs |

Research on fee design is moving quickly. A [2026 study of optimal dynamic fees](https://arxiv.org/html/2506.02869) finds two regimes: higher fees to deter arbitrage and lower fees to attract ordinary traders. An [agent-based study of a v3 pool](https://arxiv.org/abs/2606.23070) concludes that dynamic fees mostly pay LPs more for the loss and do not shrink the loss itself. That is the claim to test before promising LPs protection.

## What We Build {#what-we-build}

| Deliverable | For whom | What you receive |
|---|---|---|
| **Loss model for a pool design** | Teams designing an AMM or choosing weights and fees | Loss and fee estimates across price paths, with the code |
| **Treasury liquidity plan** | Token issuers placing their own funds in a pool | Expected and worst-case cost of each option, including depeg and sharp-fall cases |
| **Dynamic fee logic** | Teams building on Uniswap v4 or similar | A fee rule, a hook contract and tests against historical trades |
| **LP analytics** | Vaults and interfaces | Per-position results against hold and rebalancing benchmarks |
| **Calculator for your interface** | DEXs and vault front ends | A checked calculator for standard, weighted and range positions |
| **Review of an existing model** | Teams with their own numbers | A written check of the maths, the data and the assumptions |

Contracts and vaults that manage ranges are covered by our [concentrated liquidity market making](/services/concentrated-liquidity-market-making) service. Where we write contracts that hold funds, we recommend an independent audit by a separate firm. The audit firm prices that work.

## What an Impermanent Loss Model Should Include

Ask for these whether we build the model or someone else does.

1. **Real trade data** for the pool or a close match, not a single assumed volume.
2. **Price paths with jumps,** because constant-volatility paths understate the bad cases.
3. **Both benchmarks:** holding, and rebalancing at market prices.
4. **The fee split,** including any protocol fee taken before LPs are paid.
5. **Arbitrage timing,** since block time and fee level decide how much arbitrage gets through.
6. **Rebalancing costs:** gas, swap fees and price impact for every range move.
7. **Incentives valued at a discount,** because reward tokens are usually sold.
8. **A depeg or collapse scenario** for any pegged or correlated asset.
9. **Results as a range,** with the worst 5% of outcomes shown beside the average.
10. **A test on data the model was not fitted to.**

Our guide to [backtesting concentrated liquidity strategies](/blogs/concentrated-liquidity-strategy-backtesting) shows the method in detail.

## How a Project Runs

| Stage | What happens | You receive |
|---|---|---|
| **1. Scope** | You describe the pool, the pair, the funds and the decision you face | A fixed scope, price and schedule |
| **2. Data** | We pull trade and price history and agree the assumptions | A data summary and an assumptions list |
| **3. Model** | We build and test the model, then run the scenarios | Results with code you can rerun |
| **4. Decide** | We walk through the options and their costs | A written recommendation |
| **5. Build** | Optional: fee logic, analytics or a calculator | Tested code in your repository |

You can stop after stage 4. A full protocol budget, including audits, is set out in our [DeFi development cost](/cost/defi-development-cost) guide.

## When We Are Not the Right Fit

- **You want a promise that LPs will not lose money.** No model or design can give one.
- **You want trading or investment advice** for your own positions. We build tools and models, and we do not advise on what to buy.
- **You need a free calculator for one position.** Use the function above.
- **There is no trading data yet** and no similar pool. A model would be guesswork.

## Frequently Asked Questions About Impermanent Loss

### What is impermanent loss in simple terms?

It is what a liquidity provider gives up compared with holding the same tokens in a wallet. The pool sells the token that rises and buys the one that falls, so the provider holds less of the winner.

### How do you calculate impermanent loss?

For a standard pool, divide the new price by the entry price to get *r*. The loss is 2 × √r ÷ (1 + r) − 1. If the price doubles, the result is −5.7%, measured against the value of holding.

### Can impermanent loss be avoided?

Not while you provide liquidity to a pair whose prices move apart. It can be reduced with unequal weights or closely matched pairs, offset with fees, or hedged. Each of these has its own cost.

### Does impermanent loss go away if I wait?

Only if the price ratio returns to your entry level. If it settles somewhere else, the loss stays, and it becomes final when you withdraw.

### Is impermanent loss worse in Uniswap v3?

For the same price move, yes. A range of half to double the entry price carries 3.4 times the loss of a full-range position. Fee income rises by the same multiple while the price stays in range.

### Do stablecoin pools have impermanent loss?

Almost none while both tokens hold their peg. If one loses its peg, the pool fills with that token, and a concentrated position can lose about 5% against holding on a fall to $0.90.

### What is the difference between impermanent loss and LVR?

Impermanent loss compares start and end prices against holding. LVR measures what arbitrage traders take along the whole price path. Their averages match, but LVR builds up steadily and impermanent loss can reverse.

## Related Services and Guides

- [Concentrated liquidity market making](/services/concentrated-liquidity-market-making): range strategies and LP vaults.
- [How to choose a Uniswap v3 price range](/blogs/uniswap-v3-price-range): width, volatility and costs.
- [Backtesting concentrated liquidity strategies](/blogs/concentrated-liquidity-strategy-backtesting): fees, loss and LVR on real data.
- [Automated liquidity management](/blogs/automated-liquidity-management-concentrated-liquidity): when a rebalance pays.
- [DeFi development company](/services/defi-development-company): DEXs, lending and vaults.
- [DeFi yield aggregator case study](/case-studies/case-study-defi-yield-aggregator): an illustrative case of a vault bug caught before launch.

## Plan Your Loss Model

Tell us the pair, the pool type and the decision you need to make. On a free call we will tell you what a model can and cannot answer, and which data it needs.

**[Book a Free Strategy Call](/contact)**
