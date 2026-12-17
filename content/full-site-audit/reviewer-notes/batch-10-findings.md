# Batch 10 findings (34 pages: partners x2, portfolio, privacy-policy, process hub + 12 guides, resources hub + 17 pages)

Audited 34/34. Mean score 58.4. One web search used (Certora pricing, inconclusive).

## Section observations

**Partners (Certora, Trail of Bits).** The rebuilt pages are the best-written in the batch: honest scoping ('the client engages Trail of Bits directly', 'we do not resell', 'An audit is ... not a guarantee'), specific technical detail (Prover flags, licences), no invented credentials. Remaining weaknesses: residual template chrome lines ('Integration Intelligence', 'Technical delivery', 'Production-ready integration with Certora Partnership'), no worked example of what ClickMasters delivered, and Certora's dollar pricing without a source link. Scores 79 and 80.

**Portfolio.** Useful 'How to Evaluate a Blockchain Portfolio' section, but the portfolio has no verifiable delivered work. FAQ copy implies real confidential clients while also stating case studies are illustrative.

**Process hub + guides.** Two tiers. Rewritten Dec 2026 pages (/process, architecture-design, oracle-integration, smart-contract-audit-process) score 87-91: dated, sourced, nuanced. The other 8 guides (consensus, bridge, matching engine, key management, DAO, DeFi security, enterprise governance, NFT royalty, tokenization legal) are June-2025 template pages: ~900-1,100 words, 'Complete Process Guide' boilerplate, a duplicated H2/intro, a stale 'More process guides' block carrying '$6B+ in exploits' and '$4.5 billion exchange hacks', unsourced prices, and 'since 2022' claims. Scores 43-59. Several contain real technical errors (consensus, NFT royalty code, bridge).

**Resources.** Hub pages (/resources, guides, insights, reference-library, decision-toolkit, research-reports) largely re-list the same cards (35-59% shingle overlap) and compete with each other. Leaf resources are all dated 'Jun 23, 2025', thin (340-750 words), share the same 'Keep Reading' footer, and end in 'Download the X' CTAs that point to /resources with nothing to download. Many carry unsourced statistics.

## Critical / high-impact issues

| URL | Category | Quote | Why / fix |
|---|---|---|---|
| /resources/blockchain-roi-calculator-tool | unsupported company claim + factual error | 'real numbers from our documented deployments'; 'Time to close: 22 days (our documented case)'; '5-year NPV ... $7.9M' | Case studies are illustrative; present as modeled. NPV of $1.87M x5 @8% is ~$7.47M (~$7.19M net of $284k), not $7.9M. Float formula '$8.2M x 10 days x 4.8% = $394,000' is dimensionally wrong (~$10.8k, or $393.6k/yr if permanently in transit). Not an actual calculator. |
| /portfolio | weak trust / unsupported | 'Most of our clients ask not to be named'; 'Where clients agree, we provide these [addresses, audit reports] for our projects' | Conflicts with 'case studies are illustrative'; no confirmed clients. Remove or reword to what is true. |
| /process/blockchain-architecture-design | editorial leak / company claim | 'The previous version of this page described four layers in about 600 words. Several references were out of date...'; 'built blockchain systems since 2022 across 1,000+ projects' | Internal change-note published live, with a truncated Defender citation. '1,000+ projects' is company-wide, not '1,000+ blockchain projects'. Also 'typical vendor' comparison table is unsupported. |
| /process/blockchain-oracle-integration | company claim conflict | 'ClickMasters has no official partnership with the providers named on this page unless stated'; 'free 30-minute strategy call' | Chainlink is an owner-confirmed partner (and /partners/blockchain-partner-chainlink exists). Free consultation not corroborated. |
| /process/blockchain-consensus-mechanisms | factual error / outdated | 'Proof of Stake (Ethereum, Polygon) ... finality 2-30 seconds'; 'PoS + sharding (Polygon)'; 'PoA (IBFT)'; 'Ethereum PoS (33% of staked ETH, ~$20B as of 2025)' | Ethereum finality ~13 min; Polygon has no sharding; IBFT/QBFT are BFT not PoA; 33% is a liveness threshold not a PoW-51% equivalent; Fabric listed as BFT while page says Raft default. Rewrite. |
| /process/nft-royalty-mechanics | outdated + code error | 'OpenSea currently enforces creator royalties on collections that use their on-chain enforcement tool'; `contract MyNFT is ERC721, ERC2981 {...}` | Enforcement landscape is stale (no ERC-721C, Operator Filter sunset). Sample lacks required supportsInterface override and will not compile. |
| /process/cross-chain-bridge-architecture | factual error / unsupported | 'Optimistic bridges ... 7-day withdrawal window, very high security'; 'After building bridge infrastructure since 2022' | Nomad (cited on same page) was optimistic; 7-day window is a rollup convention; no 2023-2026 incidents; bridge-building claim not supported by company facts. |
| /resources/blockchain-hiring-guide | unverifiable statistic / outdated | 'Senior Solidity engineers command $160,000-$220,000 base ... in 2025'; 'Code4rena/Sherlock' | Unsourced salaries; Code4rena shut down May 2026; 95%+ coverage requirement contradicts site audit guide. |
| /resources/blockchain-project-failure-analysis (and cards on /resources, reference-library, research-reports) | unverifiable statistic | '90% of blockchain projects fail'; '(60% of failures)', '(15%)', '(10% by count)' | No dataset or citation; presented as 'documented taxonomy'. Source or remove everywhere it is repeated. |
| /resources/blockchain-developer-learning-path | outdated + internal contradiction | 'Code4rena: read the top findings reports'; meta '6 months' vs FAQ '12 months ... realistic minimum' | Code4rena closed; Aave V3/Uniswap V3 as study targets ignore v4; CTA 'Download the Learning Path Guide' has no download. |
| /resources/blockchain-grant-funding | outdated | 'Active Grant Programs (2025)'; 'Optimism RPGF ($30M-$100M)'; 'Web3 Foundation ... $100K-$500K'; '$500M+ annually' | Programs, names, URLs and tiers stale/unsourced; proposal template truncated at 3 sections. |
| /resources/how-to-choose-blockchain-development-company, /resources/enterprise-blockchain-vendor-evaluation | weak trust / editorial | '8 evaluation criteria' (only 4 shown); '10 weighted criteria' (9 in table, weights 100-105%) | Own 'non-negotiables' (verifiable on-chain portfolio, named team, published audits) are things ClickMasters cannot currently show; readers can turn them against the site. Fix counts; decide how to present ClickMasters against these criteria honestly. |
| /process/asset-tokenization-legal-structure | thin / outdated | visible date 'June 23, 2025'; 'More process guides' blurbs '$6B+ in exploits' | Legal topic covered in ~1,000 words, no Howey, Reg S, blue-sky, broker-dealer/ATS, transfer agent; costs unsourced. |
| /process/defi-protocol-security | outdated / inconsistent | 'The Attack Vectors That Have Stolen $6B'; audit '$30,000-$80,000' | Conflicts with /process hub ($25,000-$100,000; keys/infrastructure drive most 2026 losses). 'Unlimited capital within a single block' is inaccurate. |
| /privacy-policy | editorial / completeness | ends 'See also our' | Truncated final section; no named legal entity, lawful bases, transfer mechanism or retention periods. |

## Cannibalization / merge candidates

- **Resource hubs:** /resources vs /resources/blockchain-guides (title Jaccard 1.0, page itself asks 'How is this page different from the resource library?'), plus /resources/blockchain-insights, /resources/blockchain-reference-library, /resources/blockchain-decision-toolkit and /resources/blockchain-research-reports (58% overlap with /news/page/2). Shared card blurbs drive 35-59% duplicate shingles. Differentiate by intent or consolidate; needs Search Console evidence before merging.
- **Vendor selection:** /resources/how-to-choose-blockchain-development-company (Jaccard 1.0 with /howto/how-to-choose-blockchain-development-company) vs /blogs/how-to-choose-a-blockchain-development-company, /listicles/best-blockchain-development-companies, /listicles/questions-before-hiring-blockchain-firm, /resources/enterprise-blockchain-vendor-evaluation.
- **Audit prep/process:** /resources/smart-contract-audit-preparation vs /calculators/smart-contract-audit-preparation (0.71) vs /tools/smart-contract-security-checklist vs /howto/how-to-conduct-smart-contract-audit(-process) vs /process/smart-contract-audit-process. The process guide is the strongest; align thresholds (95% coverage conflict).
- **Developer learning:** /resources/blockchain-developer-communities (52% overlap with learning-path) vs /resources/blockchain-developer-learning-path vs /listicles/best-blockchain-developer-resources.
- **Partner/oracle:** /process/blockchain-oracle-integration vs /partners/blockchain-partner-chainlink vs /comparison/blockchain-oracle-comparison (medium).
- **Governance:** /process/enterprise-blockchain-governance vs /services/enterprise-blockchain-governance; /process/dao-governance-design vs /howto/how-to-create-dao.

## Improve rather than remove

All 34 pages should be kept. Priority rewrites (stale/erroneous): consensus-mechanisms, nft-royalty-mechanics, cross-chain-bridge-architecture, defi-protocol-security, crypto-exchange-matching-engine, learning-path, grant-funding, hiring-guide. Fix facts: roi-calculator, architecture-design, oracle-integration, portfolio, failure-analysis. Strong, keep as models: /process/smart-contract-audit-process (91), /process/blockchain-architecture-design (88 after removing the change-note), /process (87), /process/blockchain-oracle-integration (87), both partner pages (79-80).

## Template-level fixes (apply across batch)

1. Remove or fill the 'Download the X' CTAs on resource leaves (they link to /resources).
2. Remove the repeated 'Keep Reading' footer cards and 'More process guides' blurbs that carry stale stats.
3. Update 'Jun 23, 2025' dates or re-review the content.
4. Stop reusing the 'After building X since 2022' sentence on process pages unless supported.
5. Strip partner-template filler lines on the two partner pages.
