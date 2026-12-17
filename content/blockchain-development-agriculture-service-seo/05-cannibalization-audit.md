# 05 — Cannibalization Audit

**Checked:** 8 December 2026 by repo grep (no live crawl) of `app`, `components`, `lib`, `data` (excluding generated `data/content-pages/*.json`), `config`, `content/gsc-keywords` and every `source:` markdown file registered in `scripts/content-pages/pages.mjs`, for `/services/blockchain-development-agriculture` followed by `"`, `'`, `)`, `#`, `?` or line end; plus a grep for the old URL format `/blockchain-development-agriculture/`.

## 1. Decision: not distinct. 301 to the agriculture industry page

1. **Same slug, same topic, same queries.** `/services/blockchain-development-agriculture` and `/industries/blockchain-development-agriculture` both target "blockchain for agriculture" / "agriculture blockchain development". The industry page's own package (`content/blockchain-development-agriculture-seo/05-cannibalization-audit.md`) already assigns the head terms to the industry page.
2. **Total content overlap.** The industry page states that it expands the three uses the legacy page described (traceability, parametric insurance, commodity trading) "with corrections" and covers every legacy H3 and both FAQs (file 01 coverage table).
3. **The legacy page adds only problems:** unsourced figures ("3 seconds", "10 days → minutes", "hours vs 60–90 days", "30–60 day payment cycle"), "compliant" as a property ("FSMA compliance", "USDA-compliant"), and an absolute claim ("no fraud, zero processing cost").
4. **Narrower intents are owned elsewhere:** regenerative / soil carbon by `/services/blockchain-regenerative-agriculture`; FSMA 204 at food brands by `/services/blockchain-development-food-safety`; multi-tier traceability by `/industries/blockchain-development-supply-chain`; commodity tokens by `/services/commodity-tokenization`; insurer side by `/industries/blockchain-development-insurance`.
5. **Inbound equity is small and internal:** one self-link from the industry page's related list, the generated `/services` listing and related cards, and three unrendered old-format `internalLinks` (§3).

**Decision:** 301 `/services/blockchain-development-agriculture` → `/industries/blockchain-development-agriculture`.

## 2. Keyword overlap

| Keyword | Owner after redirect |
|---|---|
| blockchain for agriculture; blockchain development for agriculture; agriculture blockchain development company / services; farm-to-table traceability blockchain; parametric crop insurance blockchain; agricultural commodity blockchain | `/industries/blockchain-development-agriculture` |
| regenerative agriculture blockchain, soil carbon | `/services/blockchain-regenerative-agriculture` |
| FSMA 204 blockchain (food brand depth) | `/services/blockchain-development-food-safety` |
| multi-tier supply chain traceability | `/industries/blockchain-development-supply-chain` |
| `/services/blockchain-development-agriculture` | **None — redirect** |

## 3. Inbound links to `/services/blockchain-development-agriculture`

| # | File:line | What | Replacement |
|---|---|---|---|
| 1 | `content/blockchain-development-agriculture-seo/11-page-content.md:261` | Related-services bullet "[Agriculture blockchain services overview](/services/blockchain-development-agriculture) for a short summary of the same services." on the industry page itself | Self-link after the redirect: **remove the item**, then rebuild (`node scripts/content-pages/build.mjs`) |
| 2 | `data/industries.js:6123` | Same bullet in the legacy industries entry | **Remove the item** |
| 3 | `data/content-pages/blockchain-development-agriculture.json` | Generated from row 1 | Regenerates on rebuild; do not hand-edit |
| 4 | `/services`, `/services/page/N` listing | Generated from `data/services.ts` | Disappears when the entry is retired |
| 5 | Related-card blocks (`components/RelatedLinks.tsx` via `lib/related-links.ts`, keyword match on "agriculture") | Generated from `data/services.ts` | Disappears when the entry is retired |
| 6 | `data/services.ts:5346` (`blockchain-regenerative-agriculture`), `:5861` (`blockchain-development-company-fort-collins`), `:7421` (`blockchain-development-company-brownsville`) | Unrendered `internalLinks`, old format `/blockchain-development-agriculture/` | Optional tidy: `/industries/blockchain-development-agriculture` |

No hits in `components/landing/nav-config.ts`, `components/landing/Audience.tsx`, footer, `config/title-overrides-2026.ts`, `config/description-overrides.ts`, other `config/*`, `content/gsc-keywords`, or any other registered content source.

**Planning docs only (not rendered, note only):** `content/blockchain-development-agriculture-seo/01-page-audit.md:100`, `03-keyword-research.md:60`, `05-cannibalization-audit.md:9`, `:35`, `08-recommended-page-draft.md:285`, `09-on-page-seo-and-internal-links.md:71`, `10-quality-review.md:93`, `README.md:15`, `:57`, `:82`; `content/blockchain-development-supply-chain-service-seo/05-cannibalization-audit.md` (lists it as a candidate twin).

## 4. Content gaps

**None.** Every accurate legacy topic is covered on the industry page with sources. Not worth merging: consumer QR verification (no sourced value; the supply chain page's anti-counterfeiting and fit sections handle it), the regional line ("Central Valley, Midwest"; implies a track record that is not on the site), and every figure.

## 5. Issues on the industry page (not actioned)

`content/blockchain-development-agriculture-seo/11-page-content.md`: trust bullet "Mutual NDA before the first call [CONFIRM]" (~21; marker stripped, bullet renders); CTA "with a mutual NDA signed before the call" (~318); CTA step "You receive a fixed-scope proposal, or a written recommendation not to build" (~322). Suggested: drop the bullet and clause; "You receive a written scope and estimate, or a written recommendation not to build."
