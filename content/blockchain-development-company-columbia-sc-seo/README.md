# Blockchain Development Company, Columbia, SC (city service page): SEO Content Package

**Page:** https://clickmastersblockchaintechnologies.com/services/blockchain-development-company-columbia-sc (URL unchanged; no `/faqs/…columbia-sc` redirect exists, none added)
**Prepared:** 10 December 2026
**Status:** cannibalization decision (no `/locations`, `/industries` or `/hire` twin; keep as the Columbia, SC city page, no redirect), then the full package. Fourteenth city page and the first in South Carolina; follows the City page pattern in `content/blockchain-development-company-fort-collins-seo/10-quality-review.md` §8 plus the Huntsville through Winston-Salem additions (three more in this package's `10-quality-review.md` §8, rules 46–48). Registered (`scripts/content-pages/pages.mjs`, `data/content-pages/index.ts`, title and description overrides) and built (13 sections, 10 FAQs), replacing the legacy `data/services.ts` entry at the same URL (that file is untouched). `seo-validate --static` (805/0/0), `check-titles` and `tsc` pass. **Render-checked** on a dev server started on port 3110 and stopped afterwards. No commit, push or deploy; git index untouched.

## Files

| File | What's in it |
|---|---|
| `01-page-audit.md` | Legacy state and errors (Eastern hours/on-site visits, Fort Jackson superlative, unsourced "insurance cluster", FERPA "comply", procurement framing, unlinked cost, LocalBusiness, dead/trailing-slash links) |
| `02-competitor-research.md` | 3 queries; programmatic town pages and directories, national insurance blockchain overviews; nobody maps a state TPA statute (typical ≈ 25) |
| `03-keyword-research.md` | Primary "blockchain development company Columbia SC"; must-not-target list (insurance industry page head terms, healthcare, banks, Tallahassee, Augusta, West Palm Beach, Fort Collins, Winston-Salem) |
| `04-audience-and-search-intent.md` | Segments from the verified local economy |
| `05-cannibalization-audit.md` | **Decision: distinct, keep**; lead records considered and rejected; difference from the insurance industry page, West Palm Beach and Augusta |
| `06-fact-check-and-evidence.md` | BLS ×4 (EAG, API, QCEW ×2, OEWS), BCBS SC ×2, Unum 10-K, SC Code (38-51, 38-99, 39-1-90, 26-6, 35-11), SC bills (H.3401, H.3431), SC DOI, SC AG, eCFR ×3, CMS; refused sites; **reusable South Carolina rows**; legacy claims removed |
| `07-content-strategy.md` | Positioning and a fourteen-city difference table |
| **`08-recommended-page-draft.md`** | **Metadata, owner-confirm items, body identical to file 11** |
| `09-on-page-seo-and-internal-links.md` | Metadata, heading tree, 27 internal pages + hero anchor, schema (no LocalBusiness) |
| `10-images.md` | Images and alt text (generated) |
| `10-quality-review.md` | Verification incl. render check, **SEO score 30 → 89** (typical competitor ~25), owner confirmations, problems on other pages, city-pattern additions 46–48 |
| `11-page-content.md` | Build source |
| `registration.json` | `PAGES` entry |

Images: `scripts/content-images/pages/blockchain-development-company-columbia-sc.mjs` → `public/images/blockchain-development-company-columbia-sc/` (`node scripts/content-images/generate.mjs blockchain-development-company-columbia-sc`).

## Metadata

- **SEO title (58):** Columbia, SC Blockchain Development Company | Clickmasters (rule 10 primary form)
- **Meta description (149):** Remote blockchain development for Columbia, SC insurers and third-party administrators: one shared record, premium in to claim paid. No local office.
- **H1:** Blockchain Development Company for Columbia, SC: Third-Party Administrator Records, From Premium Received to Claim Paid

## Key decisions

1. **Keep, not redirect** (file 05): no `/locations` page for any South Carolina city; the insurance and healthcare industry pages own different records and are linked, not targeted.
2. **Remote, outside the insurance business, no relationship claimed:** no office, staff, clients or site visits; not an insurer, TPA, producer, bank, money transmitter, auditor or law firm; no defense, military, Medicare, TRICARE or other federal program work, no clearances; "this page claims no relationship with" the City, the counties, the Central SC Alliance, SC Commerce, SC DOI, the AG, DCA, BCBS SC and its companies, Unum and Scout Motors. Not legal or regulatory advice. No LocalBusiness schema.
3. **Angle from verified data:** BLS (443.1k jobs; government 87.2k largest; financial activities 34.3k), QCEW Richland 2025 (insurance carriers 13,342 jobs, LQ 7.56, ~1 in 13 private jobs; TPA industry 506 jobs, LQ 1.52), Lexington carriers 0.45 (said plainly), OEWS claims clerks LQ 3.45, BCBS SC's own description of PAI, Unum's Columbia campus → **one record per administration account, premium received to claim paid**, tied to S.C. Code 38-51-90/-100 in the statute's own words.
4. **Different from all thirteen earlier city pages (rule 24)** and from the insurance industry page: an intermediary's fiduciary and authority trail; Tallahassee keeps public records, Augusta incidents, West Palm Beach fund commitments.
5. **Rules (South Carolina first, rule 29):** 38-51 lead; 38-99 (design input, one clause); 39-1-90; no comprehensive privacy law (H.3401 stalled; Act 96 of 2026 on minors' data); UETA 26-6; federal HIPAA BA and documentation, 835/CCD+ trace numbers, gag clause attestation; Uniform Money Services Act last (Attorney General regulates; corrects the brief).
6. **No code sample** (permissioned records; nothing to compile honestly).

## Owner to confirm

No relationship with any named body or company; not an insurer/TPA/producer/bank/law firm; no federal program or defense work; no site visits; synthetic-data working; design documents on request; offered services; cost starting points; counsel review of the rules table, steps, fiduciary H2 and FAQs 4–8; keep or drop the Scout Motors sentence.

## Problems found elsewhere

- Legacy Columbia entry/markdown: Eastern hours, on-site visits, LocalBusiness, Fort Jackson superlative and soldier count, FERPA "comply", procurement framing, unlinked cost, dead and trailing-slash links. Listing cards may still show the legacy title and description.
- Same md file: unsourced Fort Liberty and Huntsville defense claims. Insurance industry page: "Compliance" heading, no state TPA coverage (could link here). Brief's SC money transmitter regulator was out of date.
