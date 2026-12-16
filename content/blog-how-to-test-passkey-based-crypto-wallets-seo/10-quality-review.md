# 10 — Quality review and validation results

All results below are from actual runs on 16 December 2026 in the local repository. Nothing was deployed.

| Check | Command / method | Result |
|---|---|---|
| Content build | `node scripts/content-pages/build.mjs` | `blog-how-to-test-passkey-based-crypto-wallets: 13 sections, 7 FAQs`; unrelated regenerated JSON reverted |
| Typecheck | `npx tsc --noEmit -p .` | exit 0 |
| Production build | `npx next build` | exit 0 (final run after H1 change); `.next/server/app/blogs/how-to-test-passkey-based-crypto-wallets.html` prerendered |
| Route | `next start -p 3110`, GET page | 200 |
| Title / meta / canonical / robots / OG / Twitter | Parsed live HTML | As in 09; canonical correct; index, follow |
| Headings | Parsed live HTML | 1 H1, 14 H2, 26 H3; 1 table; 1 code block |
| H1 = BlogPosting headline | Parsed JSON-LD | Match, not truncated |
| JSON-LD | Parsed live HTML | Organization, WebSite, BreadcrumbList, BlogPosting, FAQPage (7) |
| Internal links | curl every `href="/…"` on page (55) | All 200, including the 9 contextual targets |
| External links | curl with browser UA (12 sources + fonts) | All 200 (GitHub returned 429 once to unauthenticated bursts; raw files and retries 200) |
| Images | curl every file in `public/images/blogs/how-to-test-passkey-based-crypto-wallets/` (13) | All 200; 3 rendered images have descriptive alt text |
| Image review | Viewed 1920 renders | Fixed: split bullet in authenticator column; unclear "UV" arrow label; excess column height |
| Sitemap | GET /sitemap-blogs.xml | URL present |
| Blog listing | GET /blogs | Card present |
| Titles | `npm run check:titles` | 505 pages; no issue for this page (5 pre-existing WIDE location titles) |
| ESLint | `npx eslint` on the image script, data/blogs.ts, index.ts | 0 problems |
| ESLint pages.mjs | `npx eslint scripts/content-pages/pages.mjs` | 233 errors, the same as HEAD; none in the new entry's lines |
| Mobile layout | Chrome DevTools protocol emulation at 390×844, mobile | `scrollWidth` 390 = `clientWidth` 390 (no horizontal overflow); table scrolls in its own wrapper; code block `overflow-x-auto`; screenshots reviewed |
| Desktop layout | Headless Chrome 1440 wide | Hero, TOC, services sidebar and images render correctly |
| Duplicates | grep of titles and slugs | Slug unique; only the service page and this post use "passkey" in a title |

## Issues found and fixed during validation

1. Checklist used `- [ ]` markers; the renderer has no checkbox support and showed literal "[ ]". Changed to plain bullets.
2. The long H1 (113 characters) was cut at 110 characters in BlogPosting `headline`, mid-word. Switched to the brief's suggested H1.
3. The repository's index was staged and then committed by another actor mid-task (see README). The side-effect revert (`git checkout --` on regenerated JSON) restored this post's JSON from the stale staged copy once; caught by the live H1 check and rebuilt.

## Editorial checks

- No copied OWASP or competitor wording; OWASP and W3C points paraphrased and cited.
- No CVEs, statistics, incidents or quotes.
- Pseudocode labelled illustrative.
- No recommendation to bypass verification; the article explicitly warns against it.
- Not presented as an audit or as legal advice; the article says tests do not replace an audit.
