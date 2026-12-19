# Blog package: Offline Blockchain Ticketing

- **URL:** /blogs/offline-blockchain-ticketing
- **Supports:** /services/blockchain-development-sports
- **Primary keyword:** offline blockchain ticketing
- **Status:** implemented and validated locally on 16 December 2026. Not committed, pushed or deployed.

## Files

| File | Purpose |
|---|---|
| 01-page-audit.md | Target page audit, content audit, gap assessment, URL decision |
| 02-competitor-research.md | SERP and competitor review |
| 03-keyword-research.md | Keyword map (no volumes, because no keyword tool was available) |
| 04-audience-and-search-intent.md | Readers and search intent |
| 05-cannibalization-audit.md | Which page owns which query |
| 06-fact-check-and-evidence.md | Every claim and its source |
| 07-content-strategy.md | Angle and structure |
| 08-recommended-page-draft.md | Copy of 11 |
| 09-on-page-seo-and-internal-links.md | Metadata, schema, links |
| 10-images.md | Generated image manifest |
| 10-quality-review.md | Validation results |
| 11-page-content.md | Published source |
| registration.json | Registration pointer |

## Registration

- `scripts/content-pages/pages.mjs`: entry `blog-offline-blockchain-ticketing`
- `data/content-pages/blog-offline-blockchain-ticketing.json` (built by `node scripts/content-pages/build.mjs`) and `paths.json`
- `data/content-pages/index.ts`: require line
- `data/blogs.ts`: listing entry
- `md/BlogUrls.md`: URL appended
- Images: `scripts/content-images/pages/blog-offline-blockchain-ticketing.mjs` writes to `public/images/blogs/offline-blockchain-ticketing/`

## Owner decision

The music festival case study (/case-studies/case-study-nft-ticketing-music-festival) tells organizers to "Check tickets on-chain at the gate" and says real tickets pass "in the same time as a barcode scan". This article recommends a separate access-control layer at the gate, with ownership read from the chain when admission data is prepared. The two pages are not linked to each other. The case study wording may need a review.
