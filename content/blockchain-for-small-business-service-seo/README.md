# /services/blockchain-for-small-business: Consolidation Package

**Page:** https://clickmastersblockchaintechnologies.com/services/blockchain-for-small-business (legacy `slug: "blockchain-for-small-business"`, `data/services.ts` ~line 2956; identical duplicate ~line 4271)
**Prepared:** 8 December 2026
**Status:** decision documented. Lightweight package (no content page, no draft). Nothing registered, no redirect added; `data/services.ts`, `config/content-redirects.json`, `middleware.ts` untouched.

## Files

| File | What's in it |
|---|---|
| `01-page-audit.md` | Render (from source), every legacy claim with its problem, topic coverage on the industry page |
| `05-cannibalization-audit.md` | Decision and evidence, keyword overlap, gaps, inbound links, industry-page issues |

## Decision

**Not distinct. 301 to `/industries/blockchain-for-small-business`.** Same slug and head term ("blockchain for small business"); every legacy topic (loyalty, milestone escrow, product authenticity, farm traceability, what not to build) is a sourced section on the industry page. The legacy page adds only unlabelled prices that conflict with the industry cost table, NFT-loyalty-first advice, "eliminates disputes", and unsourced vendor SaaS pricing.

## Redirect spec

| From | To | Type |
|---|---|---|
| `/services/blockchain-for-small-business` | `/industries/blockchain-for-small-business` | 301 |

```json
"/services/blockchain-for-small-business": "/industries/blockchain-for-small-business"
```

Add to `config/content-redirects.json` → `redirects` (one hop; destination is a live registered content page, not a key). Retire **both** `data/services.ts` entries (~2956–3017 and ~4271–4332, byte-identical) so the `/services` listing and related cards stop linking to the URL.

## Internal links to repoint

| # | Source | Line | Current | Action |
|---|---|---|---|---|
| 1 | `content/blockchain-for-small-business-seo/11-page-content.md` | 35 | "Our [small business blockchain services](/services/blockchain-for-small-business) page lists engagement options." | Self-link after redirect: **delete the sentence**; rebuild |
| 2 | `data/industries.js` | 10113 | Same sentence | Delete the sentence |
| 3 | `config/title-overrides-2026.ts` | 473–474 | Title override for this URL | Remove the entry |
| 4 | `data/content-pages/blockchain-for-small-business.json` | generated | — | Rebuild |
| 5 | `/services` listing, related cards | generated from `data/services.ts` | — | Disappear when both entries are retired |

Planning docs (not rendered) are listed in file 05 §4.

## What to merge into the industry page

Nothing. No gaps (file 05 §3).

## Research limitations

No live fetch, no keyword tool, no Search Console data.
