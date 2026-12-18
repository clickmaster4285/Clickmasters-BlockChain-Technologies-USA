# 05 — Cannibalization Audit

**Checked:** 8 December 2026 by repo grep (`app`, `components`, `lib`, `data`, `config`, `content/gsc-keywords`, and every `source:` markdown file registered in `scripts/content-pages/pages.mjs`) for `/services/blockchain-development-media` followed by `"`, `'`, `)`, `#`, `?` or line end; plus the old URL format `/blockchain-development-media/` in `data/services.ts` and `data/industries.js`. No live crawl.

## 1. Decision: not distinct. 301 to the media industry page

**Evidence**

1. **Same slug, same topic, same queries.** The URLs share `blockchain-development-media`. The legacy H1 ("Blockchain for Media and Entertainment — Royalties, NFTs, and IP Management") and the industry H1 ("Blockchain Development for Media & Entertainment: Royalties and Rights") target the same head terms: blockchain for media, media and entertainment blockchain, music royalty blockchain.
2. **Total content overlap.** All four legacy groups (royalties, NFT drops, IP rights, fan monetization) and both FAQs have matching, sourced sections and FAQs on the industry page (file 01 coverage table).
3. **The legacy page is weaker and partly wrong.** Unsourced "hours vs 6–18 months", "on-chain copyright registration", "EIP-2981 royalty enforcement", no securities warning on catalogue tokens (file 01).
4. **The industry page already treats the legacy URL as a duplicate**: its Related Services list links it as "a short summary of the same services" (§3 row 1).
5. **Narrower intents have their own pages**: `/services/nft-development-company`, `/services/nft-royalty-enforcement-architecture`, `/services/asset-tokenization-platform`, `/comparison/blockchain-media-entertainment`, `/industries/blockchain-development-gaming`.

**Decision:** 301 `/services/blockchain-development-media` → `/industries/blockchain-development-media`.

## 2. Keyword overlap

| Keyword | Legacy page | Industry page | Owner after redirect |
|---|---|---|---|
| blockchain for media / media and entertainment blockchain | Title, H1 | H1, title, intro | Industry page |
| music royalty blockchain / royalty distribution smart contract | H3 + FAQ | H3, process section, FAQ | Industry page |
| blockchain IP rights / copyright on blockchain | H3 | H3s + FAQ | Industry page |
| NFT ticketing / fan passes | Bullets | H3s + FAQs | Industry page (build depth: `/services/nft-development-company`) |
| NFT royalty enforcement | Bullet | Link out | `/services/nft-royalty-enforcement-architecture` |

## 3. Content gaps

**None.** Every accurate point on the legacy page is already on the industry page with sources. The legacy figures, "on-chain copyright registration", "royalty enforcement" and "no intermediary margins" must not be merged.

## 4. Inbound links to `/services/blockchain-development-media`

| # | Where | Line | Action |
|---|---|---|---|
| 1 | `content/blockchain-development-media-seo/11-page-content.md` (source of `/industries/blockchain-development-media`) | ~255: "- [Media blockchain services overview](/services/blockchain-development-media) for a short summary of the same services." | Self-link after the redirect: **remove the item**, then rebuild (`node scripts/content-pages/build.mjs`) |
| 2 | `data/industries.js` (legacy industries entry for media) | ~7085: same bullet | **Remove the item** |
| 3 | `config/title-overrides-2026.ts` | ~465–466: `"/services/blockchain-development-media": "Blockchain for Media: Royalties & IP \| Clickmasters"` | Remove the override entry (URL no longer renders) |
| 4 | `data/content-pages/blockchain-development-media.json` | generated | Regenerates from row 1; do not hand-edit |
| 5 | `/services` listing pages and related-card blocks | generated from `data/services.ts` via the listing and `lib/related-links.ts` | Disappear when the `data/services.ts` entry is retired |

No old-format `/blockchain-development-media/` links in `data/services.ts` or `data/industries.js`. No nav, footer, `content/gsc-keywords` or other content-page links.

**Planning docs only (not rendered; note, no action required):** `content/blockchain-development-media-seo/01` ~101, `05` ~9, ~32, `08` ~279, `09` ~78, ~86, `10` ~91, `README` ~81; `content/blockchain-solutions-hub-seo/04` ~54, `10` ~67; `md/BLOCKCHAIN_SEO_FIX_REPORT.md` ~744.

## 5. Issues on the industry page (not actioned)

`content/blockchain-development-media-seo/11-page-content.md`: trust bullet "Mutual NDA before the first call [CONFIRM]" (~21), CTA "with a mutual NDA signed before the call" (~312), CTA step "You receive a fixed-scope proposal" (~316). Against the owner's rules; suggested: drop the bullet and clause; "You receive a written scope and estimate, or a written recommendation not to build". Cost table prices are labelled starting points.
