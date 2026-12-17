# 05 — Keyword Cannibalization Audit

**Date:** 3 December 2026. Titles, H1s, meta descriptions and canonicals fetched from the live site (curl). Source data checked in `data/services.ts`, `data/industries.js`, `config/description-overrides.ts`.

## 1. Pages compared

| Page | Title (live) | H1 (live) | Focus |
|---|---|---|---|
| **/industries/blockchain-development-finance** (target) | Blockchain Development for Financial Services \| Clickmasters | Blockchain Development for Financial Services | Industry page, financial institutions |
| /services/blockchain-development-finance | Blockchain for Financial Services \| Clickmasters | Blockchain for Financial Services | Service-template page; same topics (settlement, compliance, tokenization, DeFi) and the same "10 business days → 4 minutes, $1.2M" claim in its featured answer |
| /industries/blockchain-development-fintech | Blockchain Development for FinTech \| Clickmasters | Blockchain Development for FinTech Companies | Fintech companies: payment rails, lending integration, compliance automation |
| /services/blockchain-development-services | Blockchain Development Services for Business \| Clickmasters | Blockchain Development Services | General service pillar |
| /services/enterprise-blockchain-solutions | Enterprise Blockchain Solutions & Development \| Clickmasters | Enterprise Blockchain Solutions for Business Processes That Cross Company Lines | Enterprise pillar: Fabric/Besu networks, ERP integration |
| /services/enterprise-blockchain-banking | Enterprise Blockchain for Banking \| Clickmasters | Enterprise Blockchain for Banking | Three bank use cases: intraday liquidity, LC trade finance, correspondent settlement |
| /services/blockchain-consulting-banks | Blockchain Consulting for Banks \| Clickmasters | Blockchain Consulting for Banks | Bank strategy and phased engagement model |
| /services/defi-development-company | DeFi Development Company \| Clickmasters | DeFi Development — AMM, Lending, Yield, and Perpetuals Protocols | DeFi protocols |
| /services/asset-tokenization-platform | Asset Tokenization Platform Development Company | Asset Tokenization Platform Development Company | Tokenization platform (ERC-3643, KYC, registers, distributions) |
| /services/crypto-payment-gateway-development | Crypto Payment Gateway \| Clickmasters | Crypto Payment Gateway — Accept Bitcoin, Ethereum, and USDC Payments | Merchant crypto acceptance |
| /services/private-credit-tokenization | (service template) | — | Private credit tokenization |
| /case-studies/case-study-blockchain-settlement-financial-services | Cross-Border Payment Settlement \| Clickmasters | Cross-Border Payment Settlement | Illustrative settlement scenario (labelled "not verified client results") |
| /case-studies/case-study-cross-border-payment-blockchain | Cross-Border Payment Rail \| Clickmasters | Cross-Border Payment Rail | Illustrative contractor-payroll scenario |

All return HTTP 200 and self-canonicalise.

## 2. Keyword-to-page ownership map

| Keyword / topic | Owner | Role of the finance industry page |
|---|---|---|
| blockchain development for financial services | **/industries/blockchain-development-finance** | Own it |
| financial services blockchain development company | /industries/blockchain-development-finance | Own it |
| blockchain for financial services | Contested with /services/blockchain-development-finance | See §4 |
| fintech blockchain development; blockchain for fintech startups | /industries/blockchain-development-fintech | One sentence + link; FAQ 12 routes visitors |
| blockchain development services / company | /services/blockchain-development-services (and homepage) | Do not target |
| enterprise blockchain solutions / Hyperledger network | /services/enterprise-blockchain-solutions, /services/hyperledger-fabric-network-setup | Platform table + link |
| blockchain for banks (strategy/consulting) | /services/blockchain-consulting-banks | Related-services link |
| enterprise blockchain for banking (permissioned bank networks) | /services/enterprise-blockchain-banking | Related-services link; this page stays broader (asset managers, capital markets, payments) |
| asset tokenization platform | /services/asset-tokenization-platform | One H3 + link |
| private credit tokenization | /services/private-credit-tokenization | One H3 + link |
| DeFi development / institutional DeFi protocols | /services/defi-development-company | One H3 + link |
| crypto payment gateway | /services/crypto-payment-gateway-development | One sentence + link |
| KYC/AML compliance architecture | /services/crypto-exchange-kyc-aml | One sentence + link |
| enterprise blockchain cost; asset tokenization cost | /cost/enterprise-blockchain-cost, /cost/asset-tokenization-cost | Summary ranges + links |
| cross-border settlement case study | /case-studies/case-study-blockchain-settlement-financial-services | One link, labelled illustrative |

## 3. Findings per overlap

### 3.1 /services/blockchain-development-finance — **high overlap (main issue)**
1. **Owner:** the industry page. Its URL sits in the Industries hub and breadcrumb, carries the exact-match title, and is the page the industry index and related cards link to.
2. **Different intent?** No. Both target financial institutions buying blockchain development; the service page is a thinner template (overview, deliverables, integrations, timeline, FAQ, quick estimate).
3. **Keep on this page:** the full buyer content (use cases, architecture, regulation, cost, process, FAQs).
4. **Change on the service page:** at minimum remove the unverified "10 business days → 4 minutes, $1.2M" featured answer (same issue as C11 in file 01) and add a prominent link to the industry page.
5. **Consolidation:** recommend a 301 redirect from `/services/blockchain-development-finance` to `/industries/blockchain-development-finance` **or** reposition the service page to a narrower service intent (e.g. a deliverables/engagement-model page) with a distinct title. The industry page already links to it from the RelatedLinks block; that link should be removed if the redirect is applied. Owner decision required; no code was changed.

### 3.2 /industries/blockchain-development-fintech — moderate overlap
1. **Owner of fintech terms:** fintech page.
2. **Different intent?** Yes, partly: fintech page addresses licensed fintech companies building products on existing user bases (its meta says so). The finance page addresses institutions and market infrastructure.
3. **Keep here:** institutional settlement, tokenized funds, repo/collateral, bank regulation.
4. **Differentiate:** remove "fintechs" from the finance page's live meta description (it currently ends "…for banks, asset managers and fintechs" via `config/description-overrides.ts`). Draft meta drops it. Cross-link both ways (FAQ 12 here; recommend an inbound link on the fintech page).
5. **Consolidation:** not recommended.

### 3.3 /services/enterprise-blockchain-banking and /services/blockchain-consulting-banks — moderate overlap
- These own bank-only implementation and bank strategy intent. The finance page is the broader industry entry point (banks + asset managers + capital markets + payments infrastructure) and links to both in "Related Services for Financial Institutions". No consolidation recommended. Note: `/services/enterprise-blockchain-banking` repeats a correspondent-settlement use case; it should not be expanded into finance-page territory.

### 3.4 /services/enterprise-blockchain-solutions, /services/blockchain-development-services — low overlap
- Pillars. The finance page links to the Fabric network page and comparison guide instead; no head-term competition. Recommend that both pillars link to the finance page from their "by industry" sections (see file 09).

### 3.5 DeFi, tokenization, gateway, private credit — low overlap
- Covered by one H3 or sentence each with a link. The draft does not target their head terms.

### 3.6 Case studies — content risk, not ranking risk
- Two illustrative case studies show unverified results. The finance page links to one, labelled illustrative, with no figures repeated.

## 4. Recommended actions (owner decisions)

| # | Action | Priority |
|---|---|---|
| 1 | Decide on `/services/blockchain-development-finance`: 301 to the industry page, or reposition with a distinct title and remove the unverified claim | High |
| 2 | Update the description override for `/industries/blockchain-development-finance` to the new meta (file 09) so the excerpt and served meta match | High |
| 3 | Add inbound links from the fintech page, the enterprise pillar and the tokenization page (file 09 §6) | Medium |
| 4 | Keep fintech, DeFi, gateway and tokenization head terms off this page | Ongoing |

No new pages are recommended; every adjacent topic is already covered by an existing URL.
