# 05 — Cannibalization Audit

**Decision: distinct, keep the URL and write the full package. No redirect.** There is no `/faqs/blockchain-development-company-knoxville` redirect in `config/content-redirects.json` (checked 10 December 2026), so there is nothing to keep and none was added.

Checked 10 December 2026: `data/locations.js` (Tennessee has only `/locations/blockchain-development-nashville`; no Knoxville page), `data/industries.js` (18 slugs; no nuclear or manufacturing page), `data/hire.js`, `data/comparisons.js`, `data/process.js`, `data/howtos.js`, `data/costs.ts`, `data/services.ts` (all `blockchain-development-company-*` entries and any nuclear, energy or quality slug), registered pages in `scripts/content-pages/pages.mjs` (city pages registered before this one: Fort Collins, Huntsville, Shreveport, Laredo, Corpus Christi), and `config/content-redirects.json`.

## Is there a twin?

| Candidate | Overlap | Verdict |
|---|---|---|
| `/locations/blockchain-development-nashville` | Tennessee; healthcare, music royalties, real estate; one line on Tennessee's blockchain statute and money transmitter rules | **Not a twin** (different city and uses). Not linked: unsourced figures (see 10 §6) |
| `/industries/blockchain-development-energy` | Certificates, grid data, energy trading | Owner of "blockchain development for energy"; linked from the Part 21 H2 and Related. Nuclear supplier records are not on it |
| `/industries/blockchain-development-supply-chain` | General traceability | Owner of "blockchain development for supply chain"; linked from the heat-number H2 and Related. Nuclear quality rules are not on it |
| `/services/blockchain-development-company-huntsville` | Part traceability, defense | **Not a twin**: electronic parts, DFARS/CMMC/ITAR vs nuclear construction, Appendix B/Part 21. Linked in Related |
| `/services/blockchain-development-company-fort-collins` | Research provenance | Not a twin; this page does not use research provenance. Linked in Related |
| `/services/blockchain-development-company-shreveport`, `…-laredo`, `…-corpus-christi` | Same city-page frame | Not twins; linked in Related |
| `/services/enterprise-blockchain-solutions`, `/process/blockchain-architecture-design`, `/services/blockchain-consulting`, `/services/hyperledger-fabric-network-setup` | Platform, architecture, assessment | Linked; not targeted |
| `/cost/enterprise-blockchain-cost` | Assessment, supply chain traceability pilot, consortium, integration add-ons | Source of labelled starting points |
| `/case-studies/case-study-manufacturing-supply-chain-blockchain` | Manufacturing traceability | Not linked (case studies are illustrative; avoids implying local work) |
| Other `blockchain-development-company-<city>` entries (Chattanooga, Augusta, …) | Same template, other cities | Not twins; each gets its own package. Augusta's legacy entry also mentions nuclear supplier records (see 03) |

No `/industries`, `/hire` or `/locations` page targets Knoxville, so the 301 pattern does not apply.

## Keyword ownership

See 03. This page owns "blockchain development company Knoxville" and local variants only.

## Inbound links

Existing: none found beyond listing pages that read `data/services.ts`. Recommended (not applied): `/industries/blockchain-development-supply-chain` could link "nuclear supplier quality records" here; the Huntsville page could add Knoxville to its Related list.

## Duplicate entries

One `data/services.ts` entry only. Two `data/md-services.js` copies and five markdown copies (source text, not routed).
