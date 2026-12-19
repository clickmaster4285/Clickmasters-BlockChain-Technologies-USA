# 05: Internal Linking Strategy

Every URL below was checked live on 17 December 2026 and returned HTTP 200.

## Service pages (verified)

| Service | Verified URL | Note |
|---|---|---|
| NFT development | /services/nft-development-company | Content page; headings include NFT smart contracts, minting, marketplace, metadata and storage |
| Smart contract development | /services/smart-contract-development | Content page |
| NFT marketplace development | **/services/nft-marketplace-smart-contract** | The suggested /services/nft-marketplace-development returns a 301 to this URL. Page title: "NFT Marketplace Smart Contract". It already describes `royaltyInfo` as a signal that depends on marketplaces honouring it, consistent with this article |

## Links placed in the article

| Destination | Anchor | Placement | Why |
|---|---|---|---|
| /services/smart-contract-development | "smart contract development" | End of "Can NFT Smart Contracts Protect Copyright?" | The section has just explained minting, transfers, royalties and licence references |
| /comparison/ipfs-vs-arweave-vs-on-chain-nft | "comparison of IPFS, Arweave and on-chain NFT storage" | Marketplace disclosures, storage bullet | Explains why storage affects how long content lasts |
| /services/nft-marketplace-smart-contract | "NFT marketplace development" | End of the marketplace section | Listing, settlement and royalty logic |
| /blogs/nft-marketplace-architecture | "marketplace architecture guide" | Same paragraph | Deeper technical context |
| /services/nft-development-company | "NFT development" | "How Businesses Should Build…", point 1 | Token, metadata, storage and rights decisions |
| /comparison/erc20-vs-erc721-vs-erc1155 | "ERC-20 vs ERC-721 vs ERC-1155 comparison" | Same point | Standards choice |
| /tools/nft-launch-checklist | "NFT launch checklist" | End of the business section | Next step for teams launching |
| /process/nft-royalty-mechanics | "how royalties work technically" | Same paragraph | Royalty depth without repeating it here |
| /contact | "Book a free strategy call" | Conclusion | CTA (free call is owner-confirmed) |

Each destination is linked once. Each service is linked once, in context. No exact-match commercial anchor is repeated.

## Considered and not linked

| URL | Reason |
|---|---|
| /comparison/nft-vs-traditional-ownership | Its featured answer lists "on-chain royalties" as something NFTs enable, which conflicts with ERC-2981. Link it after that is corrected (owner decision) |
| /services/nft-royalty-enforcement-architecture | Overlaps /process/nft-royalty-mechanics; one royalty link is enough |
| /services/nft-art-platform-development | Relevant to creators; could be added if the article targets artist platforms more strongly |
| /faqs/nft-development-faq, /howto/how-to-launch-nft-collection, /cost/nft-development-cost | Useful but off the copyright topic |

## Recommended links into the article, once published

- /services/nft-development-company: from the NFT metadata and storage section ("who holds the rights to the content you mint").
- /services/nft-marketplace-smart-contract: from its royalty section ("what buyers should see before purchase").
- /comparison/nft-vs-traditional-ownership: from its IP paragraph, after the royalty wording is corrected.

These are recommendations only. No existing page was edited.
