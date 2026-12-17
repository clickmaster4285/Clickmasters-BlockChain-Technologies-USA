# 05 — Cannibalization Audit

**Checked:** 8 December 2026 by repo grep (no live crawl) over `app`, `components`, `lib`, `config`, `data` (generated `data/content-pages/*.json` noted separately), `middleware.ts`, `content/gsc-keywords` and all `source:` markdown files registered in `scripts/content-pages/pages.mjs` (including values on the line after `source:`), for `/services/blockchain-vs-traditional-database` followed by `"`, `'`, `)`, `#`, `?` or line end. Compared against `/comparison/blockchain-vs-traditional-database` and `-comprehensive` (`data/comparisons.js`), `/blogs/blockchain-vs-traditional-software-development` and `/services/blockchain-consulting`.

## 1. Decision: not distinct. 301 to `/comparison/blockchain-vs-traditional-database`

1. **Same head term, same slug, same intent.** The `/comparison/` page has the identical slug and answers the identical question ("when is blockchain the right choice instead of a database"). Its title override "Blockchain vs Database: When Each Fits" and the legacy override "When to Use Blockchain Over a Database" target the same query cluster.
2. **Same page type.** The legacy page is an informational comparison with no service offer. Comparisons live under `/comparison/`; `lib/comparison-topics.ts` already routes "Blockchain or a regular database?" there.
3. **The target is stronger.** Featured answer, decision table, side-by-side property table, examples, FAQs, its own title and description overrides. The legacy page is ~450 words.
4. **Legacy-only content is not worth keeping** (file 01): unmarked cost ranges, an overstated PostgreSQL figure, and a recommendation of Amazon QLDB, which AWS stopped supporting on 31 July 2025.
5. **No GSC data** for this URL or for "blockchain vs database" queries in `content/gsc-keywords`.
6. **Real inbound equity, all repointable.** Eight registered pages link here (§3). None of them links the comparison page yet, so every replacement adds a link to the target instead of duplicating one.

**Rejected targets:** `/comparison/blockchain-vs-traditional-database-comprehensive` (secondary, weaker overrides, not the page `lib/comparison-topics.ts` uses); `/blogs/blockchain-vs-traditional-software-development` (a software-lifecycle angle, not the database decision); `/services/blockchain-consulting` (commercial, not the informational answer the anchors promise).

## 2. Related pages

| Page | Overlap | Resolution |
|---|---|---|
| `/comparison/blockchain-vs-traditional-database` (`data/comparisons.js` id 20, ~1802; duplicate dead entry with the same slug at ~3165) | Total | **Redirect target.** Not a key in `config/content-redirects.json`. Does not link this URL, so no self-link to remove |
| `/comparison/blockchain-vs-traditional-database-comprehensive` (id 13, ~1670) | Same topic, a second comparison page | Out of scope. Two `/comparison/` pages on one query; worth its own consolidation check (owner note) |
| `/blogs/blockchain-vs-traditional-software-development` (registered) | Adjacent (lifecycle, GDPR, speed) | Unaffected; already links the target (source line 129) |
| `/services/blockchain-consulting` (registered) | Commercial "do we need blockchain?" | Unaffected; most inbound sentences link it right next to this URL |

## 3. Inbound links to `/services/blockchain-vs-traditional-database`

Replacement in every row: change the URL only, keep the anchor. Rebuild with `node scripts/content-pages/build.mjs` after the markdown edits.

| # | Source (renders at) | Line | Current (verbatim) | Replacement |
|---|---|---|---|---|
| 1 | `content/blockchain-development-services/new-blockchain-development-content.md` (`/services/blockchain-development-services`) | 68 | `we've written a plain-language comparison of [blockchain vs. a traditional database](/services/blockchain-vs-traditional-database).` | `we've written a plain-language comparison of [blockchain vs. a traditional database](/comparison/blockchain-vs-traditional-database).` |
| 2 | `content/enterprise-blockchain-solutions-seo/05-new-enterprise-blockchain-content.md` (`/services/enterprise-blockchain-solutions`) | 85 | `Our breakdown of [blockchain vs a traditional database](/services/blockchain-vs-traditional-database) walks through the trade-offs in more detail.` | `Our breakdown of [blockchain vs a traditional database](/comparison/blockchain-vs-traditional-database) walks through the trade-offs in more detail.` |
| 3 | `content/blockchain-development-startups-seo/11-page-content.md` (`/services/blockchain-development-startups`) | 40 | `Our page on [when to use blockchain over a database](/services/blockchain-vs-traditional-database) goes deeper.` | `Our page on [when to use blockchain over a database](/comparison/blockchain-vs-traditional-database) goes deeper.` |
| 4 | `content/blockchain-architecture-design-seo/11-page-content.md` (`/process/blockchain-architecture-design`) | 31 | `or our guide to [when a blockchain beats a database](/services/blockchain-vs-traditional-database).` | `or our guide to [when a blockchain beats a database](/comparison/blockchain-vs-traditional-database).` |
| 5 | `content/blockchain-engineering-seo/11-page-content.md` (`/services/blockchain-engineering`) | 60 | `or our guide to [when to use blockchain over a database](/services/blockchain-vs-traditional-database).` | `or our guide to [when to use blockchain over a database](/comparison/blockchain-vs-traditional-database).` |
| 6 | `content/web3-digital-assets-seo/11-page-content.md` (`/services/web3-digital-assets`) | 248 | `See [when to use blockchain over a database](/services/blockchain-vs-traditional-database).` | `See [when to use blockchain over a database](/comparison/blockchain-vs-traditional-database).` |
| 7 | `content/blockchain-advisory-security-seo/11-page-content.md` (`/services/blockchain-advisory-security`) | 294 | `- [Blockchain vs a traditional database](/services/blockchain-vs-traditional-database) if you are still deciding whether you need a blockchain.` | `- [Blockchain vs a traditional database](/comparison/blockchain-vs-traditional-database) if you are still deciding whether you need a blockchain.` |
| 8 | `content/blog-what-is-blockchain-development-seo/11-page-content.md` (`/blogs/what-is-blockchain-development`) | 225 | `compare the two on our [blockchain vs traditional database](/services/blockchain-vs-traditional-database) page,` | `compare the two on our [blockchain vs traditional database](/comparison/blockchain-vs-traditional-database) page,` |
| 9 | Generated JSON: `data/content-pages/blockchain-development-services.json`, `enterprise-blockchain-solutions.json`, `blockchain-development-startups.json`, `blockchain-architecture-design.json`, `blockchain-engineering.json`, `web3-digital-assets.json`, `blockchain-advisory-security.json`, `blog-what-is-blockchain-development.json` | generated | same links | Regenerated by the rebuild |
| 10 | `config/title-overrides-2026.ts` | 497–498 | `"/services/blockchain-vs-traditional-database":` / `"When to Use Blockchain Over a Database \| Clickmasters",` | Delete both lines (dead once redirected) |
| 11 | `data/services.ts` entry | 3173–3216 | the page | Delete |
| 12 | `/services` listing, related cards | generated from `data/services.ts` | card | Disappear when the entry is removed |

Not referenced in: `app`, `components`, `lib`, `middleware.ts`, `config/description-overrides.ts`, `config/content-redirects.json`, `content/gsc-keywords`. The entry's own old-format `url: "/blockchain-vs-traditional-database/"` (3177) goes with it.

Not rendered (note only): planning docs such as `content/blockchain-architecture-design-seo/05-cannibalization-audit.md` 21 and `content/blockchain-development-startups-seo/05-cannibalization-audit.md` 15 name this URL as a link target.

## 4. Keyword ownership

| Keyword | Owner |
|---|---|
| blockchain vs traditional database; blockchain vs database; when to use blockchain over a database; do I need a blockchain or a database | `/comparison/blockchain-vs-traditional-database` |
| blockchain vs traditional software development | `/blogs/blockchain-vs-traditional-software-development` |
| blockchain consulting; blockchain feasibility assessment | `/services/blockchain-consulting` |
| `/services/blockchain-vs-traditional-database` | **None — redirect** |

## 5. Content gaps (optional, for the target; not applied)

1. **FAQ: "Can an append-only database table replace a blockchain?"** Yes when the threat is a privileged insider inside one organisation: an append-only audit table (triggers or permissions that block UPDATE/DELETE) plus hash-chained rows and externally anchored digests. A blockchain is needed when independent parties must verify the record without trusting its operator. Do **not** recommend Amazon QLDB: AWS ended support on 31 July 2025 (check the AWS QLDB developer guide notice before citing).
2. **One sentence on querying:** on-chain data needs an indexer (for example a subgraph) for anything beyond simple reads; a database answers SQL joins directly.

Rejected: "$50-500/month" vs "$1,000-50,000+/month" (unmarked, unsourced), "millions of transactions per second" (overstated).
