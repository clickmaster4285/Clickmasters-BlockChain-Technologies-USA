# 05 — Cannibalization Audit

**Decision: distinct, keep the URL and write the full package. No redirect.** There is no `/faqs/blockchain-development-company-shreveport` redirect in `config/content-redirects.json` (checked; Fort Collins, Huntsville and Augusta have one, Shreveport does not), so there is nothing to keep and none was added.

Checked 10 December 2026: `data/locations.js` (20 cities; none in Louisiana), `data/industries.js`, `data/hire.js`, `data/comparisons.js`, `data/process.js`, `data/howtos.js`, `data/costs.ts`, `data/services.ts` (all `blockchain-development-company-*` entries and any energy, royalty, healthcare or credential slug), registered pages in `scripts/content-pages/pages.mjs` (city pages registered before this one: Fort Collins, Huntsville), and `config/content-redirects.json`.

## Is there a twin?

| Candidate | Overlap | Verdict |
|---|---|---|
| `/locations/*` | No Louisiana or Shreveport page | No twin |
| `/services/blockchain-development-company-fort-collins`, `…-huntsville` | Same city-page frame | **Not twins.** Different city and lead use cases (research provenance; part traceability). Linked in Related |
| `/industries/blockchain-development-energy` | Energy blockchain, but its content covers RECs, carbon credits and P2P trading; no royalty content | Owner of "energy blockchain"; linked. Gas royalty records are local depth here, not a head term |
| `/industries/blockchain-development-healthcare`, `/services/healthcare-data-exchange-blockchain` | Healthcare use cases; consent, record locators, audit trails | Linked; this page covers credentials and consent only as a local section |
| `/industries/blockchain-development-logistics` | Freight networks | Linked |
| `/services/blockchain-development-healthcare`, `/services/blockchain-development-energy`, `/services/blockchain-energy-solutions` | Already 301 to the industries pages | Not linked (redirects) |
| `/services/enterprise-blockchain-solutions`, `/process/blockchain-architecture-design`, `/services/blockchain-consulting`, `/services/hyperledger-fabric-network-setup` | Platform, architecture, assessment | Linked; not targeted |
| `/cost/enterprise-blockchain-cost` | Assessment, focused pilot, healthcare records pilot, consortium ranges | Source of labelled starting points |
| Other `blockchain-development-company-<city>` entries (Augusta, Laredo, …) | Same template, other cities | Not twins; each gets its own package |

No `/industries`, `/hire` or `/locations` page targets Shreveport, so the 301 pattern does not apply.

## Keyword ownership

See 03. This page owns "blockchain development company Shreveport" and local variants only.

## Inbound links

Existing: none found beyond listing pages that read `data/services.ts`. Recommended (not applied): `/industries/blockchain-development-energy` could link "natural gas royalty records" here; the Huntsville and Fort Collins pages could add Shreveport to their Related lists.

## Duplicate entries

One `services.ts` entry (shadowed, not edited); two copies in `data/md-services.js`; three markdown sources (not routed).
