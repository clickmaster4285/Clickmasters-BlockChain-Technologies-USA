# 09 — On-Page SEO, Internal Links and Schema

## 1. Metadata

| Element | Value | Notes |
|---|---|---|
| Title | Blockchain Development Process: 6 Phases \| Clickmasters | 55 chars; new override in `config/title-overrides-2026.ts`; was "Blockchain Development Process \| Clickmasters" |
| Meta description | The blockchain development process in six phases, from discovery to mainnet: deliverables, exit gates, timelines and cost for each phase, plus 12 guides. | 153 chars; new override in `config/description-overrides.ts` and in the `pages.mjs` entry |
| H1 | Blockchain Development Process: Six Phases From Idea to Mainnet | Primary keyword first |
| URL | /process | Unchanged; linked from the footer, homepage, about page, services page and every process guide |
| Canonical | /process | `/process/page/N` now 308-redirects to `/process` |
| Breadcrumb | Home › Development Process | |
| OG image | og-blockchain-development-process.webp (1200×630) | Was the site default /media/hero.webp |

## 2. Heading tree (published)

```
H1 Blockchain Development Process: Six Phases From Idea to Mainnet
  H2 The Six Phases at a Glance
  H2 1. Discovery and Feasibility
  H2 2. Architecture and Threat Model
  H2 3. Proof of Concept (When It Is Worth It)
  H2 4. Build and Test
  H2 5. Audit and Launch
  H2 6. Operate and Evolve
  H2 Security Runs Through Every Phase
  H2 How Long Blockchain Development Takes
  H2 What Each Phase Costs
  H2 How the Process Changes by Project Type
  H2 Common Process Mistakes
  H2 All Process Guides (12 H3 cards)
  H2 What to Send Us to Start
  H2 Related Services and Guides
  H2 Frequently Asked Questions (12 H3s)
  H2 Discuss Your Project
```

Render: 1 H1, 19 H2, 24 H3 including template elements. Card titles moved from H2 to H3.

## 3. Snippet and answer-engine targets

| Query | Target | Format |
|---|---|---|
| blockchain development process / phases / lifecycle | Summary table; FAQ 1 | Table and paragraph |
| how long does blockchain development take | Timeline table; FAQ 2 | Table |
| blockchain development cost by phase | Cost table; FAQ 3 | Table |
| blockchain vs software development lifecycle | FAQ 4 | Paragraph |
| blockchain proof of concept | Phase 3; FAQ 5 | Paragraph |
| when to audit a smart contract | Phase 5; FAQ 6 | Paragraph |
| what causes most crypto hacks | Security H2; FAQ 8 | Paragraph and table |

## 4. Images

Hero plus 7 section diagrams and an OG image in `public/images/blockchain-development-process/`; alt text in `10-images.md`.

## 5. Internal links (all 200 on the local server and in the sitemap, 4 Dec 2026)

| Destination | Section |
|---|---|
| /contact | Hero, CTA |
| /services/blockchain-development-services | Phase table, timeline, related |
| /services/blockchain-consulting | Phase 1, related |
| /howto/how-to-write-blockchain-business-case | Phase 1 |
| /process/blockchain-architecture-design | Phase 2, cost |
| /process/crypto-wallet-key-management | Phase 2, project type |
| /process/blockchain-consensus-mechanisms | Phase 2, project type |
| /process/blockchain-oracle-integration | Phase 2, project type |
| /process/cross-chain-bridge-architecture | Phase 2, project type |
| /services/blockchain-qa-testing-strategy | Phase 4, cost, related |
| /services/smart-contract-development | Phase 4 |
| /process/smart-contract-audit-process | Phase 5, CTA |
| /resources/smart-contract-audit-preparation | Phase 5 |
| /services/smart-contract-upgrade-patterns | Phase 6 |
| /process/defi-protocol-security | Security, project type |
| /cost/blockchain-development-cost | Cost |
| /calculators | Cost |
| /process/crypto-exchange-matching-engine | Project type |
| /process/asset-tokenization-legal-structure | Project type |
| /process/enterprise-blockchain-governance | Project type |
| /process/dao-governance-design | Project type |
| /process/nft-royalty-mechanics | Project type |
| /howto/how-to-choose-blockchain-development-company | What to send |
| /services/blockchain-development-startups | Related |
| /hire/hire-smart-contract-auditor | Related |
| /howto/how-to-write-blockchain-technical-specification | Related |

26 unique destinations in the copy, plus the 12 library cards. External citations: 7 unique URLs, all 200.

## 6. Inbound links to add (not edited in this task)

| From | Anchor |
|---|---|
| /services/blockchain-development-services ("For more detail … visit our process") | Change anchor "our process" → "blockchain development process" |
| Homepage Process section | Keep "See our full development process"; consider "six phases" copy |
| /services/blockchain-development-startups (step-by-step section) | blockchain development process |
| /cost/blockchain-development-cost | cost of each development phase |
| /howto/how-to-build-web3-app | blockchain development process |

## 7. Schema

Rendered: Organization, WebSite, Service (content-page template), BreadcrumbList ×2 (known site-wide duplicate), FAQPage with 12 questions (was none), ImageObject. An ItemList of the 12 guides would suit the library; not added (template change).

## 8. Pre-publish checks

- [x] `[CONFIRM]` stripped from the render (0)
- [x] Internal links 200 and in the sitemap
- [x] External links 200 (7 of 7)
- [x] Forbidden words and British spellings: 0
- [x] `npx tsc --noEmit`: 0 errors
- [x] `/process/page/2` → 308 → `/process`
- [ ] Production build and deploy (not run)
- [ ] Search Console URL inspection after deploy
