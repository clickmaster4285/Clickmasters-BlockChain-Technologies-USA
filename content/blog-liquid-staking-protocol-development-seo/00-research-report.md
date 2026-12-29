# Research report: liquid staking protocol development (29 December 2026)

## Live-site audit
- robots.txt allows all. The sitemap index lists 21 child sitemaps and 594 URLs, including 82 blog posts.
- Site path is `/blogs/<slug>`. The proposed `/blog/defi-liquid-staking-development` returns 404, so the post uses `/blogs/`.
- No live page is dedicated to liquid staking. An old URL, `/liquid-staking-protocol-development`, returns a 301 to `/services/defi-staking-distribution-architecture`, and that page covers rewards for staking a project's own token. Its own brief lists liquid staking as "not covered".
- A draft liquid staking service exists in `data/md-services.js`. The site does not publish that file.

### Related live pages

| URL | Primary topic | Intent | Liquid staking coverage |
|---|---|---|---|
| /services/defi-staking-distribution-architecture | Staking smart contract, reward accounting | Commercial | None |
| /services/defi-development-company | DeFi development company | Commercial | One short section and a cost row |
| /services/defi-yield-strategy-optimization | Yield allocation | Commercial | None |
| /services/smart-contract-development | Smart contract development | Commercial | None |
| /services/blockchain-engineering | Blockchain engineering | Commercial | None |
| /services/defi-protocol-upgradeability, /blogs/defi-protocol-upgrades | Upgrade patterns and releases | Mixed | None |
| /blogs/ethereum-validator-disaster-recovery | Validator recovery, slashing | Operator | Cites Lido incidents only |
| /blogs/how-to-scope-a-defi-protocol-mvp | DeFi scope | Informational | A mention |
| /news/ethereum-staking-yields-2025, /news/eigenlayer-restaking-analysis | Yields, restaking | News | Yield comparison only |

## Keyword evidence
Ubersuggest needs a sign-in, so there are **no measured volumes, difficulty or CPC here**. Signals: Google, YouTube and DuckDuckGo autocomplete, and Google Trends (US, five years, average of the last 52 weeks, relative index only, two separate comparisons). Bing autocomplete returned no usable data.

| Keyword | Signal | Intent | Role |
|---|---|---|---|
| liquid staking protocol | Google and YouTube suggestions; Trends 0.9 | Mixed | **Primary**, inside "liquid staking protocol development" |
| liquid staking protocol development | No suggestions; Trends 0.0. Search results are vendors and build guides | Commercial, research | H1, title, slug |
| liquid staking token | Google suggestions; Trends 4.8 | Research | H2 on token design |
| how liquid staking works, how do liquid staking tokens work | Google suggestions | Informational | Definition section and question |
| liquid staking vs native staking | Google suggestions ("liquid staking vs staking": Trends 16.5) | Informational | Comparison table |
| liquid staking risks | Google suggestion | Informational | Risk sections |
| liquid staking (head term) | Trends 34.1 | Retail, informational | Not targeted |
| liquid staking development, platform development, architecture, smart contract, token development, redemption, validator, how to build a liquid staking protocol | No suggestions | – | Covered as topics, not targets |

**Limit:** measured demand for every "development" phrase is close to zero. The page was chosen for commercial fit and a content gap, not for volume.

## Competitors
Google result positions were not measured. Pages came from web search for the target terms. Counts come from the fetched pages and include navigation text.

| Competitor | Strengths | Weaknesses | Missing | Our answer |
|---|---|---|---|---|
| [Protofire service page](https://protofire.io/services/liquid-staking/) (3,436 words) | Oracle, exit queue, rebasing against exchange-rate | Service page, few numbers | Loss allocation, validator size, exit times | Tested loss table, buffer and queue table |
| [Chainscore guide](https://chainscorelabs.com/guides/economic-impact-and-financial-systems/liquidity-staking-derivatives/setting-up-a-liquidity-staking-derivative-protocol) (6,324) | Broad component list, oracle and slashing | Generic, no 2025–2026 Ethereum changes | EIP-7251, EIP-7002, buffer | Current protocol rules |
| [Rock'n'Block](https://rocknblock.io/blog/liquid-staking-platform-development-why-and-how) (2,839) | Easy to read | No mention of slashing, oracles or queues | Architecture | Six-part architecture |
| [Antier](https://www.antier.com/blogs/how-to-build-a-liquid-staking-platform-beyond-lido-in-2025/) (2,156) | Step list | Slashing and oracles named once each | Redemption | Queue design |
| [Boosty Labs](https://boostylabs.com/blockchain/liquid-staking-platform) (1,773) | Commercial match | No technical depth | Everything above | Same |
| [DEV Community guide](https://dev.to/lisaward867/liquid-staking-protocol-complete-guide-4i0a) (791) | Short overview | No risks | Everything above | Same |
| [FinanceFeeds on withdrawal queues](https://financefeeds.com/what-is-a-withdrawal-queue-in-liquid-staking/) (2,672) | Clear for holders | Not for builders | Pricing rule | Three-rule queue with code |
| [Nethermind](https://www.nethermind.io/blog/ethereum-withdrawals-and-liquid-staking) (4,357) | Strong technical view | No EIP-7251 or EIP-7002 | Current exits | Updated mechanics |
| [SoK: Liquid Staking Tokens](https://arxiv.org/abs/2404.00644) (13,251) | Best taxonomy | Academic | Build guidance | Decisions and tests |

Suffescom blocked automated reading and was not assessed. Ethereum.org, Lido, Rocket Pool and StakeWise documents were used as sources, not counted as competitors.

**Gaps filled:** who pays for an unreported loss; buffer size against exit time and yield; correlated slashing by number of operators; validator size and cash flow after EIP-7251; the January 2027 changes.

## Keyword ownership

| Topic | Owner | New article's role |
|---|---|---|
| Staking smart contract, reward distribution | /services/defi-staking-distribution-architecture | States the difference and links |
| DeFi development company | /services/defi-development-company | Supports it |
| Smart contract development | /services/smart-contract-development | Supports it |
| Yield strategy | /services/defi-yield-strategy-optimization | Not covered |
| Validator recovery | /blogs/ethereum-validator-disaster-recovery | Links to it |
| Upgrade releases | /blogs/defi-protocol-upgrades | Links to it |
| Staking yields, restaking | News pages | Not covered |
| **Liquid staking protocol** | **None before** | **Owner** |

## Internal links

| Source | Destination | Anchor | Placement |
|---|---|---|---|
| New article | /services/defi-staking-distribution-architecture | staking reward distribution | What a protocol does |
| New article | /services/defi-development-company | DeFi development; published DeFi protocol costs | Liquidity section; cost paragraph |
| New article | /services/smart-contract-development | smart contract development | Security section |
| New article | /blogs/ethereum-validator-disaster-recovery | Ethereum validator disaster recovery | Validator management |
| New article | /blogs/smart-contract-testing-before-deployment | smart contract testing before deployment | Security section |
| New article | /blogs/smart-contract-admin-keys-multisig-governance | admin keys and multisig governance | Governance |
| New article | /blogs/defi-protocol-upgrades | DeFi protocol upgrades | Governance |
| /services/defi-development-company | New article (added) | liquid staking architecture | Staking and liquid staking |
| /services/defi-staking-distribution-architecture | New article (added) | How to build a liquid staking protocol | Related list |

The "Related guides and services" list and the site's cards repeat some of these. Links to /contact are the standard call to action.
