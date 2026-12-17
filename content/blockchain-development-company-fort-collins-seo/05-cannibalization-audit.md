# 05 — Cannibalization Audit

**Decision: distinct, keep the URL and write the full package. No redirect.** Keep the existing 301 `/faqs/blockchain-development-company-fort-collins` → `/services/blockchain-development-company-fort-collins` in `config/content-redirects.json` (unchanged).

Checked 10 December 2026: `data/locations.js`, `app/locations/[slug]`, `data/industries.js`, `data/hire.js`, `data/comparisons.js`, `data/process.js`, `data/howtos.js`, `data/costs.ts`, `data/services.ts` (all `blockchain-development-company-*` entries), registered pages in `scripts/content-pages/pages.mjs` (no city or location page registered before this one), and `config/content-redirects.json`.

## Is there a twin?

| Candidate | Overlap | Verdict |
|---|---|---|
| `/locations/blockchain-development-denver` (`data/locations.js`) | Colorado statewide angle: energy, mining, cannabis, Digital Token Act | **Not a twin.** Different city and head term. It owns "Colorado"/"Denver". Not linked from this page because it still describes the Digital Token Act as current (see 10 §6) |
| Other `/locations/*` (20 cities) | None in Colorado besides Denver; none for Fort Collins | No twin |
| `/industries/blockchain-development-agriculture`, `-energy`, `-supply-chain` | Sector pages | Linked from sections and Related; this page uses them as owners of sector depth |
| `/services/blockchain-development-food-safety` | FSMA 204 in depth | Linked; this page gives only the date and a one-paragraph summary |
| `/services/blockchain-regenerative-agriculture` | Soil carbon MRV | Linked; the legacy carbon section was dropped to avoid overlap |
| `/services/enterprise-blockchain-solutions`, `/services/blockchain-consulting` | Permissioned networks, assessments | Linked in Related |
| `/cost/enterprise-blockchain-cost` | Pilot and assessment ranges | Source of labelled starting points |
| Other `blockchain-development-company-<city>` entries in `services.ts` (Huntsville, Augusta, Shreveport, …) | Same template, other cities | Not twins; each will get its own package |

No `/industries`, `/hire` or `/locations` page targets Fort Collins, so the 301 pattern does not apply.

## Keyword ownership

See 03. This page owns "blockchain development company Fort Collins" and local variants only.

## Inbound links

Existing: `/faqs/blockchain-development-company-fort-collins` (301 here). Recommended (not applied): when the Denver location page is corrected, it could link "Fort Collins" here; it already lists "Colorado cities we serve: … Fort Collins" in `md/locations/01_to_50_location_pages.md` (source only).

## Duplicate entries

One `services.ts` entry (shadowed, not edited); two copies in `data/md-services.js`; three markdown sources (not routed).
