# 05 — Cannibalization Audit

**Checked:** 8 December 2026 against the sitemap (552 paths), `data/services.ts`, `data/content-pages/*.json`, `components/landing/nav-config.ts`, the DeFi pillar package (`content/defi-development-company-seo/`) and the local render of each page below (all HTTP 200).

## 1. Decision: keep and differentiate (no redirect)

- The DeFi pillar package (file 05 there) already lists this URL as the concentrated-liquidity depth page, and the pillar links here twice with the exact anchor "concentrated liquidity market making"; `/services/crypto-exchange-development` does the same.
- No other page targets the phrase. The closest pages cover adjacent topics: impermanent loss (a formula page), MEV protection, yield routing, and a DEX build hub. None covers LP strategy systems, vault design, keepers or LVR.
- The page is differentiated by content no other page carries: capital efficiency by range width, LVR/JIT evidence, venue differences across CLAMMs, keeper design with on-chain limits, vault design rules from named exploits, and the US position on liquidity providers.
- A redirect to the pillar would remove the only page for a phrase the pillar deliberately does not use in headings. **Recommendation: keep.**

## 2. Related pages

| Page | Live title | Overlap | Resolution |
|---|---|---|---|
| `/services/defi-development-company` (pillar; nav "DeFi & Web3 Startups") | DeFi Development Company \| Clickmasters | **Medium**: H3 "AMM DEXs and Uniswap v4 hooks"; Cork/Bunni sentence; v4 license row; SEC 13 Apr 2026 statement | Pillar keeps "DeFi development", DEX/AMM builds and generic v4 hook development. This page covers hooks only as liquidity-management tools, and links up in Related. Shared facts (Cork, Bunni, license, SEC statement) use the same sources and wording as the pillar |
| `/services/defi-impermanent-loss-deep-dive` (legacy) | Impermanent Loss: Math and Mitigation | Medium: IL, "concentrated liquidity ranges" as a mitigation | IL keyword left to it; this page mentions divergence loss in one bullet and links there with anchor "impermanent loss". Has legacy errors (§5) |
| `/services/defi-mev-protection` (legacy) | MEV Protection Architecture | Low–medium: private routes, slippage | Linked from the rebalancing loop step 5 and Related |
| `/services/defi-yield-strategy-optimization` (legacy) | DeFi Yield Strategy Optimization | Low–medium: "capital efficiency", strategies | Yield routing across protocols stays there; linked in Related |
| `/services/cross-chain-yield-aggregation` (legacy) | Cross-Chain Yield Aggregation | Low | Not linked |
| `/calculators/defi-yield-calculator` | DeFi Yield Calculator | Low: "AMM LP Yields (ETH/USDC)" table | Not linked: the page avoids APY framing; the calculator's yield table is dated "Mid-2025" and unsourced (§5) |
| `/howto/how-to-launch-a-token` (registered) | How to Launch a Token: Step-by-Step Guide | Low–medium: single-sided concentrated ranges at launch | How-to keeps the launch steps; linked from the "single-sided launch range" row |
| `/services/defi-protocol-fork-analysis` (legacy) | DeFi Protocol Fork Analysis | Low | Linked from "Choosing the Venue" |
| `/services/flash-loan-attack-simulation` | (legacy) | Low | Linked from the failures section |
| `/cost/defi-development-cost` (legacy) | DeFi Development Cost | Low: "AMM DEX (concentrated liquidity)" cost row | Linked for budgets; no figures repeated (they price a DEX build, not an LP system) |
| `/comparison/centralized-exchange-vs-dex`, `/comparison/crypto-exchange-cex-vs-dex` | CEX vs DEX pages | Low | Not linked |
| `/services/crypto-exchange-market-microstructure` (legacy) | Crypto Exchange Market Microstructure | Low: "market making" for order books | Not linked; order-book market making is a different intent |
| `/hire/hire-defi-developer` | Hire DeFi Developer | Low | Linked in Related |
| `/case-studies/case-study-defi-yield-aggregator` | Illustrative case | Low | Linked as "Illustrative DeFi yield aggregator case" |

## 3. Keyword ownership

| Keyword | Owner | This page |
|---|---|---|
| concentrated liquidity market making; concentrated liquidity management; LP vault / automated liquidity manager development; Uniswap v3 LP strategy; v4 liquidity hooks; LVR monitoring | **This page** | Own (title, H1, first sentence) |
| DeFi development company; DEX/AMM development; Uniswap v4 hook development (generic) | Pillar | Up-link only |
| impermanent loss | IL deep dive | One link, not in headings |
| MEV protection | MEV page | Link only |
| DeFi yield optimization / aggregation; DeFi yield calculator | Their pages | Link / not linked |
| how to launch a token | How-to | Link only |
| DeFi development cost | Cost page | Link only, no figures |

## 4. Nav and pillar

- **No nav change.** No nav item covers DeFi depth topics; "DeFi & Web3 Startups" (Who We Serve › By Business Type) points to the DeFi pillar, which already links down here twice. Adding a depth page to the nav would dilute the pillar.
- `kicker` set to "DeFi Development" to show the parent; breadcrumb Home › Services (same as the other depth pages).

## 5. Issues found on other pages (not actioned)

1. **Duplicate legacy entries:** `data/services.ts` defines `concentrated-liquidity-market-making` twice (ids 4 and 7). The `/services` listing page links to this URL twice (likely one card per entry), with the legacy title "… Uniswap V3 LP Strategy Architecture" and the unconditioned "up to 4,000x" excerpt. Remove one entry and update the other's `title`/`excerpt` (or make the listing read content-page metadata). `token-burn-mechanisms` is also duplicated (ids 5 and 8).
2. **`/services/defi-impermanent-loss-deep-dive`:** "Stablecoin pairs (no IL)" is wrong (a depeg creates divergence loss); "Narrow range = more fees per dollar, but higher IL risk" is fine but has no source; template "Build 3–8 weeks" and "Quick estimate" blocks; meta description repeats the H1.
3. **`/calculators/defi-yield-calculator`:** "Yield Reference (as of Mid-2025)" tables for lending, AMM LP and staking yields are unsourced and now stale; they read as return expectations.
4. **`/services/defi-mev-protection`:** H1 and meta description are the legacy long title; no 2025–2026 material.
5. **`data/md-services.js`** still contains the legacy concentrated-liquidity text ("up to 4,000x", "earns fees on 10–100% of theoretical maximum"); it does not appear to be rendered by a route, but it should be removed or corrected if anything consumes it.
6. **Style guide conflict (carried over):** `md/CLICKMASTERS_CONTENT_STYLE_GUIDE.md` still requires an NDA line; the owner rejected it. This page has none.
