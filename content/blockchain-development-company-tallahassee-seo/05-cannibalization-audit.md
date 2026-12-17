# 05 — Cannibalization Audit

**Decision: distinct, keep the URL and write the full package. No redirect.** There is no `/faqs/blockchain-development-company-tallahassee` redirect in `config/content-redirects.json` (checked 10 December 2026: 0 matches), so there is nothing to keep and none was added.

Checked 10 December 2026: `data/locations.js` (Florida has only `/locations/blockchain-development-miami`; no Tallahassee page), `data/industries.js` (18 slugs incl. government and education; no city page), `data/hire.js`, `data/comparisons.js` (`blockchain-government-solutions`; `/services/blockchain-government-solutions` is already a 301 to the government industry page), `data/process.js`, `data/howtos.js`, `data/costs.ts`, `data/services.ts` (all `blockchain-development-company-*` entries), registered pages in `scripts/content-pages/pages.mjs` (city pages registered before this one: Fort Collins, Huntsville, Shreveport, Laredo, Corpus Christi, Knoxville, Chattanooga), and `config/content-redirects.json`.

## Is there a twin?

| Candidate | Overlap | Verdict |
|---|---|---|
| `/locations/blockchain-development-miami` | Florida; crypto exchanges, real estate tokenization, Latin America payments | **Not a twin** (different city and uses). Not linked: its FAQ says a "Florida Digital Assets Bill (2023)" put certain crypto activity outside money transmission rules, which the statutes checked here do not support (10 §6) |
| `/industries/blockchain-development-government` | Public records integrity, procurement and benefits audit trails, credential trust lists, election custody; general FOIA/state open-records paragraph | Owner of "blockchain development for government". Does **not** cover s. 119.0701, contractor request routing, the 8-business-day notice or contract-end transfer. Linked from the request H2 and Related |
| `/industries/blockchain-development-education` | Diplomas, transcripts, learner records, badges, CE credits, research records | Owner of the legacy page's credential angle. Linked from the sector table and Related |
| `/services/blockchain-nonprofit-grant-management` | Subaward and subrecipient tracking (2 CFR 200) | Considered as a lead (university subawards) and rejected because that page owns it; not linked |
| `/case-studies/case-study-blockchain-government-procurement` | Sealed bids | Not linked (would imply government work) |
| City pages (Fort Collins, Huntsville, Shreveport, Laredo, Corpus Christi, Knoxville, Chattanooga) | Same frame | Not twins; linked in Related |
| `/services/enterprise-blockchain-solutions`, `/process/blockchain-architecture-design`, `/services/blockchain-consulting`, `/services/hyperledger-fabric-network-setup` | Platform, architecture, assessment | Linked; not targeted |
| `/cost/enterprise-blockchain-cost` | Assessment, focused pilot, integration add-ons | Source of labelled starting points |

No `/industries`, `/hire` or `/locations` page targets Tallahassee, so the 301 pattern does not apply.

## Lead records considered (rule 24)

| Candidate | Why not |
|---|---|
| Verifiable diplomas and licences (legacy) | Education and government industry pages |
| MagLab user data, invention disclosures | Fort Collins (research provenance; its page names invention disclosures) |
| University subawards | Grant management page |
| NIL deals, student-housing deposits | Not the city's defining economy; weak multi-party ledger case |
| Prime/subcontractor invoice and prompt payment (s. 287.0585) | Close to Laredo's settlement record and the government page's procurement trail |
| **Contractor public records request and contract-end transfer (s. 119.0701)** | **Chosen**: follows from the largest supersector (government) and the professional services cluster; a Florida statute with dated steps; several parties; no other page covers it |

## Keyword ownership

See 03. This page owns "blockchain development company Tallahassee" and local variants plus contractor public records request terms.

## Inbound links

Existing: none found beyond listing pages that read `data/services.ts`. Recommended (not applied): `/industries/blockchain-development-government` could link "Florida contractor public records requests" here; the Chattanooga page could add Tallahassee to its Related list.

## Duplicate entries

One `data/services.ts` entry only. Two `data/md-services.js` copies and three markdown copies (source text, not routed).
