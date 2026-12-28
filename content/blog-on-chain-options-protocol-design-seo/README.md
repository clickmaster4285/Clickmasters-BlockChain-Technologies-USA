# Blog package: On-Chain Options Protocol Design

- **URL:** /blogs/on-chain-options-protocol-design
- **Supports:** /services/defi-options-protocol-architecture (primary), /services/defi-protocol-upgradeability, /services/defi-protocol-revenue-models (one contextual link)
- **Primary keyword:** on-chain options protocol (informational / commercial-investigation; protocol founders, engineers, technical leads)
- **Angle:** the five design decisions (exercise, pricing, collateral, settlement price, controls) compared across live protocols, with tested pricing/settlement code and a tested expiry-price contract.
- **Status:** implemented and validated locally on 28 December 2026. Not deployed. Not committed.

## Files
- `00-research-report.md`: site and cannibalization audit, keyword research (no metrics), SERP and competitor review, gaps, internal links.
- `06-fact-check-and-evidence.md`: every protocol and incident claim with source and status; corrections made to the options service page.
- `10-images.md`: generated image list.
- `11-page-content.md`: the article.
- `code/`: options.mjs + tests (10 pass), ExpiryPriceOracle.sol + MockFeed.sol + Hardhat test script (10 pass). `.txt` so the site's tsc ignores them.

## Registration
- `scripts/content-pages/pages.mjs`: entry `blog-on-chain-options-protocol-design` (title 47 chars with brand, fits; description 144 chars).
- `data/content-pages/blog-on-chain-options-protocol-design.json`, `paths.json`, require line in `data/content-pages/index.ts`.
- `data/blogs.ts`: listing entry (2026-12-28, 18 min, Guides, three service rail links). `md/BlogUrls.md`: URL appended.
- Images: `scripts/content-images/pages/blog-on-chain-options-protocol-design.mjs` → `public/images/blogs/on-chain-options-protocol-design/`.
- `data/services.ts`: two factual corrections on the options service page; `relatedGuides` link added on the options and upgradeability services.

## Validation (28 Dec 2026)
- `npm run build` passed; `check:titles` 0 issues across 588 pages.
- Route 200; title "On-Chain Options Protocol Design | ClickMasters"; meta description; one canonical (self); `index, follow`; one H1.
- JSON-LD: Organization, WebSite, BlogPosting (headline = H1, datePublished/dateModified 2026-12-28, author = organization), BreadcrumbList, FAQPage.
- In `sitemap-blogs.xml` and on `/blogs`. 84 internal links and image URLs return 200. 19 external links return 200.
- Options and upgradeability service pages render the new link once; the corrected text is live; revenue-models page unaffected.
- Desktop 1440px and mobile 390px: no horizontal overflow.
- ESLint: new files clean; services.ts and pages.mjs error counts not increased (pre-existing Prettier errors).

## Open (owner only)
- Keyword volumes, difficulty and CPC: authorize Ubersuggest in claude.ai connector settings.
