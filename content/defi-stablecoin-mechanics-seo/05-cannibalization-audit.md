# 05 — Cannibalization Audit

**Checked:** 8 December 2026 by repo grep (no live crawl) over `app`, `components`, `lib`, `config`, `data` (generated `data/content-pages/*.json` included in a separate pass), `middleware.ts`, `content/gsc-keywords` and all `source:` markdown files registered in `scripts/content-pages/pages.mjs`, for `/services/defi-stablecoin-mechanics` followed by `"`, `'`, `)`, `#`, `?` or line end. Compared against the twin `/services/defi-stablecoin-mechanisms`, `/services/defi-development-company`, `/services/web3-digital-assets`, `/solution`, the CBDC/stablecoin comparisons and `/news/us-stablecoin-legislation`.

## 1. Decision: not distinct. 301 to `/services/defi-stablecoin-mechanisms`

1. **Same page as the twin.** "Stablecoin mechanics" and "stablecoin mechanisms" are one query cluster; both pages walk through CDP, algorithmic and RWA-backed designs with one FAQ each.
2. **The twin wins on equity.** The twin has three inbound links from registered pages (DeFi development twice, Web3 & Digital Assets, `/solution`); this page has **zero** inbound links anywhere in scope.
3. **The DeFi development audit already called for the merge** (`content/defi-development-company-seo/05-cannibalization-audit.md` line 46: "Merge `/services/defi-stablecoin-mechanisms` and `/services/defi-stablecoin-mechanics`").
4. **Not redirected to the DeFi page** because the survivor is the deep page the DeFi page itself links to for stablecoins (see `content/defi-stablecoin-mechanisms-seo/05-cannibalization-audit.md` §1).
5. **Legacy-only content is mostly a liability:** an unmarked cost table that conflicts with the DeFi page, stale yields, a possibly discontinued stablecoin, a named custodian. The accurate parts (CDP mint example, PSM, FRAX history, the "no uncollateralized algorithmic stablecoins" position) are handed to the survivor's full package.
6. **No GSC data** for this URL.

## 2. Related pages

| Page | Overlap | Resolution |
|---|---|---|
| `/services/defi-stablecoin-mechanisms` (`data/services.ts` 3622–3666) | Total | **Redirect target.** Live; not a key in `config/content-redirects.json`; does not link this URL (no self-link) |
| `/services/defi-development-company` (registered) | Stablecoin H3 + cost row | Unaffected; does not link this URL |
| `/services/web3-digital-assets`, `/solution` | Link the twin only | Unaffected |
| `/comparison/cbdc-vs-stablecoin*`, `/news/us-stablecoin-legislation`, `/case-studies/case-study-stablecoin-payroll-protocol` | Adjacent | Unaffected |
| `/listicles/*` | No stablecoin listicle exists | — |

## 3. Inbound links to `/services/defi-stablecoin-mechanics`

| # | Source | Line | Current | Replacement |
|---|---|---|---|---|
| 1 | `data/services.ts` entry | 8898–8982 | the page | Delete |
| 2 | `/services` listing, related cards | generated from `data/services.ts` | card | Disappear when the entry is removed |

**No content links.** Nothing in `app`, `components`, `lib`, `config`, `middleware.ts`, `content/gsc-keywords`, any registered source markdown, or any generated `data/content-pages/*.json` links this URL. No title or description override exists. The entry's own old-format `url: "/defi-stablecoin-mechanics/"` (8902) goes with it.

Not rendered (note only): `content/defi-development-company-seo/05-cannibalization-audit.md` lines 15 and 46 name this URL.

## 4. Keyword ownership

| Keyword | Owner |
|---|---|
| stablecoin mechanics; stablecoin mechanisms; how stablecoins maintain their peg; CDP vs algorithmic vs RWA stablecoins | `/services/defi-stablecoin-mechanisms` |
| stablecoin protocol development; overcollateralized stablecoin development | `/services/defi-development-company` |
| `/services/defi-stablecoin-mechanics` | **None — redirect** |

## 5. Content handed to the survivor's full package (not applied)

Accurate, worth reusing after sourcing and updating:

1. The CDP worked example (collateral deposit, 150% minimum collateral ratio, maximum mint) and the peg-stability-module description, with Sky (formerly MakerDAO) naming.
2. The FRAX fractional-algorithmic section, updated for Frax's later move to full collateral backing (verify via Frax governance).
3. The failure list (UST May 2022, IRON June 2021, Basis Cash) with sources.
4. The position "we do not build stablecoins that rely on an algorithm without collateral behind them".

Rejected: the cost table (unmarked, conflicts with the DeFi page), "5% annually" stability fee, "5%+ APY" yields, BNY Mellon example, USDM and BENJI as stablecoin examples.
