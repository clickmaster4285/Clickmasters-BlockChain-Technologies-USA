# 05 — Cannibalization Audit

**Checked:** 3 December 2026 against the live sitemap list (541 paths) and the live HTML of the pages below.

## 1. Related pages

| Page | Live title | Intent | Overlap with this page |
|---|---|---|---|
| `/services/blockchain-development-media` | Blockchain for Media: Royalties & IP \| Clickmasters | Service summary for media | **High: duplicate.** Same four uses (royalty automation, NFT drops, IP rights, direct fan monetization), the sampling FAQ word for word, and the unsourced "hours vs 6–18 months" figure |
| `/comparison/blockchain-media-entertainment` | Blockchain for Media Rights & Royalties \| Clickmasters | Music royalty distribution, film IP tokenization | **Medium–high:** same topics; its meta description leads with unsourced market sizes ("$30B+", "$100B+") |
| `/services/nft-development-company` | NFT Development Company \| Clickmasters | NFT contracts, minting, marketplaces, ticket and loyalty NFTs | Medium: owns generic NFT build intent; this page covers fan access and tickets only as media use cases |
| `/process/nft-royalty-mechanics` | NFT Royalty Mechanics \| Clickmasters | EIP-2981, enforcement models | Medium: NFT resale royalties (not music royalties). Linked, not repeated |
| `/services/nft-royalty-enforcement-architecture` | NFT Royalty Enforcement Architecture \| Clickmasters | ERC-2981, operator filter, closed marketplaces | Low–medium: technical owner of resale-royalty enforcement |
| `/case-studies/case-study-nft-ticketing-music-festival` | NFT Ticketing for a Music Festival \| Clickmasters | Illustrative case study | Low; labelled "Illustrative case study" on the page. Linked with "illustrative" in the anchor |
| `/industries/blockchain-development-gaming` | Blockchain Development for Gaming \| Clickmasters | In-game assets, GameFi | Low: digital collectibles in games |
| `/news/nft-enterprise-applications-faq` | NFT Enterprise Applications FAQ \| Clickmasters | Enterprise NFT questions | Low |
| `/cost/nft-development-cost` | (cost guide) | NFT build costs | Low: linked from the cost section |

## 2. Keyword-to-page ownership

| Keyword / topic | Owner | This page's role |
|---|---|---|
| blockchain development for media (and entertainment) | **This page** | Own |
| blockchain for media (service phrasing) | This page, after the service page is retitled or consolidated | Own; the service page should target "media blockchain development services" or be redirected |
| blockchain music royalties, royalty distribution and splits | **This page** | Own (rights data, MLC/PRO context, payout splits) |
| blockchain media rights comparison | Comparison page | Link; the comparison page should be refocused on a real comparison (file 09 §6) |
| content provenance / C2PA content credentials | **This page** | Own (no other page covers it) |
| NFT ticketing for events | This page for media buyers; NFT service page for build detail | Short use case + links to the NFT service page and the illustrative case study |
| NFT resale royalties (EIP-2981) | NFT royalty mechanics page | Link only |
| generic NFT development | NFT development company page | Link only |

## 3. The duplicate `/services/blockchain-development-media`

- Same intent and use cases; its "Can blockchain solve music sampling disputes?" FAQ is copied from the old industry entry, including the claim that a smart contract removes the need for a sampling licence negotiation.
- Its overview carries the unsourced "streaming royalties distributed in hours vs 6–18 months".
- **Recommendation (not actioned; outside this task):** (a) retitle toward service intent ("Media Blockchain Development Services") and replace its FAQs, or (b) 301 it to this page after checking Search Console for which URL earns impressions for "blockchain for media". Either way, remove the sampling claim. This page links to it once ("short summary of the same services") so the relationship is explicit.

## 4. The comparison page `/comparison/blockchain-media-entertainment`

It covers music royalty distribution and film IP tokenization with unsourced market sizes, and its title ("Blockchain for Media Rights & Royalties") competes directly with this page. Recommendation (not actioned): refocus it on a true comparison (for example "on-chain royalty splits vs. traditional royalty accounting" or "public vs. permissioned ledgers for rights data"), remove the unsourced figures and link to this page as the owner of the industry intent.

## 5. Other actions suggested

- Add inbound links from the service, comparison, NFT service and NFT royalty mechanics pages (file 09 §6).
- No new pages recommended.
