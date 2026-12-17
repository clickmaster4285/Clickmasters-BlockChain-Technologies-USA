# 02 — SERP and Competitor Research (17 December 2026)

Method: Google-style web searches for the candidate keywords (via the search tool, US results), then the top practitioner and research pages read in full by fetch agents. No rank-tracking tool was available, so positions are not recorded; pages are listed by type.

## What ranks for "concentrated liquidity backtesting" / "Uniswap v3 backtest"

The SERP is split between **academic papers** and **tool documentation**. There is no practitioner guide that explains a full method.

| Source | Type | What it does well | What it omits |
|---|---|---|---|
| Urusov et al., *Backtesting Framework for CLMMs on Uniswap V3* (arXiv 2410.09983, 2024) | Academic | v3 liquidity maths; reward-level error "less than 1%" | Price series not swap replay; buy-and-hold benchmark only; no LVR; gas for placement/burn only; no out-of-sample test |
| Revert Finance backtester docs | Vendor docs | States its method honestly: hourly subgraph snapshots; accuracy depends on time in range | No gas, slippage, rebalancing cost, benchmark, IL vs LVR, protocol fees |
| Gamma active-strategy-framework (README, read via fork) | Open-source tool | Only source replaying the full swap history; clear Strategy interface | README: "gas fees are not taken into account"; no benchmarks; no LVR |
| Demeter (Zelos) docs | Open-source tool | Follows contract code; minute-level data from event logs | Gas, slippage and rebalancing cost undocumented; no benchmark, no LVR |
| Uniswap blog, *v3 returns more fees for passive LPs* (Jun 2022) | Protocol research | Fee returns by tier; says divergence loss must be considered jointly | Fee-only; compares with v2 fees, not hold; no gas, no LVR |
| Chaos Labs backtester guide | Vendor | — | URL returned 404 on 17 Dec 2026; not read |

## What ranks for "impermanent loss vs trading fees" / "loss versus rebalancing"

Mostly arXiv: Milionis et al. (LVR, 2208.06046), Alexander & Fritz (IL vs LVR I and II, 2410.00854 / 2502.04097), Loesch et al. (IL in v3, 2111.09192), plus generic explainers repeating the Bancor-commissioned "$199.3m fees vs $260.1m IL" figure without its period or sponsor.

## 2026 research reviewed

| Paper | Verified facts used |
|---|---|
| Urusov, Berezovskiy, Krestenko, Kornilov, *Liquidity provision in CLMMs: evidence from transactions data* (arXiv 2604.22069, 23 Apr 2026) | WETH/USD on Base, Uniswap/Aerodrome/PancakeSwap/SushiSwap, Sep 2024–Jul 2025; PnL from mint/burn/collect/swap; 5,155 of 32,816 LPs (15.7%) PnL > 0; "Transaction and relocation costs are not modeled separately" |
| Chionas, Kleitsikas, Leonardos, Sanchez-Betancourt, Ventre (arXiv 2608.19389, v1 19 Aug 2026, v2 13 Dec 2026) | Stochastic impulse control solved with RL; benchmarked against rule-based and model-based strategies; rebalancing costs among inputs. The brief's title "…a Reinforcement Learning Perspective" differs from the current arXiv title ("…via Reinforcement Learning"), so the article names the paper by authors and topic |
| Alberici, Papanicolaou, Schönleber, *Implied Impermanent Loss for Concentrated Liquidity* (SSRN 7380038; Central Bank of Brazil conference slides, 14 May 2026) | Option-implied IL; higher when liquidity is concentrated; higher IIL → LPs widen ranges; higher risk premium → re-centre. SSRN page returned 403; facts taken from the slides PDF (pdftotext) |
| Urusov et al., *Dynamic Liquidity Provision…* (arXiv 2505.15338, v2 30 Mar 2026) | Liquidity reconstructed from swaps; out-of-time evaluation after training |

## Gaps found (what no ranking page does)

1. **Gas plus rebalancing costs together.** Only swap fees are reliably modelled.
2. **LVR measured in a backtest.** No tool or guide computes it; IL-vs-LVR is absent or qualitative.
3. **A rebalancing benchmark.** Only buy-and-hold or v2 fees are used.
4. **Out-of-sample / overfitting tests.** None in tools; in-sample only in the 2024 framework paper.
5. **Data granularity justified.** Hourly snapshots vs minute bins vs swap replay is never compared.
6. **Protocol fees, JIT, v4 dynamic fees.** Absent everywhere, though protocol fees were live on all v2/v3 pools on 11 chains by July 2026.
7. **Net vs headline APR.** No page reconciles an interface APR with net P&L.

## How the article uses this

Each gap became a section or a worked number: two-benchmark decomposition (gaps 2–3, 7), cost model (1), snapshot vs 5-minute measurement on the same path (5), train/test regime experiment (4), protocol-fee line and v4 fee-per-swap note (6). Competitors are cited neutrally for their method (Revert, Demeter, Gamma), not criticised by name.
