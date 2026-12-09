# 02 — Competitor Research

**Queries checked (9 December 2026):** "blockchain grant management nonprofit milestone disbursement", "\"blockchain\" grant management software foundations grantmaking tranches smart contract audit trail", "blockchain for grantmakers foundations transparency funding tracking stablecoin grants 2025". No rank-tracking tool was connected; results come from web search result sets.

## Who ranks

| Result type | Examples | Typical quality (rubric in file 10) |
|---|---|---|
| Government and multilateral studies | MITRE "Assessing the Potential to Improve Grants Management Using Blockchain Technology" and its 2022 follow-up; US Treasury Fiscal Service FIT blog ("Another link in the chain", NSF proofs of concept); World Bank FundsChain pages and "Exploring Blockchain for Disbursement Traceability" report | ~50. Credible and dated, but research or product pages: no build guidance, no nonprofit accounting or Form 990 angle |
| Nonprofit sector content sites | fundsforngos.org articles ("how blockchain and fintech are changing the future of … grants", "blockchain for donor transparency in grant proposals") | ~30. Generic, repeated across topics, anecdotes without sources |
| Web3 agency and vendor guides | Chainscore Labs guides (grant disbursement tracking, transparent public grant ledger, municipal grants) | ~40. Architecture sketches (registry, vault, disbursement contracts) and tranche examples; no rules, no dates, sales-led |
| Web3 grant programs | Gitcoin "milestone-based funding", State of Web3 Grants report | ~35. About funding Web3 builders, a different intent (owned on this site by `/resources/blockchain-grant-funding`) |
| Academic | IGI Global chapter on tokenisation in grant management; Preprints.org manuscript on milestone release with vendor invoices | ~35. Proposals, not deployments |

## Gaps no competitor covers

1. **The grant rules as system requirements**, dated: 2 CFR 200 after the 2024 revision (advance timing, subrecipient monitoring, de minimis rate, Single Audit threshold, retention, closeout), FASB conditional vs restricted, Schedule I, private foundation expenditure responsibility, OFAC.
2. **The federal advance-payment catch:** pre-funding a whole award into an escrow contract conflicts with 2 CFR 200.305(b).
3. **Restricted funds as states** (conditional, restricted, spent, released) mapped to ASU 2016-14 and 2018-08.
4. **A safe tranche contract** with separate approver and releaser and a right of return, compiled.
5. **What stays off-chain** (agreements, invoices, beneficiary data) and why "public auditability" is the wrong goal.
6. **When not to use blockchain** for grants (one organization holding all records).
7. **Who does what** between engineers, grants staff, accountants, auditors and counsel.

## Positioning that follows

A page for grantmakers and grantees who already run grants in stages and report to several parties. It treats the rules as dated inputs owned by the client's counsel, auditors and accountants, and spends its depth on tranches, restricted funds, reporting and sanctions checks, with honest public examples (including a prototype that never made real payments).

## Sources

- https://www.mitre.org/news-insights/publication/assessing-potential-improve-grants-management-using-blockchain-technology (403 to fetch; listed from search results only, not cited on the page)
- https://fiscal.treasury.gov/financial-management-solutions/financial-innovation-transformation-fit/blog/another-link-in-the-chain
- https://ebizprd.worldbank.org/wfa/funds_chain.html
- https://documents1.worldbank.org/curated/en/717681616478065638/pdf/Exploring-Blockchain-for-Disbursement-Traceability-Outcome-Report.pdf
- https://www2.fundsforngos.org/articles-searching-grants-and-donors/how-blockchain-and-fintech-are-changing-the-future-of-juvenile-justice-grants/
- https://www.chainscorelabs.com/guides/blockchain-for-government-and-public-services/transparent-procurement/how-to-design-a-blockchain-solution-for-grant-disbursement-tracking
- https://gitcoin.co/mechanisms/milestone-based-funding
- https://igi-global.com/chapter/blockchain-tokenisation-in-grant-management/294031
- https://www.preprints.org/manuscript/202602.0508/v1
