# Re-audit: misfiled pages, build notes and heavy images

**Site:** https://clickmastersblockchaintechnologies.com/
**Branch:** `seo-content-architecture-audit`
**Audited:** 1 Dec 2026, over HTTP against a clean local production build (`next start`).
**Status:** fixed and verified locally. **Not committed, pushed or deployed.**

**Per-URL results:** [remaining-issues-audit-results.csv](remaining-issues-audit-results.csv). Each row has the original audit value, the HTTP status now, the redirect target and its status, and the robots tag, canonical and title of the target page.

The `under300words` (28) and `inlinks_le5` (61) rows in the same export are covered in [structure-audit-report.md](structure-audit-report.md). All of them are fixed.

## Result: 26 of 26 fixed

| Issue | Rows | Fix | Verified |
| --- | --- | --- | --- |
| `city_under_faqs` | 3 | 301 from `/faqs/blockchain-development-company-{huntsville,fort-collins,augusta}` to the matching `/service/` city page, which now carries full researched content | 3 / 3: 301 → 200, `index, follow`, self-canonical |
| `template_outside_templates` | 8 | Entries moved into `data/templates.js`, with 301s from the old `/tools/`, `/resources/` and `/calculators/` URLs | 8 / 8: 301 → `/templates/…` 200, `index, follow`, self-canonical |
| `case_study_under_faqs` | 3 | Entries moved into `data/case-studies.js`, with 301s to `/case-studies/…` | 3 / 3: 301 → 200, `index, follow`, self-canonical |
| `build_notes` | 2 | Developer schema notes (`/news/location-pages-schema`, `/news/schema-organization`) removed | 2 / 2: 404, and not linked anywhere on the site |
| `image_over_100kb` | 10 | Sources resized to their real display size and re-encoded; transparency kept | 10 / 10: 32–94 KB as served at `w=1920&q=75` (was 98–393 KB) |

### Redirect map for these rows

| Old URL | New URL |
| --- | --- |
| `/faqs/blockchain-development-company-huntsville` | `/service/blockchain-development-company-huntsville` |
| `/faqs/blockchain-development-company-fort-collins` | `/service/blockchain-development-company-fort-collins` |
| `/faqs/blockchain-development-company-augusta` | `/service/blockchain-development-company-augusta` |
| `/tools/erc20-token-template` | `/templates/erc20-token-template` |
| `/tools/blockchain-analytics-templates` | `/templates/blockchain-analytics-templates` |
| `/tools/blockchain-scope-document-template` | `/templates/blockchain-scope-document-template` |
| `/calculators/blockchain-scope-document-template` | `/templates/technical-scope-document-template` |
| `/calculators/blockchain-sow-template` | `/templates/blockchain-sow-template` |
| `/resources/blockchain-project-brief-template` | `/templates/blockchain-project-brief-template` |
| `/resources/blockchain-case-study-template` | `/templates/blockchain-case-study-template` |
| `/resources/smart-contract-rfp-template` | `/templates/smart-contract-rfp-template` |
| `/faqs/case-study-defi-yield-aggregator` | `/case-studies/case-study-defi-yield-aggregator` |
| `/faqs/case-study-token-launch-dao-governance` | `/case-studies/case-study-token-launch-dao-governance` |
| `/faqs/case-study-manufacturing-supply-chain-blockchain` | `/case-studies/case-study-manufacturing-supply-chain-blockchain` |

All redirects are single-hop 301s, applied in `middleware.ts` from `config/content-redirects.json`. `scripts/seo-validate.cjs` checks for chains, loops and live targets.

Titles, descriptions and topic-cluster links for the moved pages were re-keyed to the new URLs. The two scope templates stay separate pages for different purposes, commercial and technical.

### Image sizes as served

| Image | Before | After |
| --- | --- | --- |
| `hero-bg.webp` | 100 KB | 50 KB |
| `wallet-mock.webp` | 101 KB | 32 KB |
| `listicles-hero.webp` | 282 KB | 84 KB |
| `cta-bg.webp` | 98 KB | 60 KB |
| `dominate-bg.webp` | 102 KB | 70 KB |
| `portfolio-bg.webp` | 186 KB | 94 KB |
| `testimonials-bg.webp` | 129 KB | 89 KB |
| `services-bg.webp` | 137 KB | 92 KB |
| `howto-hero.webp` | 393 KB | 84 KB |
| `tools-hero.webp` | 179 KB | 75 KB |

## Needs human input

- **Case-study metrics:** the three moved case studies report specific client results (for example "$28M TVL", "$238,000 project cost"). Confirm they are documented engagements, or soften them.
- **Removed build-note pages:** if either has external backlinks in Search Console, choose a redirect target instead of the 404.
- **Original images:** the full-size originals are not in the repository. Keep a copy if you want them.

## After deployment

Deploy with the server stopped (stop → build → start), resubmit `sitemap.xml` in Search Console, then re-run the crawler against production.
