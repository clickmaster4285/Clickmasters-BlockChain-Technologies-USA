# 06 — Fact-Check and Evidence

**Checked:** 5 December 2026. All 23 external links in the post returned HTTP 200 on that date. All 24 internal links returned 200 on the local build.

## 1. External facts

| Claim in the post | Source | Status |
|---|---|---|
| CB Insights: 42% of 101 failed startups cited no market need | Fortune, 25 Sep 2014 | Verified; dated "2014" in copy |
| 94% of daily Ethereum-ecosystem transactions on L2s, 5 Dec 2026 | growthepie answer page | Verified on the day; dated in copy |
| Foundry v1.0 released February 2025 | Paradigm, 13 Feb 2025 | Verified |
| Hardhat 3 released August 2025 | Hardhat (hardhat.org), production-ready release 13 Aug 2025 | Verified; homepage linked in the tool table |
| OpenZeppelin removed `utils/escrow` in 5.0 | OpenZeppelin CHANGELOG, v5.0.0 (5 Oct 2023) | Verified |
| Checks-effects-interactions recommended | Solidity docs, security considerations | Verified |
| The Graph hosted service closed 12 June 2024 | The Graph blog | Verified |
| ERC-4337 live on Ethereum since March 2023 | EntryPoint contract deployed to Ethereum mainnet 1 March 2023, announced at ETHDenver | Verified; no link in copy (common knowledge, low risk) |
| EIP-7702 activated with Pectra, 7 May 2025 | Ethereum Foundation blog, 23 Apr 2025 | Verified |
| Sepolia is "the recommended default testnet for application development" | ethereum.org networks page | Verified (quoted exactly) |
| Goerli and Holesky deprecated; Hoodi for validators | ethereum.org networks page | Verified |
| OWASP Smart Contract Top 10 2026 begins with access control, business logic, price oracle manipulation | OWASP SCS | Verified |
| Safe: $35.25B secured across 61M accounts in Q1 2026 | Safe Foundation Q1 2026 report, 23 Apr 2026 | Verified; dated in copy |
| Etherscan API V2: one key, many EVM chains | Etherscan docs | Verified ("dozens" used, not an exact count) |
| Truffle and Ganache sunset Sep 2023, archived Dec 2023 | Consensys, 21 Sep 2023 | Verified |

## 2. Code

| Item | Check | Result |
|---|---|---|
| `SimpleEscrow` (as printed) | solc 0.8.28 with OpenZeppelin Contracts 5.6.1 | Compiles, no warnings |
| `testFuzz_releasePaysSellerExactly`, `test_strangerCannotRelease` | Hardhat 3 Solidity test runner with forge-std 1.17.0; `MockUSD` ERC-20 and `_fundedEscrow` helper defined in the test file | 2 passing; fuzz 256 runs |
| Printed code vs compiled file | Byte comparison | Identical |
| Safety framing | "Illustration only: not audited" in the code and footer | Present |

## 3. Clickmasters figures

All copied from live site pages; see file 05 §3 for the source of each. No figure was rounded or combined.

## 4. Company claims

Only "since 2014" and "more than 1,000 projects". No NDA, fixed-scope, retainer, or client-result claims. Checked on the rendered page: 0 matches for "NDA", "fixed-scope", "5,000 a month", "[CONFIRM]".

## 5. Wording decisions

- "Most new applications start on an L2" is framed as practice, supported by the dated growthepie figure, not as a rule.
- Indexer and RPC vendors are named as examples only, with no ranking.
- Oracle use is presented as optional; the escrow uses a human arbiter.
