# 05 — Cannibalization Audit

**Checked:** 8 December 2026 by repo grep (no live crawl) over `app`, `components`, `lib`, `data` (excluding generated `data/content-pages/*.json`), `config`, `content/gsc-keywords` and every `source:` markdown file in `scripts/content-pages/pages.mjs`, for `/services/blockchain-development-retail` followed by `"`, `'`, `)`, `#`, `?` or line end. Compared against `content/blockchain-development-retail-seo/11-page-content.md`.

## 1. Decision: not distinct. 301 to the retail industry page

1. **Same slug, topic and intent.** Industry H1 "Blockchain Development for Retail: Authentication, Loyalty, Payments"; legacy H1 "Blockchain for Retail — Loyalty, Authentication, and Payments". Same three pillars in a different order.
2. **Content overlap is total** except one line on sustainability certifications (file 01 coverage table). Both legacy FAQs are asked, almost word for word, on the industry page.
3. **Legacy-only content is unsourced "documented" figures** (340%, 78%, 31%, ~35%, 0.5% vs 2.9%) and absolute claims ("zero chargeback fraud", "a counterfeit cannot have a matching record") that the industry page explicitly corrects.
4. **Inbound equity is internal and small**: one self-link from the industry page, a title override, the generated listing and related cards.

**Decision:** 301 `/services/blockchain-development-retail` → `/industries/blockchain-development-retail`.

## 2. Related pages

| Page | Overlap | Resolution |
|---|---|---|
| `/industries/blockchain-development-retail` (registered; nav "Retail"; homepage audience card) | Total | **Redirect target.** Links to this URL from "Related Services for Retail Teams" (§3 row 1) |
| `/services/crypto-payment-gateway-development` (registered) | Low–medium: checkout | Keep; industry page links it. Its planning file 05 (~23, ~40, ~51) mentions this URL |
| `/industries/blockchain-for-small-business` | Low: small retailers starting with payments | Keep |
| `/industries/blockchain-development-supply-chain` | Low: multi-tier traceability | Keep |
| `/howto/how-to-build-blockchain-loyalty-program` | Low: how-to intent | Keep |

## 3. Inbound links to `/services/blockchain-development-retail`

| # | Source | Line | Anchor / form | Replacement |
|---|---|---|---|---|
| 1 | `content/blockchain-development-retail-seo/11-page-content.md` (industry page itself) | ~250 | "Retail blockchain services overview" | Self-link after redirect: **remove the item**; rebuild |
| 2 | `data/industries.js` (legacy retail entry, same bullet) | ~5433 | "Retail blockchain services overview" | **Remove the item** |
| 3 | `data/content-pages/blockchain-development-retail.json` | generated | same bullet | Rebuild |
| 4 | `config/title-overrides-2026.ts` | ~471 | key `"/services/blockchain-development-retail"` | **Remove the override** (dead once redirected) |
| 5 | `/services` listing and paginated pages | generated from `data/services.ts` | — | Disappears when the entry is retired |
| 6 | Related-card blocks | `lib/related-links.ts` over `data/services.ts` | card | Disappears when the entry is retired |

No old-format `/blockchain-development-retail/` links in `data/services.ts` or `data/industries.js`. Not referenced in `config/description-overrides.ts`, nav, footer, `content/gsc-keywords` or other registered source markdown.

Planning docs only (note, no action required): `content/blockchain-development-retail-seo/01` ~88, `03` ~70, `05` ~9, ~27, ~34, `08` ~274, `09` ~69, ~77, `10` ~94, `README` ~15, ~57, ~82; `content/crypto-payment-gateway-development-seo/05` ~23, ~40, ~51; `md/BLOCKCHAIN_SEO_FIX_REPORT.md` ~747.

## 4. Keyword ownership

| Keyword | Owner |
|---|---|
| blockchain development for retail; blockchain for retail; retail blockchain solutions/services; blockchain product authentication (retail); blockchain loyalty program (commercial); accept crypto in store | `/industries/blockchain-development-retail` |
| crypto payment gateway development | `/services/crypto-payment-gateway-development` |
| `/services/blockchain-development-retail` | **None — redirect** |

## 5. Content gaps

**One optional gap.** The legacy page lists "farm-to-shelf traceability for sustainability claims" and "organic, fair-trade, and cruelty-free certification". The industry page's supplier traceability H3 is about recalls, and its "Consumer protection and authenticity claims" H3 covers authenticity claims only. Suggested addition, appended to that H3 (`content/blockchain-development-retail-seo/11-page-content.md` ~163–165, "Consumer protection and authenticity claims"):

> The same applies to sustainability and sourcing claims. Environmental claims such as "recyclable" or "sustainably made" are judged against the FTC's Green Guides, and "organic" on food and farm products is governed by the USDA National Organic Program. A ledger can hold the supplier certificates and lot records behind a claim and let a customer check them; it does not make the claim true, and the certificate must still come from the certifier.

Sources (not fetched for this package; **verify before publishing**): FTC Green Guides, 16 CFR Part 260 (https://www.ecfr.gov/current/title-16/chapter-I/subchapter-B/part-260; FTC page https://www.ftc.gov/news-events/topics/truth-advertising/green-guides); USDA AMS National Organic Program (https://www.ams.usda.gov/about-ams/programs-offices/national-organic-program). Do not add "fair-trade" or "cruelty-free" rules: those are private certification schemes, not US regulations.

Nothing else is worth merging: every figure is unsourced and the absolute claims are already corrected on the industry page.

## 6. Issues on the industry page (not actioned)

`11-page-content.md`: "Mutual NDA before the first call [CONFIRM]" (~21; bullet still renders); CTA "with a mutual NDA signed before the call" (~307); "You receive a fixed-scope proposal" (~311). Suggested: drop the NDA bullet and clause; "You receive a written scope and estimate, or a written recommendation not to build". Method intro still carries a `[CONFIRM: method name, outputs and week ranges]` marker (~193, stripped on build).
