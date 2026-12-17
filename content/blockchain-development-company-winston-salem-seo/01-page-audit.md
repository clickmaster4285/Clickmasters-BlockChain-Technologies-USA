# 01 — Page Audit (legacy)

**Page:** /services/blockchain-development-company-winston-salem
**Audited:** 10 December 2026

## Where the live page comes from

- `data/services.ts` ~line 5145, `slug: "blockchain-development-company-winston-salem"` (single entry; no duplicate found). Title "Blockchain Development Company in Winston-Salem, North Carolina — Healthcare and Finance"; five text sections, four FAQs.
- Title override before this work: `config/title-overrides-2026.ts` "Blockchain Development in Winston-Salem | Clickmasters". No description override.
- Older sources (not rendered as this page, same or similar claims): `md/services/07_final_13.md` (lines 13–21), `md/locations/06_us_cities_251_to_300.md` (~line 259, "Biotech and Financial Services" variant), `data/md-services.js` (~line 2824) and `data/schemas.js` (~line 298).
- No `/faqs/blockchain-development-company-winston-salem` redirect in `config/content-redirects.json`; none added (per brief).

## Errors and problems

| # | Where | Problem | Type |
|---|---|---|---|
| 1 | `schema: ["LocalBusiness", …]` | LocalBusiness requested for a firm with no Winston-Salem address (rule 3) | Wrong schema |
| 2 | FAQ 1; section "How Engagements Run for Winston-Salem Teams" | "remotely on US Eastern hours"; "on-site meetings with clinical or compliance teams can be arranged"; "Site visits can be arranged"; "on-site sessions by arrangement" | Forbidden (rule 2: no time-zone promises, no site visits) |
| 3 | Section "Research Data Integrity at the Innovation Quarter" | "Supports 21 CFR Part 11 audit trail expectations, not a substitute" | Unsupported regulatory claim; Part 11 also requires validation, access and authority checks, training and policies (21 CFR 11.10). Replaced by a design-input row with no "supports"/"meets" wording |
| 4 | FAQ 3 | "Indicatively … $15,000 to $30,000 … between $110,000 and $180,000 over 12 to 18 weeks … not a quote" | Matches `/cost/enterprise-blockchain-cost` rows (assessment; healthcare records pilot) but unlinked and not labelled as starting points |
| 5 | FAQ 4 | "The bank still has a significant workforce in Winston-Salem"; "tokenized deposits research" | Unsourced; banking is not this page's subject. EDGAR confirms Truist's Charlotte business address and BB&T former name only |
| 6 | Section 1 | "Hanesbrands, now part of Gildan", "Reynolds American", "Novant Health" named without filings or "no relationship" | Rule 4. Hanesbrands/Gildan verified (8-K filed 1 Dec 2025) and kept in one sentence; Reynolds American and Novant not used |
| 7 | Section 3 | "Pharmacies and distributors can also use shared ledgers to exchange DSCSA tracing data" | Owned by `/services/blockchain-development-pharmaceutical`; removed |
| 8 | Sections 2–3 | Research data integrity, consent logs, access logs, DSCSA and clinician credentials in one short page | Template-like; overlaps the healthcare industry page (consent registry, access audit, trial data integrity), Fort Collins (research provenance) and pharma (DSCSA) (rules 5, 24) |
| 9 | Section 2 | "data that sponsors and the FDA expect to be attributable and unaltered" | Unsourced paraphrase; not used |
| 10 | `internalLinks` | `/blockchain-development-healthcare/`, `/enterprise-blockchain-solutions/` | Trailing-slash, non-canonical, not rendered (live pages are `/industries/blockchain-development-healthcare` and `/services/enterprise-blockchain-solutions`) |
| 11 | `md/locations/06_…` ~line 265–269 | "Truist Financial … Now one of the largest US banks"; Atrium "running clinical trials across oncology, neurology, and cardiology"; `/blockchain-development-pharmaceutical/`, `/blockchain-development-finance/` trailing-slash links | Unsourced superlative and claims; not used |
| 12 | Whole page | No dated sources, no state or federal rules table, no "not legal advice" | E-E-A-T gap |

## What the legacy page got right

- "We do not claim local staff, and we will not suggest past projects with local institutions that did not happen."
- "Protected health information belongs in the EHR … The ledger should hold only hashes, pointers" (kept in spirit: no PHI on the ledger).
- "Blockchain is worth considering only when several independent organizations need a shared, tamper-evident log" (kept as the alternatives H2).
- Healthcare and the Innovation Quarter as Winston-Salem's identity (kept, now backed by QCEW, the Innovation Quarter's own page and NSF).

## Word count

~750 words rendered (5 short sections + 4 FAQs) → new page ~5,300 words.
