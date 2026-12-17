# 05 — Cannibalization Audit

**Decision: distinct, keep the URL and write the full package. No redirect.**

Checked 9 December 2026: `data/industries.js`, `data/hire.js`, `data/comparisons.js`, `data/process.js`, `data/howtos.js`, `data/costs.ts`, `data/listicles.js`, `data/faqs.js`, `data/blockchain-services.ts`, `data/services.ts`, all registered content pages (`scripts/content-pages/pages.mjs`), and `config/content-redirects.json` (no entry for this slug).

## Is there a twin?

| Candidate | Overlap | Verdict |
|---|---|---|
| `/services/nft-development-company` (registered content page) | Generic NFT builds: contracts, minting, marketplaces, one "generative art pipelines" line. Its own package (`content/nft-development-company-seo/02` and `04`) explicitly leaves "NFT art platform" and "generative art" to **this** URL and links here | Not a twin. It owns "NFT development company" and generic "NFT marketplace development"; this page owns the art-sector angle. A 301 would also break the inbound link that page already has |
| `data/blockchain-services.ts` `nft-marketplace-development` (card) | Generic marketplace card on the services grid | Card only; generic marketplace intent belongs to the NFT company page |
| `/services/nft-marketplace-smart-contract` | Marketplace contract code (fixed price, auctions, EIP-2981) | Code page. This page links to it for listings and auctions and shows only a per-artwork record |
| `/services/nft-royalty-enforcement-architecture` (legacy) and `/process/nft-royalty-mechanics` | How royalties work and are enforced | This page covers royalties for artists (what a platform can promise, the US resale-right gap) and links to the process page for mechanics |
| `/cost/nft-development-cost` | Costs | Starting points copied and linked; "cost" is not targeted beyond "NFT art platform cost" |
| `/comparison/ipfs-vs-arweave-vs-on-chain-nft` | Storage comparison | This page has one storage table framed as "survives a platform closure" and links to the comparison |
| `/howto/how-to-launch-nft-collection`, `/listicles/best-blockchain-for-nfts`, `/faqs/nft-development-faq`, `/hire/hire-nft-developer` | Generic NFT intents | Linked from Related where useful; not targeted |
| `/industries/blockchain-development-media` | Music, film, rights; one line on artists' passes | Different sector; linked from the key-points box and Related |
| Art / gallery / museum pages anywhere | None found (`grep` for "gallery", "museum", "generative art", "art platform") | No twin |

## Keyword ownership

| Keyword | Owner |
|---|---|
| NFT art platform (development), NFT art marketplace for artists/galleries, curated NFT art, generative/on-chain art platform, NFT certificate for physical artwork, NFT artist royalties, NFT art provenance | **This page** |
| NFT development company / generic marketplace | NFT company page |
| Marketplace contract code | Marketplace contract page |
| NFT royalty mechanics | Royalty process page |
| NFT development cost | Cost page |
| IPFS vs Arweave | Comparison page |

## Inbound links

Existing: `/services/nft-development-company` links here from its minting/generative section ("NFT art platform development"), per its package. Plus the `/services` listing card.

Recommended (not applied): `/process/nft-royalty-mechanics` and `/comparison/ipfs-vs-arweave-vs-on-chain-nft` could link "NFT art platform" here. Owner to approve.

## Duplicate entries

`data/services.ts` has one `nft-art-platform-development` entry. It is shadowed by the content page once registered; the file is not edited.
