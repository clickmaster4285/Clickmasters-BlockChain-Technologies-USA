# Blog package: Blockchain Indexer Testing

- **URL:** /blogs/blockchain-indexer-testing
- **Supports:** /services/blockchain-qa-testing-strategy
- **Primary keyword:** blockchain indexer testing
- **Status:** implemented and validated locally on 16 December 2026. Not committed, pushed or deployed.

## Files

| File | Purpose |
|---|---|
| 01-page-audit.md | Target page audit, related pages, URL decision |
| 02-competitor-research.md | SERP and competitor review |
| 03-keyword-research.md | Keyword map (no volumes, because no keyword tool was available) |
| 04-audience-and-search-intent.md | Readers and search intent |
| 05-cannibalization-audit.md | Which page owns which query |
| 06-fact-check-and-evidence.md | Every claim and its source |
| 07-content-strategy.md | Angle, structure, matrix format, why sections are split |
| 08-recommended-page-draft.md | Copy of 11 |
| 09-on-page-seo-and-internal-links.md | Metadata, schema (FAQPage decision), links |
| 10-images.md | Generated image manifest |
| 10-quality-review.md | Validation results |
| 11-page-content.md | Published source |
| registration.json | Registration pointer |

## Registration

- `scripts/content-pages/pages.mjs`: entry `blog-blockchain-indexer-testing`
- `data/content-pages/blog-blockchain-indexer-testing.json` (built by `node scripts/content-pages/build.mjs`) and `paths.json`
- `data/content-pages/index.ts`: require line
- `data/blogs.ts`: listing entry
- `md/BlogUrls.md`: URL appended
- Images: `scripts/content-images/pages/blog-blockchain-indexer-testing.mjs` writes to `public/images/blogs/blockchain-indexer-testing/`

## Owner decisions

1. **FAQPage schema.** The blog template emits FAQPage for every blog with a visible FAQ. Google shows FAQ rich results only for well-known government and health sites, so this markup brings no rich result. It is valid, so it was left. Removing it is a template-wide change.
2. **Tall sections on mobile.** `components/content-page/ScrollReveal.tsx` uses `amount: 0.12`. Any H2 section taller than about 7,000px on a 390×844 phone, or about 5,500px on a 667px-tall phone, can never reveal. This article was split to stay under that. Existing pages are close to the limit: /blogs/loan-tape-data-validation "Five Types of Loan Tape Validation" measured 5,789px at 390px wide. A low-risk global fix would be `amount: 0` or a pixel `margin`, but that is a shared component change for the owner to approve.
3. **Inbound links.** None were added, because service-page edits were out of scope. See 09 for three candidates.
