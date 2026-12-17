# 09 — On-Page SEO and Internal Links

## 1. Metadata

| Field | Value | Check |
|---|---|---|
| Title | Food Safety Blockchain for FSMA 204 Records \| Clickmasters | 58 chars, 550px (limit 60 chars / 561px, `scripts/check-titles.cjs` glyph table). New override in `config/title-overrides-2026.ts` (there was none). Rejected: "Food Safety Blockchain for FSMA 204 Traceability \| Clickmasters" (63 chars, 578px), "Food Traceability Blockchain for FSMA 204 \| Clickmasters" (515px; competes with the agriculture hub's "food traceability" term), "Food Safety Blockchain: FSMA 204 Lot Records \| Clickmasters" (560px, too close to the limit) |
| Meta description | Food safety blockchain for FSMA 204: Key Data Elements, traceability lot codes and the 24-hour FDA spreadsheet, shared by processors and distributors. | 150 chars (validator limit 155; a 159-char version with "and grocers" failed `seo-validate` and was shortened); in `config/description-overrides.ts` and `pages.mjs` meta |
| H1 | Food Safety Blockchain Development: FSMA 204 Traceability Records for Food Companies | 84 chars; primary keyword first |
| URL | /services/blockchain-development-food-safety | Unchanged |
| OG | og-blockchain-development-food-safety.webp, 1200×630 | Replaces the site-wide fallback |

## 2. Heading tree

- H1 Food Safety Blockchain Development: FSMA 204 Traceability Records for Food Companies
  - H2 What Food Safety Blockchain Covers
  - H2 Where the Food Traceability Rule Stands in December 2026
  - H2 Who the Rule Covers: the Food Traceability List and Exemptions
  - H2 Critical Tracking Events and Key Data Elements
  - H2 Traceability Lot Codes: Where They Are Assigned and Where They Break
  - H2 The 24-Hour Request and the Sortable Spreadsheet
  - H2 GS1 Standards and EPCIS for FSMA 204
  - H2 What a Shared Ledger Adds to a Traceability Platform, and Where It Doesn't
  - H2 Recalls and Outbreak Requests
  - H2 Supplier Onboarding
  - H2 Consumer QR Codes and Premium Claims
  - H2 Reference Architecture: What Goes On-Chain and What Stays Off-Chain
  - H2 How an Engagement Works
  - H2 Cost and Timeline
  - H2 When Blockchain Is Not the Right Fit
  - H2 Related
  - H2 FAQ (11 × H3)
  - H2 Plan Your FSMA 204 Records Project

The H2 "Where the Food Traceability Rule Stands in December 2026" carries a date: re-title it at the next status review (file 10 §8).

## 3. Snippet targets

| Target | Block |
|---|---|
| "is blockchain required for FSMA 204" | Hero short version; FAQ 1 (worded differently from the three hub FAQs) |
| "FSMA 204 compliance date" / "food traceability rule 2028" | Status table; FAQ 2 |
| "food traceability list" | Coverage H2 list; FAQ 3 |
| "KDE CTE FSMA 204" / "shipping KDEs" | KDE table; FAQ 4 |
| "who assigns traceability lot code" | Lot code H2; FAQ 5 |
| "FDA sortable spreadsheet" | Spreadsheet H2 bullets; FAQ 6 |
| "FSMA 204 restaurant exemption $1 million" | Status table (8 Oct 2026 row); spreadsheet thresholds |

## 4. Internal links (body: 18 destinations + 1 anchor)

| Destination | Anchor | Role |
|---|---|---|
| /industries/blockchain-development-supply-chain (×3 + Related) | blockchain development for supply chain | **Hub** (traceability) |
| /industries/blockchain-development-agriculture (×3 + Related) | Farm key data elements under FSMA 204 / agriculture | **Hub** (farm side) — anchor from the agriculture package's own plan (its 09 ~82) |
| /industries/blockchain-development-retail (×3 + Related) | retail / blockchain development for retail | **Hub** (store side) |
| /industries/blockchain-development-logistics (×1 + Related) | logistics | Lateral (transport temperature) |
| /services/blockchain-development-pharmaceutical | Pharmaceutical blockchain | Lateral |
| /services/enterprise-blockchain-solutions | Enterprise blockchain solutions | Lateral (general) |
| /technologies/hyperledger-development | Hyperledger development | Depth |
| /comparison/hyperledger-fabric-vs-ethereum | Hyperledger Fabric vs Ethereum | Depth |
| /comparison/blockchain-vs-traditional-database | blockchain vs a traditional database | Fit check |
| /process/enterprise-blockchain-governance | enterprise blockchain governance | Process |
| /process/crypto-wallet-key-management | crypto wallet key management | Process |
| /process/smart-contract-audit-process | Smart contract audit process | Process |
| /services/blockchain-post-launch-support | blockchain maintenance and support | Process |
| /cost/enterprise-blockchain-cost | enterprise blockchain cost guide | Cost owner |
| /partners/partners-blockchain-legal-counsel, /partners/partners-trail-of-bits, /partners/partners-certora | Cooley LLP, Trail of Bits, Certora | Trust |
| /contact (×2) | Book a Free Strategy Call | Conversion |
| `#where-the-food-traceability-rule-stands-in-december-2026` | See where the FSMA 204 compliance date stands | Hero jump link |

Every destination exists in `data/content-pages/paths.json` or the legacy data files (`comparisons.js`, `process.js`, `technology.js`, `costs.ts`, `partners.js`); the anchor id exists in the generated JSON. `/case-studies/case-study-supply-chain-transparency-coffee` is deliberately not linked (file 05 §5.7). Rendered-page link status was not checked (file 10 §2).

## 5. External citations

20 unique external URLs (FDA ×6 incl. one template download, Federal Register ×2, Congress.gov ×1, Cornell LII CFR ×8, GS1 ×1, Food Safety Magazine ×1, AWS ×1), dated in context (file 06).

## 6. Inbound links and nav (recommended, not applied)

| From | Anchor | Where |
|---|---|---|
| /industries/blockchain-development-supply-chain | food safety blockchain for FSMA 204 | Change the existing anchor "blockchain for food and beverage companies" (FSMA use-case H3); also link "Food Traceability Rule" in its regulatory H3 and its FSMA FAQ to this page |
| /industries/blockchain-development-retail | FSMA 204 records for food suppliers | In "Supplier traceability and recalls" H3 and the "Food traceability" regulatory H3, which currently link only to the supply chain hub |
| /industries/blockchain-development-agriculture | food safety blockchain | Existing two links are fine; optionally change "food and beverage blockchain services" to "food safety blockchain past the first receiver" |
| /industries/blockchain-development-logistics | FSMA 204 lot records | Where it routes FSMA 204 readers to the supply chain hub (its 03 ~104) |

Nav: optional entry under Who We Serve beside "Agriculture" ("Food Safety" → this URL). Do not add the hubs' head terms to this page.

## 7. Schema

Emitted by the content-page template: Service, BreadcrumbList (Home › Services › Food Safety Blockchain), FAQPage with 11 Q&As (from the generated JSON; render not checked). `paths.json` includes this path, so the URL-derived BreadcrumbList is skipped (single BreadcrumbList), as for other registered pages.
