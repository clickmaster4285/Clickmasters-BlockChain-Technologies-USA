# Blockchain Development Company, Corpus Christi (city service page): SEO Content Package

**Page:** https://clickmastersblockchaintechnologies.com/services/blockchain-development-company-corpus-christi (URL unchanged; no `/faqs/…corpus-christi` redirect exists)
**Prepared:** 10 December 2026
**Status:** cannibalization decision (no `/locations`, `/industries` or `/hire` twin; keep as the Corpus Christi city page, no redirect), then the full package. Fifth city page and second in Texas; follows the City page pattern in `content/blockchain-development-company-fort-collins-seo/10-quality-review.md` §8 plus the Huntsville, Shreveport and Laredo additions (three more in this package's `10-quality-review.md` §8). Registered (`scripts/content-pages/pages.mjs`, `data/content-pages/index.ts`, title and description overrides) and built (13 sections, 10 FAQs), replacing the legacy `data/services.ts` entry at the same URL (that file is untouched). `seo-validate --static` (793/0/0), `check-titles` and `tsc` pass. **Render-checked** on a dev server started on port 3110 and stopped afterwards. Not committed or deployed.

## Files

| File | What's in it |
|---|---|
| `01-page-audit.md` | Legacy state and errors (Central Time/site visits, unsourced "leading US crude export port", Army depot/aviation lines, undated EU claim, LocalBusiness schema, non-canonical links) |
| `02-competitor-research.md` | 3 queries; directories, one templated city page, explainers and LNG tracing projects (typical ≈ 30); gaps |
| `03-keyword-research.md` | Primary "blockchain development company Corpus Christi"; must-not-target list; overlap with the other four city pages and the energy page |
| `04-audience-and-search-intent.md` | Segments from the verified local economy |
| `05-cannibalization-audit.md` | **Decision: distinct, keep**; Houston /locations is another city; no redirect to keep |
| `06-fact-check-and-evidence.md` | Port of Corpus Christi (Jan 2026 release), EIA ×2, CCREDC, BLS, army.mil, API standards plan, eCFR (15 CFR 30.4, 30.5, 30.10), European Parliament, EPA, Texas DIR; Texas MSMA/SM 1037 partly verified (sites unreachable again); legacy claims removed |
| `07-content-strategy.md` | Positioning and a five-city difference table |
| **`08-recommended-page-draft.md`** | **Metadata, owner-confirm items, body identical to file 11** |
| `09-on-page-seo-and-internal-links.md` | Metadata, heading tree, 16 internal destinations, schema (no LocalBusiness) |
| `10-images.md` | Images and alt text (generated) |
| `10-quality-review.md` | Verification incl. render check, **SEO score 35 → 90** (typical competitor ~33), owner confirmations, problems on other pages, city-pattern additions 19–21 |
| `11-page-content.md` | Build source |
| `registration.json` | `PAGES` entry |

Images: `scripts/content-images/pages/blockchain-development-company-corpus-christi.mjs` → `public/images/blockchain-development-company-corpus-christi/` (`node scripts/content-images/generate.mjs blockchain-development-company-corpus-christi`).

## Metadata

- **SEO title (60):** Corpus Christi Blockchain Development Company | Clickmasters (was "Blockchain Development in Corpus Christi, TX | Clickmasters")
- **Meta description (147):** Remote blockchain development for Corpus Christi crude and LNG exporters and terminals: shared cargo records, inspection evidence, no local office.
- **H1:** Blockchain Development Company for Corpus Christi: Export Cargo Records, Inspection Evidence and LNG Methane Data

## Key decisions

1. **Keep, not redirect** (file 05): no `/locations` page for Corpus Christi; Houston, Austin and Dallas pages are other cities and are not linked.
2. **Remote, not an intermediary, no defense work:** no office, staff, clients, contracts or site visits; not a cargo inspector, laboratory or export filer; no clearances, CMMC status or ITAR registration. No LocalBusiness schema.
3. **Angle from verified data:** Port (203.4M tons in 2025, crude 127.4M, LNG 18.6M, +15.4%), EIA (Stage 3, six of seven trains exporting by Sept 2026), CCREDC (energy and steel Tier 1), BLS (mining, logging and construction 26.7k of 203.5k jobs) → one record per crude cargo leads; LNG methane evidence second; plant custody transfers.
4. **Different from Laredo:** export-side marine energy cargo (15 CFR part 30, API MPMS 17) instead of import-side land border (19 CFR, ACE, USMCA, Carta Porte). Texas MSMA/SM 1037/TDPSA re-checked and demoted to "only if payments or personal data".
5. **Rules:** 15 CFR 30.4/30.5/30.10, API MPMS 17.1/17.5/17.10.1/8.6 (standards, not law), EU Methane Regulation (postponement endorsed by Parliament 26 Nov 2026, Council pending), EPA GHGRP (reconsideration not final), Texas MSMA/SM 1037, TDPSA. Not legal, export-control or emissions-reporting advice.
6. **No code sample** (permissioned records; nothing to compile honestly).

## Owner to confirm

Not an inspector/laboratory/export filer; no defense work; no site visits; no control-system access; placeholder-data way of working; offered services; no relationship with named organizations; cost starting points; legal review of the rules table, EU methane paragraph and Texas MSMA/SM 1037 row.

## Problems found elsewhere

- Houston `/locations` page: unsourced named energy companies, "Carbon credit tokenization" credibility pill, "ESG compliance" and "highest-value ... in 2025" FAQ.
- Legacy Corpus Christi markdown/`md-services.js` superlatives and dead links; shadowed `services.ts` entry keeps Central Time/site visits/LocalBusiness; Knoxville legacy entry has the same pattern (Eastern Time, on-site visits, travel).
- Still open from Laredo: Austin/Dallas licensing lines and company names; logistics page `[CONFIRM]` next to a rendered claim.
