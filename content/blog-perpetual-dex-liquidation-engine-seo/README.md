# Blog package: Perpetual DEX Liquidation Engine Architecture

- URL: /blogs/perpetual-dex-liquidation-engine
- H1: Perpetual DEX Liquidation Engine Architecture: Risk Engine, Margin and MEV Protection (85 chars)
- Meta title: Perpetual DEX Liquidation Engine Design (rendered with " | ClickMasters", 501px)
- Meta description: How a perpetual DEX liquidation engine, risk engine and execution layer work together: margin math, partial liquidation, ADL, oracles and MEV defense. (150 chars)
- Primary keyword: perpetual DEX liquidation engine. Secondary: perpetual DEX risk engine, perpetual DEX development (anchor to the service), cross-margin vs isolated margin, mark price vs index price, auto-deleveraging, liquidation waterfall, partial liquidation, MEV-resistant execution.
- Published: 2026-12-22. Category: Guides. Author: ClickMasters Blockchain Team (organization). Not committed, not deployed.

## Files

- 00-research-report.md: keywords (autocomplete evidence, no volumes), SERP competitors, site audit, angle
- 06-fact-check-and-evidence.md: every protocol fact with its source
- 10-images.md: image list
- 11-page-content.md: the article (source for data/content-pages/blog-perpetual-dex-liquidation-engine.json)
- code/risk-engine-example.mjs.txt: the worked example (copy to .mjs and run with node)

## Site changes

- scripts/content-pages/pages.mjs: entry blog-perpetual-dex-liquidation-engine
- data/content-pages/blog-perpetual-dex-liquidation-engine.json (built), index.ts require, paths.json
- data/blogs.ts: blog entry (services: DeFi perpetuals architecture, liquidation bot architecture, DeFi MEV protection)
- scripts/content-images/pages/blog-perpetual-dex-liquidation-engine.mjs and public/images/blogs/perpetual-dex-liquidation-engine/
- md/BlogUrls.md: URL appended
- Back-links: one `relatedGuides` entry each on defi-perpetuals-architecture, defi-liquidation-bot-architecture and defi-mev-protection in data/services.ts. No service copy was changed.

## Owner decisions

1. Keyword volumes, difficulty and CPC were not measured: Ubersuggest needs sign-in in claude.ai connector settings.
2. The brief's proposed title ("Perpetual DEX Risk Engine Architecture…") was not used: "perpetual dex risk engine" has no autocomplete evidence, while "liquidation engine" does and no site page owns it. The three service pages keep their own head terms.
3. Closed (22 Dec 2026): the three unsourced figures were removed from data/services.ts (and the unused data/md-services.js copy): the keeper "$10,000–$500,000/month" on /services/defi-liquidation-bot-architecture, "$500M+ a year" on /services/defi-mev-protection and "$10B+ in daily volume" on /services/defi-perpetuals-architecture. The stale /defi-liquidation-engine-architecture/ entry (it only redirected back to the keeper page) now points to /services/defi-perpetuals-architecture. The perpetuals page already says GLP is GMX V1, exploited in July 2025 and replaced by GM pools in V2, so no change was needed there.
4. Informational, no action: BlogPost.tsx emits FAQPage for every blog (existing site behavior, unchanged).
