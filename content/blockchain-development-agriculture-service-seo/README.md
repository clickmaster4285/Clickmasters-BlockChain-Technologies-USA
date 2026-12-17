# /services/blockchain-development-agriculture: Consolidation Package

**Page:** https://clickmastersblockchaintechnologies.com/services/blockchain-development-agriculture (legacy `slug: "blockchain-development-agriculture"`, `data/services.ts` id 20, ~line 2170; one entry)
**Prepared:** 8 December 2026
**Status:** decision documented. Lightweight package (no content page, no draft). Owner approved 301-redirecting service/industry twins; the redirect, entry retirement and link repointing are applied separately. No file outside this folder was edited.

## Files

| File | What's in it |
|---|---|
| `01-page-audit.md` | What the legacy entry renders, every claim with its problem, topic coverage on the industry page |
| `05-cannibalization-audit.md` | Evidence and decision, keyword ownership, inbound links (repo grep), gaps, industry-page issues |

## Decision

**Not distinct. 301 to `/industries/blockchain-development-agriculture`.**

- Same slug, topic and commercial intent. The industry page says it expands the legacy page's three uses (traceability, parametric insurance, commodity trading) with corrections, and answers both legacy FAQs.
- The legacy page's only unique content is unsourced figures ("10 days → minutes", "hours vs 60–90 days", "30–60 day payment cycle", "3 seconds"), "compliant" as a property ("FSMA compliance", "USDA-compliant") and "no fraud, zero processing cost".
- Narrower intents stay with `/services/blockchain-regenerative-agriculture`, `/services/blockchain-development-food-safety`, `/services/commodity-tokenization` and the supply chain and insurance industry pages.

## Redirect spec

| From | To | Type |
|---|---|---|
| `/services/blockchain-development-agriculture` | `/industries/blockchain-development-agriculture` | 301 |

```json
"/services/blockchain-development-agriculture": "/industries/blockchain-development-agriculture"
```

Add to `config/content-redirects.json` → `redirects` (lowercase, no trailing slash; destination is a live registered content page, not itself a key). Sitemap drops it automatically. Retire the `data/services.ts` entry (id 20) so the `/services` listing and related cards stop linking to it.

## Inbound links to repoint

| # | File:line | Current | Action |
|---|---|---|---|
| 1 | `content/blockchain-development-agriculture-seo/11-page-content.md:261` | "[Agriculture blockchain services overview](/services/blockchain-development-agriculture) for a short summary of the same services." (Related Services, industry page itself) | Self-link after redirect: **remove the item**; rebuild |
| 2 | `data/industries.js:6123` | Same bullet | **Remove the item** |
| 3 | `data/content-pages/blockchain-development-agriculture.json` | Generated | Rebuild |
| 4 | `/services` listing, related cards (`lib/related-links.ts`) | Generated from `data/services.ts` | Disappear when entry retired |
| 5 | `data/services.ts:5346`, `:5861`, `:7421` | Unrendered old-format `/blockchain-development-agriculture/` | Optional: `/industries/blockchain-development-agriculture` |
| 6 | Planning docs (see file 05 §3) | Markdown | Note only |

Not linked from nav, footer, homepage audience cards, title/description overrides or `content/gsc-keywords`.

## What to merge into the industry page

Nothing. No gaps (file 05 §4).

## Issues found on the industry page (not actioned)

NDA bullet (~21), NDA clause in CTA (~318), "fixed-scope proposal" (~322) in `content/blockchain-development-agriculture-seo/11-page-content.md`. Replace with "written scope and estimate"; drop NDA.

## Research limitations

Repo grep only; live page not fetched; no keyword tool or Search Console data.
