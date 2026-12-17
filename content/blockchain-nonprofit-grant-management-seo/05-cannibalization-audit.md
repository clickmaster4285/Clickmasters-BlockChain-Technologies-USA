# 05 — Cannibalization Audit

**Decision: distinct, keep the URL and write the full package. No redirect.**

Checked 9 December 2026: `data/industries.js`, `data/hire.js`, `data/comparisons.js`, `data/process.js`, `data/howtos.js`, `data/costs.ts`, `data/resources.js`, `data/services.ts`, all registered content pages (`scripts/content-pages/pages.mjs`), and `config/content-redirects.json`.

## Is there a twin?

| Candidate | Overlap | Verdict |
|---|---|---|
| `/industries/...nonprofit...` | Does not exist. `data/industries.js` has no nonprofit or charity entry (only passing mentions: a nonprofit energy-tools example, the Velocity Network Foundation, DAO LLC/DUNA nonprofit forms) | No industry twin; not a 301 candidate |
| `/hire/...`, `/process/...`, `/howto/...`, `/cost/...` | No nonprofit, charity or grant pages | None |
| `config/content-redirects.json` | No nonprofit or grant keys | None |
| `/comparison/blockchain-nonprofit-solutions` ("Blockchain for Nonprofits — Donation Transparency and Impact Verification"; override title "Blockchain for Nonprofit Transparency") | Owns the broad "blockchain for nonprofits" head term and donation tracking; its sample contract includes a disbursement function and its override description mentions "grant disbursement" | Different head keyword and intent (overview of donation transparency vs a grant management build). This page links to it as the overview and does not use "blockchain for nonprofits" as a head term |
| `/services/blockchain-nonprofit-donor-engagement` (later queue item; legacy entry live, package not yet written) | Same sector, different job | **Split kept explicit (below).** This page links to it from the key points and Related |
| `/resources/blockchain-grant-funding` | "Grant" keyword, but about Web3 ecosystem grants for builders (Arbitrum, Optimism, EF) | Different intent; linked once from "what this page is not" |
| `/industries/blockchain-development-government` | Public sector, federal grants context | Linked for agencies; this page does not target "blockchain for government" |
| `md/industry/09_talent_vending_research_storage.md` "Blockchain Development for Scientific Research Funding and Grant Management" (`/blockchain-research-funding-grants/`) | Research grants with milestone funding | Markdown draft only; no route exists. If it is ever published, research grants should link here for the grant mechanics or be scoped to research-specific needs (reproducibility, multi-institution data) |

## The split with the donor engagement page (reservation)

| Topic | Owner |
|---|---|
| Grantmaker and grantee operations: awards, tranche and milestone releases, approvals, right of return | **This page** |
| Restricted funds tracking from award to release (ASU 2016-14, ASU 2018-08 conditions) | **This page** |
| Reports to funders, Single Audit and Uniform Guidance records, Schedule I/F grant data, private foundation expenditure responsibility | **This page** |
| Audit trail, corrections, what goes on-chain vs off-chain for grants | **This page** |
| Sanctions screening of grantees and their wallets (international grants) | **This page** |
| Stablecoin payments *from* a grantmaker *to* a grantee | **This page** (as a payment rail) |
| Fundraising, donor journeys, retention, impact NFTs or badges | **Donor engagement page** |
| Donor-facing transparency and impact dashboards for individual donors | **Donor engagement page** |
| Accepting crypto donations; noncash contribution rules (Form 8283, qualified appraisal over $5,000), gift receipts | **Donor engagement page** (not mentioned on this page) |
| Donor privacy and donor data | **Donor engagement page** |

When the donor engagement package is written, its 05 file should list "blockchain grant management", "restricted funds tracking", "milestone-based grant payments" and "grant audit trail" as owned here and link back with one of those anchors.

## Keyword ownership

| Keyword | Owner |
|---|---|
| blockchain grant management, blockchain for nonprofit grant management, milestone/tranche grant payments, restricted funds tracking, grant audit trail, grant disbursement tracking, subrecipient monitoring records | **This page** |
| blockchain for nonprofits, donation transparency | `/comparison/blockchain-nonprofit-solutions` |
| nonprofit donor engagement, crypto donations, impact NFTs | `/services/blockchain-nonprofit-donor-engagement` |
| blockchain grants (Web3 funding) | `/resources/blockchain-grant-funding` |
| blockchain for government | `/industries/blockchain-development-government` |
| smart contract development / cost | Service and cost pages |

## Inbound links

Before: no live page links to `/services/blockchain-nonprofit-grant-management` except the `/services` listing card (the only reference is a legacy markdown draft, `md/services/02_final_batch.md`).

Recommended (not applied, to avoid editing other pages without review):

1. `/comparison/blockchain-nonprofit-solutions`: link "grant disbursement" (it is in its override description and sample contract) to this page with the anchor "blockchain grant management".
2. `/services/blockchain-nonprofit-donor-engagement`: when its package is written, link "grant management" here.
3. `/industries/blockchain-development-government`: if it mentions federal grants, link "grant tracking" here.

## Duplicate entries

`data/services.ts` has one `blockchain-nonprofit-grant-management` entry (checked). It is shadowed by the content page once registered; the file is not edited.
