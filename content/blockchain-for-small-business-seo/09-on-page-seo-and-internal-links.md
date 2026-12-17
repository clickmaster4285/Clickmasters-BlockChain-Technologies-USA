# 09 — On-Page SEO, Internal Links and Schema

## 1. Metadata

| Field | Value | Notes |
|---|---|---|
| SEO title | Blockchain for Small Business \| Clickmasters | 44 chars; existing override kept |
| Meta description | Blockchain for small business: when to accept crypto or stablecoins through a processor, loyalty rewards, milestone escrow, and what is worth building. | 151 chars; new override; equals the excerpt |
| H1 | Blockchain for Small Business: Payments, Loyalty and Invoices | 61 chars |
| URL | /industries/blockchain-for-small-business | Unchanged (slug pattern differs from other industries; not changed) |
| OG image | /images/blockchain-for-small-business/og-blockchain-for-small-business.webp | 1200×630 WebP |
| Breadcrumb | Home › Industries › Small Business | |

## 2. Heading tree (published)

H1 · At a glance · H2 Covers · H2 Buy, configure or build · H2 Problems · H2 Programs · H2 Failure modes (3 H3s) · H2 Use cases (6 H3s: crypto and stablecoin payments; overseas payouts; milestone payments and invoices; loyalty rewards; product and document records; small-farm traceability) · H2 Payment flow · H2 Architecture (2 H3s) · H2 Approach table · H2 US rules (6 H3s: money transmission; taxes and records; refunds and consumer protection; GENIUS Act; loyalty rewards; food traceability) · H2 START method · H2 Costs · H2 Fit · H2 Comparison · H2 Related · H2 FAQs (12) · H2 CTA

## 3. Snippet and answer-engine targets

| Query | Target block |
|---|---|
| what is blockchain for small business | At-a-glance definition |
| is blockchain worth it for small business | FAQ 2; decision table |
| stablecoin vs credit card fees | FAQ 4; programs table |
| can you chargeback crypto | FAQ 5 |
| how are crypto payments taxed small business | FAQ 6 |
| GENIUS Act small business | FAQ 7 |
| do I need a license to accept crypto | FAQ 8 |
| how to accept stablecoin payments | Seven-step numbered flow |

## 4. Image alt text

See `10-images.md`; nine images with descriptive alt text.

## 5. Internal links (all verified HTTP 200 on the live site on 4 Dec 2026 and present in the sitemap)

| # | Destination | Anchor | Section |
|---|---|---|---|
| 1 | /industries/blockchain-development-retail | blockchain development for retail | Covers; related |
| 2 | /industries/blockchain-development-agriculture | blockchain development for agriculture | Covers; related |
| 3 | /industries/blockchain-development-fintech | blockchain development for fintech | Covers; related |
| 4 | /services/blockchain-for-small-business | small business blockchain services | Covers (once; see file 05) |
| 5 | /howto/how-to-accept-crypto-payments | how to accept crypto payments | Use case; related |
| 6 | /listicles/best-crypto-payment-gateways | best crypto payment gateways | Use case |
| 7 | /services/crypto-payment-gateway-development | custom crypto payment gateway | Use case; related |
| 8 | /howto/how-to-build-blockchain-loyalty-program | how to build a blockchain loyalty program | Use case |
| 9 | /case-studies/case-study-nft-loyalty-program-retail | illustrative NFT loyalty case study | Use case (labelled) |
| 10 | /industries/blockchain-development-legal | blockchain development for legal services | Use case |
| 11 | /comparison/cbdc-vs-stablecoin | CBDC vs stablecoin | Approach |
| 12 | /news/us-stablecoin-legislation | summary of US stablecoin legislation | Regulation |
| 13 | /cost/smart-contract-development-cost | smart contract development cost guide | Cost |
| 14 | /cost/web3-development-cost | Web3 development cost guide | Cost |
| 15 | /services/smart-contract-development | smart contract development | Related |
| 16 | /process/smart-contract-audit-process | smart contract audit process | Related |
| 17 | /industries | All industries we serve | Related |
| 18 | /contact | Book a Free Strategy Call; Request a small business fit review | Hero, CTA |

Not linked: the template "related guides" card for `/case-studies/case-study-cross-border-payment-blockchain`, whose title still claims "$1.2M annual saving" (file 05).

## 6. Inbound links to add (not edited in this task)

| Source page | Anchor |
|---|---|
| /services/blockchain-for-small-business | blockchain for small business (decision guide) |
| /howto/how-to-accept-crypto-payments | should a small business accept crypto |
| /howto/how-to-build-blockchain-loyalty-program | loyalty rewards for small businesses |
| /industries/blockchain-development-retail | owner-run shops and restaurants |
| /industries/blockchain-development-agriculture | small farms |

## 7. Schema

Emitted (local check, port 3000, 4 Dec 2026): Service, BreadcrumbList ×2, FAQPage (12 questions). Keep Service + BreadcrumbList + FAQPage; remove the duplicate BreadcrumbList (template). `audienceType`: "Owner-run US small businesses: online stores, restaurants, service firms, makers and small farms"; breadcrumb name "Small Business".

## 8. Pre-publish checks

- [x] Title ≤60; description 151 = excerpt; H1 ≤70 with keyword
- [x] Definition first; "since 2022" and "1,000+ projects" once each ([CONFIRM])
- [x] Decision table; START method; comparison (8 rows); costs incl. a no-build row; fit list; 12 FAQs; CTA and NDA line; "not legal, tax or investment advice" footer
- [x] 17 internal destinations + /contact, all 200 and in the sitemap
- [x] No forbidden words
- [ ] Anonymized case study with KPIs — not added (no verified small-business project); illustrative case study linked and labelled
- [ ] Inbound links (§6) — pending
