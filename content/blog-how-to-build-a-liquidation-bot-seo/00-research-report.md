# Research report: how to build a liquidation bot (29 December 2026)

## Live-site audit
- robots.txt allows all. The sitemap index lists 21 child sitemaps, with 82 blog posts and 113 service pages. The seven candidate service pages returned 200. `/blog/defi-liquidation-bot-development` returns 404; the site uses `/blogs/`.

| URL | Topic | Intent | Overlap |
|---|---|---|---|
| /services/defi-liquidation-bot-architecture | "DeFi liquidation bot architecture", "best infrastructure for DeFi liquidation bots": nodes, mempool, routing, simulation, latency, keys, flash-loan steps | Commercial | **High** for the proposed title |
| /blogs/perpetual-dex-liquidation-engine | Perpetual exchange risk and liquidation engine | Informational | Medium: "liquidation engine", discovery index |
| /services/defi-mev-protection | MEV protection | Commercial | Low |
| /services/flash-loan-attack-simulation | Attack testing | Commercial | Low |
| /services/defi-development-company | DeFi development, lending section | Commercial | Low |
| /case-studies/case-study-defi-lending-protocol | Illustrative lending design, bonus tiers | Informational | Low |
| /blogs/how-to-scope-a-defi-protocol-mvp, /howto/how-to-build-defi-protocol | Protocol scope | Informational | Low |

**Decision:** the proposed title and slug would compete with the service page. The article takes the "how to build" intent for lending protocols and covers what neither page has: rules by protocol, complete discovery, health filtering, repayment size, cost breakdown, failures and testing. Infrastructure stays on the service page.

## Keyword evidence
No measured volumes, difficulty or CPC: Ubersuggest needs a sign-in. Signals: Google, YouTube and DuckDuckGo autocomplete, and Google Trends (US, last 52 weeks, relative index; one of two comparisons was refused with error 429).

| Keyword | Signal | Role |
|---|---|---|
| liquidation bot | Google and YouTube suggestions (github, aave, solana, crypto); Trends 5.3 | **Primary**, inside "how to build a liquidation bot" |
| aave liquidation bot | Google and YouTube suggestions; Trends 0.0 | Secondary |
| flash loan liquidation (bot) | Google and YouTube suggestions; Trends 0.0 | H2 |
| liquidation threshold (aave) | Google suggestions | Health factor section |
| defi liquidation | Google and YouTube suggestions | Supporting |
| defi liquidation bot | Google suggestion | Left to the service page |
| liquidation engine | Google suggestion; Trends 33.4 in a comparison that includes other meanings | Left to the perpetual DEX post |
| health factor | Suggestions are about health and nutrition | Not a target |
| liquidation bot development, defi liquidation bot development, architecture, how liquidation bots work, defi liquidation monitoring | No suggestions | Not targets |

**Limit:** no "development" phrase shows demand. "Liquidation bot" also has unrelated French results about boots.

## Competitors
Pages came from web search. Google positions were not measured. Counts come from the fetched pages.

| Competitor | Strengths | Weaknesses | Missing | Our opportunity |
|---|---|---|---|---|
| [Nadcab](https://www.nadcab.com/blog/defi-liquidation-engines-work) (6,116 words) | Broad explainer | No indexing, little on slippage | Sizing, V4, testing | Tested sizing table |
| [Spark glossary](https://www.spark.money/glossary/liquidation-bot) (1,751) | Clear, covers MEV | Definition level | Close factor, slippage | Build steps |
| [Chainscore article](https://www.chainscorelabs.com/blog/mev-the-hidden-tax-of-crypto/search-and-execution-strategies/why-liquidation-bots-are-a-necessary-evil-in-defi) (2,002) | Opinion on MEV | Not a build guide | Flash loans, simulation | Practical stages |
| [Chainscore service](https://www.chainscorelabs.com/services/rwa-tokenization/rwa-collateral-management-systems/multi-chain-rwa-liquidation-bot-development) (1,938) | Commercial match | Sales page | Rules by protocol | Buyer questions |
| [Block3 Finance](https://www.block3finance.com/how-automated-liquidation-bots-work-in-defi-lending) (1,275) | Simple | No health factor or close factor | Most of the above | Worked example |
| [DEV: seven strategies](https://dev.to/williamsj04/7-strategies-to-build-a-liquidity-bot-that-beats-gas-wars-in-2026-1n27) (715) | Short list | Promotes a vendor | Everything above | Same |
| [DEV: built with Claude Code](https://dev.to/thebrierfox/i-told-claude-code-to-build-an-autonomous-defi-liquidation-bot-heres-what-actually-happened-41i2) (1,186) | Honest first-hand story | One protocol | Method | Repeatable method |

Two Markaicode pages were gone (410) and Outlook India blocked access. No reviewed competitor mentions Aave V4 or nonces.

## Keyword ownership

| Topic | Owner |
|---|---|
| DeFi liquidation bot architecture and infrastructure | /services/defi-liquidation-bot-architecture |
| Liquidation engine (perpetuals) | /blogs/perpetual-dex-liquidation-engine |
| MEV protection | /services/defi-mev-protection |
| Flash loan attacks | /services/flash-loan-attack-simulation |
| **How to build a liquidation bot (lending)** | **New article** |

## Internal links

| Source | Destination | Anchor | Placement |
|---|---|---|---|
| New article | /services/defi-liquidation-bot-architecture | liquidation bot infrastructure | Pipeline |
| New article | /services/defi-development-company | DeFi development | Build, reuse or integrate |
| New article | /services/smart-contract-development | smart contract development | Partner questions |
| New article | /blogs/blockchain-indexer-testing | testing blockchain indexers | Discovery |
| New article | /blogs/smart-contract-admin-keys-multisig-governance | smart contract admin keys | Flash loan section |
| New article | /blogs/smart-contract-testing-before-deployment | smart contract testing before deployment | Testing |
| New article | /blogs/perpetual-dex-liquidation-engine | Perpetual DEX liquidation engines | Related list |
| /services/defi-liquidation-bot-architecture | New article (added) | How to build a liquidation bot for DeFi lending | Related guides |
| /blogs/perpetual-dex-liquidation-engine | New article (added) | How to build a liquidation bot for DeFi lending | Related list |
