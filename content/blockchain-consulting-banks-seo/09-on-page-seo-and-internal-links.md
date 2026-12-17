# 09 — On-Page SEO and Internal Links

## 1. Metadata

| Field | Value | Check |
|---|---|---|
| Title | Blockchain Consulting for Banks \| Clickmasters | 46 chars, 418px (limit 60 chars / 561px, `scripts/check-titles.cjs` glyph method); in `config/title-overrides-2026.ts`. "…for Banks and Credit Unions" (583px), "…& Credit Unions" (563px) and "…for Banks: Digital Assets" (62 chars) all fail the limits |
| Meta description | Blockchain consulting for banks and credit unions: digital asset strategy, OCC and GENIUS Act readiness, custody, tokenized deposits and vendor diligence. | 154 chars (validator limit 155); in `config/description-overrides.ts` and `pages.mjs` meta |
| H1 | Blockchain Consulting for Banks: Digital Asset Strategy, Permissions and Vendor Choice | 85 chars; primary keyword first |
| URL | /services/blockchain-consulting-banks | Unchanged |
| OG | og-blockchain-consulting-banks.webp, 1200×630 | Replaces the site-wide fallback |

## 2. Heading tree

- H1 Blockchain Consulting for Banks: Digital Asset Strategy, Permissions and Vendor Choice
  - H2 What Blockchain Consulting for Banks Covers
  - H2 What Changed for Banks in 2025 and 2026
  - H2 Permission Is Not the Same as Readiness
  - H2 Choose the Instrument: Tokenized Deposit, Stablecoin Subsidiary or Partner
  - H2 Custody: Build, Partner or Sub-Custody
  - H2 Network Choice for a Bank
  - H2 Vendor Selection and Third-Party Risk
  - H2 How an Engagement Works
  - H2 What You Receive
  - H2 Cost and Timeline
  - H2 Questions Your Board and Examiners Will Ask
  - H2 When We Will Tell You Not to Proceed
  - H2 Related
  - H2 FAQ (12 × H3)
  - H2 Plan Your Bank's Digital Asset Program

## 3. Snippet targets

| Target | Block |
|---|---|
| "what is blockchain consulting for banks" | Bold definition paragraph; FAQ 1 |
| "do banks need OCC approval for crypto" | Changes table rows 1–3; FAQ 2 |
| "tokenized deposit vs stablecoin for banks" | Instrument table; FAQ 3, FAQ 8 |
| "can banks hold crypto for gas fees" | FAQ 7 (IL 1186) |
| "how to choose a crypto custody vendor bank" | Vendor checks table; FAQ 5 |
| "what will examiners ask crypto" | Board and examiner questions table; FAQ 6 |

## 4. Internal links (body, 20 destinations + 2 anchors, all 200 on 8 Dec 2026)

| Destination | Anchor | Role |
|---|---|---|
| /industries/blockchain-development-finance (+ `#choosing-a-platform-permissioned-public-or-hybrid` ×2) | Blockchain development for financial services / Choosing a platform (for financial services) | **Hub** (upward) |
| /industries/blockchain-development-fintech | Blockchain development for fintech | Lateral (industry) |
| /services/blockchain-consulting | blockchain consulting services | Lateral (general consulting) |
| /services/enterprise-blockchain-banking | Enterprise blockchain for banking | Lateral (use cases) |
| /howto/how-to-write-blockchain-business-case | How to write a blockchain business case | Depth |
| /comparison/blockchain-vs-traditional-database | blockchain vs a traditional database | Fit check |
| /process/crypto-wallet-key-management | Crypto wallet key management | Process |
| /process/smart-contract-audit-process | Smart contract audit process | Process |
| /services/crypto-exchange-aml-compliance | Crypto exchange AML compliance | Lateral |
| /services/crypto-payment-gateway-development | Crypto payment gateway development | Lateral |
| /services/asset-tokenization-platform | Asset tokenization platform development | Lateral |
| /services/blockchain-post-launch-support | blockchain maintenance and support | Process |
| /cost/enterprise-blockchain-cost | enterprise blockchain cost guide | Cost owner |
| /partners/* (6) | Cooley LLP, Trail of Bits, Certora, Fireblocks (×2), Chainlink, AWS | Trust |
| /contact | Book a Free Strategy Call | Conversion (×2) |
| `#what-changed-for-banks-in-2025-and-2026` | See what changed for banks in 2025 and 2026 | Hero jump link |

Rendered page: 76 unique internal URLs and image files (incl. nav, footer, related cards), all 200.

## 5. External citations

20 unique external URLs (OCC ×8, Federal Reserve ×5, FDIC ×2, govinfo, Federal Register, NCUA, AWS docs, OpenZeppelin), all 200 to curl on 8 Dec 2026, dated in context (file 06).

## 6. Inbound links and nav (recommended, not applied)

| From | Anchor | Where |
|---|---|---|
| /industries/blockchain-development-finance | blockchain consulting for banks | One sentence at the end of the "Bank permissions and custody" H3 pointing to `#what-changed-for-banks-in-2025-and-2026` (file 05 §5.4) |
| /services/enterprise-blockchain-banking | blockchain consulting for banks | When that page is upgraded: "deciding whether to start" paragraph |
| /cost/enterprise-blockchain-cost | Bank digital asset strategy | "Use case assessment" row note |
| /services/crypto-exchange-aml-compliance | blockchain consulting for banks | Related, for banks adding crypto flows to an existing AML program |

Already linking: finance hub (×2), `/services/blockchain-consulting`, `/solution` (×2). Nav: optional entry under the Who We Serve group beside "Finance" ("Banks & Credit Unions" → this URL). Do not add the pillar or hub keywords ("blockchain development for financial services") to this page.

## 7. Schema

Emitted by the content-page template: Service, BreadcrumbList (Home › Services › Blockchain Consulting for Banks), FAQPage with 12 Q&As (verified in the render). The site-wide URL-derived BreadcrumbList is skipped for this path through `data/content-pages/paths.json` (single BreadcrumbList in the render).
