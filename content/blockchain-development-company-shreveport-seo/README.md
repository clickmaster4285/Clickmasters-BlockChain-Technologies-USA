# Blockchain Development Company, Shreveport (city service page): SEO Content Package

**Page:** https://clickmastersblockchaintechnologies.com/services/blockchain-development-company-shreveport (URL unchanged; no `/faqs/…shreveport` redirect exists)
**Prepared:** 10 December 2026
**Status:** cannibalization decision (no `/locations`, `/industries` or `/hire` twin; keep as the Shreveport city page, no redirect), then the full package. Third city page; follows the City page pattern in `content/blockchain-development-company-fort-collins-seo/10-quality-review.md` §8 and the Huntsville additions (three more in this package's `10-quality-review.md` §8). Registered (`scripts/content-pages/pages.mjs`, `data/content-pages/index.ts`, title and description overrides) and built (14 sections, 10 FAQs), replacing the legacy `data/services.ts` entry at the same URL (that file is untouched). `seo-validate --static` (791/0/0), `check-titles` and `tsc` pass. **Render-checked** on a dev server started on port 3110 and stopped afterwards. Not committed or deployed.

## Files

| File | What's in it |
|---|---|
| `01-page-audit.md` | Legacy state and errors (implied defense work, Central Time/on-site claims, unsourced superlative, code deciding royalties, wrong cost row, LocalBusiness schema, dead link) |
| `02-competitor-research.md` | 3 queries; directories and templated parish pages (typical ≈ 31); gaps |
| `03-keyword-research.md` | Primary "blockchain development company Shreveport"; must-not-target list; overlap with Fort Collins and Huntsville |
| `04-audience-and-search-intent.md` | Segments from the verified local economy |
| `05-cannibalization-audit.md` | **Decision: distinct, keep**; no Louisiana location page; no redirect to keep |
| `06-fact-check-and-evidence.md` | BLS, Louisiana DCE, EIA, LED, NLEP, eCFR (45 CFR 164.312), OFI (VCBA page, Act 923 memo PDF read, Securities); Mineral Code; Louisiana Data Privacy Act (secondary); unreachable sites noted; legacy claims removed |
| `07-content-strategy.md` | Positioning and a Fort Collins / Huntsville / Shreveport difference table |
| **`08-recommended-page-draft.md`** | **Metadata, owner-confirm items, body identical to file 11** |
| `09-on-page-seo-and-internal-links.md` | Metadata, heading tree, 16 internal destinations, schema (no LocalBusiness) |
| `10-images.md` | Images and alt text (generated) |
| `10-quality-review.md` | Verification incl. render check, **SEO score 33 → 89** (typical competitor ~31), owner confirmations, problems on other pages, city-pattern additions |
| `11-page-content.md` | Build source |
| `registration.json` | `PAGES` entry |

Images: `scripts/content-images/pages/blockchain-development-company-shreveport.mjs` → `public/images/blockchain-development-company-shreveport/` (`node scripts/content-images/generate.mjs blockchain-development-company-shreveport`).

## Metadata

- **SEO title (56):** Shreveport Blockchain Development Company | Clickmasters (was "Blockchain Development in Shreveport, LA | Clickmasters")
- **Meta description (141):** Remote blockchain development for Shreveport-Bossier gas, healthcare and freight teams: royalty records, PHI kept off-chain, no local office.
- **H1:** Blockchain Development Company for Shreveport-Bossier: Gas Royalty Records, Healthcare Credentials and Freight Custody

## Key decisions

1. **Keep, not redirect** (file 05): no `/locations` page for Shreveport or Louisiana.
2. **Remote and uncleared, stated plainly:** no office, staff, clients or contracts; no clearances or CMMC status; no Barksdale or defense work. No LocalBusiness schema.
3. **Angle from verified data:** BLS (trade/transport and education/health the two largest supersectors), DCE (Caddo and Bossier primary Haynesville parishes), EIA (14.9 Bcf/d in 2025), LED ($18B planned data centers), NLEP (rail, customs port, FTZ) → gas royalty records lead; healthcare credentials and consent; equipment and freight custody.
4. **Louisiana rules:** VCBA (license since 1 July 2023), Act 923 of 2026 (sunset repealed, effective 1 Aug 2026), Louisiana Data Privacy Act (effective 1 Jan 2027), Mineral Code royalty notice, OFI Securities Division. Not legal advice.
5. **No code sample** (permissioned records; nothing to compile honestly).

## Owner to confirm

No clearances/CMMC and no defense work; placeholder-data way of working; offered services; no relationship with any named organization; cost starting points; legal review of the Louisiana rules table and HIPAA paragraph.

## Problems found elsewhere

- Legacy Shreveport markdown and `data/md-services.js` keep the unsourced Willis-Knighton superlative; the shadowed `services.ts` entry keeps "defense suppliers around Barksdale", Central Time/on-site promises, LocalBusiness and a dead link.
- `md/locations/01_…` says "Louisiana cities we serve"; the Laredo legacy entry has the same Central Time/on-site/LocalBusiness pattern.
