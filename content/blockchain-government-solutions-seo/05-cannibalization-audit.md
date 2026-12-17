# 05 — Cannibalization Audit

**Checked:** 8 December 2026 by repo grep (no live crawl) over `app`, `components`, `lib`, `config`, `data` (generated `data/content-pages/*.json` noted separately), `middleware.ts`, `content/gsc-keywords` and all 94 source markdown files registered in `scripts/content-pages/pages.mjs` (including `source:` values on the following line), for `/services/blockchain-government-solutions` followed by `"`, `'`, `)`, `#`, `?` or line end; then a broader grep for the bare slug. Compared against `content/blockchain-development-government-seo/11-page-content.md` (current copy, registered at `/industries/blockchain-development-government`).

## 1. Decision: not distinct. 301 to the government industry page

1. **Same buyer, sub-intent already owned.** The legacy page targets "blockchain for government procurement". The industry page names procurement offices as its audience and covers procurement with an H3, a seven-step flow, a problem-table row, a procurement-law section and a FAQ. A procurement buyer landing on the industry page gets more than the legacy page offers.
2. **No distinct queries to own.** No GSC keyword file mentions procurement, government or this URL (`content/gsc-keywords`).
3. **The industry page's own link to it is a promise the page cannot keep.** The industry page says the service page "covers this in more detail" (~90). It covers it in less detail (about 330 words, no flow, no sources) and with errors (file 01).
4. **Legacy-only content is not worth keeping.** A CPARS-on-ledger idea that would disclose restricted past-performance information, a mis-cited FAR 32.904, cloud-authorization claims that are wrong or unverified (Fabric "FedRAMP authorized", Azure Blockchain Service retired 2021), unsourced numbers and an unsourced deployment FAQ.
5. **Duplicate definition.** The slug is defined twice in `data/services.ts`; the dead copy must go regardless.
6. **Precedent.** `/services/blockchain-development-government` was 301'd to the same target today (`config/content-redirects.json` line 50). Its package left this URL "not decided here" (`content/blockchain-development-government-service-seo/05-cannibalization-audit.md` §1 note).

**Why not keep it as a distinct procurement page.** A defensible procurement page would need a full rewrite (law, flow, sources), and every section of that rewrite already exists on the industry page. Two pages on "government procurement blockchain" would split one intent. If GSC later shows a real procurement-only cluster (for example "e-procurement audit trail" queries from GovTech vendors), build a new URL from a full package, not this slug; see README "If revisited".

**Decision:** 301 `/services/blockchain-government-solutions` → `/industries/blockchain-development-government`.

## 2. Related pages

| Page | Overlap | Resolution |
|---|---|---|
| `/industries/blockchain-development-government` (registered; nav "Government") | Total on intent | **Redirect target.** Links to this URL twice (§3 rows 1–2): edit the sentence and remove the related item |
| `/services/blockchain-development-government` | Same intent | Already 301 → industry page (`config/content-redirects.json` line 50) |
| `/comparison/blockchain-government-solutions` | Same slug under `/comparison/`; general use-cases list | **Different URL; not affected.** Its title/description overrides stay. Do not let a find-and-replace on `blockchain-government-solutions` touch it |
| `/case-studies/case-study-blockchain-government-procurement` | Illustrative procurement scenario | Keep; linked from the industry page; does not link here |
| `/services/enterprise-blockchain-solutions` (registered content page) | Government subsection | Links here (§3 row 3); repoint |
| `/services/blockchain-political-campaign-finance` (legacy) | Low | Unrendered `internalLinks` only (§3 row 7) |

## 3. Inbound links to `/services/blockchain-government-solutions`

Rendered sources (exact strings for find-and-replace):

| # | Source | Line | Current (verbatim) | Replacement |
|---|---|---|---|---|
| 1 | `content/blockchain-development-government-seo/11-page-content.md` (the target page) | 90 | `Our [government procurement blockchain service](/services/blockchain-government-solutions) covers this in more detail, and our [illustrative procurement case study]` | `The step-by-step flow below shows how this works, and our [illustrative procurement case study]` (self-link on the target: drop the link, keep the case-study link) |
| 2 | same file (target page) | 253 | `- [Government procurement blockchain](/services/blockchain-government-solutions) for procurement audit trails.` | **Remove the item** (whole line) |
| 3 | `content/enterprise-blockchain-solutions-seo/05-new-enterprise-blockchain-content.md` (renders at `/services/enterprise-blockchain-solutions`) | 287 | `See [blockchain for government procurement](/services/blockchain-government-solutions).` | `See [blockchain for government](/industries/blockchain-development-government).` (matches the sibling "See [blockchain for real estate](/industries/blockchain-development-real-estate)." two subsections up; the page does not yet link the government industry page) |
| 4 | `data/content-pages/blockchain-development-government.json`, `data/content-pages/enterprise-blockchain-solutions.json` | generated | same links | `node scripts/content-pages/build.mjs` after rows 1–3 |

Unrendered fallback copy (industry page renders from the content page, so `data/industries.js` is not shown for this slug; keep in sync if the owner maintains it):

| # | Source | Line | Current (verbatim) | Replacement |
|---|---|---|---|---|
| 5 | `data/industries.js` | 7762 | `Our [government procurement blockchain service](/services/blockchain-government-solutions) covers this in more detail, and our [illustrative procurement case study]` | `The step-by-step flow below shows how this works, and our [illustrative procurement case study]` |
| 6 | `data/industries.js` | 8049 | `          "[Government procurement blockchain](/services/blockchain-government-solutions) for procurement audit trails.",` | Remove the item (whole line) |

Old-format, not rendered:

| # | Source | Line | Form | Action |
|---|---|---|---|---|
| 7 | `data/services.ts` `blockchain-political-campaign-finance` `internalLinks` | 2904 | `"/blockchain-government-solutions/",` | Optional: `"/industries/blockchain-development-government",` |
| 8 | `data/services.ts` `blockchain-development-company-tallahassee` `internalLinks` | 5201 | same | Optional, same |
| 9 | `data/services.ts` `blockchain-development-company-columbia-sc` `internalLinks` | 5851 | same | Optional, same |
| 10 | `data/services.ts` duplicate entry | 3050–3111 | dead copy | **Delete** |
| 11 | `/services` listing and related cards (`lib/related-links.ts` over `data/services.ts`) | generated | card | Disappear when the first entry (2019–2080) is removed |

Not referenced in: `config/title-overrides-2026.ts` or `config/description-overrides.ts` (only `/comparison/blockchain-government-solutions`, lines 100 and 461), `config/content-redirects.json`, `middleware.ts`, `app`, `components`, `lib`, `content/gsc-keywords`, or any other registered source markdown.

Not rendered (note only): `md/` drafts (`comparison/01_…` 148; `faq_hubs/04_…` 101; `industry/03_…` 5; `locations/03_…` 251, 269; `04_…` 83, 101, 307, 361, 379; `05_…` 107, 123, 139, 253, 269, 285; `06_…` 21, 87, 119, 153, 185, 201, 279; `07_…` 53; `08_…` 69; `schema_pages/02_…` 29; `services/01_p2e_…` 99, `02_banking_…` 358, `03_healthcare_…` 236, `03_ibc_…` 39, `03_medical_…` 236, `04_final_complete` 77, 187, `04_final_enterprise_…` 101, `04_gov_procurement_…` 5, `06_final_58` 101, `07_final_13` 29). Planning docs: `content/blockchain-development-government-seo/05`, `08`, `09`, `10`; `content/blockchain-development-government-service-seo/05`, `README`; `content/blockchain-solutions-hub-seo/01`, `04`, `10`; `content/enterprise-blockchain-solutions-seo/02`, `07`.

## 4. Keyword ownership

| Keyword | Owner |
|---|---|
| blockchain for government; government blockchain development; government procurement blockchain; blockchain public procurement; procurement audit trail blockchain; FedRAMP blockchain | `/industries/blockchain-development-government` |
| blockchain for government use cases (list) | `/comparison/blockchain-government-solutions` |
| government procurement blockchain example | `/case-studies/case-study-blockchain-government-procurement` (illustrative) |
| `/services/blockchain-government-solutions` | **None — redirect** |

## 5. Content gaps (optional, for the industry page; not edited)

1. **Contract-spending scale** in the problem table row "Procurement audits" (~48). Suggested addition: "Federal agencies obligated about $755 billion through contracts in fiscal year 2024 ([GAO](https://www.gao.gov/blog/snapshot-government-wide-contracting-fy-2024-interactive-dashboard))." Replaces the legacy "$700B+" with a sourced figure.
2. **Prompt payment in step 6** (~121). Suggested addition: "Payment due dates still follow the Prompt Payment rules, generally 30 days after a proper invoice or after acceptance, whichever is later ([FAR 32.904](https://www.acquisition.gov/far/32.904)); the ledger records acceptance and payment, it does not move money."

Rejected: CPARS on a ledger (restricted information), the deployment FAQ (unsourced), the cloud-authorization claims (wrong or unverified).
