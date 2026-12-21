# Blog package: Cross-Chain Yield Aggregator Architecture

- URL: /blogs/cross-chain-yield-aggregator-architecture
- H1: Cross-Chain Yield Aggregator Architecture: Net Yield, Liquidity Routing and Bridge Risk (87 chars)
- Meta title: Cross-Chain Yield Aggregator Architecture (rendered with " | ClickMasters", 509px)
- Meta description: How a cross-chain yield aggregator allocates capital: net-yield math, liquidity routing, in-transit accounting, bridge risk scoring and failure handling. (153 chars)
- Primary keyword: cross-chain yield aggregator architecture. Secondary: cross-chain yield aggregator, cross-chain liquidity routing, multi-chain yield optimization, net APY vs advertised APY, cross-chain vault accounting, cross-chain rebalancing, bridge risk scoring.
- Published: 2026-12-21. Category: Guides. Not committed, not deployed.

## Files

- 00-research-report.md: keywords (no volume data), SERP competitors, site audit, angle
- 06-fact-check-and-evidence.md: every quote and figure with its source
- 10-images.md: image list
- 11-page-content.md: the article (source for data/content-pages/blog-cross-chain-yield-aggregator-architecture.json)
- code/net-yield.mjs.txt: the worked net-yield example (copy to .mjs and run with node)

## Site changes

- scripts/content-pages/pages.mjs: entry blog-cross-chain-yield-aggregator-architecture
- data/content-pages/blog-cross-chain-yield-aggregator-architecture.json (built), index.ts require, paths.json
- data/blogs.ts: blog entry (services: cross-chain yield aggregation, DeFi yield strategy optimization, DeFi bridge security)
- scripts/content-images/pages/blog-cross-chain-yield-aggregator-architecture.mjs and public/images/blogs/cross-chain-yield-aggregator-architecture/
- md/BlogUrls.md: URL appended
- Back-links: one `relatedGuides` entry each on cross-chain-yield-aggregation, defi-yield-strategy-optimization and defi-bridge-security-advanced in data/services.ts. No service copy was changed. Remove them if the brief's "do not modify existing service pages" was meant to include related-reading entries.

## Owner decisions

1. Keyword volumes, difficulty and CPC were not measured: Ubersuggest needs sign-in in claude.ai connector settings.
2. The brief's title direction ("Cross-Chain Yield Aggregation Architecture…") would compete with /services/cross-chain-yield-aggregation for its head term, so the blog targets "cross-chain yield aggregator architecture" with the operating angle.
3. Fixed 21 Dec 2026 after the owner said "comp and fix" (data/services.ts unless noted):
   - /services/defi-bridge-security-advanced: title said "$1.5B" but its four incidents total about $1.24B; now "$1.2B". The secure-bridge thresholds are labelled as an example policy sized to value at risk; "remove limits after 12 months" became stepped increases with a ceiling; the unsourced "$200,000–$500,000+" build cost was removed.
   - /services/cross-chain-yield-aggregation: undated "$3-10" and "$10/deposit" costs replaced with labelled assumptions; the vault sample now tracks sent funds as pendingInbound instead of updating the balance optimistically; the router amortizes round-trip costs over a holding period; the FAQ's unsourced "$100,000 per rebalance" threshold was replaced with a size-and-cost explanation.
   - /services/defi-yield-strategy-optimization: Radiant Capital (exploited for about $50M in Oct 2024, now winding down) replaced with a generic lending vault. Same removal in data/comparisons.js (Arbitrum ecosystem list), data/news.js (L2 roundup) and data/technology.js (/technologies/arbitrum-development). /process/blockchain-architecture-design keeps Radiant as a correctly cited exploit example.
4. Article: Coinchange report URL returned 404, so that citation was replaced with the arXiv bridge SoK; the OVault recovery sentence now quotes LayerZero verbatim.
