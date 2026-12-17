# 05 — Cannibalization Audit

**Decision: distinct, keep the URL and write the full package. No redirect.** There is no `/faqs/blockchain-development-company-chattanooga` redirect in `config/content-redirects.json` (checked 10 December 2026: 0 matches), so there is nothing to keep and none was added.

Checked 10 December 2026: `data/locations.js` (Tennessee has only `/locations/blockchain-development-nashville`; no Chattanooga page), `data/industries.js` (18 slugs incl. logistics and insurance; no city page), `data/hire.js`, `data/comparisons.js`, `data/process.js`, `data/howtos.js`, `data/costs.ts`, `data/services.ts` (all `blockchain-development-company-*` entries), registered pages in `scripts/content-pages/pages.mjs` (city pages registered before this one: Fort Collins, Huntsville, Shreveport, Laredo, Corpus Christi, Knoxville), and `config/content-redirects.json`.

## Is there a twin?

| Candidate | Overlap | Verdict |
|---|---|---|
| `/locations/blockchain-development-nashville` | Tennessee; healthcare, music royalties, real estate | **Not a twin** (different city and uses). Not linked (unsourced figures; Knoxville 10 §6) |
| `/industries/blockchain-development-logistics` | Freight documents, POD, carrier vetting, invoice audit, payments, broker transparency | Owner of "blockchain development for logistics". Does **not** cover loss and damage claims, 49 CFR 370 or salvage. Linked from the claim H2 and Related |
| `/industries/blockchain-development-insurance` | Parametric, claims data exchange between insurers, subrogation | Owner of insurance claims terms. Freight claims against carriers are a different claim (49 CFR 370, Carmack). Linked from the sector table, the overlapping-claims H2 and Related |
| `/services/blockchain-insurance-claims-processing` | Insurance claims | Already 301 → insurance industry page; not linked |
| `/industries/blockchain-development-energy` | Grid, energy trading | Owner of the legacy "Smart Grid" angle; linked from the EPB paragraph |
| `/services/blockchain-development-company-laredo` | Freight; load record; freight settlement | **Not a twin**: Laredo's record is the cross-border load and its invoice; this page's record is the claim after loss or damage. Linked in Related |
| `/services/blockchain-development-company-knoxville` | Tennessee rules rows | Not a twin (nuclear supplier records). Shares re-checked Tennessee rows. Linked in Related |
| Other city pages (Fort Collins, Huntsville, Shreveport, Corpus Christi) | Same frame | Not twins; linked in Related |
| `/services/enterprise-blockchain-solutions`, `/process/blockchain-architecture-design`, `/services/blockchain-consulting`, `/services/hyperledger-fabric-network-setup` | Platform, architecture, assessment | Linked; not targeted |
| `/cost/enterprise-blockchain-cost` | Assessment, focused pilot, consortium, integration add-ons | Source of labelled starting points |

No `/industries`, `/hire` or `/locations` page targets Chattanooga, so the 301 pattern does not apply.

## Keyword ownership

See 03. This page owns "blockchain development company Chattanooga" and local variants plus freight claim record terms.

## Inbound links

Existing: none found beyond listing pages that read `data/services.ts`. Recommended (not applied): `/industries/blockchain-development-logistics` could link "freight loss and damage claims" here; the Knoxville page could add Chattanooga to its Related list.

## Duplicate entries

One `data/services.ts` entry only. Two `data/md-services.js` copies and two markdown copies (source text, not routed).
