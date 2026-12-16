# 10 · Quality review and validation (16 Dec 2026, local only)

| Check | Command / method | Result |
|---|---|---|
| Type check | `npx tsc --noEmit -p .` | Passed (no output) |
| Production build | `npx next build` (run twice; second after the overflow fix) | Exit 0; 556/556 static pages |
| Titles | `npm run check:titles` | 0 duplicates, 0 missing, 0 over 60 chars; 5 WIDE location titles (pre-existing, unrelated) |
| ESLint | `npx eslint scripts/content-pages/pages.mjs` | 233 errors = existing baseline (file-wide prettier/CRLF rules); image script: 0 |
| Page | `next start -p 3110`, curl | 200; title 51; meta 153; canonical self; robots index, follow; 1 H1; 19 H2; 47 H3 |
| Schema | parsed JSON-LD | Organization, WebSite, BreadcrumbList, BlogPosting; no FAQPage |
| Internal links | 53 unique hrefs on the rendered page | All 200 |
| External links | 17 unique | 16 × 200; consensus-specs validator.md 429 (GitHub rate limit) — existence confirmed via `gh api` |
| Images | curl | hero and diagram 200; OG referenced in og:image |
| Sitemap / listing | /sitemap-blogs.xml, /blogs | Article present in both |
| Mobile section heights | CDP at 390×844 | Max 5,130px (test matrix: hosts and signers); all below the ~5,558px ScrollReveal limit for 667px-tall screens |
| Horizontal overflow | CDP at 390px | First pass: 457px (inline Lighthouse DB path). Fixed by rephrasing; now 390 = viewport |
| Screenshots | mobile 390 and desktop 1434 | Hero, workflow section and command table render correctly; table scrolls inside its card |

Technical review: every command in the article appears verbatim (placeholders aside) in the client's current docs; versions named; no Lodestar syntax; no Beacon API paths. No two-signer advice; no key restore on an empty database except the escalated, documented last resort the client docs themselves describe; no insecure key storage; readers told never to share secret material.

Not done: no live deploy (out of scope); no keyword metrics (no tool); tests in the matrix are a design and were not executed.
