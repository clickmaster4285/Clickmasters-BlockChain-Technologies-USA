# 01 — Page and Site Audit (17 December 2026)

New page: `/blogs/concentrated-liquidity-strategy-backtesting` (no existing URL; slug checked against `scripts/content-pages/pages.mjs`, `data/blogs.ts`, `data/howtos.js`, `data/resources.js` and `paths.json` — no duplicate).

Brief URLs: the brief lists `/service/...`. Since 17 Dec 2026 all service pages live at `/services/<slug>` (old URLs 301). Links use `/services/`.

## Pages the article must not duplicate

| Page | What it already covers | Article's stance |
|---|---|---|
| /services/concentrated-liquidity-market-making | How CL works, capital efficiency table, what we build, 2025–26 changes, venue choice, fees vs LVR vs costs, strategy patterns, rebalancing loop, vault design, failures, security | Links to it for systems; does not repeat |
| /services/defi-impermanent-loss-deep-dive (legacy services.ts page) | IL derivation, IL table, permanence, fee-vs-IL breakeven script, mitigation | Links for the formula; article covers measurement over time |
| /services/defi-yield-strategy-optimization (legacy) | Optimisation problem, strategy contract architecture, yield router, rebalance-frequency FAQ | Links for strategy selection / routing |
| /blogs/uniswap-v3-price-range | Width vs capital efficiency, time in range, fees vs LVR scaling, rebalancing cost by width, ticks | Links for width choice; article does not re-derive |
| /calculators/defi-yield-calculator | Compound-interest projection with illustrative APYs | Not linked (its illustrative narrow-range APYs would contradict the article's message) |
| /case-studies/case-study-defi-yield-aggregator | Illustrative stablecoin aggregator | Not linked (different subject) |

No existing page covers backtesting methodology, LP performance accounting against benchmarks, or overfitting. Gap confirmed.
