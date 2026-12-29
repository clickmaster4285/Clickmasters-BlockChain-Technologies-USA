# Research report: prediction market development (29 December 2026)

## Live-site audit
- robots.txt allows all. The sitemap index lists 21 child sitemaps and 594 URLs. All 82 blog and 113 service pages, plus the homepage and /blogs, returned 200.
- Site path is `/blogs/<slug>`. `/blog` and `/blog/decentralized-prediction-market-development` return 404, so the proposed `/blog/` slug was moved to `/blogs/`.
- No live blog or service page targets prediction markets. One service page mentions the term once (blockchain-development-sports). Old notes in `md/` and `data/md-services.js` mention it but are not published pages.

## Keyword evidence
Ubersuggest was not available (sign-in needed), so there are **no measured volumes, difficulty or CPC here**. Signals: Google, YouTube and DuckDuckGo autocomplete, and Google Trends (US, five years, relative index only).

| Keyword | Signal | Intent | Role |
|---|---|---|---|
| prediction market development | Trends 19.2 (last 52 weeks); suggests cost, services, software | Commercial and research | **Primary** |
| decentralized prediction market development | Suggested only as itself; Trends for "decentralized prediction market" 0.3 | Research | H1, title, slug |
| prediction market platform development | Strong autocomplete ("company", "usa", "cost") | Commercial | H2 on steps, team and cost |
| prediction market software | Trends 20.4 | Commercial, product | Not targeted: white-label buyers |
| conditional token framework | Trends "conditional tokens" 4.8; Polymarket and Gnosis suggestions | Developer | H3 |
| prediction market oracle | Trends 4.0; autocomplete | Developer | H2 on resolution |
| prediction market liquidity | Autocomplete ("providers") | Developer, provider | H2 on liquidity |
| prediction market smart contract, architecture | Autocomplete | Developer | H2 |
| how to build a prediction market | Broad autocomplete, much of it about bots; Trends 0.3 | Mixed | Covered by the steps section |
| automated market maker prediction market; decentralized forecasting platform; prediction market smart contract development | No useful Google suggestions | – | Dropped as targets |

"Prediction market development company" is a service-page query. No such page exists on the site. That is an owner decision.

## Competitors
Google result positions were not measured. Pages came from web search for the target terms. Word and term counts were taken from the fetched pages.

| Competitor | Strengths | Weaknesses | Missing | Our opportunity |
|---|---|---|---|---|
| [DEV Community full-stack guide](https://dev.to/juliamilky683/building-a-decentralized-prediction-market-a-full-stack-architecture-guide-1n83) (2,181 words, 5 code blocks) | Real architecture, LMSR, indexing | Collateral not discussed by name; little on disputes | Solvency, voids, provider loss | Tested accounting and failure cases |
| [Chainlink: prediction market contracts](https://chain.link/article/prediction-market-contracts) (2,235) | Clear, names conditional tokens and LMSR | Vendor view, no code | Merge, rounding, closing time | Neutral oracle comparison |
| [Chainlink: oracles](https://chain.link/article/oracles-prediction-markets) (1,798) | Good optimistic-oracle summary | Favors its own network | Bond size, voids | Undisputed wrong result, tested |
| [Chainlink: liquidity](https://chain.link/article/prediction-market-liquidity) (1,811) | Explains cold start | No numbers | Provider outcome at resolution | Provider loss table |
| [Idea Usher: build vs buy](https://ideausher.com/blog/build-buy-prediction-market-platform/) (7,414) | Deep on cost and licensing | Sales-led, no contract detail | Disputes in depth, settlement | Engineering decisions first |
| [Idea Usher: choose a company](https://ideausher.com/blog/choose-prediction-market-development-company/) (8,961) | Vendor checklist, mentions voids | No liquidity-provider coverage | How to verify claims | Five questions a buyer can test |
| [Vinfotech: cost](https://www.vinfotech.com/insights/cost-to-build-prediction-market-platform) (3,213) | Compares AMM, order book, hybrid | No oracle or dispute design | Smart contracts | Link model to who loses money |
| [ChainUp: cost](https://chainup.com/blog/prediction-market-software-development-cost/) (2,912) | Timelines, compliance budget | White-label pitch | Architecture detail | Honest scope guidance |
| [Cointelegraph explainer](https://cointelegraph.com/learn/decentralized-prediction-markets-how-do-they-work) (1,892) | Beginner friendly | No oracle disputes | Build guidance | Builder audience |

GoodFirms, Suffescom, CryptoSlate and Nerdbot blocked automated reading and were not assessed.

## Keyword ownership

| Topic | Owner | New article's role |
|---|---|---|
| DeFi development company | /services/defi-development-company | Supports it with pool and incentive design |
| Smart contract development services | /services/smart-contract-development | Shows one worked contract problem |
| DApp development | /services/dapp-development | Interface and indexing section |
| On-chain options, settlement prices | /blogs/on-chain-options-protocol-design | Links to it; covers event results instead |
| DeFi MVP scope | /blogs/how-to-scope-a-defi-protocol-mvp | No overlap: that post has AMM, lending and vaults |
| Concentrated liquidity | /blogs/automated-liquidity-management-concentrated-liquidity | Not covered |
| Wash trading detection | /blogs/crypto-market-surveillance | Links to it |
| **Prediction market development** | **None before** | **Owner** |

## Internal links

| Source | Destination | Anchor | Placement |
|---|---|---|---|
| New article | /services/smart-contract-development | smart contract development | Collateral section |
| New article | /services/defi-development-company | DeFi development | Liquidity section, closing section |
| New article | /services/dapp-development | DApp development | Interface section |
| New article | /blogs/on-chain-options-protocol-design | on-chain options protocol design | Oracle section |
| New article | /blogs/crypto-market-surveillance | crypto market surveillance | Security section |
| New article | /blogs/smart-contract-admin-keys-multisig-governance | admin keys and multisig governance | Security section |
| New article | /blogs/blockchain-indexer-testing | testing blockchain indexers | Interface section |
| New article | /blogs/smart-contract-testing-before-deployment | smart contract testing before deployment | Steps section |
| New article | /cost/defi-development-cost | DeFi development cost guide | Cost paragraph |
| /services/defi-development-company | New article (added) | how decentralized prediction markets are built | Perpetuals and derivatives |
| /blogs/on-chain-options-protocol-design | New article (added) | prediction market architecture | Expiry and settlement |

The "Related guides and services" list and the site's related-post cards repeat some of these. Links to /contact are the standard call to action.
