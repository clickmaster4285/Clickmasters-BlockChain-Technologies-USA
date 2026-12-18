# 07 — On-Page SEO

| Field | Value | Length |
|---|---|---|
| SEO title (rendered) | DeFi Lending Protocol Development & Oracles \| Clickmasters | 58 |
| `meta.title` (template appends " \| Clickmasters") | DeFi Lending Protocol Development & Oracles | 43 |
| Meta description | DeFi lending protocol development explained: collateral and health factor math, oracle freshness checks, liquidations, bad debt and interest curves. | 148 |
| URL slug | `/blogs/defi-lending-oracle-liquidation-risk` (the brief suggested `/blog/`; the site's blog route is `/blogs/`. Both returned 404, so the slug is free) | — |
| H1 | How DeFi Lending Protocols Use Price Oracles to Calculate Collateral, Interest and Liquidation Risk | — |
| Primary keyword | DeFi lending protocol development | — |
| Secondary keywords | DeFi liquidation mechanism, DeFi price oracle integration, DeFi loan-to-value ratio, DeFi liquidation threshold, collateral ratio in DeFi, DeFi oracle security, decentralized lending smart contracts | — |
| Search intent | Informational / commercial investigation | — |
| Excerpt (blog card) | How lending protocols value collateral with oracle prices, compute health factors, set interest by utilization and liquidate positions, with worked examples. | 157 |
| OG title | How DeFi Lending Protocols Use Price Oracles | 44 |
| OG description | Same as the meta description | 148 |
| Category / author | Guides / Clickmasters Blockchain Team (no named person; no reviewer added) | — |
| Read time | about 15 minutes | — |

All lengths were counted with `printf %s | wc -c`.

## Heading structure

1 H1, 15 H2s (including Conclusion and Sources) and 10 FAQ H3s, with no skipped levels. There are 7 tables and 1 Mermaid diagram. The site's markdown build may not render Mermaid. If it doesn't, replace the diagram with the generated architecture image below and keep the Mermaid source in the package.

## Featured image

- **Concept:** a lending market in the centre, with oracle feeds coming in from the left (each feed passing a "fresh? bounded? scaled?" gate). A health gauge shows the zones 1.33 → 1.00 → 0.93, and a liquidation arrow goes to a liquidator. Dark site palette.
- **Alt text:** "DeFi lending protocol architecture: oracle prices pass freshness and bounds checks before the risk engine computes each position's health factor; positions below 1 can be liquidated by repaying debt for discounted collateral"
- **Second image:** the price-path chart from the health-factor table ($3,000 → $2,100) with the liquidation line at $2,250.
- **Third image:** the kinked interest-rate curve with optimal utilization at 80% (hypothetical values from 06).
- **OG image:** 1200×630 title card.

Generate the images with `scripts/content-images/pages/blog-defi-lending-oracle-liquidation-risk.mjs` when publishing is approved.

## Schema

- **BlogPosting:** headline = H1; author = Organization "Clickmasters Blockchain Team"; publisher Organization; datePublished on publication; image = hero. **No fabricated person, author or reviewer.**
- **FAQPage:** the 10 visible Q&As, verbatim.
- **BreadcrumbList:** Home → Blogs → article.
- Do not add HowTo, Review or Product schema.

## External sources

The 19 authoritative URLs are listed in the article's Sources section and in 04. All returned 200 on 17 Dec 2026.

## Implementation (when approved; none done)

1. Copy 06 to `content/blog-defi-lending-oracle-liquidation-risk-seo/11-page-content.md` and drop the HTML comments.
2. Register at `/blogs/defi-lending-oracle-liquidation-risk` in `scripts/content-pages/pages.mjs`.
3. Add the post to `data/blogs.ts` and `data/content-pages/index.ts`, and add the URL to `md/BlogUrls.md`.
4. Build, then revert the unrelated tracked JSON files. Run the production check on port 3110: status, canonical, schema, links, mobile tables, and Mermaid rendering.
5. Add the inbound links from 05. Fix the broken `/service/blockchain-oracle-integration` redirect.
