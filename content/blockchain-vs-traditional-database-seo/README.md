# /services/blockchain-vs-traditional-database: Consolidation Package

**Page:** https://clickmastersblockchaintechnologies.com/services/blockchain-vs-traditional-database (legacy `slug: "blockchain-vs-traditional-database"`, `data/services.ts` 3173–3216 on 8 Dec 2026; single entry)
**Prepared:** 8 December 2026
**Status:** decision documented. **Lightweight package** (no content page, no draft). Nothing registered, no redirect added; no file outside this folder edited. The owner applies the redirect.

## Files

| File | What's in it |
|---|---|
| `01-page-audit.md` | What the legacy page renders (from source), each claim with its problem, topic coverage elsewhere |
| `05-cannibalization-audit.md` | Decision and evidence, related pages, inbound links (repo grep), keyword ownership, optional gaps |

## Decision

**Not distinct. 301 to `/comparison/blockchain-vs-traditional-database`.**

- Same slug, same question, same informational intent as the `/comparison/` page, which has its own title and description overrides and is the page `lib/comparison-topics.ts` uses for "Blockchain or a regular database?".
- It is a comparison article filed under `/services/` with no service offer.
- Legacy-only content: unmarked cost ranges ("$50-500/month" vs "$1,000-50,000+/month"), "PostgreSQL handles millions of transactions per second", and an FAQ recommending Amazon QLDB, which AWS stopped supporting on 31 July 2025.
- **Gaps: none required.** Two optional additions (append-only table FAQ without QLDB; one line on indexing) in file 05 §5.

## Redirect spec

| From | To | Type |
|---|---|---|
| `/services/blockchain-vs-traditional-database` | `/comparison/blockchain-vs-traditional-database` | 301 |

```json
"/services/blockchain-vs-traditional-database": "/comparison/blockchain-vs-traditional-database"
```

Add to `config/content-redirects.json` → `redirects`. The target is live (`data/comparisons.js` id 20, first entry for that slug) and is not a key in that file (checked 8 December 2026), so one hop via `middleware.ts`; the sitemap drops the source via `lib/sitemap.ts`. Delete the `data/services.ts` entry (3173–3216).

## How many `services.ts` entries?

One. `grep -c 'slug: "blockchain-vs-traditional-database"' data/services.ts` → 1 (line 3176). No diff needed. (The **target** slug is defined twice in `data/comparisons.js`, ~1802 and ~3165; the first renders. See owner notes.)

## Internal links to repoint

Grep scope: `app`, `components`, `lib`, `config`, `data` (excluding generated `data/content-pages/*.json`), `middleware.ts`, `content/gsc-keywords`, and every `source:` markdown in `scripts/content-pages/pages.mjs`, for `/services/blockchain-vs-traditional-database` followed by `"`, `'`, `)`, `#`, `?` or line end. No source page already links the comparison URL, so each is a straight URL swap with the anchor kept.

| # | File | Line | Current (verbatim) | Replacement |
|---|---|---|---|---|
| 1 | `content/blockchain-development-services/new-blockchain-development-content.md` | 68 | `[blockchain vs. a traditional database](/services/blockchain-vs-traditional-database)` | `[blockchain vs. a traditional database](/comparison/blockchain-vs-traditional-database)` |
| 2 | `content/enterprise-blockchain-solutions-seo/05-new-enterprise-blockchain-content.md` | 85 | `[blockchain vs a traditional database](/services/blockchain-vs-traditional-database)` | `[blockchain vs a traditional database](/comparison/blockchain-vs-traditional-database)` |
| 3 | `content/blockchain-development-startups-seo/11-page-content.md` | 40 | `[when to use blockchain over a database](/services/blockchain-vs-traditional-database)` | `[when to use blockchain over a database](/comparison/blockchain-vs-traditional-database)` |
| 4 | `content/blockchain-architecture-design-seo/11-page-content.md` | 31 | `[when a blockchain beats a database](/services/blockchain-vs-traditional-database)` | `[when a blockchain beats a database](/comparison/blockchain-vs-traditional-database)` |
| 5 | `content/blockchain-engineering-seo/11-page-content.md` | 60 | `[when to use blockchain over a database](/services/blockchain-vs-traditional-database)` | `[when to use blockchain over a database](/comparison/blockchain-vs-traditional-database)` |
| 6 | `content/web3-digital-assets-seo/11-page-content.md` | 248 | `[when to use blockchain over a database](/services/blockchain-vs-traditional-database)` | `[when to use blockchain over a database](/comparison/blockchain-vs-traditional-database)` |
| 7 | `content/blockchain-advisory-security-seo/11-page-content.md` | 294 | `- [Blockchain vs a traditional database](/services/blockchain-vs-traditional-database) if you are still deciding whether you need a blockchain.` | `- [Blockchain vs a traditional database](/comparison/blockchain-vs-traditional-database) if you are still deciding whether you need a blockchain.` |
| 8 | `content/blog-what-is-blockchain-development-seo/11-page-content.md` | 225 | `[blockchain vs traditional database](/services/blockchain-vs-traditional-database)` | `[blockchain vs traditional database](/comparison/blockchain-vs-traditional-database)` |
| 9 | 8 generated `data/content-pages/*.json` (same page keys as rows 1–8) | generated | same links | `node scripts/content-pages/build.mjs` |
| 10 | `data/services.ts` entry | 3173–3216 | the page | Delete |
| 11 | `/services` listing, related cards | generated | — | Disappear when the entry is removed |

Full sentences for each row are in file 05 §3. The target page does not link this URL, so there is no self-link to remove. Nothing in `app`, `components`, `lib`, `middleware.ts` or `content/gsc-keywords` links it.

**Title / description overrides:** title override to delete, `config/title-overrides-2026.ts` 497–498:

```
  "/services/blockchain-vs-traditional-database":
    "When to Use Blockchain Over a Database | Clickmasters",
```

No description override for the source. The target keeps its own: title "Blockchain vs Database: When Each Fits | Clickmasters" (`config/title-overrides-2026.ts` 128–129) and description (`config/description-overrides.ts` 393–394).

## Owner notes

- **Duplicate on the target side (not edited).** `data/comparisons.js` defines slug `blockchain-vs-traditional-database` twice (~1802 renders, ~3165 dead), and `/comparison/blockchain-vs-traditional-database-comprehensive` (~1670) covers the same query. Already flagged in `content/blog-blockchain-vs-traditional-software-development-seo/05-cannibalization-audit.md` line 44. Delete the dead copy; consider a later 301 of `-comprehensive` to the main comparison. Do that **after** this redirect, and never redirect the main comparison (it would turn this redirect into a chain).
- **Target claim to check (not edited).** The target excerpt and hero say "After 1,000+ projects since 2022, we have told as many clients that a database is the right choice as we have told them blockchain is." "Since 2022" and "1,000+ projects" are approved; the "as many … as" ratio is not, and should be softened (for example "we regularly tell clients a database is the better choice").
- Render check: not run. Nothing here changes rendered output.
