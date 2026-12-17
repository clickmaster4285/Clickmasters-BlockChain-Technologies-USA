# 05 — Cannibalization Audit

**Decision: distinct, keep the URL and write the full package. No redirect.** There is no `/faqs/blockchain-development-company-west-palm-beach` entry in `config/content-redirects.json`, so there is nothing to keep and none was added.

Checked 10 December 2026: `data/locations.js` (Florida has only `/locations/blockchain-development-miami`; no West Palm Beach or Palm Beach County page), `data/industries.js` (finance, fintech, legal, healthcare and others; no city page), `data/hire.js`, `data/comparisons.js`, `data/process.js`, `data/howtos.js`, `data/costs.ts`, `data/services.ts` (all `blockchain-development-company-*` entries and finance-related service entries), registered pages in `scripts/content-pages/pages.mjs` (ten city pages registered before this one), and `config/content-redirects.json`.

## Is there a twin?

| Candidate | Overlap | Verdict |
|---|---|---|
| `/locations/blockchain-development-miami` | Same metropolitan area; crypto exchanges, real estate tokenization, Latin America payments | **Not a twin** (different city, different uses). Not linked: its FAQ misstates Florida's 2022 money services change (10 §6) |
| `/services/blockchain-development-company-fort-lauderdale` | Same metropolitan area; Florida rows | Not a twin (vessel records). Linked from Related as another city page only |
| `/services/asset-tokenization-platform` | Fund managers, fund administrators, capital calls for **tokenized** funds | Owner of tokenization. This page does not tokenize anything; linked from Mistakes, FAQ 7 and Related |
| `/services/blockchain-private-equity-venture-capital` (legacy `data/services.ts`) | LP capital tracking, distribution waterfalls, tokenized carry, DAO funds | GP-side automation and tokenized structures; this page is investor-side records with no tokens. Not linked (legacy content with unsourced "as of 2025" market claims; 10 §6) |
| `/industries/blockchain-development-finance` | Settlement, lending, banking | Owner of finance terms; linked from Related |
| `/industries/blockchain-development-legal` | Document attestation, evidence records | Linked from Related for law firms |
| `/services/blockchain-development-company-augusta` | Business email compromise appears here as a risk | Not a twin: Augusta owns the incident record; this page has no incident workflow |
| Other city pages (Fort Collins, Huntsville, Shreveport, Laredo, Corpus Christi, Knoxville, Chattanooga, Tallahassee) | Same frame | Not twins; all linked in Related |
| `/services/enterprise-blockchain-solutions`, `/process/blockchain-architecture-design`, `/services/blockchain-consulting`, `/services/hyperledger-fabric-network-setup` | Platform, architecture, assessment | Linked; not targeted |
| `/cost/enterprise-blockchain-cost` | Assessment, focused pilot, consortium, integration add-on | Source of labelled starting points |

No `/industries`, `/hire` or `/locations` page targets West Palm Beach, so the 301 pattern does not apply.

## Lead records considered (rule 24)

| Candidate | Why not chosen |
|---|---|
| Tokenized fund interests (legacy lead) | Owned by the tokenization pages; securities questions; the brief says keep clear of tokenized-fund marketing |
| GP-side distribution waterfalls | Owned by the legacy PE/VC page; smart contract payment logic would move money |
| Fund administration records (NAV, capital accounts) | Belongs to the administrator; we are not one, and the REIT tokenization page already covers NAV records |
| Trust company records alone | Too narrow for most readers; folded into the commitment record as the approval step |
| Aerospace supplier records | Close to Huntsville's part traceability |
| Healthcare records | Close to Augusta (incident) and the healthcare industry pages |
| **Investor-side commitment record, capital call to distribution** | **Chosen**: joins the city's verified investment economy (QCEW pay and LQ, BDB, City) to family offices and Florida family trust companies; moves no money; new to the site |

## Keyword ownership

See 03. This page owns "blockchain development company West Palm Beach" and local variants plus investor-side capital call and commitment record terms.

## Inbound links

Existing: listing pages that read `data/services.ts`. Recommended (not applied): the Fort Lauderdale page could add West Palm Beach to its Related list; `/industries/blockchain-development-finance` could link "capital call records for investors" here.

## Duplicate entries

One `data/services.ts` entry only. Two `data/md-services.js` copies and three markdown copies (source text, not routed).
