# 05 — Cannibalization Audit

**Checked:** 3 December 2026, live site (all pages below returned HTTP 200 and were fetched).

## 1. Related pages

| Page | Title / H1 | Target intent | Overlap with this page |
|---|---|---|---|
| `/services/gamefi-development-company` | "GameFi Development \| Clickmasters" / "GameFi Development" — "Play-to-Earn Tokenomics, NFT Items, and Player Economies" | Service: build a GameFi game | **High.** Same topics (tokenomics, NFT items, player economies, chain FAQ). Its FAQ calls the +34% / -91% example "Our documented case study" |
| `/services/sustainable-play-to-earn-design` | "P2E 2.0 — Sustainable Play-to-Earn Design Without Token Death Spirals" | Service: P2E economy design | Medium (P2E design) |
| `/services/blockchain-gaming-economy-design` | "Blockchain Gaming Economy Design" | Service: acquisition-to-retention economy design | Medium (economy) |
| `/services/gamefi-smart-contract-suite` | "GameFi Smart Contract Suite" | Service: contracts (token, NFT, staking, tournament, crafting) | Low–medium |
| `/services/nft-game-asset-royalties` | "NFT Royalties for Game Assets" | Service: royalties in Unity/Unreal | Low (royalties) |
| `/services/nft-development-company` | "NFT Development Company" | Service: NFT contracts and marketplaces across industries | Low |
| `/cost/gamefi-development-cost` | "GameFi Development Cost" | Cost investigation | Medium (cost); owns cost keywords. Contains a case study (180,000 → 340,000 MAU, $152,000 cost) **without** an illustrative label |
| `/case-studies/case-study-gamefi-tokenomics-bear-market` | "GameFi Tokenomics" | Case study | Medium. **Labelled "Illustrative case study … not verified client results"**; different numbers (50,000 → 61,200 MAU, $187,000) |
| `/comparison/gamefi-vs-traditional-gaming` | "GameFi vs Traditional Gaming — Economic Model Comparison" | Comparison | Low |
| `/faqs/gamefi-development-faq` | "GameFi FAQ — How Blockchain Games Work and What They Cost to Build" | FAQ hub | Low–medium (chain, death spiral questions) |
| `/services/hire-gamefi-developer` and `/hire/hire-gamefi-developer` | "Hire GameFi Developer" | Hiring | Low. Note: two URLs with near-identical intent |
| `/technologies/immutable-x-development` | "Immutable X Development" — "Zero-Gas NFT Gaming…" | Technology | Low overlap, but **content is outdated**: presents Immutable X as live and "our recommended chain" although it was sunset on 11 Feb 2026 |
| `/industries/blockchain-development-media` | "Blockchain Development for Media and Entertainment" | Industry: rights, royalties, fans | Low (entertainment adjacency) |
| `/locations/blockchain-development-los-angeles`, `/locations/blockchain-development-las-vegas` | Location pages | Local | Low |

## 2. Keyword-to-page ownership

| Keyword / topic | Owner | This page's role |
|---|---|---|
| blockchain development for gaming; blockchain game development (industry level) | **This page** | Primary |
| GameFi development; GameFi development company | `/services/gamefi-development-company` | Link with "GameFi development" anchor |
| play-to-earn design; sustainable P2E | `/services/sustainable-play-to-earn-design` | Context section + link |
| gaming economy design; tokenomics for games (deep) | `/services/blockchain-gaming-economy-design` | Summary H2 + link |
| GameFi smart contracts | `/services/gamefi-smart-contract-suite` | Link |
| NFT royalties in games | `/services/nft-game-asset-royalties` | One paragraph + link |
| blockchain game development cost; GameFi cost | `/cost/gamefi-development-cost` | Summary table + link |
| GameFi FAQ (definitions, scholarships) | `/faqs/gamefi-development-faq` | Link; FAQ here focuses on buyer decisions |
| Store policy, US regulation for blockchain games | **This page** (no other page covers them) | Owns |
| Chain status for games 2026 | **This page** (industry summary); technology pages for depth | Owns summary |

## 3. Decisions per overlap

1. **GameFi service page.** Genuinely different intent (a service build vs an industry decision page), but the H1 subtitles are near-identical ("Play-to-Earn Tokenomics, NFT Items, and Player Economies" vs the old "NFT Assets, Play-to-Earn Mechanics, and Player-Owned Economies"). The new H1 ("NFT Assets and Player Economies") is shorter and the page now leads on fit, platforms and regulation. Recommend the service page owner: (a) remove "Our documented case study" wording or add the illustrative label; (b) update "Immutable X … zero gas" in its chain FAQ; (c) link to this page for store and regulatory questions. No consolidation needed.
2. **Cost page.** Keep as owner of cost keywords. This page gives starting ranges only and links. Recommend adding the illustrative label to its embedded case study and reconciling its numbers with the case study page (180,000/340,000 MAU vs 50,000/61,200).
3. **Case study page.** Correctly labelled illustrative. This page mentions it once, with the label, and does not use its numbers.
4. **Economy design and P2E pages.** This page summarises the economy method and links to both with descriptive anchors.
5. **Immutable X technology page.** Not a cannibalization issue, but it contradicts this page's chain table. Recommend updating to Immutable Chain / zkEVM and removing "recommended chain" and "zero gas" wording. This page does not link to it until fixed.
6. **Two hire pages.** Outside this page's scope; flag for a canonical decision.

## 4. What stays on this page vs what is linked

| Stays here | Linked out |
|---|---|
| Who blockchain gaming is for; fit and not-fit | Full GameFi build scope |
| What happened to play-to-earn; running vs closed games | Detailed P2E and economy design methods |
| Use cases with mechanism and limits | Contract suite details, royalties implementation |
| On-chain vs off-chain architecture | Storage comparison (IPFS vs Arweave) |
| Chain choice summary with 2026 status | Polygon, Avalanche, Arbitrum technology pages |
| Store policies and US regulation | — (no other page) |
| Cost starting ranges | Cost guide line items |
