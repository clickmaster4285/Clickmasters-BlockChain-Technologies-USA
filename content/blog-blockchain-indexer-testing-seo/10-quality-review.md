# 10 Quality Review

All checks were run locally on 16 December 2026 against a production build (`npx next build`, then `next start -p 3110`).

| Check | Command or method | Result |
|---|---|---|
| Type check | `npx tsc --noEmit -p .` | Passed (no output) |
| Production build | `npx next build` | Exit 0, run twice (before and after the section split); page prerendered as SSG |
| Page status | curl /blogs/blockchain-indexer-testing | 200 |
| Title | Rendered HTML | "Blockchain Indexer Testing: Reorgs and Replay \| Clickmasters" (60 chars) |
| Meta description | Rendered HTML | 147 chars |
| Canonical / robots | Rendered HTML | Self canonical; index, follow |
| H1 / H2 / H3 | Rendered HTML | 1 H1 (83 chars); 16 H2 including template sections; 31 H3 |
| JSON-LD | Rendered HTML | Organization, WebSite, BreadcrumbList, BlogPosting (headline 83 chars), FAQPage (8 Q&A) |
| Tables and code | Rendered HTML | 5 tables (component table + 4 matrix tables, 22 scenarios); sql, bash and ts code blocks |
| Internal links | curl every internal href on the page | All 200 (including /services/blockchain-qa-testing-strategy, /services/blockchain-disaster-recovery-planning, /services/dapp-development, /services/cosmos-sdk-appchain-development, /blogs/nft-marketplace-architecture, /howto/how-to-set-up-blockchain-monitoring) |
| External sources | curl with browser user agent | All 10 source URLs 200 |
| Images | curl all 13 files in public/images/blogs/blockchain-indexer-testing/ | All 200 |
| Sitemap / listing | /sitemap-blogs.xml, /blogs | URL present in both |
| Title widths | `npm run check:titles` | 0 duplicates, 0 over 60 chars; 5 over 561px are the known pre-existing location pages |
| ESLint baseline | `npx eslint scripts/content-pages/pages.mjs` | 233 problems, unchanged from the pre-existing baseline |
| Mobile overflow | CDP emulation 390×844 | scrollWidth 390 = clientWidth 390; tables scroll inside their own container |
| Desktop overflow | CDP 1440 | scrollWidth = clientWidth |
| Section reveal | Section heights at 390px wide | First build: 10,247px and 6,259px sections that could never reveal (ScrollReveal amount 0.12). After the split, the tallest is 5,003px; the screenshot shows content visible |

## Not executed

The SQL, Bash (Anvil) and TypeScript snippets are illustrative, and labelled as such. They were not run in this task. The `anvil_reorg` and `cast rpc` usage was checked against Foundry's source code.
