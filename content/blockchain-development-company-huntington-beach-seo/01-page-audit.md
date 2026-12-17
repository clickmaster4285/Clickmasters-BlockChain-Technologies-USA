# 01 — Page Audit (legacy)

**Page:** /services/blockchain-development-company-huntington-beach
**Audited:** 11 December 2026

## Where the live page comes from

- `data/services.ts` ~line 5494, `slug: "blockchain-development-company-huntington-beach"` (single entry; no duplicate found). Title "Blockchain Development Company in Huntington Beach, California — Aerospace Manufacturing"; five text sections, three FAQs.
- Title override before this work: `config/title-overrides-2026.ts` "Blockchain Development in Huntington Beach | Clickmasters" (57 chars, 537px; kept). No description override.
- Older sources (not rendered as this page, same claims): `md/services/07_final_13.md` (~line 61), `md/schema_pages/02_final_schema_service_overview.md` (~line 61), `data/md-services.js` (~line 2848) and `data/schemas.js` (~line 322). No `md/locations` draft and no `data/locations.js` entry for Huntington Beach or Orange County.
- No `/faqs/blockchain-development-company-huntington-beach` redirect in `config/content-redirects.json`; none added (per brief).

## Errors and problems

| # | Where | Problem | Type |
|---|---|---|---|
| 1 | md copies (`07_final_13.md`, `02_final_schema_service_overview.md`, `md-services.js`, `schemas.js`) | "ITAR-compliant supply chain traceability" | Forbidden "-compliant" claim (rule 12); export-controlled work is out of scope (rule 11) |
| 2 | md copies | "Huntington Beach hosts Boeing's Space Launch Systems operations" | Unsourced; names a company and implies relevance to it; defense/space out of scope. Removed; no company named on the new page |
| 3 | Section 1 | "the campus now run by Boeing was dedicated in 1963", "a base of AS9100-certified machining, hardware and composites suppliers operates in the city" | Unsourced; names a company; "certified" claim about third parties with no source |
| 4 | Sections 2–3 | AS9100 traceability, counterfeit parts, heat lots and mill certs, ITAR, CUI, DFARS, CMMC, NIST SP 800-171 | Aircraft part traceability is Huntsville's lead record; heat numbers and mill certificates are Knoxville's; defense content breaks rules 11 and 22 |
| 5 | FAQ 2 | "Can a blockchain be used with ITAR-controlled data?" | Export-control advice from a firm that holds no ITAR registration; removed. New FAQ 3 states we do none of that work |
| 6 | FAQ 1, "How We Work" | "remotely on US Pacific hours", "an on-site visit can be arranged", "Plant visits can be arranged", "On-site sessions scheduled around audits" | Forbidden (rule 2: no time-zone promises, no site visits) |
| 7 | FAQ 3 | "Indicatively … $15,000 to $30,000 … between $120,000 and $200,000 over 12 to 18 weeks … not a quote" | Unlinked; the $120k–$200k figure is the supply chain pilot row, which does not fit a well record. Replaced with linked enterprise cost rows |
| 8 | `schema` | `["LocalBusiness", "FAQPage", "BreadcrumbList"]` | LocalBusiness for a firm with no Huntington Beach address (rule 3) |
| 9 | `internalLinks` | `/blockchain-aerospace-defense-manufacturing/`, `/enterprise-blockchain-solutions/` | Non-canonical (no `/services/`), trailing slashes; the first does not resolve as a page. Not rendered |
| 10 | `url` | `/blockchain-development-company-huntington-beach/` | Not the live path (`/services/…`), trailing slash |
| 11 | Title | "— Aerospace Manufacturing" | Angle owned by Huntsville and out of scope |
| 12 | Whole page | No dated sources, no local data, no rules table with dates, no "not legal advice" | E-E-A-T gap |

## What the legacy page got right

- Said "we have no local office" and "We do not claim local staff or local clients".
- Kept controlled data off the ledger ("only hashes and access events") — the same on/off-ledger principle is kept for owner data on the new page.
- Had a "when your system already does the job" section (kept as the alternatives H2, rewritten for well files).
