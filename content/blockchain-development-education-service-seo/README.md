# /services/blockchain-development-education: Consolidation Package

**Page:** https://clickmastersblockchaintechnologies.com/services/blockchain-development-education (legacy `slug: "blockchain-development-education"`, `data/services.ts` id 21, ~line 2276; one entry)
**Prepared:** 8 December 2026
**Status:** decision documented. Lightweight package (no content page, no draft). Owner approved 301-redirecting service/industry twins; the redirect, entry retirement and link repointing are applied separately. No file outside this folder was edited.

## Files

| File | What's in it |
|---|---|
| `01-page-audit.md` | What the legacy entry renders, every claim with its problem, topic coverage on the industry page |
| `05-cannibalization-audit.md` | Evidence and decision, keyword ownership, inbound links (repo grep), gaps, industry-page issues |

## Decision

**Not distinct. 301 to `/industries/blockchain-development-education`.**

- Same slug, topic and commercial intent. Every legacy H3 (diplomas, transcripts, CPE/CLE/CME, research records) and both FAQs are covered on the industry page with sources.
- The legacy page's unique content is wrong or unsupported: "3 seconds vs 3–7 days", "seconds vs weeks", "FERPA-compliant", "MIT Blockcerts-style", "priority establishment" for research timestamps (wrong under US first-inventor-to-file), "hash cannot be reverse-engineered".
- Nav "Education" already points to the industry page.

## Redirect spec

| From | To | Type |
|---|---|---|
| `/services/blockchain-development-education` | `/industries/blockchain-development-education` | 301 |

```json
"/services/blockchain-development-education": "/industries/blockchain-development-education"
```

Add to `config/content-redirects.json` → `redirects`. Sitemap drops it automatically. Retire the `data/services.ts` entry (id 21) so the `/services` listing and related cards stop linking to it.

## Inbound links to repoint

| # | File:line | Current | Action |
|---|---|---|---|
| 1 | `content/blockchain-development-education-seo/11-page-content.md:249` | "[Education blockchain services overview](/services/blockchain-development-education) for a short summary of the same services." (Related Services, industry page itself) | Self-link after redirect: **remove the item**; rebuild |
| 2 | `data/industries.js:6599` | Same bullet | **Remove the item** |
| 3 | `data/content-pages/blockchain-development-education.json` | Generated | Rebuild |
| 4 | `/services` listing, related cards (`lib/related-links.ts`) | Generated from `data/services.ts` | Disappear when entry retired |
| 5 | Planning docs (file 05 §3) | Markdown | Note only |

Already correct: nav "Education" (`components/landing/nav-config.ts:364` → industry page).

## What to merge into the industry page

Nothing. No gaps (file 05 §4).

## Issues found on the industry page (not actioned)

NDA bullet (~21), NDA clause in CTA (~306), "fixed-scope proposal" (~310) in `content/blockchain-development-education-seo/11-page-content.md`.

## Research limitations

Repo grep only; live page not fetched; no keyword tool or Search Console data.
