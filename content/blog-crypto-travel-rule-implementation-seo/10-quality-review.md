# 10 — Quality review and validation

Run 16 December 2026 against a local production build (`next build` + `next start -p 3110`). Nothing deployed.

| Check | Result |
|---|---|
| `npx tsc --noEmit -p .` | exit 0 |
| `npx next build` | exit 0; `.next/server/app/blogs/crypto-travel-rule-implementation.html` generated |
| Page status | 200 |
| Title / meta / canonical / OG | As in 09; title 54 chars, meta 151 chars, canonical absolute, robots index,follow |
| Headings | 1 H1, 16 H2, 15 H3 |
| JSON-LD | Organization, WebSite, BreadcrumbList, BlogPosting (headline 86 chars, not truncated), FAQPage (8) |
| Internal links | 51 unique paths on the page, all 200, including /services/crypto-exchange-regulatory-strategy |
| Image files | 13 files (4 webp + 1920 webp + avif variants + OG), all 200 |
| External links | 200: eCFR ×2, Federal Register ×2, FinCEN, EBA, trisa.dev, OpenVASP GitLab, intervasp.org. 403: 5 fatf-gafi.org URLs (bot blocking; URLs confirmed in fatf-gafi.org search results). 202: EUR-Lex (bot challenge; standard ELI URL) |
| Sitemap | Listed in /sitemap-blogs.xml |
| Blog listing | Listed on /blogs |
| `npm run check:titles` | 506 pages; 0 duplicate, 0 missing, 0 over 60 chars; 5 WIDE titles, all pre-existing location pages |
| ESLint | My image script, data/blogs.ts and index.ts clean; pages.mjs 233 errors = HEAD baseline (one Prettier wrap fixed) |
| Mobile (390×844 CDP emulation) | scrollWidth 390 = clientWidth 390; no horizontal overflow |
| Line endings | md CRLF, blogs.ts/index.ts/BlogUrls.md CRLF, pages.mjs LF (unchanged conventions) |

## Editorial review

- No legal advice; scope note present.
- FATF, US law, EU law, EBA guidance, protocols and exchange policy are labelled separately.
- No single global threshold stated.
- US $250 proposal is described as withdrawn (9 Nov 2026), not pending.
- Personal data is never put on-chain, and the article says a transaction hash is not proof of compliance.
- No invented endpoints, schemas, metrics, clients or results; the internal record is labelled illustrative.
- The diagram keeps the messaging layer and the blockchain as separate systems.

## Fixes made during review

- H1 shortened from 112 to 86 characters, so the BlogPosting headline is not truncated.
- IVMS101 and TRISA governance wording corrected against intervasp.org and trisa.dev.
- Diagram: lane label moved off an arrow; component row reordered so the screening arrow points at the policy engine.
- Source label corrected to the FATF title "Best Practices in Travel Rule Supervision".
