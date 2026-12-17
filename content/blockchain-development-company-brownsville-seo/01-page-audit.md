# 01 — Page Audit (legacy)

**Page:** /services/blockchain-development-company-brownsville
**Audited:** 10 December 2026

## Where the live page comes from

- `data/services.ts` ~line 5410, `slug: "blockchain-development-company-brownsville"` (single entry; no duplicate found). Title "Blockchain Development Company in Brownsville, Texas — Border Trade and Agriculture"; five text sections, three FAQs.
- Title override before this work: `config/title-overrides-2026.ts` "Blockchain Development in Brownsville, TX | Clickmasters". No description override.
- Older sources (not rendered as this page, same or similar claims): `md/services/07_final_13.md` (~line 49), `md/schema_pages/02_final_schema_service_overview.md` (~line 49), `data/md-services.js` (~line 2842) and `data/schemas.js` (~line 316). No `md/locations` draft and no `data/locations.js` entry for Brownsville.
- No `/faqs/blockchain-development-company-brownsville` redirect in `config/content-redirects.json`; none added (per brief).

## Errors and problems

| # | Where | Problem | Type |
|---|---|---|---|
| 1 | `schema: ["LocalBusiness", …]` | LocalBusiness requested for a firm with no Brownsville address (rule 3) | Wrong schema |
| 2 | FAQ 1; "How We Work With Brownsville Teams" | "remotely on US Central hours"; "a visit can be arranged in advance"; "Visits to packhouses, bridges or plants can be arranged"; "Remote demos, with site visits scheduled in advance" | Forbidden (rule 2: no time-zone promises, no site visits) |
| 3 | Section 1 | "the Port of Brownsville ships large steel volumes into Mexico" | Unsourced; the port's site did not answer the fetcher. Replaced with the Texas Comptroller's dated trade figures (rule 14, 18) |
| 4 | Section 1 | "Rio Grande LNG is under construction at the port, and SpaceX's Starbase is nearby" | Unsourced; LNG export cargo is Corpus Christi's lead; Starbase is now an incorporated city and space work is out of scope (Huntsville rule 11, 22). LNG dropped; Starbase named once with no relationship and a no-launch-work boundary |
| 5 | Section 1 bullets | "USMCA certification of origin evidence"; section 3 "USMCA Origin Records and Border Documentation"; "Access controls for US and Mexican customs brokers" | Laredo owns cross-border loads and USMCA origin files (19 CFR 182); broker-adjacent (rule 16) |
| 6 | Section 1 bullets | "Mill certificates and material records for steel cargo" | Knoxville owns supplier quality records keyed by heat number and mill certificates (rule 24) |
| 7 | Section 2 | "Produce Traceability and FSMA 204 in the Rio Grande Valley … FDA plans to enforce from July 20, 2028" | Produce traceability belongs with `/industries/blockchain-development-agriculture`; the date was not dated or linked. Not on the new page |
| 8 | Section 2 bullets | "Spanish-language screens for packhouse and dock staff" | An unscoped deliverable promise; removed |
| 9 | FAQ 3 | "Indicatively … $15,000 to $30,000 … between $120,000 and $200,000 over 12 to 18 weeks" | Unlinked, not labelled as starting points; supply chain pilot row does not fit a vessel record. Replaced with linked enterprise cost rows |
| 10 | `internalLinks` | `/blockchain-development-supply-chain/` (non-canonical, trailing slash, no `/industries/`), `/industries/blockchain-development-agriculture/` (trailing slash) | Non-canonical; not rendered |
| 11 | `url` | `/blockchain-development-company-brownsville/` | Not the live path (`/services/…`), trailing slash |
| 12 | Title | "— Border Trade and Agriculture" | Both angles owned elsewhere (Laredo; agriculture industry page) |
| 13 | md copies | "FSMA 204 compliance"; "major gateway for US-Mexico agricultural trade" | Forbidden "compliance" wording; unsourced claim; not rendered |
| 14 | Whole page | No dated sources, no rules table, no "not legal advice" | E-E-A-T gap |

## What the legacy page got right

- Said there is no Brownsville office and no local reference clients.
- Named the port's industrial base, not only "border trade", as relevant.
- Had a "when a traceability platform beats a custom ledger" section (kept as the alternatives H2, rewritten for yards).
