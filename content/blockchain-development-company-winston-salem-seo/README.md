# Blockchain Development Company, Winston-Salem (city service page): SEO Content Package

**Page:** https://clickmastersblockchaintechnologies.com/services/blockchain-development-company-winston-salem (URL unchanged; no `/faqs/…winston-salem` redirect exists, none added)
**Prepared:** 10 December 2026
**Status:** cannibalization decision (no `/locations`, `/industries` or `/hire` twin; keep as the Winston-Salem city page, no redirect), then the full package. Thirteenth city page and the second in North Carolina (after Greensboro); follows the City page pattern in `content/blockchain-development-company-fort-collins-seo/10-quality-review.md` §8 plus the Huntsville, Shreveport, Laredo, Corpus Christi, Knoxville, Chattanooga, Tallahassee, Fort Lauderdale, Augusta, West Palm Beach and Greensboro additions (three more in this package's `10-quality-review.md` §8, rules 43–45). Registered (`scripts/content-pages/pages.mjs`, `data/content-pages/index.ts`, title and description overrides) and built (13 sections, 10 FAQs), replacing the legacy `data/services.ts` entry at the same URL (that file is untouched). `seo-validate --static` (804/0/0), `check-titles` and `tsc` pass. **Render-checked** on a dev server started on port 3110 and stopped afterwards. No commit, push or deploy; git index untouched.

## Files

| File | What's in it |
|---|---|
| `01-page-audit.md` | Legacy state and errors (Eastern hours/on-site meetings, "Supports 21 CFR Part 11", unsourced Truist workforce claim, DSCSA overlap, named firms without filings, unlinked cost, LocalBusiness, trailing-slash links) |
| `02-competitor-research.md` | 3 queries; directories, programmatic city/county pages, biobank papers and patents; nobody maps 45 CFR 46.116's biospecimen elements (typical ≈ 25) |
| `03-keyword-research.md` | Primary "blockchain development company Winston-Salem"; must-not-target list (healthcare, data exchange, pharma, device, clinical trial case study, banks, Greensboro, Fort Collins, Augusta, Charlotte) |
| `04-audience-and-search-intent.md` | Segments from the verified local economy |
| `05-cannibalization-audit.md` | **Decision: distinct, keep**; lead records considered and rejected; difference from the healthcare page and Fort Collins |
| `06-fact-check-and-evidence.md` | BLS ×3 (EAG, API, QCEW), OEWS area definition, Innovation Quarter, NSF, GWS, EDGAR ×2, eCFR (45 CFR 46, 164; 21 CFR 11, 50, 56, 312, 1271), Federal Register, NC DOJ, NCCOB, UNC SOG; refused sites; **NC rows changed from Greensboro**; legacy claims removed |
| `07-content-strategy.md` | Positioning and a thirteen-city difference table |
| **`08-recommended-page-draft.md`** | **Metadata, owner-confirm items, body identical to file 11** |
| `09-on-page-seo-and-internal-links.md` | Metadata, heading tree, 26 internal pages + hero anchor, schema (no LocalBusiness) |
| `10-images.md` | Images and alt text (generated) |
| `10-quality-review.md` | Verification incl. render check, **SEO score 30 → 89** (typical competitor ~25), owner confirmations, problems on other pages, city-pattern additions 43–45 |
| `11-page-content.md` | Build source |
| `registration.json` | `PAGES` entry |

Images: `scripts/content-images/pages/blockchain-development-company-winston-salem.mjs` → `public/images/blockchain-development-company-winston-salem/` (`node scripts/content-images/generate.mjs blockchain-development-company-winston-salem`).

## Metadata

- **SEO title (59):** Winston-Salem Blockchain Development Company | Clickmasters (rule 10 primary form)
- **Meta description (151):** Remote blockchain development for Winston-Salem hospitals, biobanks and labs: one shared record per research specimen, consent to use. No local office.
- **H1:** Blockchain Development Company for Winston-Salem: One Record per Research Specimen, From Signed Consent to Last Aliquot

## Key decisions

1. **Keep, not redirect** (file 05): no `/locations` page for Winston-Salem; the healthcare industry and service pages own different records and are linked, not targeted.
2. **Remote, outside the research, no relationship claimed:** no office, staff, clients or site visits; not a CRO, IRB, sponsor, biorepository, clinical laboratory, validation firm or law firm; obtains no consent, holds no specimens, approves no use, validates no system; "this page claims no relationship with" the City, the Innovation Quarter, the School of Medicine, Atrium Health Wake Forest Baptist and the companies named. Not legal, regulatory or medical advice. No LocalBusiness schema.
3. **Angle from verified data:** BLS (284.8k jobs; education and health 66.7k largest), QCEW Forsyth 2025 (private hospitals 25,208 jobs, LQ 3.70, ~1 in 7 private jobs; colleges LQ 3.20; R&D services LQ 0.41, said plainly), the Innovation Quarter's and NSF's own pages → **one record per research specimen, from signed consent to last aliquot** leads, tied to 45 CFR 46.116's biospecimen elements and its bar on waiving a refused broad consent.
4. **Different from all twelve earlier city pages (rule 24)** and from the healthcare pages: physical specimen custody plus consent scope; Fort Collins keeps dataset provenance, Augusta incidents, Greensboro textiles; banks, tobacco and apparel are named only as context.
5. **Rules:** 45 CFR 46 first; 21 CFR 50/56/312; 21 CFR 11 as a design input only; 45 CFR 164.508; 21 CFR 1271.290 (only for HCT/Ps); NC 75-65 moved up to the state lead; privacy (none), UETA and the Money Transmitters Act below. 75-1.1, FTC textile rules and UFLPA not reused. ncleg.gov refused again, stated on the page.
6. **No code sample** (permissioned records; nothing to compile honestly).

## Owner to confirm

No relationship with any named body or company; not a CRO/IRB/biorepository/validation firm; no site visits; synthetic-data working; design documents and test evidence for client validation; offered services; cost starting points (validation excluded); counsel and IRB review of the rules table, steps, consent scope H2 and FAQs 4–8.

## Problems found elsewhere

- Legacy Winston-Salem entry/markdown: Eastern hours, on-site meetings, LocalBusiness, "Supports 21 CFR Part 11", unlinked cost, unsourced Truist claims, trailing-slash links. Listing cards may still show the legacy title and description.
- Healthcare industry page cites secondary sources for some rule changes and uses "compliant" in a negation; clinical trial case study H1 states outcomes for an illustrative case; Charlotte `/locations` issues still open.
