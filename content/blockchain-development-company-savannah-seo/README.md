# Blockchain Development Company, Savannah (city service page): SEO Content Package

**Page:** https://clickmastersblockchaintechnologies.com/services/blockchain-development-company-savannah (URL unchanged; no `/faqs/…savannah` redirect exists, none added)
**Prepared:** 10 December 2026
**Status:** cannibalization decision (no `/locations`, `/industries` or `/hire` twin; keep as the Savannah, Georgia city page, no redirect), then the full package. Fifteenth city page and the second in Georgia (after Augusta); follows the City page pattern in `content/blockchain-development-company-fort-collins-seo/10-quality-review.md` §8 plus the Huntsville through Columbia, SC additions (three more in this package's `10-quality-review.md` §8, rules 49–51). Registered (`scripts/content-pages/pages.mjs`, `data/content-pages/index.ts`, title and description overrides) and built (13 sections, 10 FAQs), replacing the legacy `data/services.ts` entry at the same URL (that file is untouched). `seo-validate --static` (806/0/0), `check-titles` and `tsc` pass. **Render-checked** on a dev server started on port 3110 and stopped afterwards. No commit, push or deploy; git index untouched.

## Files

| File | What's in it |
|---|---|
| `01-page-audit.md` | Legacy state and errors (Eastern hours/walk-throughs, terminal superlative, Gulfstream and Hyundai claims, customs and UCC content owned elsewhere, unlinked cost, LocalBusiness, trailing-slash links) |
| `02-competitor-research.md` | 3 queries; directories, programmatic pages, vendor D&D pitches and carrier dispute portals; nobody maps 46 CFR 541 (typical ≈ 24) |
| `03-keyword-research.md` | Primary "blockchain development company Savannah"; must-not-target list (logistics and supply chain head terms, the other city pages' records) |
| `04-audience-and-search-intent.md` | Segments from the verified local economy |
| `05-cannibalization-audit.md` | **Decision: distinct, keep**; lead records considered and rejected; split with the logistics industry page's D&D paragraph |
| `06-fact-check-and-evidence.md` | BLS ×4 (EAG, API, OEWS, QCEW ×2), GPA ×3, SEDA, Hyundai, eCFR (541, 545.5), FR API and govinfo (90 FR 60579), 46 U.S.C. 41310, FMC, Georgia rows re-checked (rule 19); legacy claims removed; Georgia reuse notes |
| `07-content-strategy.md` | Positioning and a fifteen-city difference table |
| **`08-recommended-page-draft.md`** | **Metadata, owner-confirm items, body identical to file 11** |
| `09-on-page-seo-and-internal-links.md` | Metadata, heading tree, 26 internal pages + hero anchor, schema (no LocalBusiness) |
| `10-images.md` | Images and alt text (generated) |
| `10-quality-review.md` | Verification incl. render check, **SEO score 31 → 90** (typical competitor ~24), owner confirmations, problems on other pages, city-pattern additions 49–51 |
| `11-page-content.md` | Build source |
| `registration.json` | `PAGES` entry |

Images: `scripts/content-images/pages/blockchain-development-company-savannah.mjs` → `public/images/blockchain-development-company-savannah/` (`node scripts/content-images/generate.mjs blockchain-development-company-savannah`).

## Metadata

- **SEO title (54):** Savannah Blockchain Development Company | Clickmasters (was "Blockchain Development in Savannah, GA | Clickmasters")
- **Meta description (150):** Remote blockchain development for Savannah importers and port users: one shared record per container, free time to demurrage invoice. No local office.
- **H1:** Blockchain Development Company for Savannah: Container Demurrage and Detention Records, From Free Time to Invoice Dispute

## Key decisions

1. **Keep, not redirect** (file 05): no `/locations` page for Savannah; the logistics industry page keeps its generic D&D paragraph and head terms and is linked first in Related.
2. **Remote, outside the shipping business, no relationship claimed:** no office, staff, clients or visits; not an ocean carrier, terminal operator, forwarder, NVOCC, customs broker, motor carrier or law firm; no defense or military work, no clearances (no installation named). No LocalBusiness schema. Not legal advice.
3. **Angle from verified data:** BLS (219.2k jobs; TTU 56.2k largest), OEWS (transport and material moving 13.1% vs 8.8%), QCEW Chatham 2025 (marine cargo handling LQ 34.92, −18.3%; freight arrangement 4.66; general warehousing 2.40), Bryan warehousing 6.27, GPA 5.67 million TEUs → **one record per container, free time to invoice dispute**, tied to 46 CFR 541.5–541.8 in the rule's own words.
4. **Current law:** 46 CFR 541.4 (who may be billed) was set aside by the D.C. Circuit on 23 Sep 2025 and removed on 29 Dec 2025; the page says so and stores the invoice's stated basis (541.6(a)(4)). The site's logistics industry page still describes the removed section (file 10 §6).
5. **Rules:** federal first (541, 545.5, 41310), GPA's terminal schedule as evidence not law, then Augusta's Georgia rows re-checked and demoted (UETA, 10-1-912, no privacy law, money transmission and HB 945 last).
6. **No code sample** (permissioned records; nothing to compile honestly).

## Owner to confirm

No relationship with GPA, SEDA, the City, the counties, the FMC or Hyundai; not a carrier, terminal operator, forwarder, NVOCC, broker, motor carrier or law firm; no defense or military work; no site visits; synthetic-data working; offered services; cost starting points; counsel review of the rules table, the six steps, the "What the Record Checks" H2 and FAQs 4, 5 and 8; keep or drop the Hyundai sentence.

## Problems found elsewhere

- `/industries/blockchain-development-logistics` still says the FMC rule requires invoices to go to "the right party" / "sets who may be billed" (four places); 541.4 was removed on 29 Dec 2025.
- Legacy Savannah entry/markdown: Eastern hours, walk-throughs, LocalBusiness, terminal and port rank superlatives, Gulfstream/Hyundai/vehicle import claims, UCC "most US states", unlinked cost, trailing-slash links.
- SEDA's own page is inconsistent on the port's rank ("busiest" vs "third-busiest").
