# 01 — Page Audit: /case-studies/case-study-clinical-trial-blockchain

**Audited:** 4 December 2026

## 1. Current page (before)

| Item | Finding |
|---|---|
| Title | "Clinical Trial Data on Blockchain: Case Study \| Clickmasters" (title override in `config/title-overrides-2026.ts`) |
| Meta description | Study excerpt: "A CRO implemented Hyperledger Fabric for FDA 21 CFR Part 11 compliant audit trails, resolving critical FDA findings." (115 chars; "compliant" overstated, no numbers) |
| Length | About 230 words: client, problem, why the database failed, solution, a 5-row results table, cost and timeline |
| Structure | 5 short H2s; no explanation of what Part 11 actually requires; no FAQ |
| Image | Generated 4K cover and OG image already in place |
| Schema | No FAQPage (no FAQs in the source) |
| Sidebar fields | "Timeline: 26 weeks." rendered as plain text |
| Notice | "Illustrative case study … not verified client results" (kept pending written confirmation) |

## 2. Problems

1. No citations: Part 11 requirements are paraphrased loosely and "FDA 21 CFR Part 11 compliant" is asserted for the technology.
2. "No single party … can alter historical records without consensus from all three nodes" implies records can be altered with consensus; corrections should be new entries.
3. "Critical finding" is not an FDA Form 483 grading; wording needs care.
4. No internal links, no FAQs, no explanation of signatures, validation or what is on-chain (patient data question unanswered).

## 3. Decision

Rebuild as a content page: client and finding, Part 11 requirements with eCFR citations and the October 2024 FDA guidance, why the database log failed, the three-party ledger (on-chain/off-chain, signatures, validation), first-year results, an honest note on where the value came from, lessons, 6 FAQs, 3 diagrams.
