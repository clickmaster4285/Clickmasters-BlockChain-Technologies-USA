# Fact check and evidence

Checked 28 December 2026 against protocol source code, documentation and news reports.

| Claim in the article | Source | Status |
|---|---|---|
| Gamma oTokens are cash-settled European options, automatically exercised at expiry; ERC-20 per series | GammaProtocol README and contracts | Confirmed |
| Gamma ChainlinkPricer submits the first round after expiry; Oracle applies a locking period, then a dispute period; both set per pricer by the owner | contracts/core/Oracle.sol, contracts/pricers/ChainlinkPricer.sol | Confirmed. No duration quoted (not protocol constants) |
| Gamma supports spread/max-loss vaults and naked-margin vaults; liquidation only for naked margin | contracts/core/MarginCalculator.sol | Confirmed |
| Gamma has partial and full pauser roles | Opyn Gamma docs (roles: Owner, Full Pauser, Partial Pauser, Pricer, Disputer) | Confirmed |
| Lyra v1 priced every trade with on-chain Black-Scholes, vol surface base IV × skew, hedged on Synthetix and GMX | lyra-protocol: BlackScholes.sol, OptionMarketPricer, SNXPerpsV2PoolHedger, GMXFuturesPoolHedger | Confirmed |
| Lyra rebranded to Derive in August 2024 | insights.derive.xyz/derive/ (28 Aug 2024) | Confirmed |
| Derive V3 (Oct 2026): off-chain matching, settlement and risk proven with ZK proofs verified on Ethereum; Standard and Portfolio margin managers | docs.derive.xyz introduction and managers pages | Confirmed from docs; launch timing from secondary sources |
| Premia v3: concentrated-liquidity pools per series, European, spot oracle at maturity, exercise any time after maturity, RFQ quotes, margin layer fully collateralises base positions | docs.premia.blue | Confirmed |
| Premia v2 and Hegic v8888 were American-style pool options priced from volatility with a utilization adjustment; options as ERC-1155 (Premia) and ERC-721 (Hegic) | Premia v2 and Hegic v8888 source | Confirmed. No evidence either offered binary options |
| Panoptic: perpetual, streamia computed on-chain, no pricing oracle | panoptic.xyz research and docs | Confirmed |
| Panoptic paused its V2 markets; trading paused, withdrawals available | panoptic.xyz homepage, read 28 Dec 2026 | Confirmed (loss amounts not stated by Panoptic, not used) |
| Panoptic Aug 2025: ~$400k white-hat rescue; XOR-based position fingerprint allowed forged position lists | BlockSec analysis | Confirmed |
| Dopex became Stryke in 2024; CLAMM options on concentrated liquidity | Stryke docs; name in use by Apr 2024 | Confirmed (year only) |
| Ribbon merged into Aevo after a July 2023 governance vote | RGP-33 (18–25 Jul 2023) via DefiLlama governance, Blockworks | Confirmed |
| Aevo legacy Ribbon DOV vaults (Gamma-based) lost ~$2.7M in Dec 2025 after a 6 Dec oracle upgrade let anyone set prices for new assets | The Block, 14 Dec 2025 (headline and description read directly) | Confirmed from The Block; no final post-mortem found |
| Opyn v1 lost 371,260 USDC (Aug 2020) to a bug letting the same oTokens be exercised against several vaults | Opyn post-mortem as quoted by The Block (read directly) | Confirmed |
| Hypercall settlement: 30-minute window, ≥500 samples, top/bottom 5% trimmed, median of bucket means; no partial-window settlement | docs.hypercall.xyz settlement page | Confirmed |
| Chainlink: track updatedAt vs heartbeat; L2 sequencer uptime feed with grace period; round IDs not incremental across phases | docs.chain.link | Confirmed |
| Worked pricing numbers ($32.22, delta 0.23, $48.39, $59.51, $0.71) and settlement outcomes | code/options.mjs.txt, asserted in code/options.test.mjs.txt | 10/10 tests pass (Node.js 24.21.0); textbook case 10.4506/5.5735 and put-call parity reproduced |
| ExpiryPriceOracle behaviour | code/ExpiryPriceOracle.sol.txt, code/test-oracle.mjs.txt with MockFeed | Compiles with solc 0.8.28; 10/10 behaviour tests pass on Hardhat 2 in-process network (revert checks via staticCall). Not audited |

## Not used

- Hegic Dec 2026 key compromise (~$1.88M): third-party tracker only.
- Panoptic V2 pause amounts (Dec 2026): press only, unconfirmed by Panoptic.
- Any gas figures for on-chain Black-Scholes: no authoritative benchmark found.
- Market-size, TVL and volume statistics.

## Errors found and corrected on the options service page (`data/services.ts`)

1. "Implementing this in a smart contract is computationally prohibitive" → replaced with Lyra v1's on-chain Black-Scholes and where the real difficulty lies.
2. "Approach 2: Binary options (Premia, Hegic) … priced by utilization" → "Pool pricing adjusted for utilization (Hegic, Premia v2)", vanilla options; Premia v3 moved to concentrated liquidity.

No other live source repeated either claim (checked data/*, data/content-pages/*.json, config).

## Review, 28 December 2026 (second pass)

- The expiry oracle accepted a round whose previous round did not exist (timestamp 0), as can happen at the start of a feed phase. Reproduced, then refused with "no previous round". 11 of 11 tests pass.
- The article now says that the sketch can fail to set any price and needs a slow, timelocked route for that case.
- "Every recent design chose European" was wrong for Panoptic (perpetual). Reworded.
- Audit wording changed to "recommended".
