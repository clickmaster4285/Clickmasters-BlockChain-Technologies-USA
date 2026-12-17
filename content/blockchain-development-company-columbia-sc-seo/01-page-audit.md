# 01 — Page Audit (legacy)

**Page:** /services/blockchain-development-company-columbia-sc
**Audited:** 10 December 2026

## Where the live page comes from

- `data/services.ts` ~line 5236, `slug: "blockchain-development-company-columbia-sc"` (single entry; no duplicate found). Title "Blockchain Development Company in Columbia, South Carolina — Government and University"; five text sections, three FAQs.
- Title override before this work: `config/title-overrides-2026.ts` "Blockchain Development in Columbia, SC | Clickmasters". No description override.
- Older sources (not rendered as this page, same or similar claims): `md/services/07_final_13.md` (~line 25), `md/locations/05_us_cities_201_to_250.md` (~line 249, "Government and FinTech" variant), `data/md-services.js` (~line 2830) and `data/schemas.js` (~line 304).
- No `/faqs/blockchain-development-company-columbia-sc` redirect in `config/content-redirects.json`; none added (per brief).

## Errors and problems

| # | Where | Problem | Type |
|---|---|---|---|
| 1 | `schema: ["LocalBusiness", …]` | LocalBusiness requested for a firm with no Columbia address (rule 3) | Wrong schema |
| 2 | FAQ 1; section "How We Work With Columbia Organizations" | "remotely during US Eastern business hours"; "an on-site visit can be arranged in advance"; "On-site meetings in Columbia are possible by arrangement"; "Remote demos, with on-site sessions scheduled in advance" | Forbidden (rule 2: no time-zone promises, no site visits) |
| 3 | Section 1 | "Fort Jackson, the Army's largest initial entry training center, is also here" | Unsourced superlative (rule 18), and military work is out of scope (rule 11); not used. md/locations variant adds "Fort Jackson processes 50,000+ soldiers … annually" and "Military service record blockchain" (unsourced; defense-adjacent) |
| 4 | Section 1 | "BlueCross BlueShield of South Carolina, part of a strong insurance cluster"; Prisma Health named | No source and no "no relationship". The insurance concentration is real (QCEW Richland LQ 7.56) and is now stated with its source; Prisma Health not needed |
| 5 | Sections 2–3 | Verifiable credentials for graduates and service members; public records hashes for agencies; "Shared claims and subrogation events between insurers" | Template-like and owned elsewhere: credentials (education industry page), public records (Tallahassee), claims and subrogation (`/industries/blockchain-development-insurance`) (rules 5, 24) |
| 6 | FAQ 2 | "Do blockchain diplomas comply with FERPA? They can, if the design is right" | Compliance claim (rule 12) on a subject this page no longer covers |
| 7 | FAQ 3 | "Indicatively … $15,000 to $30,000 … between $100,000 and $200,000 over 12 to 18 weeks including audit" | Matches `/cost/enterprise-blockchain-cost` rows but unlinked and not labelled as starting points |
| 8 | Section 4 | "Discovery aligned to state procurement and security review" | Implies public sector procurement work (rule 28: no procurement or bidding language) |
| 9 | `internalLinks` | `/industries/blockchain-development-government/`, `/blockchain-development-education-institutions/` | Trailing-slash, non-canonical, not rendered; the second is not a live path |
| 10 | Whole page | No dated sources, no state rules table, no "not legal advice" | E-E-A-T gap |

## What the legacy page got right

- Said there is no local office and no South Carolina public sector projects to reference.
- Named insurers as a Columbia audience and kept personal data off a public chain.
- Had a "when a signed database is enough" section (kept as the alternatives H2, rewritten for administrators).
