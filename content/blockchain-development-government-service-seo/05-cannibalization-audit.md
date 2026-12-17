# 05 — Cannibalization Audit

**Checked:** 8 December 2026 by repo grep (`app`, `components`, `lib`, `data`, `config`, `content/gsc-keywords`, and every `source:` markdown file registered in `scripts/content-pages/pages.mjs`) for `/services/blockchain-development-government` followed by `"`, `'`, `)`, `#`, `?` or line end; plus the old URL format `/blockchain-development-government/`. No live crawl.

## 1. Decision: not distinct. 301 to the government industry page

1. **Same slug, same topic, same head terms**: blockchain for government, government blockchain development, public sector blockchain. Legacy H1 "Blockchain for Government — Procurement, Land Records, and Benefits" vs industry H1 "Blockchain Development for Government: Records, Credentials, Audits".
2. **Total content overlap**: all four legacy groups and both FAQs are covered by sourced sections on the industry page (file 01).
3. **The legacy page carries claims the industry page deliberately rejects**: "FedRAMP-ready", "78% ... documented", "60 days → 4 hours", implied DHS SVIP/county pilot involvement.
4. **The industry page already treats it as a duplicate**: Related Services links it as "a short summary of the same services" (§4 row 1).

**Decision:** 301 `/services/blockchain-development-government` → `/industries/blockchain-development-government`.

**Note (out of scope):** `/services/blockchain-government-solutions` ("Government procurement blockchain", defined twice in `data/services.ts`, ~3133 and ~4448) is linked from the industry page (~252) for procurement audit trails. It is a narrower procurement page and not decided here.

## 2. Keyword overlap

| Keyword | Legacy page | Industry page | Owner after redirect |
|---|---|---|---|
| blockchain for government / government blockchain development | Title, H1 | H1, title | Industry page |
| government procurement blockchain | H3 | H3 + process + FAQ | Industry page (narrow: `/services/blockchain-government-solutions`) |
| land registry blockchain | H3 | H3 + FAQ | Industry page (deeds and closings: `/industries/blockchain-development-real-estate`) |
| benefits distribution blockchain | H3 | H3 + FAQ | Industry page |
| government verifiable credentials / mobile ID | H3 | H3s + FAQ | Industry page |
| FedRAMP blockchain | Tag | H3 + FAQ | Industry page |

## 3. Content gaps

**One optional, minor gap.** The legacy FAQ names Nevada; the industry page's "State laws on blockchain records" H3 (`content/blockchain-development-government-seo/11-page-content.md` ~182) lists Arizona, Vermont, Illinois and Tennessee but not Nevada. Suggested insertion after "...and Tennessee's 2018 amendments":

> Nevada's 2017 law (SB 398) also recognizes blockchain records and signatures as electronic records and bars local governments from taxing or requiring a licence for the use of a blockchain.

Source: Nevada Legislature, SB 398 (79th Session, 2017), https://www.leg.state.nv.us/Session/79th2017/Reports/history.cfm?ID=799 — **verify before publishing** (not fetched; confirm the bill page URL, the codified NRS sections in chapter 719 and the local-government provision). If unverified, skip it: the H3 already makes the point with four sourced states.

Nothing else to merge. The legacy figures, "FedRAMP-ready", pilot name-drops and the E-SIGN statement must not be merged.

## 4. Inbound links to `/services/blockchain-development-government`

| # | Where | Line | Action |
|---|---|---|---|
| 1 | `content/blockchain-development-government-seo/11-page-content.md` (source of `/industries/blockchain-development-government`) | ~258: "- [Government blockchain services overview](/services/blockchain-development-government) for a short summary of the same services." | Self-link after the redirect: **remove the item**; rebuild |
| 2 | `data/industries.js` (legacy government entry) | ~8060: same bullet | **Remove the item** |
| 3 | `data/content-pages/blockchain-development-government.json` | generated | Rebuild from row 1 |
| 4 | `/services` listing pages and related-card blocks | generated from `data/services.ts` | Disappear when the entry is retired |

No title override in `config/title-overrides-2026.ts`; no old-format links in `data/services.ts` or `data/industries.js`; no nav, footer, `content/gsc-keywords` or other content-page links.

**Planning docs only (not rendered):** `content/blockchain-development-government-seo/05` ~9, ~32, `08` ~278, `09` ~54, ~62, `10` ~88; `content/blockchain-solutions-hub-seo/01` ~91, `10` ~68.

## 5. Issues on the industry page (not actioned)

`content/blockchain-development-government-seo/11-page-content.md`: NDA trust bullet (~21), CTA NDA clause (~315), CTA step "You receive a fixed-scope proposal" (~319). Suggested: drop the NDA bullet and clause; "a written scope and estimate". Also open `[CONFIRM]` markers on two cost-table timelines (~215–216) and the "Where we are not the right choice" row (~246). Prices are labelled starting points.
