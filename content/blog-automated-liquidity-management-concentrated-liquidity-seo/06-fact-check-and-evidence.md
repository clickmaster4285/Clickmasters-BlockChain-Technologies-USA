# Fact-check and evidence: Automated Liquidity Management

Checked 23 December 2026. Every factual claim on the page has a source below, or is the output of the article's own code in `code/`.

## Claims and sources

| Claim on the page | Source | Status |
|---|---|---|
| LVR: an LP's market risk can be separated out, leaving a loss to arbitrageurs that grows with volatility and concentration | Milionis, Moallemi, Roughgarden and Zhang, arXiv 2208.06046 (published 11 Aug 2022) | Verified (title, authors and date from the arXiv API) |
| Closed-form optimal range strategies that include rebalancing costs | Cartea, Drissi and Monga, arXiv 2309.08431 (15 Sep 2023) | Verified |
| Reset-style strategies with ML tuning, results on historical pools; revised 2026 | Urusov, Berezovskiy, Krestenko, Kornilov and Yanovich, arXiv 2505.15338 (v1 21 May 2025; v2 30 Mar 2026) | Verified; no performance figure quoted on the page |
| Charm's strategy reverts on `maxTwapDeviation`; it refuses ticks near MIN/MAX_TICK and quotes the code comment "price shouldn't be this extreme unless something was wrong with the pool" | AlphaStrategy.sol, lines 97–110 | Verified from source |
| Charm's vault places a base order and a single-sided limit order; `rebalance()` takes a swap amount, which the open-source strategy sets to 0 | AlphaVault.sol, lines 271–285; AlphaStrategy.sol, `vault.rebalance(0, 0, …)` | Verified from source |
| v3 pool actions `burn`, `collect`, `swap`, `increaseObservationCardinalityNext`; events `Swap`, `Mint`, `Burn`, `Collect` | IUniswapV3PoolActions.sol, IUniswapV3PoolEvents.sol | Verified from source |
| A v3 pool stores one observation by default; `observe()` reverts for windows older than the oldest observation | Oracle.sol `initialize` returns (1, 1); `require(…, 'OLD')` | Verified from source |
| The TWAP tick rounds toward negative infinity, as OracleLibrary.consult does | Uniswap v3-periphery OracleLibrary | Implemented in KeeperBounds.sol, which compiles |
| v4 PositionManager `modifyLiquidities`; actions `DECREASE_LIQUIDITY`, `BURN_POSITION`, `MINT_POSITION`, `SETTLE_PAIR` | v4-periphery IPositionManager.sol, Actions.sol | Verified from source |
| v4-core has no oracle library like v3's | v4-core `src/libraries` listing | Verified |
| v4 PoolManager emits `ModifyLiquidity(id, sender, tickLower, tickUpper, liquidityDelta, salt)` and `Swap` | v4-core IPoolManager.sol | Verified from source |
| TickMath bounds: ticks −887,272 to 887,272 | TickMath.sol | Verified; asserted in the tests |
| Float vs exact drift: about 2e-12 for \|tick\| ≤ 200,000; about 2e-10 near the limits. Liquidity math agrees to better than 1e-9 over 300 cases | `code/alm.test.mjs` (measured) | Own measurement; 14/14 tests pass |
| Planner leaves under 1e-6 idle with impact; the closed form leaves over 0.5% in the thin-pool test | `code/alm.test.mjs` | Own measurement |
| Worked-example table (13.82 / 33.18 / 48.59 / 50.97 ETH; 52.93% / 36.58% / 5.44% / 0.57% idle) | `code/table.mjs` output | Model output for a hypothetical pool, labelled on the page |
| KyberSwap Elastic loss in November 2023 came from rounding at a tick boundary | KyberSwap post-mortem, cited on /services/concentrated-liquidity-market-making | Consistent with the service page |
| Flashbots Protect keeps transactions out of the public mempool | docs.flashbots.net Flashbots Protect overview | Verified (page 200) |
| Chainlink Automation can call keeper functions | docs.chain.link/chainlink-automation | Verified (page 200) |

## Claims deliberately not made

- No APY, fee-capture, return or "outperformance" figures for any strategy or provider.
- No ranking of ALM providers and no provider criticism. Only Charm is named, as an open-source reference design.
- No gas figure per rebalance. The backtesting post's 775,000-gas assumption is not repeated.
- No claim that ClickMasters has built or operates any specific vault.
- No market news about ALM providers (unverified, with conflicting dates).
- No regulatory statements. The page links to the service page, which covers US regulation.

## Owner flags

1. The reference engine and contract are illustrative. They are not audited and have not run against a fork or live pool.
2. The page's CTA says we "do not promise returns". This matches the site-wide audit and claims positioning.
