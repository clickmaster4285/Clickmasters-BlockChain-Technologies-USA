# Blog package: Institutional Crypto Exchange Architecture

- **URL:** /blogs/institutional-crypto-exchange-architecture
- **Supports:** /services/crypto-exchange-development, /services/crypto-exchange-institutional-features, /services/crypto-exchange-market-microstructure
- **Primary keyword:** institutional crypto exchange architecture. "Crypto exchange development" stays with the exchange development page; the article links to it rather than repeating its component, sequencing and wallet sections.
- **Status:** implemented and validated locally on 21 December 2026. Not deployed. Not committed.

## Files
- `00-research-report.md`: site audit, SERP and competitor findings, content gaps, keyword strategy (no metrics available), internal links.
- `06-fact-check-and-evidence.md`: every factual claim with its source, what was deliberately not claimed, and the unsourced figures found on related pages.
- `10-images.md`: generated image list.
- `11-page-content.md`: the article (about 2,490 prose words, plus 6 tables).

## Registration
- `scripts/content-pages/pages.mjs`: entry `blog-institutional-crypto-exchange-architecture` (meta title "Institutional Crypto Exchange Architecture", 503px with brand; description 154 chars).
- `data/content-pages/blog-institutional-crypto-exchange-architecture.json` and `paths.json`.
- `data/content-pages/index.ts`: require line. `data/blogs.ts`: listing entry (2026-12-21, 15 min, Guides). `md/BlogUrls.md`: URL appended.
- Images: `scripts/content-images/pages/blog-institutional-crypto-exchange-architecture.mjs` → `public/images/blogs/institutional-crypto-exchange-architecture/` (hero, reference architecture, pre-trade risk controls, prefunded vs off-exchange settlement, OG).
- Inbound links:
  - one sentence at the end of "Liquidity and Market Connectivity" in `content/crypto-exchange-development-seo/07-new-crypto-exchange-development-content.md` (plus regenerated JSON)
  - `relatedGuides` on the `crypto-exchange-market-microstructure` and `crypto-exchange-institutional-features` entries in `data/services.ts`

## Owner decisions
1. Keyword volumes, difficulty and CPC were not measured: Ubersuggest is not connected in this session. Authorize it in claude.ai connector settings to add them.
2. Unsourced figures on related pages were found but not edited (the brief excluded unrelated page changes). See `06-fact-check-and-evidence.md`, "Unsourced figures on related pages".
3. Regulatory references (SEC Rule 15c3-5, 7 U.S.C. 6c) are used as reference definitions, not as statements of which rules apply to a crypto venue. Counsel should review before promotion.
