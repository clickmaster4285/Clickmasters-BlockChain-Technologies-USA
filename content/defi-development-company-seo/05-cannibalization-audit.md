# 05 — Cannibalization Audit

**Checked:** 4 December 2026 against the sitemap list (521 paths) and the local render (port 3000). The site has about 55 DeFi-related URLs; the ones that matter for this page are below.

## 1. Related pages

| Page | Live title | Intent | Overlap with this page |
|---|---|---|---|
| `/cost/defi-development-cost` | DeFi Development Cost | Cost guide, table reviewed Dec 2026 | **Medium; price source of truth.** V2 DEX $90K–$180K; CL DEX $150K–$290K; basic lending $120K–$230K; full suite $400K–$680K+. This page's old featured answer ($80K–$180K; suite $300K–$500K) and FAQ ($120K–$260K) disagree with each other and with it |
| `/faqs/defi-development-faq` | DeFi Development FAQ | FAQ | **Medium; conflicting price** ("minimum production protocol $150,000–$400,000"). Align or link |
| `/howto/how-to-build-defi-protocol`, `/howto/how-to-build-defi-protocol-step-by-step` | DeFi Protocol Architecture Guide; Step by Step | Informational how-to (two near-duplicates) | Medium for "how to build a DeFi protocol"; link one (step-by-step) |
| `/howto/how-to-launch-defi-protocol`, `/calculators/defi-launch-checklist` | Launch guide; checklist | Launch | Low–medium; link from the launch flow |
| `/hire/hire-defi-developer`, `/hire/hire-defi-protocol-developer` | Hire pages | Hiring | Low; hire intent; link once. Uses "$3.8B/year" loss figure (unsourced) |
| `/process/defi-protocol-security` | DeFi Protocol Security | Security explainer | Low–medium; link from security section ("$6B" headline unsourced) |
| `/services/defi-perpetuals-architecture`, `/services/defi-options-protocol-architecture`, `/services/defi-stablecoin-mechanisms`, `/services/defi-stablecoin-mechanics`, `/services/defi-staking-distribution-architecture`, `/services/defi-yield-strategy-optimization`, `/services/concentrated-liquidity-market-making`, `/services/defi-liquidation-bot-architecture`, `/services/defi-mev-protection`, `/services/flash-loan-attack-simulation`, `/services/defi-protocol-upgradeability`, `/services/defi-protocol-fork-analysis` | Deep-dive service pages | Sub-topic depth | Low; this page is the hub and links to the most relevant ones per protocol type. Two stablecoin pages (mechanisms vs mechanics) duplicate each other |
| `/services/blockchain-development-startups` (rewritten) | Blockchain Development for Startups | Startup build partner | Low–medium; links here for DeFi scope; this page links back for stage budgets |
| `/services/smart-contract-development` (rewritten) | Smart Contract Development Services | Contracts generally | Low; link |
| `/process/blockchain-oracle-integration` (rewritten) | Oracle Integration | Oracles | Low; link from oracle text |
| `/news/defi-regulation-us-2025` | DeFi Regulation in the US | News, updated to Sept 2026 | Low; link from rules section |
| `/case-studies/case-study-defi-lending-protocol`, `/case-studies/case-study-defi-protocol-launch-arbitrum` | Case studies labelled illustrative | Illustrative | Link with "illustrative" in the anchor |
| `/services/crypto-exchange-development` (rewritten) | Crypto exchange | CEX/DEX exchange builds | Low; exclude "exchange development" intent, link once |

## 2. Keyword-to-page ownership

| Keyword / topic | Owner | This page's role |
|---|---|---|
| defi development company; defi development services; defi protocol development; defi smart contract development | **This page** | Own |
| dex development company; lending protocol development; yield aggregator development | **This page** (hub sections) | Own at hub depth; link deep-dive pages |
| defi development cost / how much does a defi protocol cost | Cost guide | Summary table + link |
| how to build / launch a defi protocol | How-to pages | Link |
| hire defi developer | Hire pages | Link once |
| perpetuals / options / stablecoin architecture | Deep-dive service pages | Link |
| crypto exchange development | Exchange page | Link once |

## 3. Price conflicts to resolve (not actioned in this task)

| Page | Figure | Recommendation |
|---|---|---|
| This page (old) | $80K–$180K single protocol; $300K–$500K suite (featured); $120K–$260K / $400K–$680K (FAQ) | Replaced by the cost-guide ranges |
| `/faqs/defi-development-faq` | $150K–$400K minimum production protocol | Reword to "most single protocols $90K–$290K including audit; full suites $400K+" |
| `/hire/hire-defi-developer` | "$3.8B/year in documented DeFi losses" | Replace with a dated, sourced figure |
| `/process/defi-protocol-security` | "$6B" headline | Date and source it |

## 4. Other actions suggested

- Merge `/services/defi-stablecoin-mechanisms` and `/services/defi-stablecoin-mechanics`; merge the two "how to build a DeFi protocol" how-tos.
- The unrendered `data/md-services.js` draft's case study ($14M TVL, 6.8% yield, "full approval from compliance counsel") should not be published without evidence.
