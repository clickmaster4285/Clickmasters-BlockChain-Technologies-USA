# F. Consolidation opportunities

**Rule for every item below:** these are candidates, not instructions.
- Do not merge, redirect, noindex or delete anything until Search Console data has been checked for both URLs. That means impressions, clicks, ranking queries and backlinks.
- Where both pages earn traffic for different queries, **differentiate** instead of merging.
- No recommendation here rests on word count or score alone.

Evidence columns:
- **Title overlap**: Jaccard similarity of the title terms.
- **Shared text**: the share of 5-word phrases two pages have in common, measured on extracted main content.
- **Reviewer**: the reviewer's assessment after reading both pages in full.

Low shared text does not rule out cannibalization: two pages can target the same query in different words.

## 1. Pagination and category hubs (template fix, not a content merge)

| Pages | Shared text | Problem | Suggested fix |
|---|---|---|---|
| `/glossary`, `/glossary/page/2` | 94–97% | Same body; 12 cards split 6+6 | Show all cards on one page, or give page 2 only a short intro |
| `/templates`, `/templates/page/2`, `/templates/category/development`, `/tokenomics`, `/consulting` | 80–97% | Same ~900-word RFP essay on 5 URLs; category pages have no category content | Keep the RFP guide on one URL; write a short, specific intro per category |
| `/hire`, `/hire/page/2` | 96% | Intro, FAQ and schema repeated | Page 2 as a pure listing |
| `/industries`, `/industries/page/2`, `/industries/page/3` | ~95% | 2,000-word essay and FAQPage schema on all three; page 3's "core industries" blurbs do not match its cards | Long content and FAQ on page 1 only |
| `/services/page/2` to `/services/page/5` | 33–93% | Auto-excerpted cards show stale pre-rebuild text | Curated 150-character teaser per service; unique intro |
| `/howto`, `/howto/page/2`; `/faqs`, `/faqs/page/2` | 82–85% | Same essay and FAQ | As above |
| `/tools`, `/tools/category/checklist`, `/tools/page/2` | 80–94% | `/tools/page/2` holds one card | Raise page size so page 2 disappears; differentiate the category page |
| `/locations/page/2`, `/locations/page/3` | — | Page 3 has 2 cards and ~36 unique words | One listing page |

How to treat these pages for indexing (self-canonical with unique intros, or noindex-follow) is an owner decision. This audit does not change any indexing directive.

## 2. Same-intent clusters (content consolidation candidates)

Priority reflects how clearly the pages compete and contradict each other, not traffic. Traffic was not available.

| # | Cluster | Evidence | Suggested primary | Suggested action |
|---|---|---|---|---|
| 1 | Proof of work vs proof of stake: `/comparison/proof-of-work-vs-proof-of-stake-business`, `-detailed`, `-enterprise` | Title overlap 0.43–0.6; shared text 10–11% per pair; the pages contradict each other ("60 confirmations" vs "six"; "$20B+" vs "$30B+") | Strongest after a rewrite | Merge into one authoritative page (strongest case on the site) |
| 2 | Public vs private blockchain: `/comparison/public-vs-private-blockchain` (3,300 words), `-enterprise` (thin), `/comparison/public-vs-private-vs-consortium-blockchain` (thin, empty sections) | Same matrix and definitions | `/comparison/public-vs-private-blockchain` | Merge the thin pages into it |
| 3 | On-chain vs off-chain: `/comparison/on-chain-vs-off-chain`, `/comparison/on-chain-vs-off-chain-storage` | Title overlap 0.67; shared 11.3%; three different per-MB cost figures | One page | Merge; keep NFT storage depth on `/comparison/ipfs-vs-arweave-vs-on-chain-nft` |
| 4 | NFT ownership: `/comparison/nft-vs-traditional-digital-asset`, `/comparison/nft-vs-traditional-ownership` | Title overlap 0.6; near-identical headings | `/comparison/nft-vs-traditional-ownership` (after fixing the EIP-2981 error) | Merge |
| 5 | CBDC: `/comparison/cbdc-vs-stablecoin`, `/comparison/cbdc-vs-stablecoin-vs-cryptocurrency` | Title overlap 0.67; shared 27.1%; the longer page contains the shorter one | Three-way page | Merge or narrow the two-way page |
| 6 | Ethereum vs Hyperledger Fabric: `/comparison/hyperledger-fabric-vs-ethereum`, `/comparison/ethereum-vs-hyperledger-fabric-enterprise`, `/comparison/ethereum-vs-hyperledger`, `/tools/ethereum-vs-hyperledger-fabric` | Four URLs, one decision, inconsistent numbers | `/comparison/hyperledger-fabric-vs-ethereum` (78) | Differentiate by intent (platform taxonomy, buyer cost/governance, quick tool) or consolidate |
| 7 | Token launch: `/howto/how-to-launch-a-token` (91), `/howto/how-to-launch-token-checklist`, `/comparison/how-to-launch-a-token`, `/tools/token-launch-checklist`, `/tools/token-launch-checklist-40-steps` | Five URLs; shared 32.9% between the two tool pages; the `-40-steps` slug holds 47 steps | `/howto/how-to-launch-a-token` | Keep the guide plus one checklist (with the timeline as a section); fold the rest |
| 8 | How to choose a blockchain development company: `/howto/…`, `/resources/…` (identical titles), `/blogs/how-to-choose-a-blockchain-development-company`, `/listicles/best-blockchain-development-companies`, `/listicles/questions-before-hiring-blockchain-firm`, `/resources/enterprise-blockchain-vendor-evaluation`, `/tools/blockchain-vendor-comparison` | Title overlap 1.0 on two URLs; the pages link to each other as "the full version" | The blog post (strongest) or a rebuilt howto | One primary guide plus clearly different spokes (DeFi scorecard, RFP checklist, vendor comparison tool). Rewrite so ClickMasters' own position is honest against its own criteria |
| 9 | Smart contract audit: `/howto/how-to-conduct-smart-contract-audit`, `-process`, `/process/smart-contract-audit-process` (91), `/calculators/smart-contract-audit-preparation`, `/resources/smart-contract-audit-preparation`, `/listicles/blockchain-smart-contract-audit`, `/listicles/top-smart-contract-auditors`, `/templates/blockchain-audit-partners`, `/tools/smart-contract-security-checklist`, `/hire/hire-smart-contract-auditor` | 4+ pages on the same audit queries; conflicting tool-detection rates (40–60% vs 70%+) and coverage thresholds | `/process/smart-contract-audit-process` for methodology; the howto for the buyer view | Align the facts; merge the two audit-preparation pages (title overlap 0.71); differentiate the rest |
| 10 | DeFi build and launch: `/howto/how-to-build-defi-protocol`, `/howto/how-to-build-defi-protocol-step-by-step`, `/howto/how-to-launch-defi-protocol`, `/blogs/how-to-scope-a-defi-protocol-mvp`, `/calculators/defi-launch-checklist` | Timelines 24–32, 24–30/34–44 and 27 weeks; TVL caps differ | One build guide plus one launch-operations page | Reconcile numbers, then consolidate |
| 11 | Web3 app: `/howto/how-to-build-web3-app`, `/howto/how-to-build-web3-application` | Same stack and query; the second is a 483-word subset | `/howto/how-to-build-web3-app` | Merge |
| 12 | Gas costs: `/calculators/blockchain-gas-calculator`, `/calculators/ethereum-gas-calculator`, `/listicles/how-to-calculate-blockchain-gas-costs` | Shared 41.6% between the calculators; different gwei assumptions | One gas page (Ethereum plus L2 sections) | Merge after updating the figures |
| 13 | Oracles: `/comparison/blockchain-oracle-comparison`, `/comparison/chainlink-vs-band-vs-pyth`, `/process/blockchain-oracle-integration`, `/partners/blockchain-partner-chainlink` | Same intent; the first has the Pyth error | `/comparison/chainlink-vs-band-vs-pyth` | Merge the general comparison into it; add partner disclosure |
| 14 | CEX vs DEX: `/comparison/centralized-exchange-vs-dex`, `/comparison/crypto-exchange-cex-vs-dex` | Same decision, conflicting cost bands | One page | Merge |
| 15 | Databases: `/comparison/blockchain-vs-traditional-database`, `-comprehensive` | Same "do I need a blockchain?" intent | One page | Merge |
| 16 | DeFi vs TradFi: `/comparison/defi-vs-traditional-finance`, `-institutional` | Both aimed at institutions; the short one has unsupported claims | `-institutional` | Merge |
| 17 | MiCA: `/news/mica-eu-regulation-2025`, `/news/mica-regulation-vs-us-policy` | Shared 13–15%; the second is older and thinner | The first | Merge |
| 18 | US regulation news: `/news/sec-enforcement-2025`, `/news/cftc-digital-asset-rules-2025`, `/news/defi-regulation-us-2025` | Same 2025–26 timeline | `/news/defi-regulation-us-2025` as hub | Trim the others to SEC-only and CFTC-only angles |
| 19 | BUIDL and tokenized treasuries: `/news/blackrock-buidl-fund-analysis`, `/news/tokenized-treasuries-2025`, `/news/rwa-tokenization-market-2025` | BUIDL facts split three ways with conflicting AUM | Tokenized treasuries | Fold the BUIDL piece in |
| 20 | Enterprise governance: `/services/enterprise-blockchain-governance`, `/process/enterprise-blockchain-governance` | Identical titles, linked with identical anchors | One | Merge |
| 21 | NFT royalties: `/services/nft-royalty-enforcement-architecture`, `/services/nft-game-asset-royalties`, `/process/nft-royalty-mechanics` | The older pages omit ERC-721C | `/services/nft-game-asset-royalties` | Merge or re-scope as a code appendix |
| 22 | Why ClickMasters: `/services/clickmasters-difference`, `/services/why-choose-clickmasters`, `/services/blockchain-expertise`, `/services/blockchain-quality-outcomes`, `/services/blockchain-development-benefits`, `/about`, `/templates/about-clickmasters-blockchain` | Same "why trust us" intent on 7 URLs; 14–28% shared | `/about` plus one "how to evaluate us" page | Consolidate; remove the unsupported claims first |
| 23 | Development services: `/services/blockchain-development-services`, `/services/blockchain-engineering` | Near-twins; each links to the other as "the full overview" | One hub | Merge or split cleanly (umbrella vs build track) |
| 24 | Hyperledger hire: `/hire/hire-hyperledger-developer`, `/hire/hire-hyperledger-fabric-developer` | Shared 12%; the legacy block on the Fabric page targets "hire Hyperledger developers" | Keep both | Differentiate (Fabric-only roles vs Besu/FireFly/general); remove the legacy block |
| 25 | Templates: SOW vs contract vs engagement letter; `/templates/blockchain-scope-document-template` vs `/templates/technical-scope-document-template`; RFP template vs RFP response vs `/templates` | Near-identical H1s; shared 26–36% | One per intent | Combine the agreement documents; keep one scope template |
| 26 | Glossaries: `/glossary/regulatory-glossary` vs `/glossary/enterprise-regulatory-glossary` (shared 22.5%); `/faqs/blockchain-glossary-defi-protocol-architecture` vs `/glossary/defi-protocol-terms-glossary`; `/news/blockchain-glossary-protocol-level` vs `/glossary/*`; `/templates/blockchain-glossary` and `/templates/blockchain-legal-glossary` vs `/glossary/*` | Glossaries outside /glossary compete with it | `/glossary/*` | Move or merge into /glossary |
| 27 | Evergreen pages filed as news: `/news/blockchain-development-pricing-faq` vs `/cost/blockchain-development-cost`; `/news/enterprise-blockchain-faq-it-operations` vs `/faqs/enterprise-blockchain-faq`; `/news/nft-enterprise-applications-faq` vs `/faqs/nft-development-faq` | Same intent in the wrong section | Native section | Move or merge |
| 28 | Resource hubs: `/resources`, `/resources/blockchain-guides` (title overlap 1.0), `/resources/blockchain-insights`, `/resources/blockchain-reference-library`, `/resources/blockchain-decision-toolkit`, `/resources/blockchain-research-reports`, `/blogs`, `/services/resources/blockchain-content-library` | Shared 35–59% | `/resources` | Consolidate or give each hub one distinct job |
| 29 | Developer learning: `/resources/blockchain-developer-communities` (shared 52% with the learning path), `/resources/blockchain-developer-learning-path`, `/listicles/best-blockchain-developer-resources`, `/comparison/best-blockchain-certifications` | Same "learn blockchain development" intent | `/listicles/best-blockchain-developer-resources` | Merge communities into the learning path |
| 30 | Bridge and yield stubs: `/services/defi-bridge-security-advanced` vs `/process/cross-chain-bridge-architecture`; `/services/cross-chain-yield-aggregation` vs `/services/defi-yield-strategy-optimization`; `/services/crypto-exchange-regulatory-strategy` vs the licensing section of `/services/crypto-exchange-development` | Stubs with ~120–330 unique words next to stronger pages | The stronger page | Rebuild the stub as a distinct commercial spoke, or fold it in |
| 31 | NFT chains: `/listicles/best-blockchain-for-nfts`, `/listicles/best-blockchains-for-nft-projects` | Same query; the second pads its count | One | Merge or sharply differentiate |
| 32 | Business case: `/howto/how-to-write-blockchain-business-case`, `/tools/enterprise-blockchain-business-case`, `/listicles/how-to-evaluate-blockchain-roi` | Shared intent; the howto has the arithmetic errors | Decide using GSC | Merge candidate |
| 33 | Cosmos and Polkadot: `/technologies/cosmos-blockchain-development` vs `/services/cosmos-sdk-appchain-development`; `/technologies/polkadot-development` vs `/news/polkadot-ecosystem-2025` | Thin technology page beside a stronger page | Service or news page | Rebuild the technology page as a chain overview that links to the service page |
| 34 | Contact: `/tools/contact`, `/contact` | Same conversion intent; the tools page only links to /contact | `/contact` | Fold in |

## 3. Overlaps to keep (do not merge)

- **City pages.** The 19 `/services/blockchain-development-company-*` pages and the 20 `/locations/*` pages share 19–38% template text but target different cities. Differentiate the intros and move shared state-law rows to one reference page. There is no same-city overlap between the two route families.
- **Finance industry pages.** `/industries/blockchain-development-finance` and `-fintech` are explicitly scoped (wholesale vs consumer). Shared text is 7%.
- **Credential industry pages.** `/industries/blockchain-development-education` and `-hr` cover issuer vs employer.
- **Exchange pages.** `/hire/hire-crypto-exchange-developer` and `/hire/hire-crypto-exchange-engineering-team` cover roles vs phases. `/services/crypto-exchange-kyc-aml` and `-aml-compliance` cover onboarding vs post-onboarding.
- **Case studies.** The two real-estate case studies cover a single raise vs a fund. Differentiate them.
- **Smart contract patterns.** `/services/smart-contract-design-patterns` and `-upgrade-patterns` share 6.4% and state their scope.
