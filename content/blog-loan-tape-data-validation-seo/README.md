# Blog package — Loan Tape Data Validation

- **URL:** /blogs/loan-tape-data-validation
- **Supports:** /services/asset-tokenization-multi-tranche-architecture
- **Primary keyword:** loan tape data validation
- **Status:** implemented and validated locally on 16 December 2026. Not committed, pushed or deployed.

## Files

| File | Purpose |
|---|---|
| 01-page-audit.md | Target page audit, content audit, gap assessment, URL decision |
| 02-competitor-research.md | SERP and competitor review |
| 03-keyword-research.md | Keyword map (no volumes; no keyword tool was available) |
| 04-audience-and-search-intent.md | Readers and search intent |
| 05-cannibalization-audit.md | Which page owns which query |
| 06-fact-check-and-evidence.md | Every factual claim and its source |
| 07-content-strategy.md | Angle and structure |
| 08-recommended-page-draft.md | Copy of 11 |
| 09-on-page-seo-and-internal-links.md | Metadata, schema, links |
| 10-images.md | Generated image manifest |
| 10-quality-review.md | Validation results |
| 11-page-content.md | Published source, rendered by the content-page system |
| registration.json | Registration pointer |

## Registration

- `scripts/content-pages/pages.mjs`: entry `blog-loan-tape-data-validation`
- `data/content-pages/blog-loan-tape-data-validation.json`, built by `node scripts/content-pages/build.mjs`, plus `paths.json`
- `data/content-pages/index.ts`: require line
- `data/blogs.ts`: listing entry
- `md/BlogUrls.md`: URL appended
- Images: `scripts/content-images/pages/blog-loan-tape-data-validation.mjs` writes to `public/images/blogs/loan-tape-data-validation/`
