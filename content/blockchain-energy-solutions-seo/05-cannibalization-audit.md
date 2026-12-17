# 05 — Cannibalization Audit

**Checked:** 8 December 2026 by repo grep (no live crawl) over `app`, `components`, `lib`, `config`, `data` (generated `data/content-pages/*.json` noted separately), `middleware.ts`, `content/gsc-keywords` and all 94 source markdown files registered in `scripts/content-pages/pages.mjs` (including `source:` values on the following line), for `/services/blockchain-energy-solutions` followed by `"`, `'`, `)`, `#`, `?` or line end; then a broader grep for the bare slug. Compared against `content/blockchain-development-energy-seo/11-page-content.md` (current copy, registered at `/industries/blockchain-development-energy`).

## 1. Decision: not distinct. 301 to the energy industry page

1. **Same head term and intent.** "Blockchain Development for Energy Companies" is the industry page's primary keyword plus one word. The 3 December energy audit already rated the overlap **High** (`content/blockchain-development-energy-seo/05-cannibalization-audit.md` row 10, keyword row 26).
2. **No distinct queries to own.** No GSC keyword file mentions energy, RECs or this URL (`content/gsc-keywords`). The only possible niche is "REC token smart contract code", which the slug and title do not target.
3. **Legacy-only content is not worth keeping.** Two contracts that do not compile; the REC token loses serial numbers and has no registry lock, recreating double counting; the P2P contract settles retail electricity sales that most states do not allow; a misleading FERC FAQ (file 01).
4. **Duplicate definition.** The slug is defined twice in `data/services.ts`; the dead copy must go regardless.
5. **Precedent.** `/services/blockchain-development-energy` was 301'd to the same target today (`config/content-redirects.json` line 49).

**Reversal of the 3 December note.** The energy industry audit (§4.1) recommended "Do not 301 ... retitle `/services/blockchain-energy-solutions`" so it could stand as a code-pattern page. Retitling does not fix it: the only content that would justify a code page is the code, and both contracts would have to be replaced. That is a new page under a slug whose words match the industry page. Consolidating is the honest choice (same reasoning as `content/blockchain-insurance-solutions-seo/05` §1). A reviewed, tested REC-token example, if the owner wants one, belongs on a new distinct URL (see README "If revisited").

**Decision:** 301 `/services/blockchain-energy-solutions` → `/industries/blockchain-development-energy`.

## 2. Related pages

| Page | Overlap | Resolution |
|---|---|---|
| `/industries/blockchain-development-energy` (registered; nav "Energy") | Total on intent | **Redirect target.** Links here once in Related Services (§3 row 1): remove the item |
| `/services/blockchain-development-energy` | Same intent | Already 301 → industry page (line 49) |
| `/services/commodity-tokenization` | Carbon credits and RECs with custody | Keep; linked from the industry page; unaffected |
| `/case-studies/case-study-carbon-credit-tokenization` | Illustrative carbon case | Unaffected |
| `/locations/blockchain-development-houston` | Texas energy | Unaffected |

## 3. Inbound links to `/services/blockchain-energy-solutions`

| # | Source | Line | Current (verbatim) | Replacement |
|---|---|---|---|---|
| 1 | `content/blockchain-development-energy-seo/11-page-content.md` (the target page) | 270 | `- [Blockchain development for energy companies](/services/blockchain-energy-solutions): REC and microgrid contract patterns for utilities and developers.` | **Remove the item** (whole line) |
| 2 | `data/content-pages/blockchain-development-energy.json` | generated | same link | `node scripts/content-pages/build.mjs` after row 1 |
| 3 | `data/industries.js` (unrendered fallback; the industry route renders the content page) | 4030 | `          "[Blockchain development for energy companies](/services/blockchain-energy-solutions): REC and microgrid contract patterns for utilities and developers.",` | Remove the item (whole line), if kept in sync |
| 4 | `data/services.ts` duplicate entry | 3206–3251 | dead copy | **Delete** |
| 5 | `data/services.ts` `internalLinks` (old format, not rendered): `blockchain-development-company-fort-collins` 4465, `-shreveport` 4741, `-corpus-christi` 4925, `-knoxville` 5017 | — | `"/blockchain-energy-solutions/",` | Optional tidy: `"/industries/blockchain-development-energy",` |
| 6 | `/services` listing and related cards (`lib/related-links.ts` over `data/services.ts`) | generated | card | Disappear when the first entry (2175–2220) is removed |

No other registered source markdown links here. Not referenced in `config/title-overrides-2026.ts`, `config/description-overrides.ts`, `config/content-redirects.json`, `middleware.ts`, `app`, `components`, `lib` or `content/gsc-keywords`.

Not rendered (note only): `md/` drafts (`case_studies/01_…` 36; `faq_hubs/04_…` 5, 41, 65, 77; `industry/02_…` 5, `04_…` 460; `locations/03_…` 25, 81; `04_…` 343; `05_…` 43, 155, 203, 235, 303; `06_…` 37, 53, 313, 329, 361, 377; `services/01_hire_…` 301, `01_orderbook_…` 268, `02_banking_…` 512, `02_crossgame_…` 121, `02_wallet_…` 355, `04_final_complete` 5, 65, `04_final_enterprise_…` 5, 41, 65, 77, `06_final_58` 5, 41, 65, 77). Planning docs: `content/blockchain-development-energy-seo/01`, `05`, `08`, `09`, `10-quality-review`, `README`; `content/blockchain-development-energy-service-seo/05`, `README`; `content/asset-tokenization-platform-seo/10`; `content/blockchain-solutions-hub-seo/01`, `04`, `10`.

## 4. Keyword ownership

| Keyword | Owner |
|---|---|
| blockchain development for energy (companies); energy blockchain development; REC tokenization; renewable energy certificate blockchain; P2P energy trading blockchain; microgrid blockchain; blockchain grid management / DER aggregation | `/industries/blockchain-development-energy` |
| carbon credit / commodity tokenization (custody, reserves) | `/services/commodity-tokenization` |
| `/services/blockchain-energy-solutions` | **None — redirect** |

## 5. Content gaps

**None worth moving.** The industry page already explains REC tracking systems, registry locking and write-back, the step-by-step certificate flow, P2P designs that state law allows, FERC jurisdiction over bundled and unbundled RECs, and DER aggregation (the real content behind "grid management"). Both legacy contracts are rejected (do not compile; unsafe designs).
