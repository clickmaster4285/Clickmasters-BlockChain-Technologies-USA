# Blog package: Tokenized Private Credit Platform Design

- **URL:** /blogs/tokenized-private-credit-platform-design
- **Supports:** /services/private-credit-tokenization (legacy page, thin), /services/blockchain-p2p-lending-platform, /services/asset-tokenization-multi-tranche-architecture
- **Primary keyword:** tokenized private credit platform (design and architecture intent). "Private credit tokenization", "P2P lending platform development" and "multi-tranche tokenization" stay with the service pages; the article links to each with descriptive anchors.
- **Status:** implemented and validated locally on 21 December 2026. Not deployed. Not committed.

## Files
- `00-research-report.md`: site audit, SERP and competitor findings, content gaps, keyword strategy (no metrics available), internal links.
- `06-fact-check-and-evidence.md`: every factual claim with its source, what was deliberately not claimed, issues found on related pages.
- `10-images.md`: generated image list.
- `11-page-content.md`: the article (about 2,430 prose words, plus 4 tables).

## Registration
- `scripts/content-pages/pages.mjs`: entry `blog-tokenized-private-credit-platform-design` (meta title "Tokenized Private Credit Platform Design", 498px with brand; description 155 chars).
- `data/content-pages/blog-tokenized-private-credit-platform-design.json` and `paths.json`.
- `data/content-pages/index.ts`: require line. `data/blogs.ts`: listing entry (2026-12-21, 14 min, Guides). `md/BlogUrls.md`: URL appended.
- Images: `scripts/content-images/pages/blog-tokenized-private-credit-platform-design.mjs` → `public/images/blogs/tokenized-private-credit-platform-design/` (hero, platform models, lending lifecycle, repayment accounting, OG).
- Inbound links (added 21 Dec 2026 after owner approval): `relatedGuides` on the private-credit-tokenization entry in `data/services.ts`; one line in the Related lists of `content/blockchain-p2p-lending-platform-seo/11-page-content.md` and `content/asset-tokenization-multi-tranche-architecture-seo/11-page-content.md` (plus regenerated JSON).

## Owner decisions
1. Keyword volumes, difficulty and CPC were not measured: Ubersuggest is not connected. Authorize it in claude.ai connector settings to add them.
2. The legacy private-credit-tokenization page carries unsourced claims (see `06-fact-check-and-evidence.md`). Not edited.
