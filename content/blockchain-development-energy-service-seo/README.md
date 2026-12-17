# /services/blockchain-development-energy: Consolidation Package

**Page:** https://clickmastersblockchaintechnologies.com/services/blockchain-development-energy (legacy `slug: "blockchain-development-energy"`, `data/services.ts` id 18, ~line 1958; one entry)
**Prepared:** 8 December 2026
**Status:** decision documented. Lightweight package. Nothing registered, no redirect added; `data/services.ts`, `config/content-redirects.json`, `middleware.ts` untouched.

## Files

| File | What's in it |
|---|---|
| `01-page-audit.md` | Metadata and render (from source), every legacy claim with its problem, topic coverage |
| `05-cannibalization-audit.md` | Evidence and decision, keyword overlap, gaps, inbound links, industry-page issues |

## Decision

**Not distinct. 301 to `/industries/blockchain-development-energy`.** Same slug, topic and head terms; every legacy topic is a sourced section on the industry page; the legacy page is wrong on double counting, Verra bridging, on-chain retirement and REC issuers ("NERC-certified issuer").

## Redirect spec

| From | To | Type |
|---|---|---|
| `/services/blockchain-development-energy` | `/industries/blockchain-development-energy` | 301 |

```json
"/services/blockchain-development-energy": "/industries/blockchain-development-energy"
```

Add to `config/content-redirects.json` → `redirects`. Retire the `data/services.ts` entry (id 18).

## Internal links to repoint

| # | Source | Line | Current | Action |
|---|---|---|---|---|
| 1 | `content/blockchain-development-energy-seo/11-page-content.md` | ~270 | "Blockchain for energy service" → this URL | Self-link after redirect: **remove the item**; rebuild |
| 2 | `data/industries.js` | ~4031 | same bullet | **Remove the item** |
| 3 | `config/title-overrides-2026.ts` | ~461 | title override | Remove the entry |
| 4 | `data/services.ts` | ~10023 | `"/blockchain-development-energy/"` (old format, `/commodity-tokenization/` internalLinks, not rendered) | Optional: `/industries/blockchain-development-energy` |
| 5 | `data/content-pages/blockchain-development-energy.json` | generated | — | Rebuild |
| 6 | `/services` listing, related cards | generated | — | Disappear when the entry is retired |

## What to merge into the industry page

Nothing. No gaps.

## Other notes

- `/services/blockchain-energy-solutions` (defined twice in `data/services.ts`, ~3289 and ~4604) is linked from the industry page (~271) and may be a further twin. Not assessed here.
- Industry page still has NDA (~21, ~333) and "fixed-scope" (~220, ~263, ~337) wording; see file 05 §5.

## Research limitations

No live fetch, no keyword tool, no Search Console data.
