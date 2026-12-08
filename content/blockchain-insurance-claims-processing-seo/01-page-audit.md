# 01 — Page Audit

**Audited:** 8 December 2026, from source: the `data/services.ts` entry plus the generic service template `app/service/[...slug]/page.tsx`. The live page was not fetched for this package (the local dev server was not used). Line numbers are from the committed working copy.

## Before (current state)

| Item | State |
|---|---|
| Source | Legacy entry `slug: "blockchain-insurance-claims-processing"` in `data/services.ts`, rendered by the generic service template. Not a registered content page |
| Duplicate entries | **One entry only**: lines 2652–2689 (`grep -c` returns 1) |
| Title | No entry in `config/title-overrides-2026.ts`; derived from the entry title "Blockchain for Insurance Claims Processing — Automated Subrogation and Fraud Detection" |
| Meta description | No entry in `config/description-overrides.ts`; excerpt-derived from the first section |
| Canonical / robots | Self-canonical; indexable; in the services sitemap (no key in `config/content-redirects.json`) |
| H1 | Same as the entry title |
| Body | One sentence ("Property and casualty insurance claims involve subrogation …, fraud detection, and multi-party settlement coordination — all blockchain-addressable problems.") and a ~60-line Solidity block "InsuranceSubrogationPool Contract". Plus the template's generic deliverables / timeline / estimate blocks. About 35 words of prose |
| FAQs | One: "Can blockchain fraud detection prevent insurance fraud?" (accurate: duplicates only, not staged accidents, inflated estimates or false injury claims) |
| Sources | None |
| `internalLinks` (not rendered) | `/industries/blockchain-development-insurance/`, `/enterprise-blockchain-solutions/`, `/smart-contract-development/` |
| Nav | No nav item. Nav "Insurance" points to `/industries/blockchain-development-insurance` |
| Title vs body | Title promises "Fraud Detection"; the body has no fraud section, only the one FAQ |

## Claims and code in the legacy copy

| Legacy item | Problem | Position on `/industries/blockchain-development-insurance` (`content/blockchain-development-insurance-seo/11-page-content.md`) |
|---|---|---|
| "subrogation …, fraud detection, and multi-party settlement coordination — all blockchain-addressable problems" | Overclaim; the industry page's own fraud section says a ledger only catches duplicates | "Fraud reduction with a shared duplicate-claim registry" (~85); "Three Failure Modes" (~55) |
| Fraud FAQ | Accurate | Same limits on the industry page (~85) and its FAQ "Can blockchain stop insurance fraud?" (~278) |
| Code: `InsuranceSubrogationPool` | See below | Subrogation is covered in prose with a sourced production example: "Subrogation between carriers" (~81–83; State Farm and USAA, January 2021) |

No NDA, fixed-price, award, client-name, 24/7, uptime or unsourced statistic claims on the legacy page.

### Code problems

1. **Does not compile as shown:** `onlyAuthorizedInsurer` and the `IERC20` import are not defined. Not labelled illustrative.
2. **One carrier can take another carrier's money.** `recordSubrogationRecovery` is called by the primary insurer alone and pulls any `recoveryAmount` from any `faultPartyInsurer` address that has approved the contract. The at-fault carrier never agrees to the amount or to being named. In a real network both carriers record the demand and the agreed amount (industry page ~83).
3. **Claims can be overwritten.** `filePrimaryPayout` does not check whether `claimId` already exists, so a second call resets the claim, including a settled one.
4. **Unused states.** `NEGOTIATING` and `ARBITRATION` are never set; there is no dispute path, although inter-company subrogation disputes are normally settled through an existing arbitration process.
5. **Personal and payment data on the ledger.** The claimant's address and payout amount are written on-chain per claim. This conflicts with the industry page's "Why policyholder data stays off the ledger" (~126), and paying claimants in USDC from the contract raises the OFAC and stablecoin questions the industry page answers in its FAQs (~286, ~290).
6. **Per-claim token transfers vs netting.** The production pattern the industry page cites nets settlements between carriers; this contract moves stablecoins claim by claim.
7. Plain `transferFrom` without `SafeERC20`; no events for disputes; no access control on which carriers may join.

## Topic coverage on the industry page

| Legacy topic | Where it is covered |
|---|---|
| Head term "blockchain insurance claims processing" | Industry H1 "Blockchain Development for Insurance: Parametric, Claims and Fraud"; H3 "Claims processing automation and claims data exchange" (~77); FAQ "Can a smart contract pay claims automatically?" (~282) |
| Subrogation | H3 "Subrogation between carriers" (~81–83), with the State Farm/USAA source; platform choice for subrogation networks (~138, FAQ ~264); pilot cost range "one workflow, such as subrogation" (~202) |
| Fraud / duplicate claims | ~85 and FAQ ~278 |
| Data on the ledger | ~126 |

Every accurate idea is already on the industry page, sourced. Legacy-only content is one sentence of overclaim and a contract that does not compile and would let one carrier pull funds from another.

## Decision

Not distinct (file 05). 301 to `/industries/blockchain-development-insurance`. Remove the `data/services.ts` entry. Owner applies; nothing outside this folder edited.
