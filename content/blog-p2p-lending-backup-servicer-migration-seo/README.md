# Blog package: P2P Lending Platform Migration

- **URL:** /blogs/p2p-lending-backup-servicer-migration
- **Supports:** /services/blockchain-p2p-lending-platform (main), /services/blockchain-disaster-recovery-planning, /services/blockchain-qa-testing-strategy
- **Primary keyword:** P2P lending platform migration. "P2P lending platform" itself stays with the P2P service page.
- **Status:** implemented and validated locally on 19 December 2026. Not deployed. Production has not been crawled.

## Files
- `00-research-report.md`: site overlap, SERP findings, content gap, keyword strategy (no volumes available), internal links.
- `06-fact-check-and-evidence.md`: every factual claim with its source, plus what was left out and why.
- `10-images.md`: generated image list.
- `11-page-content.md`: the article (source of the page).

## Registration
- `scripts/content-pages/pages.mjs`: entry `blog-p2p-lending-backup-servicer-migration`.
- `data/content-pages/blog-p2p-lending-backup-servicer-migration.json` and `paths.json`.
- `data/content-pages/index.ts`: require line.
- `data/blogs.ts`: listing entry (2026-12-19, 30 min).
- `md/BlogUrls.md`: URL appended.
- Images: `scripts/content-images/pages/blog-p2p-lending-backup-servicer-migration.mjs` → `public/images/blogs/p2p-lending-backup-servicer-migration/`.
- Inbound links: one line added to the Related list of each of the three service pages above (their `11-page-content.md` and JSON).

## Owner decisions
1. Keyword volumes were not measured: authorize Ubersuggest in claude.ai connector settings to add them.
2. Legal statements are general and qualified. Counsel should review the "Which rules apply" table before you promote the article to lenders.
3. The worked example is fictional, and the article labels it that way.
