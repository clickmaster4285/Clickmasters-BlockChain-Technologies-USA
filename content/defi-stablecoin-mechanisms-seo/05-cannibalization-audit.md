# 05 — Cannibalization Audit

**Checked:** 8 December 2026 by repo grep (no live crawl) over `app`, `components`, `lib`, `config`, `data` (generated `data/content-pages/*.json` noted separately), `middleware.ts`, `content/gsc-keywords` and all `source:` markdown files registered in `scripts/content-pages/pages.mjs`, for `/service/defi-stablecoin-mechanisms` and `/service/defi-stablecoin-mechanics` followed by `"`, `'`, `)`, `#`, `?` or line end. Compared against `/service/defi-development-company` (registered), `/service/web3-digital-assets` (registered pillar), `/solution` (registered), the two CBDC/stablecoin comparisons, `/news/us-stablecoin-legislation` and the stablecoin payroll case study.

## 1. Decision: distinct. Keep this URL as the one stablecoin-mechanisms page; 301 the twin here

1. **The two `/service/` twins duplicate each other.** Same subject, same three designs, same intent. One must go. This URL survives because it carries all three inbound links (the twin has none) and its slug matches the anchor every linking page uses ("stablecoin mechanisms").
2. **The survivor is not a duplicate of the DeFi page.** `/service/defi-development-company` covers stablecoins in one H3 paragraph and one cost row, and explicitly sends readers here for depth ("For depth on a single protocol type, see our pages on … [stablecoin mechanisms]", source line 35; again at 112). Its keyword file reserves "stablecoin protocol development" with a note to "watch overlap with stablecoin pages" (`content/defi-development-company-seo/03-keyword-research.md` 24), and its 05 already recommended merging the two twins (05 line 46).
3. **No other page explains how stablecoin designs hold a peg.** The comparisons are CBDC-vs-stablecoin (who issues), the news page is the GENIUS Act, the case study is one payroll build. No `/listicles/` stablecoin page exists.
4. **Redirecting both to the DeFi page was considered and rejected.** It would remove the deep page the DeFi page, the Web3 & Digital Assets pillar and `/solution` all point to, force three link edits on registered pages, and push "how stablecoins keep their peg" into a page whose primary is "DeFi development company".
5. **But the current copy is not fit to keep as is** (file 01): a miscategorised USDe, an inaccurate BUIDL→USDC claim, outdated MakerDAO naming, unsourced figures. Hence a full package, not a light edit.
6. **No GSC data** for either URL or for stablecoin-mechanism queries (`content/gsc-keywords` mentions stablecoins only in passing on other pages).

## 2. Related pages

| Page | Overlap | Resolution |
|---|---|---|
| `/service/defi-stablecoin-mechanics` (`data/services.ts` 8898–8982) | Total | **301 here** (see `content/defi-stablecoin-mechanics-seo/`) |
| `/service/defi-development-company` (registered) | Owns "DeFi development company", "stablecoin protocol development", "overcollateralized stablecoin development" (03 lines 24, 51) and the build price row | Keep. Links here twice (unchanged). The full package must not target those terms and must reuse, not restate, the DeFi page's price row (link to it) |
| `/service/web3-digital-assets` (registered pillar) | Owns "stablecoin payments for business" (03 line 23) | Keep. Links here once (unchanged). Survivor must not target payments terms |
| `/solution` (registered, key `blockchain-solutions`) | Hub link only | Keep. Links here once (unchanged) |
| `/news/us-stablecoin-legislation` | GENIUS Act | Link from survivor's rules section; do not restate |
| `/comparison/cbdc-vs-stablecoin`, `/comparison/cbdc-vs-stablecoin-vs-cryptocurrency` | Issuer comparison | Link once; do not target "cbdc vs stablecoin" |
| `/case-studies/case-study-stablecoin-payroll-protocol` | Production example | Link once |
| `/listicles/*` | None on stablecoins | — |

## 3. Inbound links to `/service/defi-stablecoin-mechanisms`

All stay: the URL survives. No replacement needed. Listed so the owner knows what the rebuilt page must live up to.

| # | Source (renders at) | Line | Current (verbatim) | Action |
|---|---|---|---|---|
| 1 | `content/defi-development-company-seo/11-page-content.md` (`/service/defi-development-company`) | 35 | `[stablecoin mechanisms](/service/defi-stablecoin-mechanisms)` | Keep |
| 2 | same file | 112 | `See [stablecoin mechanisms](/service/defi-stablecoin-mechanisms).` | Keep |
| 3 | `content/web3-digital-assets-seo/11-page-content.md` (`/service/web3-digital-assets`) | 69 | `and collateral-backed designs in [DeFi stablecoin mechanisms](/service/defi-stablecoin-mechanisms).` | Keep |
| 4 | `content/blockchain-solutions-hub-seo/08-new-blockchain-solutions-hub-content.md` (`/solution`) | 91 | `[Stablecoin mechanisms](https://clickmastersblockchaintechnologies.com/service/defi-stablecoin-mechanisms)` | Keep |
| 5 | Generated `data/content-pages/defi-development-company.json`, `web3-digital-assets.json`, `blockchain-solutions.json` | generated | same | No action |

No title or description override exists for this URL. Not referenced in `app`, `components`, `lib`, `middleware.ts`, `config`, `content/gsc-keywords`. Inbound to the twin: none (see the twin's package).

## 4. Keyword ownership (proposed for the full package)

| Keyword | Owner |
|---|---|
| stablecoin mechanisms; how stablecoins maintain their peg; types of stablecoins (design); collateralized vs algorithmic stablecoin; stablecoin peg mechanism; CDP stablecoin design; delta-neutral stablecoin | **`/service/defi-stablecoin-mechanisms`** |
| DeFi development company; stablecoin protocol development; overcollateralized stablecoin development | `/service/defi-development-company` |
| stablecoin payments for business | `/service/web3-digital-assets` |
| GENIUS Act; US stablecoin legislation | `/news/us-stablecoin-legislation` |
| cbdc vs stablecoin | `/comparison/cbdc-vs-stablecoin*` |
| stablecoin development / stablecoin issuance (payment-stablecoin issuer side) | **Open, owner decision.** `content/blockchain-development-hr-seo/03-keyword-research.md` 113 assigns it to a "Stablecoin/payments services page" that does not exist. Either this survivor takes it (and its H1 becomes "Stablecoin Development: …"), or it stays unassigned. Do not let it drift onto the DeFi page |
| `/service/defi-stablecoin-mechanics` | **None — redirect here** |

## 5. What the full package should target (not written here)

Write files 02–11 for this slug per the service package format, then register as a content page. Do not register from this folder.

- **Angle:** how stablecoin designs hold (or lose) a peg, and what that means for a team that will build, integrate or issue one. Decision-oriented, not a crypto explainer.
- **Structure to cover:** fiat/T-bill reserve (USDC model; reserves, attestations, redemption); overcollateralized CDP (Sky/MakerDAO, Liquity, GHO, crvUSD; collateral ratio, stability fee, liquidations, peg-stability module); delta-neutral synthetic dollars (USDe; funding-rate and exchange risk); RWA/tokenized-T-bill backed and yield-bearing tokens (securities-law boundary; GENIUS Act ban on issuer-paid yield to payment-stablecoin holders, linked to the news page); fractional and pure algorithmic (FRAX history including its move to full collateral, UST/LUNA, IRON); failure modes table; what to integrate vs what to build; how ClickMasters builds one (independent audit before launch, client owns code/keys/accounts, one project lead, four ways to work).
- **Merge from the twin** (accurate parts only): the worked CDP mint example, the PSM description, the FRAX section (updated), the "we do not build pure algorithmic stablecoins without collateral backing" position.
- **Prices:** link the DeFi page's cost row; do not publish the twin's table. If a price appears, mark it indicative and keep it consistent with `/service/defi-development-company` (source 234).
- **Sources to gather:** Sky/MakerDAO docs (collateral ratios, PSM); Liquity docs; Circle USDC transparency/attestation page; Ethena docs; Ondo USDY terms; GENIUS Act text (Congress.gov); Terra collapse post-mortems (SEC v. Terraform complaint or a central-bank paper); Frax governance (FIP for 100% CR). Verify every figure; none in the legacy copy are sourced.
- **Claims rules:** approved claims only; no client names, NDA, fixed price, awards, 24/7, uptime, "compliant" as a software property, unsourced stats or unmarked prices.
