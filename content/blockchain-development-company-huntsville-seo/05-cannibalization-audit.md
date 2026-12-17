# 05 — Cannibalization Audit

**Decision: distinct, keep the URL and write the full package. No redirect.** Keep the existing 301 `/faqs/blockchain-development-company-huntsville` → `/services/blockchain-development-company-huntsville` in `config/content-redirects.json` (unchanged).

Checked 10 December 2026: `data/locations.js` (20 cities; none in Alabama), `data/industries.js`, `data/hire.js`, `data/comparisons.js`, `data/process.js`, `data/howtos.js`, `data/costs.ts`, `data/services.ts` (all `blockchain-development-company-*` entries and any aerospace/defense slug: none exists), registered pages in `scripts/content-pages/pages.mjs` (only city page registered before this one: Fort Collins), and `config/content-redirects.json`.

## Is there a twin?

| Candidate | Overlap | Verdict |
|---|---|---|
| `/locations/*` | No Alabama or Huntsville page | No twin |
| `/services/blockchain-development-company-fort-collins` | Same city-page pattern; manufacturer records, research provenance | **Not a twin.** Different city, different lead use case. Linked in Related |
| `/industries/blockchain-development-supply-chain` | Supplier networks generally | Owner of "supply chain" depth; linked |
| `/industries/blockchain-development-government` | Public-sector records | Linked; this page does not target government work (and claims none) |
| `/services/enterprise-blockchain-solutions`, `/services/hyperledger-fabric-network-setup`, `/process/blockchain-architecture-design`, `/services/blockchain-advisory-security`, `/services/blockchain-consulting` | Platform, architecture, security, assessment | Linked; not targeted |
| `/cost/enterprise-blockchain-cost` | Assessment, traceability pilot and consortium ranges | Source of labelled starting points |
| Legacy internal link `/blockchain-aerospace-defense-manufacturing/` | Would be the natural owner of aerospace/defense depth | **Does not exist** (no route, no data entry). Not linked |
| Other `blockchain-development-company-<city>` entries (Augusta, Shreveport, …) | Same template, other cities | Not twins; each gets its own package |

No `/industries`, `/hire` or `/locations` page targets Huntsville, so the 301 pattern does not apply.

## Keyword ownership

See 03. This page owns "blockchain development company Huntsville" and local variants only.

## Inbound links

Existing: `/faqs/blockchain-development-company-huntsville` (301 here). Recommended (not applied): `/industries/blockchain-development-supply-chain` could link "electronic part traceability across supplier tiers" here; `/services/blockchain-development-company-fort-collins` could link back in its Related list.

## Duplicate entries

One `services.ts` entry (shadowed, not edited); two copies in `data/md-services.js`; four markdown sources (not routed).
