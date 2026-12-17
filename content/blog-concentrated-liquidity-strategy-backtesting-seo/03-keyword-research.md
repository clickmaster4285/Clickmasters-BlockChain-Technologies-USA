# 03 — Keyword Research (17 December 2026)

**Metrics: Not available.** Ubersuggest needs re-authorisation in claude.ai connector settings; no other keyword tool or Search Console export is connected. The local GSC exports (`content/gsc-keywords/`) contain no backtesting, LVR or LP-performance queries. No volume, KD, CPC or position is estimated. Choices below rest on SERP evidence only.

| Keyword | Volume / KD / CPC | Intent | SERP evidence | Use |
|---|---|---|---|---|
| **concentrated liquidity backtesting** | N/A | Informational / technical | Academic papers + tool docs, no practitioner guide | **Primary** (H1, title, intro) |
| how to backtest concentrated liquidity strategies | N/A | Informational | Same | H1 phrasing |
| uniswap v3 backtest / uniswap v3 LP strategy backtesting | N/A | Informational / tool-seeking | Revert, Demeter, Gamma, arXiv | Secondary (Q&A, data section) |
| loss versus rebalancing | N/A | Informational | arXiv (Milionis, Alexander & Fritz) | Secondary (IL/LVR section) |
| impermanent loss vs trading fees | N/A | Informational | Explainers, arXiv | Secondary; formula owned by IL service page |
| LP profitability calculation / net LP returns | N/A | Informational | Explainers | Secondary (worked example) |
| concentrated liquidity rebalancing strategy / costs | N/A | Informational / commercial | Vendor blogs | Secondary (rebalancing section) |
| liquidity provider performance metrics | N/A | Informational | Thin | Secondary (metrics table) |
| concentrated liquidity strategy optimization | N/A | Commercial investigation | Vendors | Supporting; service pages keep it |
| concentrated liquidity market making | N/A | Commercial | Our service page | **Do not target** (service owns) |
| uniswap v3 price range | N/A | Informational | Our blog | **Do not target** (/blogs/uniswap-v3-price-range owns) |
| impermanent loss formula | N/A | Informational | Our IL service page | **Do not target** |
| DeFi yield optimization | N/A | Commercial | Our yield service page | **Do not target** |

Long-tail questions (used as Q&A headings): how do you backtest a Uniswap v3 LP strategy; is LVR better than impermanent loss; how often should a concentrated liquidity position be rebalanced; can a backtest guarantee LP returns.

Semantic entities: feeGrowthInside, active liquidity, tick, sqrtPriceX96, Swap/Mint/Burn/Collect/SetFeeProtocol events, PoolManager, ModifyLiquidity, dynamic fees, hooks, protocol fee, hold benchmark, rebalancing benchmark, σ²/8, adverse selection, JIT liquidity, MEV, keeper, LP vault, Monte Carlo, out-of-sample, look-ahead bias.

Commercial investigation hooks: strategy engine, LP vault / position manager, rebalancing keeper, monitoring — routed to the three services.
