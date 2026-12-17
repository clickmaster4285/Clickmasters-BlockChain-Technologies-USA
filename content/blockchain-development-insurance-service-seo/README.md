# /services/blockchain-development-insurance: Consolidation Package

**Page:** https://clickmastersblockchaintechnologies.com/services/blockchain-development-insurance (legacy `slug: "blockchain-development-insurance"`, `data/services.ts` id 23, ~line 2483; one entry, no duplicate)
**Prepared:** 8 December 2026
**Status:** decision documented. **Lightweight package** (no content page, no draft). Nothing registered, no redirect added; no file outside this folder edited. The owner applies the redirect.

## Files

| File | What's in it |
|---|---|
| `01-page-audit.md` | What the legacy page renders (from source), every claim with its problem, topic coverage on the industry page |
| `05-cannibalization-audit.md` | Decision and evidence, related pages, inbound links (repo grep), keyword ownership, gaps, issues on the industry page |

## Decision

**Not distinct. 301 to `/industries/blockchain-development-insurance`.**

- Same slug, head term and use cases (parametric, fraud, reinsurance, COI) as the registered industry page; both legacy FAQs are already answered there with sources.
- Legacy-only content: unsourced figures ("4 hours vs 60–90 days", "10–15% of premiums", "30–90 day settlement → hours") and absolute claims ("zero claims processing cost", "disputes eliminated").
- **Gaps: none.**

## Redirect spec

| From | To | Type |
|---|---|---|
| `/services/blockchain-development-insurance` | `/industries/blockchain-development-insurance` | 301 |

```json
"/services/blockchain-development-insurance": "/industries/blockchain-development-insurance"
```

Add to `config/content-redirects.json` → `redirects` (one hop via `middleware.ts`; sitemap drops it via `lib/sitemap.ts`). Retire the `data/services.ts` entry (id 23) so the `/services` listing and related cards stop linking to it.

## Internal links to repoint

| # | Source | Line | Current | Action |
|---|---|---|---|---|
| 1 | `content/blockchain-development-insurance-seo/11-page-content.md` | ~245 | "[Blockchain for insurance services](/services/blockchain-development-insurance): an overview of our insurance engagements and deliverables." | Self-link after redirect: **remove the item**; rebuild |
| 2 | `data/industries.js` | ~2522 | same bullet | **Remove the item** |
| 3 | `data/content-pages/blockchain-development-insurance.json` | generated | same bullet | Rebuild |
| 4 | `data/services.ts` (`enterprise-blockchain-insurance` `internalLinks`) | ~9781 | `/blockchain-development-insurance/` (old format, not rendered) | Optional: `/industries/blockchain-development-insurance` |
| 5 | `/services` listing, related cards | generated | — | Disappear when the entry is retired |

No `config/title-overrides-2026.ts` key for this URL. Planning-doc mentions listed in file 05 §3 (note only).

## Issues on the industry page (not actioned)

NDA and fixed-scope wording still renders (`11-page-content.md` ~21, ~196, ~240, ~307, ~311). See file 05 §6.
