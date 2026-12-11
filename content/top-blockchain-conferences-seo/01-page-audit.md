# 01 · Page Audit: /resources/top-blockchain-conferences

Audited 11 December 2026 (live page + repo).

## Implementation before this package

| Part | Source |
|---|---|
| Route | `app/resources/[slug]/page.tsx` (legacy resource template, plain-text blocks) |
| Body | `data/resources.js` id 8 |
| Second body | GSC keyword supplement `content/gsc-keywords/resources-top-blockchain-conferences.md` ("conferences for institutional and TradFi teams") rendered by `KeywordSupplement` |
| Title / description | `config/title-overrides-2026.ts` ("Blockchain Conferences 2026 and 2027 \| Clickmasters"), `config/description-overrides.ts` |
| Schema | Article + FAQPage (4 listicle + 2 supplement questions) + BreadcrumbList |
| Redirect in | `/resources/top-blockchain-conferences-2025` → this URL (301) |
| Live status | 200, `index, follow`, self-canonical, generic OG `/media/hero.webp` |
| Sitemap | Live `sitemap-resources.xml` lists the **redirect source** `/resources/top-blockchain-conferences-2025` and not the canonical URL; current code filters redirect sources (`lib/sitemap.ts` REDIRECTED), so the live file is stale or overlay-driven — verified against a local production build in file 10 |

## Problems

| # | Problem | Severity |
|---|---|---|
| 1 | Page is framed as a 2026 guide: H1 "Blockchain Conferences 2026 and 2027 for Business Leaders", answer and first table about 2026 events that have all taken place | High |
| 2 | Only five events profiled; missing EthCC, Devcon, Korea Blockchain Week, Breakpoint, EBC, Money20/20, Digital Assets Week, Point Zero Forum, Sibos; no developer/enterprise/institutional/startup grouping | High |
| 3 | "#1–#5" ranking without method | Medium |
| 4 | 21 H2s (FAQ questions and supplement sections render as H2) | Medium |
| 5 | Sources pasted as plain-text URLs; several third-party (Cointelegraph press releases, newswire) | Medium |
| 6 | No selection framework, no attendance checklist, no vendor questions | Medium |
| 7 | Supplement repeats a different event list | Medium |
| 8 | No inline internal links (template limitation); no TOC; generic OG | Medium |
| 9 | Title (2026 and 2027) and H1 disagree; neither leads with 2027 | Medium |

## Decision

Keep the URL. Rebuild as a registered content page (Article schema via `schema: "article"`), lead with 2027, move 2026 editions to a history section, verify every 2027 date on the organizer's own site.
