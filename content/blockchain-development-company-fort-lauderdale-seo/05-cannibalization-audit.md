# 05 — Cannibalization Audit

**Decision: distinct, keep the URL and write the full package. No redirect.** There is no `/faqs/blockchain-development-company-fort-lauderdale` redirect in `config/content-redirects.json` (checked 10 December 2026: 0 matches), so there is nothing to keep and none was added.

Checked 10 December 2026: `data/locations.js` (20 slugs; Florida has only `/locations/blockchain-development-miami`; no Fort Lauderdale page and no Florida state page), `data/industries.js` (18 slugs incl. logistics, finance, insurance, real estate; no city page; "maritime" appears only in the logistics page's Federal Maritime Commission detention and demurrage rows), `data/hire.js`, `data/comparisons.js`, `data/process.js`, `data/howtos.js`, `data/costs.ts`, `data/services.ts` (all `blockchain-development-company-*` entries), registered pages in `scripts/content-pages/pages.mjs` (city pages registered before this one: Fort Collins, Huntsville, Shreveport, Laredo, Corpus Christi, Knoxville, Chattanooga, Tallahassee; no page mentions yachts, documented vessels or ch. 326/328), and `config/content-redirects.json`.

## Is there a twin?

| Candidate | Overlap | Verdict |
|---|---|---|
| `/locations/blockchain-development-miami` | South Florida; crypto exchanges, real estate tokenization, Latin America payments | **Not a twin** (different city and uses). Not linked: its FAQ says a "Florida Digital Assets Bill (2023)" put certain crypto activity outside money transmission rules, which the statutes do not support (10 §6). Its terms ("Miami", "South Florida crypto", statewide Florida) are not targeted |
| `/industries/blockchain-development-logistics` | Port, terminal and container events; FMC detention and demurrage | Owner of port logistics. Linked from the economy table and Related |
| `/services/asset-tokenization-platform` | Tokenizing real-world assets | Owner of yacht tokenization questions. Linked from FAQ 7 and Related |
| `/industries/blockchain-development-finance` | Lending and settlement | Linked in Related; not targeted |
| Corpus Christi city page | Port cargo records (crude, LNG) | Not a twin; Port Everglades cargo and fuel appear here only as economy facts |
| Tallahassee city page | Florida rules rows | Not a twin; Florida rows reused after re-check, ch. 119 dropped (rule 19) |
| Other city pages | Same frame | Not twins; linked in Related |
| `/services/enterprise-blockchain-solutions`, `/process/blockchain-architecture-design`, `/services/blockchain-consulting`, `/services/hyperledger-fabric-network-setup` | Platform, architecture, assessment | Linked; not targeted |
| `/cost/enterprise-blockchain-cost` | Assessment, focused pilot, consortium, integration add-ons | Source of labelled starting points |

No `/industries`, `/hire` or `/locations` page targets Fort Lauderdale, so the 301 pattern does not apply.

## Lead records considered (rule 24)

| Candidate | Why not |
|---|---|
| Port Everglades cargo and fuel documents | Corpus Christi owns cargo; the logistics page owns terminal events |
| Cruise passenger or ship-call records | Port operations; would imply a port relationship |
| Yacht tokenization / fractional ownership | Asset tokenization page; securities questions; Miami owns tokenization terms |
| Crypto payments for yacht sales | Miami owns crypto payments; money services licensing; would read as escrow/custody |
| Aviation maintenance records at FLL | Close to Huntsville's part traceability |
| Hotel and tourism loyalty | No multi-party ledger case; not distinctive |
| **One record per vessel through a sale (title and liens, survey, refit, closing)** | **Chosen**: follows from the QCEW concentration of boat dealers, marinas and water transportation; parties are separate licensed trades; federal (46 CFR 67) and Florida (ch. 326, ch. 328) rules with dated text; no other page covers it |

## Keyword ownership

See 03. This page owns "blockchain development company Fort Lauderdale" and local variants plus vessel record terms.

## Inbound links

Existing: none found beyond listing pages that read `data/services.ts`. Recommended (not applied): the Tallahassee page could add Fort Lauderdale to its Related list; `/industries/blockchain-development-logistics` could link "yacht and vessel ownership records" here.

## Duplicate entries

One `data/services.ts` entry only. Two `data/md-services.js` copies and three markdown copies (source text, not routed).
