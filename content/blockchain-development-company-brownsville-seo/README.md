# Blockchain Development Company, Brownsville (city service page): SEO Content Package

**Page:** https://clickmastersblockchaintechnologies.com/services/blockchain-development-company-brownsville (URL unchanged; no `/faqs/…brownsville` redirect exists, none added)
**Prepared:** 10 December 2026
**Status:** cannibalization decision (no `/locations`, `/industries` or `/hire` twin; keep as the Brownsville, Texas city page, no redirect), then the full package. Sixteenth city page and the third in Texas (after Laredo and Corpus Christi); follows the City page pattern in `content/blockchain-development-company-fort-collins-seo/10-quality-review.md` §8 plus the Huntsville through Savannah additions (three more in this package's `10-quality-review.md` §8, rules 52–54). Registered (`scripts/content-pages/pages.mjs`, `data/content-pages/index.ts`, title and description overrides) and built (13 sections, 10 FAQs), replacing the legacy `data/services.ts` entry at the same URL (that file is untouched). `seo-validate --static` (807/0/0), `check-titles` and `tsc` pass. **Render-checked** on a dev server started on port 3110 and stopped afterwards. No commit, push or deploy; git index untouched.

## Files

| File | What's in it |
|---|---|
| `01-page-audit.md` | Legacy state and errors (Central hours and visits, unsourced steel/LNG/Starbase claims, USMCA and mill certificate content owned elsewhere, FSMA 204 section, unlinked cost, LocalBusiness, trailing-slash links) |
| `02-competitor-research.md` | 3 queries; programmatic city pages and directories; classification/testing firms; nobody maps 29 CFR 1915.14 or 40 CFR 761.207 (typical ≈ 26) |
| `03-keyword-research.md` | Primary "blockchain development company Brownsville"; must-not-target list (supply chain, logistics, agriculture head terms, the other city pages' records) |
| `04-audience-and-search-intent.md` | Segments from the verified local economy |
| `05-cannibalization-audit.md` | **Decision: distinct, keep**; lead records considered and rejected; difference from Knoxville, Fort Lauderdale, Corpus Christi and Laredo |
| `06-fact-check-and-evidence.md` | BLS (EAG, API, QCEW ×4 files), Comptroller, European Commission, BCIC, City of Starbase, eCFR (29 CFR 1915.4/.7/.14/.1001; 40 CFR 761.97/.207), IMO, Dutch treaty database, govinfo (Pub. L. 110-417 §3502), Texas rows re-checked and demoted (rule 19); legacy claims removed; Texas reuse notes |
| `07-content-strategy.md` | Positioning and a sixteen-city difference table |
| **`08-recommended-page-draft.md`** | **Metadata, owner-confirm items, body identical to file 11** |
| `09-on-page-seo-and-internal-links.md` | Metadata, heading tree, 27 internal pages + hero anchor, schema (no LocalBusiness) |
| `10-images.md` | Images and alt text (generated) |
| `10-quality-review.md` | Verification incl. render check, **SEO score 30 → 90** (typical competitor ~26), owner confirmations, problems on other pages, city-pattern additions 52–54 |
| `11-page-content.md` | Build source |
| `registration.json` | `PAGES` entry |

Images: `scripts/content-images/pages/blockchain-development-company-brownsville.mjs` → `public/images/blockchain-development-company-brownsville/` (`node scripts/content-images/generate.mjs blockchain-development-company-brownsville`).

## Metadata

- **SEO title (57):** Brownsville Blockchain Development Company | Clickmasters (was "Blockchain Development in Brownsville, TX | Clickmasters")
- **Meta description (149):** Remote blockchain development for Brownsville ship recyclers: one shared record per vessel, hazardous materials to scrap steel sale. No local office.
- **H1:** Blockchain Development Company for Brownsville: Ship Recycling Records, From Hazardous Materials to Scrap Steel Sale

## Key decisions

1. **Keep, not redirect** (file 05): no `/locations` page for Brownsville or Texas; supply chain, logistics and agriculture pages keep their head terms and are linked in Related.
2. **Remote, outside the recycling business, no relationship claimed:** no office, staff, clients or visits; not a recycler, cash buyer or broker, marine chemist, surveyor, classification society, environmental consultant, waste hauler, scrap dealer or law firm; no defense, military, government vessel, launch or space work, no clearances. No LocalBusiness schema. Not legal, environmental or safety advice.
3. **Angle from verified data:** BLS (159.7k jobs; education and health 46.5k largest), QCEW Cameron 2025 (home health LQ 8.80; ship and boat building LQ 5.09, −49.5%; recyclable material wholesalers LQ 5.21, +34.1%), Comptroller ($22.7B trade, 93% of exports to Mexico), European List (41 facilities, 1 in the US), BCIC targets (ship recycling not among them) → **one record per end-of-life vessel**, tied to 29 CFR 1915.14 certificates and 40 CFR 761.207 manifests in the rules' own words.
4. **International status:** Hong Kong Convention in force 26 June 2025; the US is not among the 36 states in the Dutch treaty database; flag and applicable regime are fields per vessel.
5. **Rules:** federal first (29 CFR 1915, 1915.1001, 40 CFR 761), then the Hong Kong Convention, EU 1257/2013 and the 2008 government vessel export limitation, then Texas rows re-checked and demoted (metal recycling ch. 1956 new; TDPSA; money transmission last).
6. **No code sample** (permissioned records; nothing to compile honestly).

## Owner to confirm

No relationship with the Port, the City, Cameron County, BCIC, the City of Starbase, SpaceX, MARAD, the Navy, the IMO or the European Commission; not a recycler, cash buyer or broker, marine chemist, surveyor, class society, environmental consultant, hauler, scrap dealer or law firm; no defense, government vessel, launch or space work; no site visits; synthetic-data working; offered services; cost starting points; counsel review of the rules table, the six steps, the "What the Record Holds" H2 and FAQs 4, 5 and 6; keep or drop the Starbase sentence.

## Problems found elsewhere

- Legacy Brownsville entry/markdown: Central hours, visits, LocalBusiness, unsourced steel/LNG/Starbase claims, "FSMA 204 compliance", USMCA and mill certificate content, unlinked cost, trailing-slash links.
- Legacy Huntington Beach markdown: "ITAR-compliant supply chain traceability" and an unsourced Boeing claim.
- Texas Comptroller's Port of Brownsville page swaps exports and imports in one exhibit.
