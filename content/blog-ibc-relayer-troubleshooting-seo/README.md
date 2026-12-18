# Blog SEO package — IBC Relayer Troubleshooting

**URL:** /blogs/ibc-relayer-troubleshooting
**Supports:** /services/cosmos-sdk-appchain-development
**Published:** 16 December 2026 · Category: Guides · Author: Clickmasters Blockchain Team

| File | Contents |
|---|---|
| 01-page-audit.md | Service page and site content audit, URL decision, owner note |
| 02-competitor-research.md | SERPs, competitor and documentation pages, gaps |
| 03-keyword-research.md | Keywords (no measured volumes), intent, targeting |
| 04-audience-and-search-intent.md | Audience and intent |
| 05-cannibalization-audit.md | Overlap handling |
| 06-fact-check-and-evidence.md | Command, version and protocol verification |
| 07-content-strategy.md | Title, meta, H1, outline, brief-rule mapping |
| 08-recommended-page-draft.md | Draft (same as 11) |
| 09-on-page-seo-and-internal-links.md | On-page SEO, internal links |
| 10-images.md | Images and alt text (generated) |
| 10-quality-review.md | Validation results |
| 11-page-content.md | Live source of the page |
| registration.json | Where the page is registered |

**Implementation:** `scripts/content-pages/pages.mjs` (entry `blog-ibc-relayer-troubleshooting`) → `data/content-pages/blog-ibc-relayer-troubleshooting.json`, `paths.json`, `data/content-pages/index.ts`; listing entry in `data/blogs.ts`; URL in `md/BlogUrls.md`. Images: `scripts/content-images/pages/blog-ibc-relayer-troubleshooting.mjs` → `public/images/blogs/ibc-relayer-troubleshooting/`.

Hermes commands were verified against the documentation, not run against live chains. The service page was not changed (per brief); see the owner note in 01.
