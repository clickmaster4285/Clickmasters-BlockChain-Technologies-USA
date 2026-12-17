# 01 — Page Audit (legacy)

**Page:** /services/blockchain-development-company-savannah
**Audited:** 10 December 2026

## Where the live page comes from

- `data/services.ts` ~line 5323, `slug: "blockchain-development-company-savannah"` (single entry; no duplicate found). Title "Blockchain Development Company in Savannah, Georgia — Port and Logistics"; five text sections, three FAQs.
- Title override before this work: `config/title-overrides-2026.ts` "Blockchain Development in Savannah, GA | Clickmasters". No description override.
- Older sources (not rendered as this page, same or similar claims): `md/services/07_final_13.md` (~line 37), `md/schema_pages/02_final_schema_service_overview.md` (~line 37), `md/locations/04_us_cities_171_to_200.md` (~line 233, URL `/blockchain-development-company-savannah-georgia/`), `data/md-services.js` (~line 2836) and `data/schemas.js` (~line 310).
- No `/faqs/blockchain-development-company-savannah` redirect in `config/content-redirects.json`; none added (per brief).

## Errors and problems

| # | Where | Problem | Type |
|---|---|---|---|
| 1 | `schema: ["LocalBusiness", …]` | LocalBusiness requested for a firm with no Savannah address (rule 3) | Wrong schema |
| 2 | FAQ 1; section "How We Work With Savannah Teams" | "remotely on US Eastern hours"; "a terminal, warehouse or plant walk-through … a visit can be arranged"; "On-site process walk-throughs by arrangement" | Forbidden (rule 2: no time-zone promises, no site visits) |
| 3 | Section 1 | "The Georgia Ports Authority describes Savannah's Garden City Terminal as the largest single-terminal container facility in North America" | Superlative with no link or date (rule 18). SEDA's own page is inconsistent on GPA rankings ("busiest container gateway" vs "third-busiest"); replaced with GPA's FY2026 TEU figure |
| 4 | Section 1 | "Gulfstream Aerospace is headquartered in Savannah"; "Aerospace part histories across repair and supply partners" | Unsourced; aircraft part records are Huntsville's lead (rule 24) |
| 5 | Section 1 | "Hyundai's Metaplant sits nearby in Bryan County, importing parts through the port" | County and parts-import claim unsourced; Hyundai's own release gives "Ellabell, about 20 miles from Savannah" only. Kept as one sourced sentence, no import claim |
| 6 | Section 2 bullets | "Broker access to the shipment data behind ISF and entry filings" | Customs filing data: Laredo owns import-side 19 CFR records; implies broker-adjacent work (rule 16) |
| 7 | Section 2 bullets | "Detention and demurrage disputes settled from one timeline" | Overclaims ("settled"); no rule cited. Developed into the lead record with 46 CFR 541 and the 2025 removal of 541.4 |
| 8 | Section 3 | "Revised UCC Article 7, adopted in most US states, recognizes electronic documents of title" | eBL / documents of title owned by `/industries/blockchain-development-logistics`; "most US states" unsourced. Removed |
| 9 | Section 2 | "Event data mapped to DCSA standards" | Container tracking and DCSA events owned by the logistics industry page |
| 10 | FAQ 3 | "Indicatively … $15,000 to $30,000 … between $120,000 and $200,000 over 12 to 18 weeks" | Mixes the assessment row with the supply chain pilot row; unlinked, not labelled as starting points |
| 11 | FAQ 2 | "Can blockchain speed up customs clearance at the Port of Savannah?" | Customs is not this page's subject (Laredo); the answer implied reduced holds without evidence |
| 12 | `internalLinks` | `/blockchain-development-supply-chain/`, `/blockchain-development-logistics/` | Trailing-slash, non-canonical paths without `/industries/`; not rendered |
| 13 | md/locations copy | "third-busiest US container port"; "primary US port for vehicle imports (Mercedes, Hyundai, Kia, Volkswagen)"; "5M+ TEUs" | Unsourced ranks and brand claims (Brunswick, not Savannah, is GPA's RoRo port); not rendered |
| 14 | Whole page | No dated sources, no rules table, no "not legal advice" | E-E-A-T gap |

## What the legacy page got right

- Said there is no local office and no past projects with Savannah port users.
- Named detention and demurrage disputes as a real multi-party problem (now the lead).
- Had a "when EDI and carrier APIs are the better choice" section (kept as the alternatives H2, rewritten).
