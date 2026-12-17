# 05 — Cannibalization Audit

**Date:** 3 December 2026. Pages fetched from the live site (titles and descriptions as served). `/industries/blockchain-development-proptech` and `/case-studies/case-study-real-estate-tokenization` returned 502 on the first request and 200 on retry (see the build-while-serving note in project memory).

## 1. Related pages

| Page | Live title | Live meta description (abridged) | Intent |
|---|---|---|---|
| `/industries/blockchain-development-real-estate` (this page) | Blockchain Development for Real Estate \| Clickmasters | "We have delivered blockchain infrastructure for real estate businesses since 2022…" | Industry hub (title, tokenization, settlement) |
| `/services/blockchain-development-real-estate` | Blockchain for Real Estate \| Clickmasters | "We build real estate blockchain solutions: fractional ownership tokenization, smart contract escrow (21-day closing → 48 hours), and title management." | Service (same three topics) |
| `/services/real-estate-tokenization-platform` | Real Estate Tokenization Platform \| Clickmasters | "…fractional ownership from $1,000+, automated rent distribution." | Service: tokenization platform |
| `/services/asset-tokenization-platform` | Asset Tokenization Platform Development Company | "…real estate, funds, private credit and commodities: ERC-3643 tokens, KYC…" | Service: multi-asset platform |
| `/services/blockchain-reit-tokenization` | Blockchain for Real Estate Investment Trusts \| Clickmasters | "REIT Tokenization and Liquidity" | Service: REITs |
| `/services/blockchain-real-estate-crowdfunding` | Blockchain for Real Estate Crowdfunding \| Clickmasters | "Regulation CF and Regulation A+ Compliance" | Service: crowdfunding |
| `/services/blockchain-development-real-estate-agents` | Blockchain for Real Estate Agents \| Clickmasters | Generic | Service: brokerages |
| `/cost/asset-tokenization-cost` | Asset Tokenization Cost \| Clickmasters | "Indicative asset tokenization costs for real estate…" | Cost |
| `/howto/how-to-tokenize-real-estate` | How to Tokenize Real Estate \| Clickmasters | "A complete guide to tokenizing real estate…" | How-to |
| `/process/asset-tokenization-legal-structure` | Asset Tokenization Legal Structure \| Clickmasters | — | Process |
| `/industries/blockchain-development-proptech` | Blockchain Development for PropTech \| Clickmasters | "…smart building data platforms, tenant credential verification and property transaction records…" | Industry: buildings, tenants, property data |
| `/listicles/best-blockchain-use-cases-real-estate` | Best Blockchain Use Cases for Real Estate \| Clickmasters | "…ranked by documented results… with ROI caveats" | Listicle |
| `/case-studies/case-study-real-estate-tokenization` | Real Estate Tokenization \| Clickmasters | "$5M mixed-use property… 340 investors" | Case study, **labelled illustrative** |
| `/case-studies/case-study-tokenized-real-estate-fund` | Tokenized Real Estate Fund Case Study \| Clickmasters | "$2.4M multifamily… 180 investors" | Case study, **labelled illustrative** |
| `/case-studies/case-study-smart-contract-escrow-real-estate` | Smart Contract Escrow \| Clickmasters | "…commercial real estate transactions…" | Case study, **labelled illustrative** |
| `/locations/blockchain-development-miami` | Blockchain Development Company in Miami \| Clickmasters | Mentions real estate developers | Location |

## 2. Keyword-to-page ownership

| Keyword / topic | Owner | This page |
|---|---|---|
| blockchain development for real estate; blockchain in real estate | **This page** | Primary |
| blockchain title transfer; blockchain land registry; deed records | **This page** | Full coverage |
| smart contract real estate escrow | **This page** (industry context); service page for the build offer | Full coverage, links to illustrative escrow case |
| real estate tokenization (concept, legality, exemptions) | **This page** | Covered; links to the platform service |
| real estate tokenization platform (build) | `/services/real-estate-tokenization-platform` | One section + link |
| asset tokenization platform | `/services/asset-tokenization-platform` | Link only |
| asset tokenization cost | `/cost/asset-tokenization-cost` | Summary table citing it + link |
| how to tokenize real estate | `/howto/how-to-tokenize-real-estate` | 8-step summary + link |
| REIT tokenization; real estate crowdfunding | REIT and crowdfunding service pages | Links only |
| proptech: smart buildings, tenants, property data networks | `/industries/blockchain-development-proptech` | Link with an explicit scope line |
| real estate blockchain development company / services | `/services/blockchain-development-real-estate` | Not targeted in title or H1 |

## 3. Per-overlap decisions

1. **`/services/blockchain-development-real-estate` vs this page.** Same three topics; different intent (service offer vs industry hub), but the titles "Blockchain for Real Estate" and "Blockchain Development for Real Estate" are close. The service page also states illustrative figures as facts ("340 investors, 22-day close", "21-day closing → 48 hours", "USDC to 340 holders in 4 minutes, $12 gas"). **Recommendation:** keep both; retitle the service page toward "Real Estate Blockchain Development Services" and label or remove the illustrative figures there. Not edited (out of scope). No 301.
2. **`/services/real-estate-tokenization-platform`.** Owns the platform build. This page explains legality, exemptions and liquidity and links to it with the anchor "real estate tokenization platform service".
3. **`/industries/blockchain-development-proptech`.** Overlap only on "property transaction records" in its meta description. Ownership: this page owns transactions, title and tokenization; proptech owns buildings, tenants and property data. The Related section states this split. **Recommendation:** proptech should link here for transactions and title.
4. **Cost, how-to, legal-structure pages.** Supporting; this page summarizes and links.
5. **Case studies.** All three real estate case studies are labelled "Illustrative case study: this scenario and its reported metrics are examples only and are not verified client results". The live page's case study ($8M, 340 investors, 22 days) is a variant of the illustrative $5M case with different figures. Removed as a result claim; the $5M case study and the escrow case study are linked once each **with the word "illustrative" in the anchor**. No case study was created.
6. **Listicle and Miami page.** No conflict.

## 4. Consolidation

None recommended. The industry page and the service page should be differentiated by title and by removing the unverified figures from the service page.
