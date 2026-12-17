# 05 — Cannibalization Audit

**Decision: distinct, keep the URL and write the full package. No new redirect.** The existing `/faqs/blockchain-development-company-augusta` → `/services/blockchain-development-company-augusta` 301 in `config/content-redirects.json` (line 36) is kept; its target is this live URL.

Checked 10 December 2026: `data/locations.js` (Georgia has only `/locations/blockchain-development-atlanta`; no Augusta or South Carolina page), `data/industries.js` (healthcare, insurance, government, HR and others; no city page), `data/hire.js`, `data/comparisons.js`, `data/process.js`, `data/howtos.js`, `data/costs.ts`, `data/services.ts` (all `blockchain-development-company-*` entries), registered pages in `scripts/content-pages/pages.mjs` (nine city pages registered before this one), and `config/content-redirects.json`.

## Is there a twin?

| Candidate | Overlap | Verdict |
|---|---|---|
| `/locations/blockchain-development-atlanta` | Georgia; payments and fintech, supply chain | **Not a twin** (different city and uses). Not linked (unsourced superlatives; see 10 §6) |
| `/industries/blockchain-development-healthcare` | Clinical records, consent, provider credentialing, trial records; mentions a "log anchoring job" in its architecture table | Owner of healthcare terms. Does **not** cover breach notification timelines or incident evidence hand-offs. Linked from the incident H2 and Related |
| `/services/healthcare-data-exchange-blockchain` | Record sharing between providers | Owner of data exchange; linked in Related |
| `/services/blockchain-advisory-security` | Incident response **for blockchain systems** (exploits, pause, SEAL 911) | Different subject (incidents on a ledger vs a ledger recording incidents elsewhere). Linked from the hand-offs H2 and Related |
| `/industries/blockchain-development-insurance` | Claims data between insurers | Insurer appears only as a party to the timeline; linked in Related |
| `/services/blockchain-development-company-knoxville` | Commercial nuclear supplier records (rule 24) | **Not a twin**; this page leaves nuclear out and points there once |
| `/services/blockchain-development-company-huntsville` | Defense-adjacent city; no-clearance boundary | Not a twin (part traceability). Linked in Related |
| Other city pages (Fort Collins, Shreveport, Laredo, Corpus Christi, Chattanooga, Tallahassee, Fort Lauderdale) | Same frame | Not twins; four linked in Related |
| `/services/enterprise-blockchain-solutions`, `/process/blockchain-architecture-design`, `/services/blockchain-consulting`, `/services/hyperledger-fabric-network-setup` | Platform, architecture, assessment | Linked; not targeted |
| `/cost/enterprise-blockchain-cost` | Assessment, focused pilot, integration add-ons | Source of labelled starting points |

No `/industries`, `/hire` or `/locations` page targets Augusta, so the 301 pattern does not apply.

## Keyword ownership

See 03. This page owns "blockchain development company Augusta" and local variants plus security incident record terms.

## Inbound links

Existing: the `/faqs/…augusta` 301 and listing pages that read `data/services.ts`. Recommended (not applied): `/services/blockchain-advisory-security` could link "incident records for organizations outside blockchain" here; the Knoxville page could add Augusta to its Related list.

## Duplicate entries

One `data/services.ts` entry only. Two `data/md-services.js` copies and two markdown copies (source text, not routed).
