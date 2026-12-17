# 05 — Cannibalization Audit

> **Status 8 Dec 2026 (later the same day):** decision carried out. Full package written and registered; no redirect. Title override changed to "Multi-Tranche Tokenization and Waterfalls | Clickmasters"; description override added. See README and file 10.

**Checked:** 8 December 2026 by repo grep (no live crawl) over `app`, `components`, `lib`, `config`, `data` (generated `data/content-pages/*.json` noted separately), `middleware.ts`, `content/gsc-keywords` and all 96 `source:` markdown files registered in `scripts/content-pages/pages.mjs` (including values on the line after `source:`), for `/services/asset-tokenization-multi-tranche-architecture` followed by `"`, `'`, `)`, `#`, `?` or line end. Compared against `content/asset-tokenization-platform-seo/08-new-asset-tokenization-platform-content.md`, `content/real-estate-tokenization-platform-seo/11-page-content.md`, and the legacy entries `private-credit-tokenization` (`data/services.ts` 8134–8177) and `commodity-tokenization` (from 8178).

## 1. Decision: distinct. Keep, rebuild as a full package

1. **Different intent from the pillar.** `/services/asset-tokenization-platform` targets the commercial query "asset tokenization platform (development)": the whole platform (onboarding, transfer rules, registry, custody, dashboards). Its tranche coverage is one bullet, and it explicitly hands "tranche contract design" to this URL (08 md line 133). Searches such as "multi-tranche tokenization", "tokenized tranches", "senior junior tranche smart contract" and "waterfall distribution smart contract" ask how payment priority, arrears and losses work in contracts: a depth topic the pillar should not absorb.
2. **The site already assigned the keyword here.** `asset-tokenization-platform-seo/03-keyword-research.md` line 176 and `10-internal-linking-strategy.md` lines 25 and 112; `real-estate-tokenization-platform-seo/03-keyword-research.md` line 34 and the page's own "Not targeted" header (line 10, HTML comment); `real-estate-tokenization-platform-seo/05-cannibalization-audit.md` line 26 rated the overlap "Low". A title override ("Multi-Tranche Tokenization Contracts") is already in place.
3. **Not real-estate-only.** Tranching is mostly a structured-credit pattern (senior/junior pools in tokenized private credit). The real estate page covers single-property SPVs and links here for funds, so this page can own the structure across asset classes without colliding with `/services/real-estate-tokenization-platform`.
4. **But the current content cannot stay.** About 120 words, unsourced target returns and a legal-cost multiple, and a contract that does not compile and mishandles money (file 01). Keeping the URL is only honest if the copy is replaced.

**Fallback if the owner will not fund a rewrite:** 301 to `/services/asset-tokenization-platform` (not a key in `config/content-redirects.json`; checked 8 December 2026). Link changes for that case are in the README.

**Rejected targets:** `/services/real-estate-tokenization-platform` (property SPVs, not tranche mechanics); `/services/private-credit-tokenization` (legacy, unaudited, carries an unsourced "$1.7T AUM" figure and may itself be consolidated, which would create a chain).

## 2. Related pages

| Page | Overlap | Resolution |
|---|---|---|
| `/services/asset-tokenization-platform` (registered pillar) | Low: one tranche bullet, ERC-1400 partitions, ERC-7540 | Keeps platform keywords; links here (line 133). New page links back once, as the platform owner |
| `/services/real-estate-tokenization-platform` (registered) | Low: REIT/fund row links here | Keeps property SPV keywords |
| `/services/private-credit-tokenization` (legacy) | Medium on credit tokens and fund NAV; no tranching | Out of scope; needs its own twin check. New page should link to it only after that check |
| `/services/commodity-tokenization` (legacy) | None (gold, carbon, RECs; no tranches) | Unaffected |
| `/services/blockchain-reit-tokenization` (legacy) | Fund-level structures | Unaffected; keep "REIT tokenization" there |
| `/cost/asset-tokenization-cost`, `/process/asset-tokenization-legal-structure` | Cost and legal structure | Link out; do not repeat cost figures or legal analysis |

## 3. Inbound links to `/services/asset-tokenization-multi-tranche-architecture`

| # | Source | Line | Form | Action (distinct decision) |
|---|---|---|---|---|
| 1 | `content/asset-tokenization-platform-seo/08-new-asset-tokenization-platform-content.md` (renders `/services/asset-tokenization-platform`) | 133 | `[multi-tranche tokenization architecture](/services/asset-tokenization-multi-tranche-architecture)` | Keep |
| 2 | `content/real-estate-tokenization-platform-seo/11-page-content.md` (renders `/services/real-estate-tokenization-platform`) | 75 | `[multi-tranche tokenization contracts](/services/asset-tokenization-multi-tranche-architecture)` | Keep |
| 3 | Same file | 10 | Plain mention inside the `<!-- PAGE METADATA -->` comment | Not rendered; keep |
| 4 | `data/content-pages/asset-tokenization-platform.json`, `data/content-pages/real-estate-tokenization-platform.json` | generated | rows 1–2 | Follow their sources |
| 5 | `config/title-overrides-2026.ts` | 383–384 | title override | Keep; revise if the new H1 changes (README) |
| 6 | `data/services.ts` duplicate entry | 2978–3022 | dead copy | **Delete** |
| 7 | `/services` listing and related cards | generated from `data/services.ts` | card | Unchanged (first entry stays until the content page is registered and the entry removed) |

Not referenced in: `config/description-overrides.ts`, `config/content-redirects.json`, `components`, `app`, `lib`, `middleware.ts`, `content/gsc-keywords`, any other registered source markdown. Old-format `"/asset-tokenization-multi-tranche-architecture/"`: only the two entries' own `url:` lines (2272, 2982); no other `internalLinks` use it. `data/md-services.js` ~580–600 holds a copy of the legacy text (not imported by `app` or `lib`; note only).

## 4. Keyword ownership

| Keyword | Owner |
|---|---|
| multi-tranche tokenization; tokenized tranches; tranche tokenization smart contract; waterfall distribution smart contract; senior / mezzanine / junior tranche tokens; tokenized structured credit (architecture) | **This URL** |
| asset tokenization platform (development); asset tokenization company | `/services/asset-tokenization-platform` |
| real estate tokenization platform; property tokenization platform | `/services/real-estate-tokenization-platform` |
| private credit tokenization | `/services/private-credit-tokenization` (pending its own audit) |
| REIT tokenization | `/services/blockchain-reit-tokenization` |
| asset tokenization cost | `/cost/asset-tokenization-cost` |

## 5. What a full package should target (do not draft yet)

- **H1 / title:** drop "Real Estate Fund" from the H1 so it matches the override; for example "Multi-Tranche Tokenization: Waterfall Smart Contract Architecture". Meta description built on "multi-tranche tokenization" and "waterfall".
- **Sections the rewrite needs:**
  1. What a tranche is and why issuers split risk (payment priority, not promised returns). No return ranges unless sourced and dated.
  2. Waterfall mechanics: sequential vs pro-rata pay, interest before principal, arrears carry-forward, loss allocation bottom-up, triggers (coverage tests, default, acceleration) that switch the waterfall.
  3. On-chain vs off-chain split, consistent with the pillar: waterfall calculated by the administrator or servicer off-chain, verified and paid by a distribution contract; what each choice means for audit and disputes.
  4. Token design: one token with partitions (ERC-1400-style, never finalised) vs one ERC-3643 token per tranche; per-tranche eligibility rules; ERC-7540 for asynchronous subscriptions and redemptions.
  5. Live examples of tokenized tranching in private credit (for example Centrifuge's senior/junior pool design), each with a dated source, and what the example shows; no client names.
  6. Failure modes: shortfall without arrears, double principal payment, oracle or servicer data errors, admin-key compromise.
  7. A corrected, compiled and tested illustrative contract, clearly labelled "illustrative, not audited", or prose plus pseudocode only.
  8. Securities framing without legal conclusions: every tranche interest is a security; exemption and disclosure choices sit with counsel; the software enforces transfer rules it is configured with (never "compliant" as a software property).
  9. How ClickMasters runs a tranche build, approved claims only: since 2022, 1,000+ projects, US as primary market, one project lead, the client owns code, keys and accounts, an independent audit before launch, four ways to work. No prices on the page; link `/cost/asset-tokenization-cost`.
- **Links out:** pillar (once), real estate platform, legal structure process page, cost page, private credit page after its audit.
- **Sources to check and cite (not fetched for this package; verify each before use):** EIP-3643 (https://eips.ethereum.org/EIPS/eip-3643), EIP-7540 (https://eips.ethereum.org/EIPS/eip-7540), the ERC-1400 status already sourced in `content/asset-tokenization-platform-seo/` file 04/06, Centrifuge documentation (https://docs.centrifuge.io/), SEC Rule 506 (17 CFR 230.506, https://www.law.cornell.edu/cfr/text/17/230.506) and, only if registered ABS are discussed, Regulation AB (17 CFR 229.1100 onward).
