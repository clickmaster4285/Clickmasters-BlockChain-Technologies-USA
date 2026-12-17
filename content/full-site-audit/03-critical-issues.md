# D. Critical issues, with URLs and evidence

Evidence types:
- **[measured]**: found by a pattern scan of all 534 extracted pages; counts are exact for the pattern used.
- **[quoted]**: quoted from the page by a reviewer who read it in full.
- **[verified]**: also checked against an external source during the audit. The rest rely on reviewer knowledge and should be confirmed by the editor before rewriting.

Full per-page evidence is in `url-audit.csv` (columns `main_issues`, `factual_notes`, `evidence`) and in `reviewer-notes/batch-NN-findings.md`.

Owner-confirmed company facts used as the yardstick:
- founded 2022;
- 1,000+ projects company-wide;
- the 9 listed partnerships;
- the US is a market focus, not an office;
- case studies are illustrative.

Not confirmed:
- clients, team size, certifications, awards or an office;
- a free consultation;
- a dedicated-developer model;
- matching or response SLAs.

---

## 1. Unsupported or conflicting company claims (highest business risk)

| Claim | Where | Evidence |
|---|---|---|
| "Free" consultation / "Book a Free Strategy Call" / "first strategy call is free" | 57 pages, about 80 mentions in body copy (12 technologies, 10 tools, 10 cost, 10 service, home, contact and others) | [measured] |
| ClickMasters described as a "US blockchain development company", "US engineering firm" or "company in the USA" | `/` (twice), 17 city pages `/services/blockchain-development-company-*` (Augusta, Brownsville, Chattanooga, Columbia SC, Corpus Christi, Fort Collins, Fort Lauderdale, Greensboro, Huntington Beach, Huntsville, Knoxville, Laredo, Savannah, Shreveport, Tallahassee, West Palm Beach, Winston-Salem) | [measured] |
| "US-based and regulated"; regulatory competence; client-type work presented as real | `/templates/about-clickmasters-blockchain` | [quoted] |
| "1,000+ projects" tied to blockchain or a niche ("built blockchain systems since 2022 … 1,000+ projects", "1,000+ audit engagements managed", "delivering NFT infrastructure across 1,000+ projects", "1,000+ NFT project post-mortems") | 51 pages, including 16 industry guides, 6 blogs, 9 tool pages, `/listicles/top-smart-contract-auditors`, `/comparison/nft-vs-traditional-ownership`, `/cost/crypto-exchange-development-cost`, `/cost/gamefi-development-cost`; plus the "1,000+ projects" tile on all 11 chain pages under `/technologies/` | [measured] |
| Denial of the confirmed Chainlink partnership ("we have no relationship with it", "no official partnership with the providers named") | `/services/smart-contract-design-patterns`, `/process/blockchain-oracle-integration` | [quoted] |
| Client count: "We have helped 200+ blockchain startups" | `/services/page/5` (teaser of `/services/blockchain-development-startups`) | [quoted] |
| Client geography: "Most of our clients are in the United States …" | `/about` (body and FAQ) | [quoted] |
| Client work: "We work with US banks and credit unions on custody…" | `/services/blockchain-consulting-banks` | [quoted] |
| Delivery history: "DFARS 252.204-7012 and ITAR engagements" | `/comparison/blockchain-government-solutions` | [quoted] |
| Deployment counts: "50+ exchange deployments", "12 documented supply chain deployments", "200+ actual project quotes", "50+ DeFi engagements", "our documented deployments" | `/comparison/crypto-exchange-white-label-vs-custom`, `/calculators/supply-chain-blockchain-roi-calculator`, `/calculators/blockchain-development-cost-estimator`, `/calculators/defi-launch-checklist`, `/resources/blockchain-roi-calculator-tool` | [quoted] |
| "We have built …" delivery claims | `/comparison/defi-vs-traditional-finance`, `/comparison/crypto-exchange-cex-vs-dex`, `/comparison/blockchain-vs-traditional-database`, `/news/polkadot-ecosystem-2025`, `/news/solana-ecosystem-2025` ("our team has deep experience") | [quoted] |
| "After building on both since their launches" (contradicts the 2022 founding year) | `/comparison/ethereum-vs-solana-dapp`, `/comparison/hyperledger-vs-corda` | [quoted] |
| "Tier 1 … founded in 2022-2018 … since before the 2017 ICO boom" next to "Founded in 2022" | `/listicles/best-blockchain-development-companies` | [quoted] |
| Commercial terms nobody confirmed: "$40,000 minimum", "US/Western team", "never had a dispute", 80% on-time figure contradicted by the page's own Q7 | `/news/blockchain-development-pricing-faq` | [quoted] |
| Dedicated-developer / team-extension model | `/hire`, `/hire/page/2`, `/services/blockchain-advisory-security`, `/services/nft-development-company`, `/services/web3-development-company`, `/about`, `/services/cosmos-sdk-appchain-development` | [measured] + [quoted] |
| Staffing and process guarantees ("same project lead from discovery to support", "engineers and architects, not generalists", "senior architect, not a sales representative", "every contract independently audited") | `/services/clickmasters-difference`, `/services/blockchain-post-launch-support`, `/services/blockchain-quality-outcomes`, `/services/why-choose-clickmasters`, `/tools/contact`, `/partners`, `/services` hub strip | [quoted] |
| Programme offers nobody confirmed: law-firm "10% of project revenue" referral; partner-programme benefits and "Accenture, Deloitte, KPMG level" positioning; "$5,000–$10,000 AML template"; white-label NFT loyalty "$18,000–$25,000" | `/listicles/blockchain-partner-law-firms`, `/templates/blockchain-technology-partner-program`, `/services/crypto-exchange-regulatory-strategy`, `/case-studies/case-study-nft-loyalty-program-retail` | [quoted] |
| Legacy hire block: US-market hourly rates, "vetted engineer in one to three weeks", "engineers who have run Fabric in production", "the screening we apply to our own engineers" | `/hire/hire-hyperledger-fabric-developer`. Source: `data/keyword-supplements.json` and `content/gsc-keywords/hire-hire-hyperledger-fabric-developer.md`. The December hire rebuild did not touch this. | [quoted] + [measured] |
| Static pages that claim "AI Assisted", "24/7 Available", "Interactive planning" | all `/tools/*` tool pages | [quoted] |
| Contradiction on audits: home FAQ says ClickMasters audits existing code; `/hire/hire-smart-contract-auditor` says "Does ClickMasters perform audits? No." | `/`, `/hire/hire-smart-contract-auditor`, `/howto/how-to-conduct-smart-contract-audit*` | [quoted] |

## 2. Case studies and "documented" results presented as real

- All case-study child pages under `/case-studies/` say "Figures as reported by the client", "The client reports…", or "confidential — active protocol". The only illustrative label is in the title or meta and a footer line. [quoted]
- `/listicles/best-blockchain-for-finance` and `/listicles/best-blockchain-use-cases-enterprise` carry "Documented ROI" badges on figures the same pages call illustrative. They also keep a Deloitte 83% statistic the page note says was removed. [quoted]
- `/listicles/best-blockchain-use-cases-supply-chain` says "40% audit cost reduction (documented in our pharma case study)". It also lists Everledger as a production deployment, although Everledger collapsed in 2023. [quoted]
- `/portfolio` says "Most of our clients ask not to be named", which conflicts with the illustrative-only position. [quoted]
- `/cost/smart-contract-development-cost` labels a block a "composite scenario" but then reports "The client reported elimination of 8–12 days of settlement delay". [quoted]

## 3. Editing notes published to readers

- **53 pages** contain "earlier/older/previous/live version of this page" sentences [measured]: 35 service, 16 industries, 1 listicle, 1 process. These pages are the ones rebuilt in 2026. Examples [quoted]:
  - `/industries/blockchain-development-energy`: "The live version of this page described a carbon credit marketplace case study with $4.2 million in volume…"
  - `/industries/blockchain-development-gaming`: "…a mobile strategy game case study with a token up 34% after six months."
  - `/services/blockchain-development-food-safety`: "The live version of this page promised a '10-20% price premium'…"
  - `/process/blockchain-architecture-design`: "The previous version of this page described four layers…"
- **16 pages** expose internal tooling or files: "refused our fetcher", "did not answer our fetcher", "our evidence file". Readers cannot open the evidence file. [measured] The pages are 14 city service pages, `/industries/blockchain-development-legal` and `/blogs/how-blockchain-is-transforming-industries`.

## 4. Factual errors

| URL | Error | Correct position | Check |
|---|---|---|---|
| `/services` (hub card) | SAR filing for money services businesses "over $5,000" | MSB threshold is $2,000 ($5,000 applies to banks) | [verified by auditor knowledge, 31 CFR 1022.320] |
| `/services` (hub card) | "up to 2,000 members (§ 7704 avoidance)" | The private-placement safe harbour is 100 partners; 2,000 is the Exchange Act 12(g) threshold | reviewer + auditor |
| `/services` card and food-safety page | FSMA 204 traceability "by January 2026" | FDA extended the compliance date to 20 July 2028 | reviewer + auditor |
| `/howto/how-to-integrate-chainlink-vrf` | `VRF_COORDINATOR = 0x9DdfaCa8…` labelled "Mainnet" | That is the Sepolia v2.5 coordinator | [verified, reviewer web search] |
| `/howto/how-to-implement-chainlink-automation` | Flat "0.01–0.05 LINK per call"; sample writes past a zero-length memory array | Billed as gas plus premium; sample reverts | reviewer |
| `/faqs/defi-development-faq`, `/howto/how-to-build-defi-protocol`, `/listicles/biggest-smart-contract-exploits`, `/listicles/questions-before-hiring-blockchain-firm`, `/listicles/best-defi-protocols-study` | "Chainlink TWAP oracle" | Chainlink provides aggregated price feeds, not TWAPs | reviewer |
| `/comparison/ethereum-vs-hyperledger-fabric-enterprise` | Ethereum finality "~12 seconds" | ~12.8 minutes (12 s is the slot time) | reviewer + auditor |
| `/process/blockchain-consensus-mechanisms` | Ethereum finality "2–30 seconds"; "Polygon sharding"; IBFT as PoA | ~13 min; no sharding; IBFT/QBFT are BFT | reviewer |
| `/comparison/proof-of-work-vs-proof-of-stake-enterprise` | "60 confirmations = ~1 hour" on Bitcoin | 6 confirmations ≈ 1 hour | reviewer + auditor |
| `/comparison/regulation-d-vs-regulation-a-plus-vs-cf` | Reg A+ Tier 2 "freely tradeable after 12 months" | Tier 2 securities are not restricted securities | reviewer + auditor |
| `/comparison/nft-vs-traditional-ownership` | EIP-2981 royalties "enforced by code" | EIP-2981 only reports royalty info; payment is voluntary | reviewer + auditor |
| `/comparison/erc20-vs-erc721-vs-erc1155` | ERC-20 has native batch transfer | It does not | reviewer |
| `/comparison/blockchain-oracle-comparison`, `/comparison/chainlink-vs-band-vs-pyth` | Pyth "push" (and self-contradiction) | Pyth is pull-based on EVM | reviewer |
| `/comparison/solidity-vs-vyper` | Solidity has "generics" | It does not | reviewer |
| `/comparison/layer3-blockchain-development` | Degen Chain "L3 on Arbitrum" | Degen Chain settles to Base | reviewer |
| `/news/ethereum-pectra-upgrade` | EIP-7702 delegation "for a single transaction" | Delegation persists until changed | reviewer + auditor |
| `/news/layer3-networks-2025` | Base, Zora, Mode listed as L3s | They are L2s | reviewer |
| `/cost/smart-contract-development-cost` | Ronin and Beanstalk: "In each case, an audit could have identified it" | Ronin was a validator-key compromise; Beanstalk was a governance attack | reviewer + auditor |
| `/glossary/enterprise-regulatory-glossary` | FATF R.16 threshold "$3,000" | FATF uses USD/EUR 1,000; $3,000 is the US rule | reviewer + auditor |
| `/glossary/advanced-blockchain-glossary` | EntryPoint address ending "…0C7D" | v0.6 canonical address ends …2789 | reviewer |
| `/services/flash-loan-attack-simulation` | "$1B+ … at near-zero cost" | Aave flash loans carry a fee (~0.05–0.09%) | reviewer |
| `/services/defi-bridge-security-advanced` | Headline "$1.5B" | Listed incidents total ~$1.235B | reviewer arithmetic |
| `/services/commodity-tokenization` | Gold token comments say 1/100 oz and 1/10 oz; constant 311 | Off by a factor of 10 | reviewer arithmetic |
| `/calculators/supply-chain-blockchain-roi-calculator` | Payback 10.3 months; NPV $1.08M | ≈12.4 months; ≈$0.92M | reviewer arithmetic |
| `/calculators/nft-rarity-calculator` | 0.0000075 (0.00075%) | 0.000075 (0.0075%) | reviewer arithmetic |
| `/resources/blockchain-roi-calculator-tool` | 5-year NPV $7.9M; float formula | ≈$7.47M gross; formula dimensionally wrong | reviewer arithmetic |
| `/howto/how-to-write-blockchain-business-case` | Year-1 net benefit ignores the page's own run costs; USDC "on Hyperledger Fabric" | ≈$1.378M; USDC does not run on a permissioned Fabric network | reviewer arithmetic |
| `/case-studies/case-study-supply-chain-transparency-coffee` | "52% scan rate" = scans ÷ pounds sold | Not a rate | reviewer |
| `/templates/smart-contract-templates` | ERC-20 sample overrides `Nonces` without importing it; NFT `hiddenURI` has no setter | Does not compile / empty pre-reveal URI | reviewer |
| `/templates/blockchain-analytics-templates` | Dune SQL that will not run (`COUNT(DISTINCT) OVER`, mislabelled price) | Needs testing | reviewer |
| `/process/nft-royalty-mechanics` | ERC721 + ERC2981 sample without `supportsInterface` override | Does not compile | reviewer |
| `/howto/how-to-deploy-smart-contract-multi-chain` | `forge gas-price`; per-chain explorer V1 API URLs | `cast gas-price`; Etherscan V2 unified API | reviewer |
| `/services/blockchain-development-company-corpus-christi` | EU Methane Regulation "two-year postponement, until May 2030" | Duration and date do not reconcile; check the source | needs verification |

## 5. Outdated information

| Topic | Pages | Status |
|---|---|---|
| OpenZeppelin Defender "planned to shut down on 1 July 2026" (present/future tense) | `/blogs/what-is-blockchain-development`, `/services/blockchain-advisory-security`, `/services/blockchain-post-launch-support`, `/services/blockchain-quality-outcomes`, `/services/blockchain-technology-stack` [measured] | Retired on 1 July 2026 |
| Code "compiles with Solidity 0.8.28 / 0.8.24 / OpenZeppelin 5.4.0" | 28 pages [measured] | Solidity 0.9.0 released 8 Dec 2026; OpenZeppelin Contracts 5.7.0 is out [verified]. Samples still compile with a 0.8 compiler, so update the note rather than treat as broken. |
| L2BEAT name | `/blogs/how-to-choose-a-blockchain-development-company` | Renamed ETHBEAT, 4 Nov 2026 [verified] |
| Immutable X recommended | `/faqs/gamefi-development-faq` | Read-only since 11 Feb 2026 [verified, reviewer search] |
| Alchemy free tier "300M CU" | `/faqs/blockchain-api-comparison`; `/partners/blockchain-partner-alchemy` pricing tiers | Docs show 30M CU and a flat rate [verified, reviewer search] |
| The Graph hosted service | `/howto/how-to-set-up-blockchain-monitoring`, `/listicles/blockchain-infrastructure-cost-calculator`, `/news/ethereum-l2-defi-volume` | Sunset in 2024 |
| Code4rena recommended | `/templates/blockchain-audit-partners`, `/resources/blockchain-hiring-guide`, `/resources/blockchain-developer-learning-path` | Wound down May 2026 |
| Hyperledger Fabric system-channel commands (`peer channel create`, genesis block) | `/howto/how-to-set-up-hyperledger-fabric`, `/services/hyperledger-fabric-network-setup` | Removed in Fabric 3.x; channel participation API (`osnadmin`) |
| Avalanche "subnets", Polygon zkEVM, Polkadot auctions / XCM v3, Arbitrum "7-day" | `/technologies/*` chain pages | Contradict the up-to-date `/technologies` hub |
| GMX GLP, dYdX v3, Lyra/Dopex/Ribbon | `/services/defi-perpetuals-architecture`, `/services/defi-options-protocol-architecture`, `/services/page/4` | Replaced, rebranded or wound down |
| TradeLens, Everledger, Starbucks Odyssey as live | `/comparison/hyperledger-vs-corda`, `/listicles/best-blockchain-use-cases-supply-chain`, `/news/nft-enterprise-applications-faq` | Closed 2023–2024 |
| Tornado Cash sanctions | `/glossary/regulatory-glossary` | Delisted by OFAC in 2025 |
| CMMC Phase 2 "begins one year later" | `/services/blockchain-development-company-huntsville` | Phase 2 began 10 Nov 2026 |
| 2025-framed news (SEC enforcement, MiCA vs US, staking yields, EigenLayer, Fabric 3.0) | `/news/*` | The update box disagrees with the headline, meta and FAQ |
| Ethereum L1 fees "$5–$50" and 2025 TVL tables | `/comparison/ethereum-vs-solana`, `/comparison/ethereum-vs-bitcoin`, `/comparison/layer1-vs-layer2-blockchain`, `/news/ethereum-l2-defi-volume` | Fees far lower; tables undated |
| PayPal crypto promo rate ends "31 July 2026" vs "31 July 2027" | `/industries/blockchain-development-retail` vs `/industries/blockchain-for-small-business` | One is wrong; check PayPal |

## 6. Thin content and broken promises (intent mismatch)

- **Calculators that do not calculate:**
  - `/calculators/blockchain-development-cost-estimator` (shows no costs);
  - `/calculators/token-economics-simulator` (a blank worksheet);
  - `/listicles/blockchain-infrastructure-cost-calculator`;
  - `/resources/blockchain-roi-calculator-tool`.
- **Title counts that are not met:**
  - FAQ pages promising "20 Questions" show 4–10;
  - glossaries promising 50–100 terms show about 55;
  - `/templates/blockchain-glossary` "Top 100" shows 5;
  - `/templates/tokenomics-audit-template` "30-Point" shows about 14;
  - `/templates/web3-pitch-deck-template` "12 Slides" shows 6;
  - `/tools/nft-launch-checklist` "45-Point" has 47;
  - `/calculators/defi-launch-checklist` "35 steps" has about 32;
  - `/tools/blockchain-development-by-industry` "12 industries" covers 8.
- **Dead "Download" buttons:** 129 pages contain "Download the/as …" calls to action [measured]. Reviewers found none that leads to a file; they link back to the section hub.
- **Stub pages, 120–500 unique words with empty headings:**
  - `/services/cross-chain-yield-aggregation`
  - `/services/crypto-exchange-cold-storage`
  - `/services/crypto-exchange-customer-support`
  - `/services/crypto-exchange-institutional-features`
  - `/services/crypto-exchange-market-microstructure`
  - `/services/crypto-exchange-regulatory-strategy`
  - `/services/defi-bridge-security-advanced`
  - `/services/defi-impermanent-loss-deep-dive`
  - `/services/gamefi-smart-contract-suite`
  - `/services/private-credit-tokenization`
  - `/services/vetoken-governance-economics`
  - `/services/commodity-tokenization`
  - `/comparison/blockchain-telecom-5g-networks`
  - `/comparison/blockchain-development-manufacturing`
  - `/comparison/blockchain-customer-identity-management`
  - `/technologies/what-is-blockchain`
  - the ten chain pages under `/technologies/`
- **Content that does not match the page title or URL:**
  - `/listicles/best-blockchain-development-companies` lists no companies.
  - `/howto/how-to-conduct-smart-contract-audit` is a 650-word buyer guide, while search results explain auditor methodology.
  - The city "company" pages lead with a regulated niche, not the vendor question.
  - `/tools` promises "calculators … architecture planners" that do not exist.

## 7. Duplicate content (measured)

| Pages | Shared 5-grams | Note |
|---|---|---|
| `/glossary` ↔ `/glossary/page/2` | 94–97% | Same body; 12 cards split across two pages |
| `/templates`, `/templates/page/2`, `/templates/category/{development,tokenomics,consulting}` | 94–97% | Same ~900-word RFP block |
| `/hire` ↔ `/hire/page/2` | 96% | Hub text, FAQ and schema repeated |
| `/industries` ↔ `/industries/page/2`, `/industries/page/3` | ~95% | 2,000-word essay and FAQPage schema repeated |
| `/services/page/4`, `/services/page/5` | 93%, 84% | Auto-excerpted cards |
| `/tools` ↔ `/tools/category/checklist` | 80–94% | `/tools/page/2` holds one card |
| `/howto` ↔ `/howto/page/2` | 84.5% | |
| `/faqs` ↔ `/faqs/page/2` | 82% | |
| `/blogs` ↔ `/resources/blockchain-guides` | 55% | Two guide hubs |
| Six `/resources` hubs | 35–59% | Same cards re-listed |

These are template and pagination problems, not copied editorial content. Content-level duplication between editorial pages is low: the highest pairwise overlap outside hubs is about 30% (city-page siblings).

## 8. Keyword stuffing

- `/hire/hire-hyperledger-fabric-developer`: about 25 uses of "hire Hyperledger developer(s)" in the legacy block.
- `/comparison/ethereum-vs-solana`: "Ethereum vs Solana comparison 2025" is repeated through a December 2026 page.
- Rebuilt comparison guides (custodial wallet, CBDC three-way, institutional DeFi) repeat their exact-match phrase.
- `/listicles/best-blockchain-developer-resources` repeats the target phrase in its later sections.
- `/listicles` has an off-topic section built around an ungrammatical keyword: "build list of crypto fund databases".

## 9. Generic or template-like writing

- **Chain pages:** `/technologies/*` repeat "X is evaluated against this requirement before architecture, implementation, security testing, and production deployment" four times per page, plus "A practical X implementation area for secure, scalable blockchain products".
- **Legacy service pages:** they open with "Here is the complete architecture/process/framework" (10+ pages) and repeat the H1 three times.
- **Process and resource pages:** eight June-2025 process guides and the resource leaves share the "Complete Process Guide" template, with "$6B+ in exploits" and "90% of blockchain projects fail" blurbs that have no source.
- **Blogs:** every post ends with the same company paragraph and the same three "Keep reading" posts.
- **Industry pages:** the industry guides and city pages reuse identical cost ladders and "how to compare" blocks. The content is still page-specific, but the formula is visible.

## 10. Irrelevant internal links

- **Same "related" links everywhere:** every comparison page shows the same four links (Fabric vs Ethereum, Ethereum vs Solana, zkSync vs Arbitrum vs Optimism, Blockchain for Government), whatever the topic.
- **How-to pages:** every how-to shows the same four cards (DeFi launch, Fabric setup, multi-chain deploy, loyalty program).
- **Legacy stubs:** they link to unrelated pages, for example an Austin location page, Ethereum Roadmap 2025 and Legal Services.
- **Case studies:** their footers link to nonprofit, rollup and political-finance pages.
- **Blogs:** exact-match anchors point to loosely related pages. "custom blockchain development services" and "custom blockchain networks" both go to `/services/cosmos-sdk-appchain-development`.
- **Empty or broken anchors:** several pages have empty link text ("contract review follows our .", "See the … for line items") on the supply chain, legal, healthcare and token-launch case-study pages. Check how these render.

## 11. Missing information (highest value)

- **No byline or reviewer on any page.** This matters most for the healthcare, cost, audit, regulatory and real-estate pages.
- **No cost, timeline or engagement-length figures on key commercial pages:**
  - `/services/crypto-wallet-development`
  - `/services/blockchain-consulting`
  - `/services/blockchain-development-services`
  - all hire pages
- **No EIP-7702 testing** in `/blogs/crypto-wallet-security-testing-checklist`.
- **No Fabric 3.x coverage** (BFT ordering, channel participation) on the Fabric technology and setup pages.
- **The audit how-to is missing** vulnerability classes, fuzzing, formal verification and AI-assisted audit coverage.
- **No market sizing and no explicit US-only scope note** on the real estate and healthcare pages.

See `04-competitor-gaps.md` for the full list by keyword.

## 12. Weak trust signals

- **No verifiable proof of work:** no named clients, testimonials, review-site profile, team or founder information, or published audit reports.
- **The site's own buying advice works against it.** Its vendor-selection pages tell buyers to reject vendors without named teams, client references or on-chain portfolios:
  - `/howto/how-to-choose-blockchain-development-company`
  - `/resources/how-to-choose-blockchain-development-company`
  - `/resources/enterprise-blockchain-vendor-evaluation`
  - `/tools/blockchain-vendor-comparison`
  - `/listicles/best-blockchain-development-companies`

  ClickMasters cannot show those things today.
- **`/privacy-policy` is cut off** ("See also our") and names no legal entity. `/terms` names no entity or governing law either.

## Pages to improve rather than remove

No page should be deleted or redirected on score or word count alone. Pages that score low but serve a real need, and should be rebuilt in place:
- the 10 chain pages under `/technologies/`;
- the calculators (gas, ROI, cost estimator);
- the five exchange spoke pages;
- the DeFi architecture stubs (perpetuals, options, MEV, liquidation, bridge security, impermanent loss);
- private credit and commodity tokenization;
- the FAQ and glossary pages;
- the resource leaves;
- the template pages.

The consolidation candidates in `05-consolidation-opportunities.md` need Search Console evidence before any redirect.
