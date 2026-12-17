# 06 — Fact Check and Evidence

V = verified in the primary source (read 17 Dec 2026); C = computed by code/backtest.py.txt; S = secondary.

| Claim | Source | Status |
|---|---|---|
| 5,155 of 32,816 LPs (15.7%) PnL > 0; WETH/USD on Base; Uniswap, Aerodrome, PancakeSwap, SushiSwap; Sep 2024–Jul 2025; PnL from mint/burn/collect/swap; transaction and relocation costs not modelled separately | arXiv 2604.22069 (abs + HTML, Table 4, Sec. 4.1, Sec. 5) | V |
| LP P&L = rebalancing P&L − LVR + fees; LVR/V = σ²/8 for constant product; IL and LVR equal risk-neutral expectation, LVR "does not contain market risk"; model assumes away gas | arXiv 2208.06046 (v6 HTML; decomposition from Sec. 4 via extraction) | V (decomposition also verified numerically: identity closes to $0.0 in the model) |
| IL and LVR same expectation under Brownian motion, different distributions | arXiv 2410.00854 abstract | V |
| RL paper: impulse control + RL, benchmarked against rule-based and model-based strategies | arXiv 2608.19389 abstract | V (body not read) |
| Implied IL higher when liquidity concentrated; higher IIL → wider ranges | Alberici, Papanicolaou, Schönleber slides, 14 May 2026 (pdftotext) | V (SSRN page 403) |
| 2505.15338: liquidity reconstructed from swaps; out-of-time evaluation | arXiv abstract v2 (30 Mar 2026) | V |
| v3 0.05% tier: LP 0.0375%, protocol 0.0125% | developers.uniswap.org protocol fee configuration | V |
| Protocol fees live across all v2 and v3 pools on 11 chains (7 Jul 2026) | gov.uniswap.org temp check v4 fees | V (service package 06) |
| Uncollected fees = Δ feeGrowthInside × liquidity ÷ 2^128 | Uniswap v4 calculate-lp-fees guide (code), v3 Position library | V |
| v3 Swap event includes sqrtPriceX96, liquidity, tick; SetFeeProtocol event; v4 Swap carries fee; ModifyLiquidity | v3-core IUniswapV3PoolEvents, v4-core IPoolManager | V from contract interfaces (known), not re-fetched |
| Revert backtester uses hourly subgraph snapshots; accuracy depends on time in range | docs.revert.finance | V |
| Gamma framework replays full swap history | active-strategy-framework README (fork) | V |
| Demeter uses minute-level data from event logs | zelos-demeter.readthedocs.io | V |
| CE ±10% 20.4x, ±30% 7.0x; σ²/8 = 4.5% at 60%; gas $11.63 / $116.25 | code | C |
| Worked example, Monte Carlo, stress, sampling and overfitting tables | code/backtest.py.txt → code/output.txt | C (illustrative) |

Assumptions labelled illustrative in the article: fee yield 9.6% gross, 25% protocol share, σ 60%, 775k gas per rebalance, 0.05% fee + 0.03% impact on the swap, 1-hour wait before re-centring, fees not reinvested, position too small to move the pool.

Not claimed: any ClickMasters client result, any real pool's APR, any guarantee.
