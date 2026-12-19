# Blog package: Cross-Chain Crypto Transfer Reconciliation

- **URL:** /blogs/cross-chain-crypto-transfer-reconciliation
- **Supports:** /services/crypto-tax-reporting-integration
- **Primary keyword:** cross-chain crypto transfer reconciliation
- **Status:** implemented and validated locally on 16 December 2026. Not committed, pushed or deployed.

## Files

| File | Purpose |
|---|---|
| 01-page-audit.md | Service page audit, related pages (two brief URLs 404), URL decision |
| 02-competitor-research.md | SERP and tax-software help-centre review |
| 03-keyword-research.md | Keyword map (no volumes; no keyword tool available) |
| 04-audience-and-search-intent.md | Readers and intent |
| 05-cannibalization-audit.md | Which page owns which query |
| 06-fact-check-and-evidence.md | Every claim and its source |
| 07-content-strategy.md | Angle and structure |
| 08-recommended-page-draft.md | Copy of 11 |
| 09-on-page-seo-and-internal-links.md | Metadata, schema, links, inbound recommendations |
| 10-images.md | Generated image manifest |
| 10-quality-review.md | Validation results |
| 11-page-content.md | Published source |
| code/match.ts.txt, code/run.ts.txt | The article's illustrative matcher and its test runner (.txt so the site tsc ignores them) |
| registration.json | Registration pointer |

## Registration

- `scripts/content-pages/pages.mjs`: entry `blog-cross-chain-crypto-transfer-reconciliation`
- `data/content-pages/blog-cross-chain-crypto-transfer-reconciliation.json` and `paths.json`
- `data/content-pages/index.ts`: require line
- `data/blogs.ts`: listing entry
- `md/BlogUrls.md`: URL appended
- Images: `scripts/content-images/pages/blog-cross-chain-crypto-transfer-reconciliation.mjs` writes to `public/images/blogs/cross-chain-crypto-transfer-reconciliation/`

## Owner decisions

1. **Brief URLs that 404:** /services/defi-development (real page: /services/defi-development-company) and /services/blockchain-oracle-integration (real page: /process/blockchain-oracle-integration). No page in the repo links to either 404 path (grep of content, data and pages.mjs).
2. **FAQPage schema** stays as the blog template emits it; no FAQ rich result is expected (Google limits these to government and health sites).
3. **Inbound links** not added (service-page edits were out of scope); three candidates in 09.
4. **Koinly** could not be read (HTTP 403) and is not cited.
