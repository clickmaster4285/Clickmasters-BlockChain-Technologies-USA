# 09 — On-Page SEO and Internal Links

## 1. Metadata

| Field | Value | Check |
|---|---|---|
| Title | Blockchain for Real Estate Agents & Brokers \| Clickmasters | 58 chars, 526px (limit 60 chars / 561px, `scripts/check-titles.cjs` glyph table). Replaces the 2026 override "Blockchain for Real Estate Agents \| Clickmasters" (433px) to add the brokerage buyer. "…Agents and Brokerages" (63 chars, 580px) and "…Agents & Brokerages" (61 chars, 560px) fail the 60-char limit |
| Meta description | Blockchain for real estate agents and brokerages: earnest money records, signed wire instructions, agreement trails and commission splits under state law. | 154 chars (validator limit 155); in `config/description-overrides.ts` and `pages.mjs` meta. First draft (164) failed the limit |
| H1 | Blockchain for Real Estate Agents and Brokerages: Earnest Money, Wire Safety and Deal Records | 93 chars; primary keyword first |
| URL | /services/blockchain-development-real-estate-agents | Unchanged |
| OG | og-blockchain-development-real-estate-agents.webp, 1200×630 | Replaces the site-wide fallback |

## 2. Heading tree

- H1 Blockchain for Real Estate Agents and Brokerages: Earnest Money, Wire Safety and Deal Records
  - H2 What Blockchain Development for Real Estate Agents Covers
  - H2 Brokerage Rules That Shape the Design
  - H2 Earnest Money: What a Smart Contract Can and Cannot Do
  - H2 Wire Fraud: Signed Payment Instructions
  - H2 Buyer Agreements and Transaction Records
  - H2 Commission Splits and Referral Payments
  - H2 Listing Data and the MLS
  - H2 Tokenized Property and NFT Listings: Where Agents Fit
  - H2 Reference Architecture: What Goes On-Chain and What Stays Off-Chain
  - H2 How an Engagement Works
  - H2 Cost and Timeline
  - H2 When Blockchain Is Not the Right Fit
  - H2 Related
  - H2 FAQ (11 × H3)
  - H2 Plan Your Brokerage's Deal Records

## 3. Snippet targets

| Target | Block |
|---|---|
| "how can real estate agents use blockchain" | Bold definition; workflow table; FAQ 1 |
| "can earnest money be held in a smart contract" | Earnest money H2 (CA/FL bullets, can/cannot); FAQ 2 |
| "does blockchain stop wire fraud real estate" | Four-step list; FAQ 3 |
| "NAR settlement buyer agreement" (software angle) | Rules table row 1; FAQ 4 |
| "can a smart contract split commissions" | Commission H2; FAQ 5 |
| "RESPA crypto referral reward" | Commission H2 bullet 2; FAQ 6 |

## 4. Internal links (body: 19 destinations + 2 anchors)

| Destination | Anchor | Role |
|---|---|---|
| /industries/blockchain-development-real-estate (×4, incl. `#wire-fraud-resistant-payment-instructions`) | blockchain development for real estate / wire-fraud section of our real estate page | **Hub** (upward) |
| /industries/blockchain-development-proptech (×2) | proptech / Blockchain development for proptech | Lateral |
| /services/real-estate-tokenization-platform (×2) | real estate tokenization platform (development) | Lateral |
| /services/blockchain-reit-tokenization | REIT tokenization | Lateral |
| /services/blockchain-real-estate-crowdfunding | real estate crowdfunding | Lateral |
| /howto/how-to-tokenize-real-estate | How to tokenize real estate | Depth |
| /process/crypto-wallet-key-management | crypto wallet key management | Process |
| /process/smart-contract-audit-process | Smart contract audit process | Process |
| /comparison/blockchain-vs-traditional-database | blockchain vs a traditional database | Fit check |
| /services/blockchain-consulting | Blockchain consulting services | Lateral (general) |
| /services/blockchain-post-launch-support | blockchain maintenance and support | Process |
| /cost/enterprise-blockchain-cost (×2), /cost/smart-contract-development-cost | Enterprise / Smart contract development cost guide | Cost owners |
| /partners/partners-blockchain-legal-counsel, /partners/partners-trail-of-bits, /partners/partners-certora | Cooley LLP, Trail of Bits, Certora | Trust |
| /contact (×2) | Book a Free Strategy Call | Conversion |
| `#brokerage-rules-that-shape-the-design` | See the brokerage rules that shape the design | Hero jump link |

Every destination exists in `data/content-pages/paths.json` or the legacy data files (`howtos.js`, `process.js`, `comparisons.js`, `costs.ts`, `partners.js`, `services.ts`); both anchors exist in the generated JSON. Rendered-page link status was not checked (file 10 §2).

## 5. External citations

22 unique external URLs (NAR ×4, RESO ×2, Cornell LII ×7, eCFR, FinCEN, FBI IC3, IRS, ALTA, FindLaw ×2, public.law, SEC), dated in context (file 06).

## 6. Inbound links and nav (recommended, not applied)

| From | Anchor | Where |
|---|---|---|
| /industries/blockchain-development-real-estate | blockchain for real estate agents | One sentence in the wire-fraud H3 or the "Use Cases" intro (file 05 §5.6); and a Related bullet |
| /services/real-estate-tokenization-platform | where agents fit | Hero "who this is for" after "brokerages" (file 05 §5.4) |
| /industries/blockchain-development-proptech | blockchain for real estate agents | Related, for sales-side questions |
| /cost/smart-contract-development-cost | Brokerage earnest money records | Note on the "Escrow / conditional payment" row |

Nav: optional entry under the Who We Serve group beside "Real Estate" ("Agents & Brokerages" → this URL). Do not add the hub's head terms to this page.

## 7. Schema

Emitted by the content-page template: Service, BreadcrumbList (Home › Services › Blockchain for Real Estate Agents), FAQPage with 11 Q&As (from the generated JSON; render not checked). `paths.json` includes this path, so the site-wide URL-derived BreadcrumbList is skipped (single BreadcrumbList), as for other registered pages.
