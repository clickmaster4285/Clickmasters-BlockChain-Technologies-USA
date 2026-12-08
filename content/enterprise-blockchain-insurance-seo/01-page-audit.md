# 01 — Page Audit

**Audited:** 8 December 2026, from source: the `data/services.ts` entry, the generic service template `app/service/[...slug]/page.tsx`, and the current insurance industry copy `content/blockchain-development-insurance-seo/11-page-content.md`. The live page was not fetched (no dev server used; see README).

## Before (current state)

| Item | State |
|---|---|
| Source | Legacy entry `slug: "enterprise-blockchain-insurance"` in `data/services.ts` (7857–7899 on 8 Dec 2026), rendered by the generic service template. Not a registered content page |
| Duplicate entries | One (`grep -c` → 1). No diff needed |
| Title | No override in `config/title-overrides-2026.ts`; entry title "Enterprise Blockchain for Insurance — Production Architecture for Parametric, Claims, and Reinsurance" |
| Meta description | No override; excerpt-derived from the first section |
| Canonical / robots | Self-canonical; indexable; in the services sitemap |
| Body | Three text sections (~700 words, pseudo-code style): parametric product architecture; multi-insurer fraud-detection consortium (hash sharing); reinsurance settlement with a Solidity function |
| FAQs | One: "Did B3i succeed?" |
| Sources | None |
| `internalLinks` (not rendered) | `/industries/blockchain-development-insurance/`, `/enterprise-blockchain-solutions/`, `/smart-contract-development/` |
| Page type | An architecture explainer for the insurance vertical, the same scope as the registered industry page |

## Claims and code in the legacy copy

| Legacy item | Problem | Position on `/industries/blockchain-development-insurance` |
|---|---|---|
| "Insurance blockchain is not theoretical — AXA, Lemonade, and Etherisc have deployed live parametric products" | **Misleading.** AXA fizzy closed in November 2019; Lemonade/Etherisc is a coalition pilot. The 3 December industry audit already flagged this sentence | Target table "Where Insurance Blockchain Runs Today, and What Closed" states each status with sources (AXA fizzy closed 2019; Lemonade Crypto Climate Coalition with Etherisc; B3i closed) |
| Parametric claims payment: "No claims adjuster needed / No documentation required / No waiting period", "USDC transferred … within minutes" | **Overclaims.** A parametric policy is still an insurance contract under state law (licensed insurer, filed form, claims handling, OFAC screening before payment) | Target H3 "Treating the smart contract as the policy", "Parametric products are insurance, not a workaround", OFAC FAQ |
| Implementation costs "$15,000–$25,000", "$30,000–$60,000", "$20,000–$40,000", legal "$25,000–$80,000", fraud network "$150,000–$300,000" | **Unmarked, unsourced prices** | Target has its own "Cost and Timeline Ranges" section |
| Fraud consortium: "SHA-256 hash of (claimant ID + incident date + incident location + approximate amount)"; "The hash reveals nothing about the claim unless you know the specific values used" | **Unsafe design.** These inputs are low-entropy and guessable, so a plain unsalted hash can be reversed by enumeration; and any change to "approximate amount" defeats the match. The privacy claim is wrong in practice | Target uses a **keyed** fingerprint of identifying facts (VIN, date and location of loss, claimant identifier) and states the registry's limits (source line 87) |
| Reinsurance: "Average settlement: 45-60 days after month end" | Unsourced statistic (flagged on 3 December) | Target describes the pattern without the figure |
| Solidity `calculateMonthlySettlement` returning claims minus premiums | Illustrative only: ignores ceding commission, treaty layers, limits and currency; `getCededClaims`/`getCededPremiums` undefined. Presenting it as "settlement code" overstates it | Target describes bordereaux and treaty-level records (H3 "Reinsurance accounts, bordereaux and settlement") |
| Oracle sources (NOAA, FlightAware, USGS) via Chainlink | Accurate as examples | Covered: target "Oracles and trigger data" |
| B3i FAQ (launched 2016, shut 2022, technology worked, adoption failed) | Accurate in substance (founders also included Aegon and Allianz) | Covered: target FAQ "What happened to B3i, and what does it teach?" and the failure-modes section |

No NDA, fixed-price, award, client-name or 24/7 claims.

## Topic coverage compared with the industry page

| Legacy section | Industry page coverage |
|---|---|
| Parametric architecture (issue → oracle → trigger → payout) | H3 "Parametric insurance smart contracts", "How a Parametric Payout Works, Step by Step", "Oracles and trigger data" |
| Fraud consortium | H3 "Fraud reduction with a shared duplicate-claim registry" (better design) |
| Reinsurance settlement | H3 "Reinsurance accounts, bordereaux and settlement"; "Tokenized insurance-linked securities and reinsurance collateral" |
| Permissioned (Fabric) choice | "Choosing a Platform: Permissioned, Public or No Ledger" |
| On-chain vs off-chain data | "Reference Architecture: What Goes On-Chain and What Stays Off-Chain"; "Why policyholder data stays off the ledger" |
| B3i | Status table, failure mode 1, FAQ |

Every topic is covered, with sources and a safer design. Legacy-only content is unmarked prices, the overclaiming parametric lines, an unsafe hash scheme and an illustrative function.

## Decision

Not distinct (file 05). 301 to `/industries/blockchain-development-insurance`. Remove the `data/services.ts` entry. Owner applies; nothing outside this folder edited.
