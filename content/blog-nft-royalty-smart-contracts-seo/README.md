# Blog package: NFT Royalty Smart Contracts

- URL: /blogs/nft-royalty-smart-contracts
- H1: NFT Royalty Smart Contracts: ERC-2981, ERC-721C and Royalty Settlement Design
- Meta title: NFT Royalty Smart Contracts and Settlement (rendered with " | ClickMasters", 532px)
- Meta description: How NFT royalty smart contracts work: ERC-2981 signals, ERC-721C transfer rules, atomic payment splits, offers, bundles, gifts and royalty reporting. (149 chars)
- Primary keyword: NFT royalty smart contracts. Secondary: ERC-2981 royalty implementation, ERC-721C royalty enforcement, enforceable NFT royalties, NFT secondary sale royalties, NFT creator royalty distribution, NFT marketplace payment splitting, cross-marketplace NFT royalties.
- Published: 2026-12-21. Category: Guides. Not committed, not deployed.

## Files

- 00-research-report.md: keywords (no volume data), competitors, site audit, angle
- 06-fact-check-and-evidence.md: every quote and figure with its source
- 10-images.md: image list
- 11-page-content.md: the article (source for data/content-pages/blog-nft-royalty-smart-contracts.json)

## Site changes

- scripts/content-pages/pages.mjs: entry blog-nft-royalty-smart-contracts
- data/content-pages/blog-nft-royalty-smart-contracts.json (built), index.ts require, paths.json
- data/blogs.ts: blog entry (services: royalty enforcement, marketplace contract, game asset royalties)
- scripts/content-images/pages/blog-nft-royalty-smart-contracts.mjs and public/images/blogs/nft-royalty-smart-contracts/
- md/BlogUrls.md: URL appended
- Back-links (one related-reading line each, no copy rewrites):
  - data/services.ts: relatedGuides on nft-marketplace-smart-contract and nft-royalty-enforcement-architecture
  - Related list of content/nft-game-asset-royalties-seo/11-page-content.md (and its JSON)

## Owner decisions

1. Keyword volumes, difficulty and CPC were not measured: Ubersuggest needs sign-in in claude.ai connector settings.
2. The brief's proposed title ("NFT Royalty Enforcement Architecture: …") matches the /services/nft-royalty-enforcement-architecture head term, so the blog targets "NFT royalty smart contracts" and the settlement angle instead.
3. Fixed 21 Dec 2026, after the owner said "fix all":
   - **/services/nft-royalty-enforcement-architecture** (data/services.ts):
     - Reworded "Most secondary marketplaces now ignore it" and the "Enforceability: 0%" / "100%" comments. The closed-market sample now notes that a price paid off-chain still avoids most of the royalty.
     - Corrected the Operator Filter history: OpenSea retired it in August 2023, and creator fees became optional for new OpenSea collections from 31 Aug 2023. Removed the wrapper-contract claim.
     - Replaced the unverified "Zora, Sound.xyz, Foundation" venue list with check-before-launch guidance. The site's own media and listicle pages already say Sound.xyz moved or is in maintenance mode.
     - Fixed both Solidity samples. Both now compile with solc 0.8.28 and OpenZeppelin 5.6.1:
       - The ERC-2981 sample had no constructor and no supportsInterface override.
       - The closed-market sample let anyone force-buy an approved token at any price, its NFT had no royaltyInfo function, and it had no royalty cap. It now uses seller listings, a 10% cap, a reentrancy guard and call-based payments.
       - Ganache test passed: direct transfers, unlisted purchases and underpaid purchases are blocked, and a 2 ETH sale pays 0.15 ETH royalty and 1.85 ETH to the seller.
     - The FAQ's address(0) advice contradicted the immutable variable. It now describes a settable switch protected by a multisig and a timelock.
   - **/process/nft-royalty-mechanics** (data/process.js):
     - Removed the unsourced "90–95% of secondary trading volume" figure and the "liquidity drops above 10%" claim.
     - Replaced the operator-filter-era policy description with the current position: OpenSea enforces only for ERC-721C/1155C collections with a supported validator.
     - Corrected the Blur/OpenSea history.
   - **Not changed:** data/md-services.js still holds an old copy of the enforcement text, but nothing renders it (only a comment in data/index.ts mentions it).
4. Back-links were added as single related-reading entries, following the owner's standing preference. Remove them if this brief's "do not rewrite service pages" was meant to include them.
