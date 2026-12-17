# /services/defi-stablecoin-mechanics: Consolidation Package

**Page:** https://clickmastersblockchaintechnologies.com/services/defi-stablecoin-mechanics (legacy `slug: "defi-stablecoin-mechanics"`, `data/services.ts` 8898–8982 on 8 Dec 2026; single entry)
**Prepared:** 8 December 2026
**Status:** decision documented. **Lightweight package** (no content page, no draft). Nothing registered, no redirect added; no file outside this folder edited. The owner applies the redirect.

## Files

| File | What's in it |
|---|---|
| `01-page-audit.md` | What the legacy page renders (from source), each claim with its problem, topic coverage |
| `05-cannibalization-audit.md` | Decision and evidence, related pages, inbound links (none), keyword ownership, content handed to the survivor |

## Decision

**Not distinct. 301 to `/services/defi-stablecoin-mechanisms`.**

- Same subject and query cluster as its twin `/services/defi-stablecoin-mechanisms`. The twin survives (it has all three inbound links; this page has none) and gets a full package; see `content/defi-stablecoin-mechanisms-seo/`.
- The DeFi development audit had already recommended merging the two.
- Legacy-only content: an unmarked cost table that conflicts with `/services/defi-development-company`, stale "5%+ APY" yields, a possibly discontinued stablecoin (USDM), a fund token (BENJI) presented as a stablecoin, and a named custodian. Accurate parts are handed to the survivor (file 05 §5).

## Redirect spec

| From | To | Type |
|---|---|---|
| `/services/defi-stablecoin-mechanics` | `/services/defi-stablecoin-mechanisms` | 301 |

```json
"/services/defi-stablecoin-mechanics": "/services/defi-stablecoin-mechanisms"
```

Add to `config/content-redirects.json` → `redirects`. The target is live (legacy entry `data/services.ts` 3622–3666; will later become a registered content page at the same URL) and is not a key in that file (checked 8 December 2026), so one hop. Delete the `data/services.ts` entry (8898–8982). Do **not** delete the survivor's entry until its content page is registered.

## How many `services.ts` entries?

One. `grep -c 'slug: "defi-stablecoin-mechanics"' data/services.ts` → 1 (line 8901). No diff needed. Compared with the twin `defi-stablecoin-mechanisms`: no shared text, same topic.

## Internal links to repoint

None. Grep scope: `app`, `components`, `lib`, `config`, `data` (excluding and then separately including generated `data/content-pages/*.json`), `middleware.ts`, `content/gsc-keywords`, and every `source:` markdown in `scripts/content-pages/pages.mjs`, for `/services/defi-stablecoin-mechanics` followed by `"`, `'`, `)`, `#`, `?` or line end: **0 hits**.

| # | File | Line | Current | Action |
|---|---|---|---|---|
| 1 | `data/services.ts` entry | 8898–8982 | the page | Delete |
| 2 | `/services` listing, related cards | generated | — | Disappear when the entry is removed |

The target page does not link this URL (no self-link). **Title / description overrides:** none for this URL.

## Owner notes

- If the survivor is ever retired or moved, update this redirect in the same change so it never becomes a chain.
- Render check: not run. Nothing here changes rendered output.
