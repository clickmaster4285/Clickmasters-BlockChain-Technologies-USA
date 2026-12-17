# 05 — Cannibalization Audit

**Decision: distinct, keep the URL and write the full package. No redirect.** The page takes the game-specific angle (royalties on in-game items, the game's own market, creator and UGC shares, store rules, limits of outside marketplaces) and stays off the generic head term "NFT royalties".

Checked 9 December 2026: `data/industries.js`, `data/hire.js`, `data/comparisons.js`, `data/process.js`, `data/howtos.js`, `data/costs.ts`, `data/listicles.js`, `data/faqs.js`, `data/blockchain-services.ts`, `data/services.ts`, registered content pages in `scripts/content-pages/pages.mjs`, and `config/content-redirects.json` (no key for this slug or for any royalty URL). Also read the 03 and 05 files of `nft-art-platform-development-seo`, `sustainable-play-to-earn-design-seo`, `gamefi-development-company-seo` and `blockchain-development-gaming-seo`.

## Is there a twin?

| Candidate | Overlap | Verdict |
|---|---|---|
| `/services/nft-royalty-enforcement-architecture` (legacy `data/services.ts` ~line 8784, **not registered**) | Generic NFT royalty enforcement: ERC-2981 signal, Operator Filter ("deprecated"), closed marketplace, "when to use each" with one line on gaming NFTs | **Not a twin of this page.** It is generic (PFPs, 1/1 art, gaming as one row) and overlaps `/process/nft-royalty-mechanics` instead. Folding this page into it would send a game-specific URL with inbound game anchors to a legacy page with outdated content; folding it into this page would make this page generic. Recommendation for that slug (not applied; out of scope): 301 it to `/process/nft-royalty-mechanics`, or rewrite it as the "architecture" companion to that page. See 10 §6 |
| `/process/nft-royalty-mechanics` (legacy `data/process.js`) | Generic "how EIP-2981 works, why enforcement is fragile" | **Owns "NFT royalties" generically.** Linked from this page's key points and Related; this page does not use the head term without a game qualifier |
| `/services/nft-art-platform-development` (registered today) | Artist royalties: four levels of enforcement for art | Different audience (artists, galleries). Its 03 assigns "NFT artist royalties" to itself and generic mechanics to the process page. This page links to it from Related |
| `/services/sustainable-play-to-earn-design` (registered today) | Economy design; its 03 lists "NFT royalties for game assets" as owned by **this URL**; links here from Related | Not a twin. This page links back for economy modelling |
| `/services/gamefi-development-company` (registered) | Its fit-check table row "Marketplace and royalties" links here with the anchor "NFT royalties for game assets"; its 03 assigns that keyword here | Not a twin; the parent build page |
| `/industries/blockchain-development-gaming` (registered) | One paragraph on marketplaces and ERC-2981, linking here; store rules table | Industry overview. This page repeats only the store rules that bear on royalties and links to its store-rules anchor |
| `/services/gamefi-smart-contract-suite`, `/services/nft-marketplace-smart-contract` (legacy) | Contract code pages | Linked from Related / code section; this page's sketch is limited to royalty settlement |
| `/cost/gamefi-development-cost`, `/cost/nft-development-cost` | Costs incl. "in-game marketplace" and "NFT in-game asset system" rows | Source of the labelled starting points; "cost" not targeted beyond this page's own scope |
| `/hire/hire-gamefi-developer`, `/faqs/gamefi-development-faq`, `/comparison/gamefi-vs-traditional-gaming`, `/listicles/best-blockchain-for-nfts`, `/howto/how-to-launch-nft-collection` | Adjacent intents | No overlap on game item royalties |
| `data/blockchain-services.ts` `nft-marketplace-development` card | Generic marketplace card | Card only |

No `/industries/...` or `/hire/...` page targets game item royalties, so the 301 pattern does not apply to this slug.

## Keyword ownership

| Keyword | Owner |
|---|---|
| NFT royalties for game assets, in-game item royalties, game NFT marketplace royalties, UGC creator royalties in games, enforce royalties in a game marketplace, ERC-721C for game items | **This page** |
| NFT royalties (generic), ERC-2981 explained, generic royalty enforcement | `/process/nft-royalty-mechanics` |
| NFT artist royalties | `/services/nft-art-platform-development` |
| GameFi development company | `/services/gamefi-development-company` |
| blockchain gaming, store and US law in depth | `/industries/blockchain-development-gaming` |
| play-to-earn design | `/services/sustainable-play-to-earn-design` |

## Inbound links

Existing (exact anchors to `/services/nft-game-asset-royalties`): `/services/gamefi-development-company` (product table), `/industries/blockchain-development-gaming` (marketplaces paragraph), `/services/sustainable-play-to-earn-design` (Related), `/services` listing card. No change needed.

Recommended (not applied): `/process/nft-royalty-mechanics` could link "royalties on in-game items" here when that legacy page is rewritten.

## Duplicate entries

`data/services.ts` has one `nft-game-asset-royalties` entry; it is shadowed by the content page and not edited. Mirror text remains in `md/services/05_…md` and twice in `data/md-services.js` (not routed at this URL).
