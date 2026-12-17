# 09 — On-Page SEO, Internal Links and Schema

## 1. Metadata

| Element | Value | Notes |
|---|---|---|
| Title | Blockchain Architecture Design Services \| Clickmasters | 54 chars; new override in `config/title-overrides-2026.ts` (none existed); keyword first plus commercial modifier |
| Meta description | Blockchain architecture design for production: chain choice, data placement, keys, upgrades, indexing and RPC, with decision records and a threat model. | 152 chars; new override in `config/description-overrides.ts` and in the `pages.mjs` entry. Old: the excerpt cut off mid-list (140 chars) |
| H1 | Blockchain Architecture Design: Systems Built for Production | 60 chars |
| URL | /process/blockchain-architecture-design | Unchanged |
| Canonical | Self | Template |
| Breadcrumb | Home › Development Process › Architecture Design | Was the full 96-character legacy title |
| OG image | /images/blockchain-architecture-design/og-blockchain-architecture-design.webp | 1200×630 |
| Hero image | blockchain-architecture-design-system-layers.webp | Alt text in §4 |

## 2. Heading tree (published)

```
H1 Blockchain Architecture Design: Systems Built for Production
  H2 What Our Blockchain Architecture Design Covers
  H2 Why Most Blockchain Losses Are Architecture Failures
  H2 Three Failure Modes in Blockchain Architecture
    H3 1. One key, one server or one verifier
    H3 2. Data that cannot be taken back
    H3 3. Upgrade and admin powers nobody limited
  H2 The Layers of a Blockchain Application
    H3 Contracts
    H3 Data and indexing
    H3 Off-chain services
    H3 Client and wallets
    H3 Keys and operations
  H2 Choosing the Network
  H2 Data Placement and Privacy
  H2 Wallets, Accounts and Keys
  H2 Upgrades and Admin Control
  H2 Indexing, RPC and Infrastructure
  H2 Architecture Anti-Patterns to Avoid
  H2 What You Receive
  H2 The FRAME Delivery Method
  H2 Cost and Timeline Ranges
  H2 When We Are Not the Right Fit
  H2 Clickmasters Compared With a Typical Blockchain Vendor
  H2 Related Services and Guides
  H2 Frequently Asked Questions (12 H3s)
  H2 Discuss Your Blockchain Architecture
```

The render shows 20 H2 and 20 H3 including template elements. The old page's related-guide cards rendered as H2s; they are gone.

## 3. Snippet and answer-engine targets

| Query | Target block | Format |
|---|---|---|
| what is blockchain architecture design | Definition card; FAQ 1 | One-sentence definition |
| layers of a blockchain application | Layers table | 5-row table |
| blockchain architecture design cost | Cost table; FAQ 2 | Table and 2-sentence answer |
| how long does blockchain architecture take | FAQ 3 | 3 sentences |
| blockchain architecture deliverables | "What You Receive"; FAQ 4 | 8-item list |
| layer 1 vs layer 2 vs appchain for my app | Network table; FAQ 5 | Table |
| what data should be stored on blockchain | Data table; FAQ 6 | Table |
| should smart contracts be upgradeable | FAQ 7 | 2 sentences |
| protect admin keys multisig | FAQ 8; signing diagram | 2 sentences |
| rpc provider for high traffic dapp | FAQ 9; infrastructure table | 2 sentences |
| the graph alternatives | FAQ 10 | 3 sentences |
| blockchain architecture anti-patterns | Anti-pattern table | 8 rows |

## 4. Image alt text

The hero and nine section images use the alt text in `scripts/content-images/pages/blockchain-architecture-design.mjs`, copied into the `pages.mjs` entry. Each alt states the data in the image (loss figures, incident dates and amounts, table rows). Full list in `10-images.md`.

## 5. Internal links (all HTTP 200 on the local server, 4 Dec 2026)

| Destination | Anchor | Section |
|---|---|---|
| /contact | Book a Free Strategy Call ×2; Request an architecture review | Hero; CTA |
| /services/blockchain-consulting | blockchain consulting ×3 | Scope; not the right fit; related |
| /services/blockchain-vs-traditional-database | when a blockchain beats a database | Scope |
| /services/smart-contract-development | smart contract development | Contracts H3 |
| /services/dapp-development | dApp development | Client H3 (200, but missing from the sitemap: known sitemap issue) |
| /services/crypto-wallet-development | crypto wallet development | Client H3 |
| /process/crypto-wallet-key-management | crypto wallet key management | Keys H3 |
| /comparison/layer1-vs-layer2-blockchain | layer 1 vs layer 2 | Network |
| /comparison/optimistic-rollup-vs-zk-rollup | optimistic vs ZK rollups | Network |
| /comparison/ethereum-vs-solana | Ethereum vs Solana | Network |
| /comparison/public-vs-private-vs-consortium-blockchain | public vs private vs consortium | Network |
| /services/cosmos-sdk-appchain-development | Cosmos SDK appchain development | Network |
| /comparison/on-chain-vs-off-chain-storage | on-chain vs off-chain storage | Data placement |
| /services/smart-contract-upgrade-patterns | smart contract upgrade patterns | Upgrades |
| /process/cross-chain-bridge-architecture | cross-chain bridge architecture | Infrastructure |
| /process/blockchain-oracle-integration | blockchain oracle integration | Infrastructure |
| /services/blockchain-development-services | blockchain development services | Cost |
| /services/blockchain-development-startups | startups | Cost |
| /process/smart-contract-audit-process | audit process | Not the right fit |
| /services/enterprise-blockchain-solutions | Enterprise blockchain solutions | Related |
| /services/defi-development-company | DeFi development | Related |
| /services/asset-tokenization-platform | Asset tokenization platform | Related |
| /process/enterprise-blockchain-governance | Enterprise blockchain governance | Related |
| /industries/blockchain-development-finance | Architecture for financial services | Related |
| /news/us-stablecoin-legislation | GENIUS Act explainer | FAQ 12 |

25 unique destinations, 29 body links. External citations: 26 unique URLs (file 10 §2).

## 6. Inbound links to add (not edited in this task)

| From | Anchor | Why |
|---|---|---|
| The 14 industry pages that do not yet link here, plus `/services/blockchain-development-startups` and `/services/defi-development-company` (their "Reference Architecture" sections) | blockchain architecture design | Hub for all reference architectures; four industry pages already link |
| `/services/blockchain-consulting` | architecture design | Consulting → design handoff |
| `/services/blockchain-development-services` ("an architecture review") | architecture review | Names the offer |
| `/services/dapp-development` ("DApp Architecture and Technology Stack") | blockchain architecture design | Method page |
| `/services/smart-contract-upgrade-patterns`, `/comparison/upgradeable-vs-immutable-smart-contracts` | upgrade policy in architecture design | Context |
| `/technologies` ("How to choose a blockchain platform") | architecture design | Decision procedure |

## 7. Schema

Rendered: Organization, WebSite, Service (new; the old page had none), BreadcrumbList ×2 (content page plus site template: known site-wide duplicate), FAQPage with 12 questions (was 2), ImageObject.

## 8. Pre-publish checks

- [x] `[CONFIRM]` items stripped from the build (0 in render); resolve with the company (file 10 §5)
- [x] Internal links 200; all in the sitemap except `/services/dapp-development` (sitemap issue)
- [x] External links checked; Reown 404 replaced
- [x] Forbidden words and British spellings: 0
- [x] `npx tsc --noEmit`: 0 errors
- [ ] Production build and deploy (not run, per instructions)
- [ ] Search Console URL inspection after deploy
