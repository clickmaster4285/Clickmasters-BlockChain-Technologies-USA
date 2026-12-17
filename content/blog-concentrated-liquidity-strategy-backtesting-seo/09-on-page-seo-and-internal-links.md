# 09 — On-Page SEO and Internal Links

- **URL:** /blogs/concentrated-liquidity-strategy-backtesting (site convention /blogs/<slug>)
- **SEO title (49 + brand):** How to Backtest Concentrated Liquidity Strategies | Clickmasters
- **Meta description (151):** How to backtest concentrated liquidity LP strategies: event data, fees after protocol fees, IL vs LVR, rebalancing costs, stress tests and overfitting.
- **H1 (100 chars, under the 110-char BlogPosting headline cut):** How to Backtest Concentrated Liquidity Strategies: Fees, Impermanent Loss, LVR and Rebalancing Costs
- **Schema:** BlogPosting via BlogPost.tsx (author "Clickmasters Blockchain Team", Organization publisher), BreadcrumbList from the content page (Home › Blog › page). No FAQPage.
- **Canonical:** self, https://clickmastersblockchaintechnologies.com/blogs/concentrated-liquidity-strategy-backtesting
- **Images:** hero, architecture diagram, two-benchmark breakdown, overfitting chart, OG 1200×630; all with descriptive alt.

## Outbound internal links (in article)

| Target | Anchor(s) | Where |
|---|---|---|
| /services/concentrated-liquidity-market-making | "concentrated liquidity market making" systems; "concentrated liquidity systems"; "Discuss your concentrated liquidity strategy" | Range strategies; production; CTA |
| /services/defi-impermanent-loss-deep-dive | "impermanent loss maths and mitigation guide"; "impermanent loss analysis" | APY section; production |
| /services/defi-yield-strategy-optimization | "DeFi yield strategy optimization" | Production (allocation, triggers, routing) |
| /blogs/uniswap-v3-price-range | "Uniswap v3 price range guide" | Range strategies |
| /blogs/blockchain-indexer-testing | "testing blockchain indexers" | Dataset |
| /services/defi-mev-protection | "MEV protection" | Rebalancing costs |

## Inbound links added (no change to those pages' intent)

- /services/concentrated-liquidity-market-making — one bullet in its Related list (content markdown + JSON).
- /blogs/uniswap-v3-price-range — one bullet in its Related Guides list.
- /services/defi-impermanent-loss-deep-dive and /services/defi-yield-strategy-optimization — a `relatedGuides` card in data/services.ts.
- data/blogs.ts services rail: CL, IL, yield, MEV.
