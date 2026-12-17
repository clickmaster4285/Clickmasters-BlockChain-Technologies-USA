# /services/blockchain-development-hr: Consolidation Package

**Page:** https://clickmastersblockchaintechnologies.com/services/blockchain-development-hr (legacy `slug: "blockchain-development-hr"`, `data/services.ts` id 25, ~line 2692; one entry, no duplicate)
**Prepared:** 8 December 2026
**Status:** decision documented. **Lightweight package** (no content page, no draft). Nothing registered, no redirect added; no file outside this folder edited. The owner applies the redirect.

## Files

| File | What's in it |
|---|---|
| `01-page-audit.md` | What the legacy page renders (from source), every claim with its problem, topic coverage on the industry page |
| `05-cannibalization-audit.md` | Decision and evidence, related pages, inbound links (repo grep), keyword ownership, gaps, issues on the industry page |

## Decision

**Not distinct. 301 to `/industries/blockchain-development-hr`.**

- Same slug, head term and use cases (credential verification, contractor payroll, onboarding) as the registered industry page; both legacy FAQs are asked word for word on the industry page.
- Legacy-only content: unsourced metrics ("4 minutes", "94%", "91% vs 54%", "31% of applicants"), an implied client result ("340 contractors in 47 countries ... $41/month"), "I-9 verification on immutable record", and a vague benefits section.
- **Gaps: none.** Benefits automation deliberately not carried over (file 05 §5).

## Redirect spec

| From | To | Type |
|---|---|---|
| `/services/blockchain-development-hr` | `/industries/blockchain-development-hr` | 301 |

```json
"/services/blockchain-development-hr": "/industries/blockchain-development-hr"
```

Add to `config/content-redirects.json` → `redirects`. Retire the `data/services.ts` entry (id 25) so the listing and related cards stop linking to it.

## Internal links to repoint

| # | Source | Line | Current | Action |
|---|---|---|---|---|
| 1 | `content/blockchain-development-hr-seo/11-page-content.md` | ~253 | "[HR blockchain services overview](/services/blockchain-development-hr) for a short summary of the same services." | Self-link: **remove the item**; rebuild |
| 2 | `data/industries.js` | ~8544 | same bullet | **Remove the item** |
| 3 | `data/content-pages/blockchain-development-hr.json` | generated | same bullet | Rebuild |
| 4 | `config/title-overrides-2026.ts` | ~463 | `/services/blockchain-development-hr` title override | **Remove the override** |
| 5 | `data/services.ts` (`employee-stock-option-tokenization-esop` `internalLinks`) | ~5179 | `/blockchain-development-hr/` (old format, not rendered) | Optional: `/industries/blockchain-development-hr` |
| 6 | `/services` listing, related cards | generated | — | Disappear when the entry is retired |

Planning-doc mentions listed in file 05 §3 (note only).

## Issues on the industry page (not actioned)

NDA and fixed-scope wording still renders (`11-page-content.md` ~21, ~310, ~314). See file 05 §6.
