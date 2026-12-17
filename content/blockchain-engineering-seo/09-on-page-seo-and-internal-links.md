# 09 — On-Page SEO, Internal Links and Schema

## 1. Metadata

| Field | Value | Notes |
|---|---|---|
| SEO title | Blockchain Engineering Services, End to End \| Clickmasters | 58 chars; `meta.title` in `registration.json` is the 43-char version without the suffix (the startups entry follows the same pattern). Add to `config/title-overrides-2026.ts` if the site requires overrides for content pages |
| Meta description | Blockchain engineering services from architecture to operations: smart contracts, custom chains, apps, enterprise networks and integrations. | 140 chars; add to `config/description-overrides.ts` if used for content pages |
| H1 | Blockchain Engineering Services: From Architecture to Production | 64 chars; primary keyword first |
| URL | /services/blockchain-engineering | New; matches nav `href` in the working tree |
| OG image | /images/blockchain-engineering/og-blockchain-engineering.webp | 1200×630 WebP |
| Breadcrumb | Home › Services › Blockchain Engineering | From `registration.json` breadcrumb + navLabel |
| Navigation | "What We Do › Blockchain Engineering" group heading → this URL | Already in uncommitted `nav-config.ts` |

## 2. Heading tree (as built by the dry run of `build.mjs`)

H1 · hero (lead, CTA, 4 bullets, at-a-glance) · H2 What Blockchain Engineering Covers (H3 Engineering, development and core protocol work) · H2 Find the Right Service: Six Blockchain Engineering Tracks (6 H3) · H2 The Layers of a Blockchain System (H3 On-chain or off-chain; H3 Keys and admin control) · H2 Choosing Where to Build: Public Chain, Layer 2, Appchain or Permissioned Ledger · H2 The Blockchain Engineering Lifecycle (6-step list) · H2 Security Engineering Across the Stack · H2 Operating a Blockchain System After Launch · H2 Three Blockchain Engineering Failure Modes (3 H3) · H2 Cost and Timeline Ranges by Engineering Track · H2 Ways to Work With Us · H2 When We Are Not the Right Fit · H2 Clickmasters Compared With a Typical Blockchain Vendor · H2 Related Services and Guides (kind: related) · H2 Frequently Asked Questions (12 H3; kind: faq) · H2 Discuss Your Blockchain Engineering Project (kind: cta)

Dry-run result: **15 sections, 12 FAQs, 0 leftover `[CONFIRM]`**, all 8 section images placed (file 10).

## 3. Snippet and answer-engine targets

| Query | Target block |
|---|---|
| what is blockchain engineering | First sentence of the hero; at-a-glance box; FAQ 1 |
| blockchain engineering vs blockchain development | Terms table; FAQ 4 |
| which blockchain service do I need | Router table; FAQ 5 |
| layers of a blockchain system | Layers table |
| public vs layer 2 vs appchain vs private blockchain | Platform table; FAQ 6 |
| blockchain engineering process / lifecycle | Six-step numbered list (HowTo-eligible) |
| blockchain engineering cost / timeline | Cost table; FAQs 2–3 |
| custom blockchain vs smart contracts | FAQ 7 |
| who owns smart contract admin keys | Keys H3; FAQ 10 |

## 4. Image alt text

See `10-images.md`: hero, eight section diagrams and the OG image.

## 5. Internal links (all HTTP 200 on the local server, 5 Dec 2026)

| # | Destination | Anchor | Section |
|---|---|---|---|
| 1 | /services/blockchain-development-services | Blockchain development services | Terms table; router; track H3 (×2) |
| 2 | /services/cosmos-sdk-appchain-development | Custom blockchain development with Cosmos SDK; Cosmos SDK appchain development | Terms; router; track H3 |
| 3 | /hire | Hire blockchain developers | Terms table; ways to work |
| 4 | /services/web3-mobile-app-development | Web3 mobile app development | Router; track H3; layers |
| 5 | /services/smart-contract-development | Smart contract development services | Router; track H3; layers |
| 6 | /services/enterprise-blockchain-solutions | Enterprise blockchain solutions | Router; track H3 |
| 7 | /process/blockchain-oracle-integration | Blockchain oracle integration | Router; track H3; layers |
| 8 | /services/blockchain-consulting | blockchain consulting | Router note; FAQ 5 |
| 9 | /services/blockchain-vs-traditional-database | when to use blockchain over a database | Router note |
| 10 | /services/dapp-development | dApp development | App track H3 |
| 11 | /technologies | Blockchain platforms compared; blockchain platforms hub | Layers; platform |
| 12 | /process/blockchain-architecture-design | Blockchain architecture design; architecture design | Layers; on/off-chain H3; lifecycle; related |
| 13 | /process/smart-contract-audit-process | Smart contract audit process | Layers; security |
| 14 | /process/crypto-wallet-key-management | crypto wallet key management | Keys H3 |
| 15 | /comparison/ethereum-vs-hyperledger-fabric-enterprise | Ethereum vs Hyperledger Fabric comparison | Platform |
| 16 | /process | blockchain development process | Lifecycle; related |
| 17 | /services/blockchain-qa-testing-strategy | blockchain QA and testing services | Lifecycle; related |
| 18 | /services/blockchain-disaster-recovery-planning | blockchain disaster recovery planning | Operations |
| 19 | /cost/blockchain-development-cost | blockchain development cost guide | Costs |
| 20 | /cost/smart-contract-development-cost | smart contract development cost guide | Costs |
| 21 | /cost/enterprise-blockchain-cost | enterprise blockchain cost guide | Costs |
| 22 | /services/blockchain-development-startups | blockchain development for startups | Ways to work |
| 23 | /listicles/top-smart-contract-auditors | smart contract auditors | Not the right fit |
| 24 | /process/cross-chain-bridge-architecture | Cross-chain bridge architecture | Related |
| 25 | /process/blockchain-consensus-mechanisms | Blockchain consensus mechanisms | Related |
| 26 | /solution | Blockchain solutions by use case | Related |
| 27 | /case-studies | Illustrative blockchain case studies | Related (labeled illustrative) |
| 28 | /contact | Book a Free Strategy Call; Request an architecture review | Hero, CTA |

All six child pages are linked at least three times. Not linked: `/services/complete-blockchain-services-overview` (legacy overview, file 05), the two sibling pillars (not live yet).

## 6. Inbound links to add (not edited in this task)

| Source page | Anchor |
|---|---|
| Each of the six child pages (Related section or intro) | blockchain engineering services (all tracks) |
| /services/blockchain-development-services ("Ways to work" or intro) | blockchain engineering, end to end |
| /process (intro) | blockchain engineering lifecycle |
| /process/blockchain-architecture-design (layers section) | the six blockchain engineering tracks |
| /technologies (how to choose) | blockchain engineering services |
| /services (index) and /services/complete-blockchain-services-overview | Blockchain Engineering (pillar card) |
| Sibling pillars /services/web3-digital-assets and /services/blockchain-advisory-security, once live | blockchain engineering; and add reciprocal links from this page's Related section |

## 7. Schema

Expected from the content-page template (as on the startups page): Service, BreadcrumbList, FAQPage (12), plus site-wide Organization and WebSite. Service `name`: "Blockchain Engineering Services"; `serviceType`: "Blockchain engineering"; `areaServed`: United States. The lifecycle list is eligible for HowTo per style guide §12 if the template supports it.

## 8. Pre-publish checks

- [x] Title ≤60 (58); description 140; H1 64 with the primary keyword
- [x] Definition in the first sentence; "since 2022" and "1,000+ projects" once each ([CONFIRM])
- [x] Router table, layers, platform table, lifecycle list, security, operations, failure modes, cost table, fit list, comparison (8 rows), 12 FAQs, CTA with NDA line
- [x] 27 internal destinations + /contact, all 200
- [x] Every price matches an existing site page (file 05 §3)
- [x] No forbidden words (style guide §3); US spelling
- [ ] Register the page (`pages.mjs`, `data/content-pages/index.ts`), build, render check
- [ ] Inbound links (§6)
- [ ] Anonymized case study with KPIs — not added (no verified project)
