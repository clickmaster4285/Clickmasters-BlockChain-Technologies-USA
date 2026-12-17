# 01 — Page Audit

**Audited:** 8 December 2026, from source: the two `data/services.ts` entries plus the generic service template `app/service/[...slug]/page.tsx`. The live page was not fetched for this package. The live title "Blockchain for Insurance Companies | Clickmasters" is taken from the 3 December audit (`content/blockchain-development-insurance-seo/05-cannibalization-audit.md` §1).

## Before (current state)

| Item | State |
|---|---|
| Source | Legacy entry `slug: "blockchain-insurance-solutions"` in `data/services.ts`, rendered by the generic service template. Not a registered content page |
| Duplicate entries | **Two identical entries**: lines 1968–2012 (renders, first match) and 3104–3148 (dead copy). A `diff` of the two blocks shows no difference |
| Title | No entry in `config/title-overrides-2026.ts`; derived from the entry title "Blockchain for Insurance Companies — Claims Automation and Fraud Prevention" |
| Meta description | No entry in `config/description-overrides.ts`; excerpt-derived from the first section ("Insurance blockchain applications range from parametric claims automation … to multi-carrier fraud detection networks.") |
| Canonical / robots | Self-canonical `/services/blockchain-insurance-solutions`; indexable; listed in the services sitemap (no redirect in `config/content-redirects.json`) |
| H1 | "Blockchain for Insurance Companies — Claims Automation and Fraud Prevention" |
| Body | Three sections: a one-sentence intro ("Parametric Insurance Smart Contracts"), a Solidity code block "Parametric Crop Insurance Contract", and a paragraph "Multi-Carrier Fraud Detection Network". Plus the template's generic deliverables / integrations / timeline / estimate blocks. Roughly 200 words of prose plus about 60 lines of code |
| FAQs | One: "Is blockchain insurance fraud detection compliant with CCPA and HIPAA?" |
| Sources | None |
| `internalLinks` (not rendered) | `/enterprise-blockchain-solutions/`, `/blockchain-development-finance/`, `/blockchain-parametric-insurance/` (old URL format; the last has no page anywhere on the site) |
| Nav | No nav item. Nav "Insurance" points to `/industries/blockchain-development-insurance` |

## Claims and code in the legacy copy

| Legacy item | Problem | Position on the industry page (`content/blockchain-development-insurance-seo/11-page-content.md`) |
|---|---|---|
| "Insurance fraud costs the US industry $80B+ annually" | Outdated and unsourced. $80B is the Coalition Against Insurance Fraud's 1995 estimate; its 2022 study (Colorado State University for the Coalition) put the figure at $308.6B across all lines ([Coalition report, Aug 2022](https://insurancefraud.org/wp-content/uploads/The-Impact-of-Insurance-Fraud-on-the-U.S.-Economy-Report-2022-8.26.2022.pdf)). That newer figure is itself disputed ([Rutgers Center for Risk and Responsibility, Nov 2024](https://crr.rutgers.edu/wp-content/uploads/sites/22/Misinformation-About-Insurance-Fraud-11-2024.pdf)) | Not used. The industry page sizes the problem with a sourced NAIC loss-adjustment-expense figure (~35) instead |
| FAQ: "With proper design: yes … The hash is not PII under CCPA or HIPAA because it is non-reversible" | **Wrong.** (1) "Compliant" as a software property breaks the owner's rules. (2) Plain hashes of small-value inputs (SSN, date of birth, policy number) can be reversed by trying every value. (3) HIPAA allows a re-identification code only if it "is not derived from or related to information about the individual" ([45 CFR 164.514(c)(1)](https://www.law.cornell.edu/cfr/text/45/164.514)); a hash of an identifier is derived from it. (4) CCPA treats pseudonymized data as personal information (Cal. Civ. Code §1798.140; **verify**, leginfo returned 403) | "Why policyholder data stays off the ledger" (~126): keyed fingerprints whose key stays with the record holder, and the warning that plain hashes of small values can be reversed |
| "Sharing a hash is legally equivalent to sharing a risk score" | Unsourced legal conclusion | Not used |
| "No PII on the blockchain" | Contradicted by its own design (hashed IDs are still personal data) | Same H3 (~126) |
| "ACORD … has a blockchain working group standardizing insurance data formats for shared ledger use" | Present tense, unsourced; not checked for current status (**verify** if reused) | Industry page mentions ACORD data standards only where they apply (~91) |
| Code: `ParametricCropInsurance` | Not production-safe and not labelled illustrative: reads one `latestRoundData()` value instead of a season aggregate; no staleness or round check; `yieldOracle` declared and never used; `onlyUnderwriter` and `getCurrentSeason()` undefined, so it does not compile; coverage is pulled from the underwriter, premium is "not shown"; plain `transfer` without return-value check; anyone can call `triggerPayout` on any single low reading; no fallback source, dispute window or sanctions screen | Mechanism, oracle failure modes and payout steps are covered in prose with sources: "Parametric insurance smart contracts" (~73), "How a Parametric Payout Works, Step by Step" (~101), "Oracles and trigger data" (~130). Crop-specific index insurance is owned by `/industries/blockchain-development-agriculture` ("Index-based crop and weather insurance" ~106, FAQ ~293) |
| "Hyperledger Fabric consortium. Each carrier runs a node" | Platform named without a decision basis | "Choosing a Platform: Permissioned, Public or No Ledger" (~134) |
| Template "Build 3-8 weeks" style blocks | Contradict the industry page's cost/timeline ranges | "Cost and Timeline Ranges" (~194) |

No NDA, fixed-price, award or client-name claims on the legacy page.

## Topic coverage compared with the industry page

| Legacy topic | Where it is already covered |
|---|---|
| Head term "blockchain for insurance companies / insurance solutions" | `/industries/blockchain-development-insurance` H1 and title |
| Parametric claims automation | Industry page ~73, ~101, ~130, ~152, FAQs ~266–276 |
| Parametric crop contract | `/industries/blockchain-development-agriculture` ~106, ~293 (vertical owner); parametric architecture also on legacy `/services/enterprise-blockchain-insurance` ("Parametric Insurance Smart Contract Architecture") |
| Multi-carrier fraud network | Industry page ~85 (with the limits: duplicates only, not staged accidents; Verisk ClaimSearch already exists) and FAQ ~278; architecture also on `/services/enterprise-blockchain-insurance` ("Claims Fraud Detection Architecture") and the fraud FAQ on `/services/blockchain-insurance-claims-processing` |
| Privacy of hashed identifiers | Industry page ~126, correct where the legacy FAQ is wrong |

Every topic is covered elsewhere, more accurately and with sources. Legacy-only content is one non-compiling code sample, one outdated figure and one wrong legal FAQ.

## Decision

Not distinct (file 05). 301 to `/industries/blockchain-development-insurance`. Remove both `data/services.ts` entries. Owner applies; nothing outside this folder edited.
