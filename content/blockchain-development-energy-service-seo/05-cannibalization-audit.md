# 05 — Cannibalization Audit

**Checked:** 8 December 2026 by repo grep (`app`, `components`, `lib`, `data`, `config`, `content/gsc-keywords`, and every `source:` markdown file registered in `scripts/content-pages/pages.mjs`) for `/services/blockchain-development-energy` followed by `"`, `'`, `)`, `#`, `?` or line end; plus the old URL format `/blockchain-development-energy/`. No live crawl.

## 1. Decision: not distinct. 301 to the energy industry page

1. **Same slug, same topic, same head terms**: blockchain for energy, energy blockchain, REC tokenization, carbon credit tokenization, peer-to-peer energy trading. Legacy H1 "Blockchain for Energy — RECs, Carbon Credits, and Grid Management" vs industry H1 "Blockchain Development for Energy: RECs, Carbon Credits, P2P Trading".
2. **Total content overlap**: all four legacy groups and both FAQs have sourced equivalents on the industry page (file 01).
3. **The legacy page is wrong on core points**: double counting, Verra bridging, on-chain retirement, "NERC-certified issuer" (file 01). Keeping it live risks contradicting the industry page.
4. **The industry page already treats it as a variant**: its Related Services list links it as "REC, carbon and grid modules as a service engagement" (§4 row 1).

**Decision:** 301 `/services/blockchain-development-energy` → `/industries/blockchain-development-energy`.

**Note (out of scope, not decided here):** `/services/blockchain-energy-solutions` ("Blockchain development for energy companies", `data/services.ts` defines it twice, ~3289 and ~4604) is a second energy service page linked from the industry page's Related Services (~271). It may also be a twin; check in its own turn.

## 2. Keyword overlap

| Keyword | Legacy page | Industry page | Owner after redirect |
|---|---|---|---|
| blockchain for energy / energy blockchain development | Title, H1 | H1, title | Industry page |
| REC tokenization / renewable energy certificates blockchain | H3 + FAQ | H3, step-by-step, FAQ | Industry page |
| carbon credit tokenization | H3 | H3 + 2 FAQs | Industry page (commodity depth: `/services/commodity-tokenization`) |
| peer-to-peer energy trading blockchain | H3 + FAQ | H3 + FAQ | Industry page |
| grid management / DER blockchain | H3 | DER H3 + Order 2222 FAQ | Industry page |

## 3. Content gaps

**None.** The industry page covers every legacy topic with sources and corrects the legacy errors. Nothing to merge.

## 4. Inbound links to `/services/blockchain-development-energy`

| # | Where | Line | Action |
|---|---|---|---|
| 1 | `content/blockchain-development-energy-seo/11-page-content.md` (source of `/industries/blockchain-development-energy`) | ~270: "- [Blockchain for energy service](/services/blockchain-development-energy): REC, carbon and grid modules as a service engagement." | Self-link after the redirect: **remove the item**; rebuild |
| 2 | `data/industries.js` (legacy energy entry) | ~4031: same bullet | **Remove the item** |
| 3 | `config/title-overrides-2026.ts` | ~461–462: `"/services/blockchain-development-energy": "Energy Blockchain: RECs & Carbon Credits \| Clickmasters"` | Remove the override entry |
| 4 | `data/services.ts` | ~10023: old-format `"/blockchain-development-energy/"` in the `internalLinks` of the `/commodity-tokenization/` entry (not rendered) | Optional tidy: change to `/industries/blockchain-development-energy` |
| 5 | `data/content-pages/blockchain-development-energy.json` | generated | Rebuild from row 1 |
| 6 | `/services` listing pages and related-card blocks | generated from `data/services.ts` | Disappear when the entry is retired |

No nav, footer, `content/gsc-keywords` or other content-page links.

**Planning docs only (not rendered):** `content/blockchain-development-energy-seo/01` ~66, ~118, `05` ~9, ~25, ~35, `08` ~296, `09` ~75, ~91, `10` ~93, `README` ~28, ~59, ~84; `content/blockchain-solutions-hub-seo/01` ~90, `04` ~53, `10` ~65; `md/BLOCKCHAIN_SEO_FIX_REPORT.md` ~742.

## 5. Issues on the industry page (not actioned)

`content/blockchain-development-energy-seo/11-page-content.md`: NDA trust bullet (~21), "We give a fixed-scope proposal after discovery" (~220), comparison row "Published starting ranges and a fixed-scope proposal" (~263), CTA NDA clause (~333), CTA step "fixed-scope proposal" (~337). Suggested: drop the NDA bullet and clause; replace "fixed-scope proposal" with "written scope and estimate". Cost figures are labelled "starting points, not quotes".
