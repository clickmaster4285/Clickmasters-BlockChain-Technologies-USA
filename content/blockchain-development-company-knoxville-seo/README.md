# Blockchain Development Company, Knoxville (city service page): SEO Content Package

**Page:** https://clickmastersblockchaintechnologies.com/services/blockchain-development-company-knoxville (URL unchanged; no `/faqs/…knoxville` redirect exists)
**Prepared:** 10 December 2026
**Status:** cannibalization decision (no `/locations`, `/industries` or `/hire` twin; keep as the Knoxville city page, no redirect), then the full package. Sixth city page and first in Tennessee (Chattanooga next); follows the City page pattern in `content/blockchain-development-company-fort-collins-seo/10-quality-review.md` §8 plus the Huntsville, Shreveport, Laredo and Corpus Christi additions (three more in this package's `10-quality-review.md` §8). Registered (`scripts/content-pages/pages.mjs`, `data/content-pages/index.ts`, title and description overrides) and built (13 sections, 10 FAQs), replacing the legacy `data/services.ts` entry at the same URL (that file is untouched). `seo-validate --static` (794/0/0), `check-titles` and `tsc` pass. **Render-checked** on a dev server started on port 3110 and stopped afterwards. Not committed or deployed.

## Files

| File | What's in it |
|---|---|
| `01-page-audit.md` | Legacy state and errors (Eastern Time/on-site visits/travel, uncited Tennessee statute paraphrase and "early state", ORNL superlatives, LocalBusiness schema, dead links) |
| `02-competitor-research.md` | 3 queries; templated agency pages, directories, nuclear-blockchain commentary (typical ≈ 31); gaps |
| `03-keyword-research.md` | Primary "blockchain development company Knoxville"; must-not-target list; overlap with the other five city pages; Chattanooga and Augusta warnings |
| `04-audience-and-search-intent.md` | Segments from the verified local economy |
| `05-cannibalization-audit.md` | **Decision: distinct, keep**; Nashville /locations is another city; no redirect to keep |
| `06-fact-check-and-evidence.md` | Knoxville Chamber ×2, ORNL report (Sept 2026), Federal Register (Kairos), NRC 26-079 (Clinch River), BLS ×2, NNSA, eCFR (10 CFR 50 App. B, Part 21, Part 810), ASME; Tennessee statute, money transmission/TDFI, kiosk ban and TIPA partly verified (state sites unreachable); **Chattanooga reuse table**; legacy claims removed |
| `07-content-strategy.md` | Positioning and a six-city difference table |
| **`08-recommended-page-draft.md`** | **Metadata, owner-confirm items, body identical to file 11** |
| `09-on-page-seo-and-internal-links.md` | Metadata, heading tree, 17 internal destinations, schema (no LocalBusiness) |
| `10-images.md` | Images and alt text (generated) |
| `10-quality-review.md` | Verification incl. render check, **SEO score 35 → 90** (typical competitor ~31), owner confirmations, problems on other pages, city-pattern additions 22–24 |
| `11-page-content.md` | Build source |
| `registration.json` | `PAGES` entry |

Images: `scripts/content-images/pages/blockchain-development-company-knoxville.mjs` → `public/images/blockchain-development-company-knoxville/` (`node scripts/content-images/generate.mjs blockchain-development-company-knoxville`).

## Metadata

- **SEO title (55):** Knoxville Blockchain Development Company | Clickmasters (was "Blockchain Development Company in Knoxville | Clickmasters")
- **Meta description (142):** Remote blockchain development for Knoxville nuclear suppliers and manufacturers: shared quality records, dedication evidence, no local office.
- **H1:** Blockchain Development Company for Knoxville: Nuclear Supplier Quality Records, Dedication Evidence and Defect Notice Trails

## Key decisions

1. **Keep, not redirect** (file 05): no `/locations` page for Knoxville; the Nashville page is another city and is not linked.
2. **Remote, no DOE/national-security work, not a QA supplier:** no office, staff, clients, contracts or site visits; no DOE, NNSA or national-security work and no clearances; no relationship with ORNL, Y-12, UT or TVA; not a nuclear QA supplier or dedicating entity, no Appendix B/NQA-1 program, no Part 21 evaluations, nothing safety-related. No LocalBusiness schema.
3. **Angle from verified data:** Chamber "Big 3" (UTK, ORNL, TVA), ORNL (FY2025 $2.8B, 7,427 staff, 92%+ in the metro), NRC actions in Oak Ridge (Kairos Hermes completion extended to 30 Apr 2029; TVA Clinch River SMR permit approved 29 Sept 2026), BLS (458.7k jobs, manufacturing 43.5k) → one record per heat number for nuclear construction suppliers leads; Part 21 notice trail second.
4. **Different from Fort Collins and Huntsville:** no research provenance; no electronic parts, DFARS, CMMC or ITAR; rules are 10 CFR 50 App. B, Part 21, Part 810 and NQA-1 (standard, not law).
5. **Tennessee rows:** Tenn. Code 47-10-201/202 (2018), money transmission (MTMA effective 1 Jan 2024; TDFI 2015 memo; 2026 kiosk ban), TIPA (effective 1 Jul 2025). Partly verified; stated on the page. Chattanooga can reuse all four after a same-day re-check (file 06). Not legal or export-control advice.
6. **No code sample** (permissioned records; nothing to compile honestly).

## Owner to confirm

No DOE/national-security work or clearances; not a QA supplier or dedicating entity; no site visits; no controlled technical data or control-system access; placeholder-data way of working; offered services; no relationship with named organizations; cost starting points; legal review of the rules table and FAQs 6–8.

## Problems found elsewhere

- Nashville `/locations` page: unsourced healthcare/real-estate claims, named company with a hospital count, uncited Tennessee licensing line.
- Legacy Knoxville markdown/`md-services.js` superlatives and dead links; shadowed `services.ts` entry keeps Eastern Time/on-site visits/travel/LocalBusiness.
- Chattanooga legacy entry ("Smart Grid Pioneer", LocalBusiness, unsourced EPB superlative); Augusta legacy entry overlaps this page's nuclear supplier lead.
- Empty `id="S:0"` hidden boundary in dev renders of content pages (template; also on Corpus Christi).
