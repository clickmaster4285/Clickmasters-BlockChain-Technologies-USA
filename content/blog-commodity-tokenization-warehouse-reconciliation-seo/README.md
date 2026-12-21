# Blog package: Commodity Tokenization Controls (reserve reconciliation)

- **URL:** /blogs/commodity-tokenization-warehouse-reconciliation
- **Supports:** /services/commodity-tokenization (main), /services/asset-tokenization-platform, /services/blockchain-qa-testing-strategy
- **Primary keyword:** tokenized commodity reserves. "Commodity tokenization" and "commodity tokenization platform" stay with the commodity service page.
- **Status:** implemented and validated locally on 21 December 2026. Not deployed. Not committed.

## Files
- `00-research-report.md`: site overlap, SERP and competitor findings, content gap, keyword strategy (no volumes available), internal links.
- `06-fact-check-and-evidence.md`: every factual claim with its source, what was left out, consistency notes.
- `10-images.md`: generated image list (by scripts/content-images/generate.mjs).
- `11-page-content.md`: the article (source of the page).
- `code/reserve-example.mjs.txt`: computes every number in the worked example (rename to .mjs and run with node).

## Registration
- `scripts/content-pages/pages.mjs`: entry `blog-commodity-tokenization-warehouse-reconciliation`.
- `data/content-pages/blog-commodity-tokenization-warehouse-reconciliation.json` and `paths.json`.
- `data/content-pages/index.ts`: require line.
- `data/blogs.ts`: listing entry (2026-12-21, 28 min).
- `md/BlogUrls.md`: URL appended.
- Images: `scripts/content-images/pages/blog-commodity-tokenization-warehouse-reconciliation.mjs` → `public/images/blogs/commodity-tokenization-warehouse-reconciliation/`.
- Inbound links: `relatedGuides` on the commodity-tokenization entry in `data/services.ts`; one Related line in `content/blockchain-qa-testing-strategy-seo/11-page-content.md`; one inline sentence in the commodities H3 of `content/asset-tokenization-platform-seo/08-new-asset-tokenization-platform-content.md` (plus their regenerated JSON).

## Owner decisions
1. Keyword volumes were not measured: authorize Ubersuggest in claude.ai connector settings to add them.
2. Done 21 Dec: the commodity service page (wording, PAXG attestation facts, GoldToken sample) and the asset tokenization redemption bullet now match the article. See 06.
3. Legal statements are general and qualified. Counsel should review the Model Law and US references before the article is promoted to lenders or warehouse operators.
4. The worked example (warehouse W-07, receipts WR-0451 to WR-0453) is fictional, and the article says so.
