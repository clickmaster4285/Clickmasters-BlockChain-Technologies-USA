# /services/blockchain-development-media: Consolidation Package

**Page:** https://clickmastersblockchaintechnologies.com/services/blockchain-development-media (legacy `slug: "blockchain-development-media"`, `data/services.ts` id 17, ~line 1852; one entry)
**Prepared:** 8 December 2026
**Status:** decision documented. Lightweight package (no content page, no draft). Nothing registered, no redirect added; `data/services.ts`, `config/content-redirects.json`, `middleware.ts` untouched.

## Files

| File | What's in it |
|---|---|
| `01-page-audit.md` | Metadata and render (from source), every legacy claim with its problem, topic coverage on the industry page |
| `05-cannibalization-audit.md` | Evidence and decision, keyword overlap, gaps, inbound links, industry-page issues |

## Decision

**Not distinct. 301 to `/industries/blockchain-development-media`.** Same slug, topic and head terms; every legacy topic is a sourced section on the industry page; the legacy page adds only unsourced figures and inaccurate claims ("on-chain copyright registration", "EIP-2981 royalty enforcement"). The industry page itself already labels the legacy URL "a short summary of the same services".

## Redirect spec

| From | To | Type |
|---|---|---|
| `/services/blockchain-development-media` | `/industries/blockchain-development-media` | 301 |

```json
"/services/blockchain-development-media": "/industries/blockchain-development-media"
```

Add to `config/content-redirects.json` → `redirects` (one hop; destination is a live registered content page, not a key). Retire the `data/services.ts` entry (id 17) so the `/services` listing and related cards stop linking to it.

## Internal links to repoint

| # | Source | Line | Current | Action |
|---|---|---|---|---|
| 1 | `content/blockchain-development-media-seo/11-page-content.md` | ~255 | "Media blockchain services overview" → this URL | Self-link after redirect: **remove the item**; rebuild |
| 2 | `data/industries.js` | ~7085 | same bullet | **Remove the item** |
| 3 | `config/title-overrides-2026.ts` | ~465 | title override for this URL | Remove the entry |
| 4 | `data/content-pages/blockchain-development-media.json` | generated | — | Rebuild |
| 5 | `/services` listing, related cards | generated from `data/services.ts` | — | Disappear when the entry is retired |

Planning docs (not rendered) are listed in file 05 §4.

## What to merge into the industry page

Nothing. No gaps.

## Issues on the industry page (not actioned)

NDA bullet (~21), NDA in CTA (~312), "fixed-scope proposal" (~316) in `content/blockchain-development-media-seo/11-page-content.md`. See file 05 §5.

## Research limitations

No live fetch, no keyword tool, no Search Console data.
