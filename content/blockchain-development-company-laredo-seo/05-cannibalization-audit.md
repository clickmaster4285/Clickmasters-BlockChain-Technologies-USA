# 05 — Cannibalization Audit

**Decision: distinct, keep the URL and write the full package. No redirect.** There is no `/faqs/blockchain-development-company-laredo` redirect in `config/content-redirects.json` (checked 10 December 2026; Fort Collins, Huntsville and Augusta have one, Shreveport and Laredo do not), so there is nothing to keep and none was added.

Checked 10 December 2026: `data/locations.js` (20 cities; Texas has Austin, Dallas and Houston, no Laredo or border city), `data/industries.js`, `data/hire.js`, `data/comparisons.js`, `data/process.js`, `data/howtos.js`, `data/costs.ts`, `data/services.ts` (all `blockchain-development-company-*` entries and any supply chain, trade, cross-border or payment slug), registered pages in `scripts/content-pages/pages.mjs` (city pages registered before this one: Fort Collins, Huntsville, Shreveport), and `config/content-redirects.json`.

## Is there a twin?

| Candidate | Overlap | Verdict |
|---|---|---|
| `/locations/blockchain-development-austin`, `-dallas`, `-houston` | Texas cities, generic Texas licensing lines | **Not twins** (different cities, no border trade content). Not linked: Austin and Dallas carry unsourced company names and licensing statements (see 10 §6) |
| `/services/blockchain-development-company-fort-collins`, `…-huntsville`, `…-shreveport` | Same city-page frame | **Not twins.** Different city and lead use cases. Linked in Related |
| `/industries/blockchain-development-logistics` | Logistics blockchain; one paragraph on customs and trade documents, de minimis, domestic truckload flow | Owner of "blockchain development for logistics"; linked. The border hand-off, origin file and Texas rules are local depth here |
| `/industries/blockchain-development-supply-chain` | Product traceability across tiers | Owner; linked from the origin section |
| `/services/blockchain-development-supply-chain` | 301 to the industries page | Not linked (redirect) |
| `/services/crypto-payment-gateway-development` | Payment products | Linked from the settlement section; not targeted |
| `/services/enterprise-blockchain-solutions`, `/process/blockchain-architecture-design`, `/services/blockchain-consulting`, `/services/hyperledger-fabric-network-setup` | Platform, architecture, assessment | Linked; not targeted |
| `/cost/enterprise-blockchain-cost` | Assessment, supply chain traceability pilot, trade finance pilot, consortium, integration add-ons | Source of labelled starting points |
| `/case-studies/case-study-cross-border-payment-blockchain` | Payments case study | Not linked (case studies are illustrative; avoids implying local work) |
| Other `blockchain-development-company-<city>` entries (Augusta, Corpus Christi, …) | Same template, other cities | Not twins; each gets its own package |

No `/industries`, `/hire` or `/locations` page targets Laredo, so the 301 pattern does not apply.

## Keyword ownership

See 03. This page owns "blockchain development company Laredo" and local variants only.

## Inbound links

Existing: none found beyond listing pages that read `data/services.ts`. Recommended (not applied): `/industries/blockchain-development-logistics` could link "US-Mexico border shipments" here from its customs paragraph; the Shreveport page could add Laredo to its Related list.

## Duplicate entries

One `services.ts` entry (shadowed, not edited); two copies in `data/md-services.js`; three markdown sources (not routed).
