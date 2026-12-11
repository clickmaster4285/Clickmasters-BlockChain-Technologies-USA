# 06 — Fact Check

| Claim | Source | Status |
|---|---|---|
| "capital efficiency gains will max out at 4000x for LPs providing liquidity within a single 0.10% price range" | Uniswap blog, 23 Mar 2021 | Verified (service package 06; URL 200) |
| CE = 1/(1−(Pa/Pb)^¼); ±50/25/10/5/1% → 4.2/8.3/20.4/40.5/200.5x; 1.001 → 4,002 | Derived from v3 reserve formulas; recomputed in code/model.py.txt | Computed |
| Ticks are powers of 1.0001; spacing 1/10/60/200 for 0.01/0.05/0.30/1% tiers | v3 whitepaper; service package 06 | Verified |
| Out of range: one token only, no fees | Uniswap docs, concentrated liquidity | Verified (URL 200) |
| E[exit time] = a·b/σ² for driftless BM; table values (60%: 65 / 10.2 / 2.5 / 0.1 days; 30%: 260 / 41 / 10 / 0.41 days) | Standard result; computed; Monte Carlo 2.6 and 10.3 days | Computed |
| ℓ = (σ²P²/2)·|x*′(P)|; assumptions (GBM, no arb fees/gas, continuous) | Milionis et al., arXiv 2208.06046 (HTML v6 read) | Verified |
| Constant product LVR = σ²/8 of value | Same paper; service package 06 | Verified there |
| In-range LVR per dollar at range centre = σ²/8 × CE; fees per dollar scale by the same CE | Our derivation from the formula and v3 reserves | Derived; stated as ours |
| Bancor-commissioned study: $199.3M fees, >$260.1M IL, 49.5% negative | Loesch et al., arXiv 2111.09192 | Verified (service package 06; authors confirmed) |
| Protocol fees switched on Dec 2025 (UNIfication) | Uniswap blog; vote 93 | Verified (service package 06) |
| v4: pool creator sets tick spacing; library bounds 1 to 32,767; dynamic-fee capability fixed at creation | Uniswap v4 PoolManager and dynamic-fee docs; v4-core TickMath.sol | Verified (quotes read) |
| USDC token0 / WETH token1 on Ethereum; example ticks 195300 / 197320 | Address order; code run on Node 24 | Verified by running code |
| Width model w* ≈ cσ²/m and table | Computed; numeric search agrees (code/opt.py.txt) | Computed; inputs labelled illustrative |

Not used: liquidity-manager TVL figures (unverified secondary sources).
