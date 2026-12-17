# /services/hire-solidity-developer: Consolidation Package

**Page:** https://clickmastersblockchaintechnologies.com/services/hire-solidity-developer (legacy `slug: "hire-solidity-developer"`, `data/services.ts` 8983–9050 on 8 Dec 2026; single entry)
**Prepared:** 8 December 2026
**Status:** decision documented. **Lightweight package** (no content page, no draft). Nothing registered, no redirect added; no file outside this folder edited. The owner applies the redirect.

## Files

| File | What's in it |
|---|---|
| `01-page-audit.md` | What the legacy page renders (from source), each claim with its problem, topic coverage elsewhere |
| `05-cannibalization-audit.md` | Decision and evidence, related pages, inbound links (none), keyword ownership, optional gaps |

## Decision

**Not distinct. 301 to `/hire/hire-solidity-developer`.**

- Same slug, same hiring intent as the `/hire/` guide, whose description override already covers "how to evaluate candidates".
- A hiring guide filed under `/services/`: same case as `/services/hire-gamefi-developer` and `/services/hire-web3-full-stack-developer`, both already 301'd to their `/hire/` twins.
- The two pages publish conflicting, unsourced pay figures for the same role; one URL removes the contradiction.
- Legacy-only content: an unsourced salary and equity table, an unsourced contract-rate rule, a dismissive "pretenders" framing, and a misnamed audit programme. The useful three-stage vetting structure is listed as an optional gap for the target (file 05 §5).

## Redirect spec

| From | To | Type |
|---|---|---|
| `/services/hire-solidity-developer` | `/hire/hire-solidity-developer` | 301 |

```json
"/services/hire-solidity-developer": "/hire/hire-solidity-developer"
```

Add to `config/content-redirects.json` → `redirects`. The target is live (`data/hire.js` 1749) and not a key in that file (checked 8 December 2026), so one hop via `middleware.ts`. Delete the `data/services.ts` entry (8983–9050).

## How many `services.ts` entries?

One. `grep -c 'slug: "hire-solidity-developer"' data/services.ts` → 1 (line 8986). No diff needed. The slug also exists in `data/hire.js` (the target, different route and text) and in the unimported `data/md-services.js` (15005).

## Internal links to repoint

None. Grep scope: `app`, `components`, `lib`, `config`, `data` (excluding and then separately including generated `data/content-pages/*.json`), `middleware.ts`, `content/gsc-keywords`, and every `source:` markdown in `scripts/content-pages/pages.mjs`, for `/services/hire-solidity-developer` followed by `"`, `'`, `)`, `#`, `?` or line end: **0 hits**.

| # | File | Line | Current | Action |
|---|---|---|---|---|
| 1 | `data/services.ts` entry | 8983–9050 | the page | Delete |
| 2 | `/services` listing, related cards | generated | card | Disappear when the entry is removed |

The target does not link this URL (no self-link). **Title / description overrides:** none for `/services/hire-solidity-developer`. The target has a description override (`config/description-overrides.ts` 153–154) and no title override.

## Owner notes

- **The redirect target has its own claims problems (not in scope, not edited).** `/hire/hire-solidity-developer` (`data/hire.js` ~1775–1826) carries unsourced "2025 Solidity developer rates" ($80–$500/hr, $90K–$500K+), "95% line coverage and 90% branch coverage minimum" stated as a rule, "under $10,000 in user assets" as a junior threshold, and "We do not place solo contractors", which may conflict with the `/hire` hub's dedicated-developer engagement model. Worth a full `/hire/*` package; the redirect is still right because the intent match does not depend on that copy.
- This is the last `/services/hire-*` entry in `data/services.ts` (`grep -n 'slug: "hire-' data/services.ts` → only line 8986 on 8 Dec 2026); `hire-gamefi-developer`, `hire-web3-full-stack-developer` and `hire-dao-governance-consultant` are already redirected.
- Render check: not run. Nothing here changes rendered output.
