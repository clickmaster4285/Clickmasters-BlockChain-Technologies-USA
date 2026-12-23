# Research report: Automated Liquidity Management for Concentrated Liquidity

Prepared 23 December 2026. This report covers:

- the site audit and cannibalization check;
- keyword evidence;
- the SERP and competitor review;
- the content gap and the angle chosen;
- how the technical content was verified;
- what this research could not establish.

## 1. Site audit and cannibalization

The three target service pages are:

- `/services/concentrated-liquidity-market-making`: a content page (`content/concentrated-liquidity-market-making-seo/`) that owns "concentrated liquidity market making". It covers, at summary level:
  - how concentrated liquidity works;
  - LVR and JIT liquidity;
  - a strategy patterns table;
  - a six-step "Rebalancing Loop";
  - vault design rules;
  - a failures table (KyberSwap, Gamma, Cetus, Cork, Bunni);
  - US regulation and monitoring.
- `/services/defi-impermanent-loss-deep-dive`: a legacy `data/services.ts` entry with the IL formula, tables and mitigation.
- `/services/defi-yield-strategy-optimization`: a legacy entry on multi-protocol allocation (routing, rebalancing between protocols, emergency withdrawal).

Existing posts close to this topic, and what each one keeps:

| Page | Keeps | How this post differs |
|---|---|---|
| /blogs/uniswap-v3-price-range | Choosing range width: capital efficiency, time in range, fees vs LVR, rebalance frequency by width, tick conversion | Linked for width; this post takes the width as an input and does not repeat the method |
| /blogs/concentrated-liquidity-strategy-backtesting | Evaluating strategies on history: metrics, data, rebalancing-cost modelling, Monte Carlo comparison, overfitting | Linked for evaluation; this post covers the live system, not the backtest |
| /services/concentrated-liquidity-market-making | Service overview, incident table, regulation | This post expands the six-step loop into an implementation and links back for incidents and regulation instead of repeating them |
| /services/defi-mev-protection | Private order flow and slippage design | Linked from the execution section |
| /blogs/cross-chain-yield-aggregator-architecture, /blogs/perpetual-dex-liquidation-engine, the MEV and liquidation posts | Other DeFi engineering topics | No overlap in intent |

No page on the site targets "automated liquidity management" or "automated liquidity manager". The price-range post mentions it once in its CTA, and `/services/defi-development-company` mentions "concentrated-liquidity managers" once.

No page explains any of the following:

- the decision policy (guards, hysteresis, cost gate);
- swap-to-ratio sizing with price impact;
- the integer math needed for calldata;
- on-chain keeper limits;
- ALM monitoring.

**Intent split:**

- the price-range post answers "what range should I choose?";
- the backtesting post answers "does this strategy make money?";
- this post answers "how do I build and run the system that manages the position?".

## 2. Keyword evidence

No volume tool was available and no GSC export was provided. The evidence below is presence-only autocomplete data plus Google Trends relative interest. **No volumes, difficulty or CPC figures are claimed.**

### Autocomplete: Google (US), YouTube and DuckDuckGo, 23 December 2026

| Candidate | Google | YouTube | DDG |
|---|---|---|---|
| automated liquidity management | Yes, plus "crypto", "alm", "aerodrome …", "mellow …" | — | — |
| automated liquidity manager | Yes, plus "management crypto", "management alm" | — | — |
| concentrated liquidity management | Yes | — | — |
| concentrated liquidity market making | Yes, plus "market maker", "automated market maker" | — | Generic only |
| concentrated liquidity strategy | Yes | Yes, plus "pool strategy" | — |
| concentrated liquidity pools | Yes, plus "calculator", "aerodrome …" | Yes, plus "pool strategy" | — |
| impermanent loss concentrated liquidity | "impermanent loss calculator concentrated liquidity", "implied impermanent loss for concentrated liquidity" | — | — |
| uniswap v3 position manager | Yes, plus "address", "nft position manager" | — | Generic Uniswap only |
| protocol owned liquidity | Yes, plus "pol" | — | "protocol-owned liquidity frameworks" |
| uniswap v3 lp strategy | — | Yes | Generic Uniswap only |
| concentrated liquidity rebalancing, uniswap v3 rebalance, uniswap v3 liquidity manager, concentrated liquidity vault, liquidity provider risk management, defi market making strategies, how concentrated liquidity works, uniswap v4 hooks rebalancing | None | None | None or generic |
| arrakis finance, gamma strategies, steer protocol (brands) | Yes, with many variants | Yes | Yes |

The brand rows show that people search for ALM providers by name. The article stays provider-neutral and names only Charm, whose open-source contracts it cites as a reference design.

### Google Trends (US, 5 years, relative 0–100 within each comparison)

- **Set 1:**
  - concentrated liquidity 4.9
  - automated liquidity management 0.1
  - concentrated liquidity management 0.1
  - protocol owned liquidity 0.0
  - uniswap v3 position manager 0.0
- **Set 2:**
  - liquidity pool 25.6
  - uniswap v3 18.0
  - impermanent loss 3.9
  - concentrated liquidity 1.9

A 0 or 0.1 means too little volume to register against the stronger terms. It is not proof of zero searches.

### Keyword decision

- **Primary: automated liquidity management.** It has the most Google autocomplete variants of any candidate (eight, four of them DeFi-specific). It is the industry's own name for the system the article describes, and no page on the site owns it. Measured volume is low, which this report states openly.
- **Secondary (8):**
  - concentrated liquidity management;
  - automated liquidity manager;
  - automated liquidity management crypto;
  - concentrated liquidity strategy;
  - concentrated liquidity pools;
  - Uniswap v3 position manager;
  - impermanent loss concentrated liquidity;
  - protocol owned liquidity.
- **Long-tail (7), written as FAQ and section questions:**
  - what is automated liquidity management in DeFi;
  - how often should a concentrated liquidity position be rebalanced;
  - how much should I swap when rebalancing a Uniswap v3 position;
  - can an automated liquidity manager prevent impermanent loss;
  - how do ALMs protect rebalances from MEV and price manipulation;
  - does Uniswap v4 change how liquidity managers work;
  - build or use an existing liquidity manager.

  None of the long-tail phrasings showed autocomplete demand. They are chosen for intent match, not measured volume.
- **Kept off this page:**
  - "concentrated liquidity market making", owned by the service page;
  - "uniswap v3 price range", owned by its post;
  - "backtest concentrated liquidity", owned by its post.

The brief's proposed title was "Concentrated Liquidity Management: How DeFi Protocols Optimize Capital Efficiency, Rebalancing, and LP Risk". It was not used as written:

- "concentrated liquidity management" shows less autocomplete demand than "automated liquidity management";
- "capital efficiency" is already covered by the price-range post and the service page;
- the title is far over the 60-character limit.

## 3. SERP and competitor review

Pages reviewed (fetched 23 December 2026; status rechecked the same day):

| URL | What it is | Observations | Gap |
|---|---|---|---|
| https://chain.link/article/concentrated-liquidity-market-makers | Chainlink education article (updated April 2026, about 1,400 words) | Explains CLMMs, ranges, capital efficiency and risks at an introductory level | No rebalancing engine, swap sizing, guards or keeper design |
| https://www.nadcab.com/blog/liquidity-rebalancing-in-dex | Agency blog on DEX liquidity rebalancing | Broad and promotional; many statistics without sources | No math, no execution safety, no on-chain limits |
| https://ilo0x.github.io/posts/concentrated-liquidity-framework/ | Personal framework post (about 850 words) | Strategy categories and a comparison table; the table's figures are internally inconsistent | No implementation detail |
| https://lynex.gitbook.io/lynex-docs/protocol-overview/automated-liquidity-management | Protocol docs page (about 400 words) | Describes the protocol's ALM partners | Promotional; no engineering |
| https://arxiv.org/abs/2505.15338 | Urusov et al., reset strategies with ML tuning (v2, 2026) | Academic results on historical pools | Research model, not an implementation guide |
| https://arxiv.org/abs/2309.08431 | Cartea, Drissi and Monga, optimal LP with rebalancing costs | Closed-form strategies | Same |

Three URLs found during research returned 404 on recheck and are not cited:

- docs.merkl.xyz ALM page;
- chainscorelabs.com managing-positions guide;
- dextools.io rebalance tutorial.

**Gap:** none of the reviewed pages covers:

- trigger policy with hysteresis and logged HOLD reasons;
- TWAP and oracle guards placed before triggers;
- swap-to-ratio sizing that accounts for the swap's own price impact;
- exact integer math for calldata;
- the vault's on-chain limits on the keeper;
- ALM-specific monitoring metrics.

**The article's structure is its own.** It follows the components of a working rebalancer (observer → policy → planner → executor → vault → monitor), not any competitor's outline.

## 4. Verification of the technical content

A reference engine was written for this article and is in `code/`:

- `clmath.mjs`: float and exact BigInt ports of Uniswap's TickMath and LiquidityAmounts.
- `planner.mjs`: swap-to-ratio, closed form and price-impact bisection.
- `policy.mjs`: the decision policy.
- `table.mjs`: the worked-example table.
- `KeeperBounds.sol`: the on-chain limits; compiles with solc 0.8.28.

`alm.test.mjs` has 14 tests, all passing on Node 24, covering:

- TickMath constants against the v3-core source;
- float drift against exact math, with measured bounds;
- a 300-case differential test of liquidity math;
- planner correctness with and without price impact, including a direction flip and a range above the price;
- minimum-output and price-limit bounds;
- six policy cases.

Contract behaviour cited in the article was read from source:

- Charm `AlphaStrategy.rebalance()`: the TWAP deviation check, the tick-extreme check, and the strategy passing a swap amount of 0;
- Charm `AlphaVault.rebalance()`: the base and limit orders;
- v3 pool events and actions;
- v4 `IPositionManager` and the `Actions` constants;
- v4 `PoolManager` events;
- v3 `Oracle.sol`: cardinality initialised to 1, and `OLD` reverts.

## 5. Limitations

- No search volumes. Search Console or a paid tool is needed to confirm demand.
- SERP positions were not recorded, because personalised results are unreliable. The competitor list reflects pages found for the target terms, not verified rankings.
- The worked example is model output for one hypothetical pool. It is labelled as such on the page and in the chart.
- The engine and contract are not audited and have not been run against a live pool or fork.
- ALM market news found during research was not used, because it was unverified and its dates conflicted (Mellow winding down its Autopilot ALM on Aerodrome/Velodrome).
