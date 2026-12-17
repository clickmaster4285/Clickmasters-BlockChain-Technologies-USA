# 05 — Cannibalization Audit

**Decision: distinct, keep the URL and write the full package. No redirect.** There is no `/faqs/blockchain-development-company-corpus-christi` redirect in `config/content-redirects.json` (checked 10 December 2026), so there is nothing to keep and none was added.

Checked 10 December 2026: `data/locations.js` (20 cities; Texas has Austin, Dallas and Houston, no Corpus Christi), `data/industries.js`, `data/hire.js`, `data/comparisons.js`, `data/process.js`, `data/howtos.js`, `data/costs.ts`, `data/services.ts` (all `blockchain-development-company-*` entries and any energy, carbon, commodity or trade slug), registered pages in `scripts/content-pages/pages.mjs` (city pages registered before this one: Fort Collins, Huntsville, Shreveport, Laredo), and `config/content-redirects.json`.

## Is there a twin?

| Candidate | Overlap | Verdict |
|---|---|---|
| `/locations/blockchain-development-houston` | Texas Gulf Coast energy; carbon credit tokenization, commodity trading settlement, oilfield parts | **Not a twin** (different city; its uses are trading and offsets, not export cargo records). Not linked: names ExxonMobil, Chevron and Shell without sources (see 10 §6) |
| `/locations/blockchain-development-austin`, `-dallas` | Other Texas cities | Not twins; not linked (known errors, Laredo 10 §6) |
| `/industries/blockchain-development-energy` | RECs, carbon credits, hourly certificates, P2P trading | Owner of "blockchain development for energy"; linked from the LNG section and Related. This page's cargo-evidence angle is not on it |
| `/services/commodity-tokenization` | Tokens representing commodities | Owner; linked from FAQ 8 and Related as the different product |
| `/industries/blockchain-development-logistics` | Freight documents, carrier payments | Owner; linked from the cargo section |
| `/services/blockchain-development-company-laredo` | Texas, trade documents | **Not a twin.** Laredo is import-side land border (19 CFR, ACE, USMCA, Carta Porte); this page is export-side marine energy cargo (15 CFR part 30, API MPMS 17). Linked in Related |
| `/services/blockchain-development-company-fort-collins`, `…-huntsville`, `…-shreveport` | Same city-page frame | Not twins; linked in Related |
| `/services/enterprise-blockchain-solutions`, `/process/blockchain-architecture-design`, `/services/blockchain-consulting`, `/services/hyperledger-fabric-network-setup` | Platform, architecture, assessment | Linked; not targeted |
| `/cost/enterprise-blockchain-cost` | Assessment, supply chain traceability pilot, consortium, integration add-ons | Source of labelled starting points |
| `/case-studies/case-study-carbon-credit-tokenization` | Carbon credits | Not linked (case studies are illustrative; avoids implying local work) |
| Other `blockchain-development-company-<city>` entries (Brownsville, Knoxville, …) | Same template, other cities | Not twins; each gets its own package |

No `/industries`, `/hire` or `/locations` page targets Corpus Christi, so the 301 pattern does not apply.

## Keyword ownership

See 03. This page owns "blockchain development company Corpus Christi" and local variants only.

## Inbound links

Existing: none found beyond listing pages that read `data/services.ts`. Recommended (not applied): `/industries/blockchain-development-energy` could link "LNG and crude export cargo records" here; the Laredo page could add Corpus Christi to its Related list.

## Duplicate entries

One `data/services.ts` entry only. Two `data/md-services.js` copies and two markdown copies (source text, not routed).
