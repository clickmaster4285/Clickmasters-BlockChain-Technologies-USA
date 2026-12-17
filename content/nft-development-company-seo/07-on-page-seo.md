# 07 — On-Page SEO

## 1. Core metadata

| Element | Recommendation | Notes |
|---|---|---|
| **URL** | `https://clickmastersblockchaintechnologies.com/services/nft-development-company` | **Keep it as it is.** The slug already contains the exact primary keyword, and the page is indexed and internally linked. |
| **SEO title** (60 characters) | `NFT Development Company \| Custom NFT Services \| ClickMasters` | Primary keyword first, with "custom" and "services" as modifiers. |
| Alternative title | `NFT Development Company & Services \| ClickMasters` | A/B option for testing in Search Console after 8–12 weeks. |
| **Meta description** (151 characters) | `NFT development company building ERC-721/1155 contracts, minting sites, marketplaces and utility NFTs for tickets, loyalty and games. Book a free call.` | Covers the service range plus a CTA. No unverifiable claims. |
| **H1** | `NFT Development Company for Tokens That Do Something` | Starts with the exact phrase. The utility angle sets it apart from collectible-hype competitors. |
| **Canonical** | Self-referencing (already in place) | — |
| **Open Graph** | og:title = SEO title; og:description = meta; og:image = marketplace architecture or hero image, 1200×630 | Current OG tags reuse the old title. |
| **Breadcrumb** | Home › Services › NFT Development Company | Matches the existing schema. Make sure the visible breadcrumb uses the same label. |

**Current vs new:**
- The current title is "NFT Development — Minting Contracts, Marketplaces". It lacks "company" and "services", which almost every vendor result for the head term uses.
- The current meta description promises "royalty enforcement systems". That overstates what ERC-2981 does (see 03), so it has been replaced.

## 2. H1–H3 structure

```
H1 NFT Development Company for Tokens That Do Something
  H2 What Is NFT Development?
  H2 Our NFT Development Services
    H3 Custom NFT Product Development
    H3 NFT Smart Contract Development
    H3 NFT Minting Platform Development
    H3 NFT Collection and Generative Art Development
    H3 NFT Launchpad Development
    H3 NFT Marketplace Development
    H3 Utility NFTs: Tickets, Memberships and Loyalty
    H3 Enterprise NFT Solutions
    H3 NFT Gaming Assets
    H3 NFT Integration, Maintenance and Optimisation
  H2 NFT Smart Contract Development
    H3 Choosing the Right NFT Standard
    H3 What We Build Into NFT Contracts
    H3 Royalties: What Code Can and Can't Do
  H2 NFT Minting and Collection Development
  H2 NFT Marketplace Development
  H2 NFT Metadata and Storage
  H2 NFT User Experience: Built for People Who Don't Own Crypto Yet
  H2 Choosing a Blockchain for Your NFT Project
  H2 NFT Technology Stack
  H2 NFT Solutions Across Industries
  H2 NFT Security and Quality Assurance
  H2 Our NFT Development Process
  H2 Why Choose ClickMasters as Your NFT Development Company
  H2 NFT Development FAQs
    H3 × 16 questions
  H2 Ready to Build Your NFT Product?
```

**Duplicate heading text.** "NFT Smart Contract Development" and "NFT Marketplace Development" each appear twice: as a short H3 card under Services, and as a full H2. That's acceptable. The H3 cards link to the H2 anchors. If the CMS renders the services as cards, make the card titles non-heading elements (for example `<p class="card-title">`) so the heading outline stays clean.

## 3. Keyword placement

| Keyword | Placement in 06 | Count |
|---|---|---|
| NFT development company (primary) | Title, meta, H1, first sentence, "Why Choose" H2, first FAQ, final CTA | 6 in the body. Don't add more. |
| NFT development services | Hero copy, services H2 | 2–3 |
| custom NFT development | Hero copy, H3 | 2 |
| NFT smart contract development | H2 and H3 | 2 |
| NFT minting platform development | H3 | 1 |
| NFT launchpad development | H3 | 1 |
| enterprise NFT solutions | H3 | 1 |
| NFT marketplace development | H2 overview, linked down to /services/nft-marketplace-smart-contract | 2. **Not in the title** (cannibalisation guardrail) |
| Semantic terms | ERC-721, ERC-1155, ERC-2981, ERC-721A, soulbound, token URI, metadata, IPFS, pinning, Arweave, on-chain, allowlist, Merkle proof, reveal, VRF, auctions, offers, indexer, embedded wallets, gasless | Used naturally in their sections |

## 4. Featured snippet and AI overview targets

| Query | Block in 06 | Format |
|---|---|---|
| what is nft development | First paragraph of the "What Is" H2 | Paragraph |
| erc-721 vs erc-1155 | Standards table + FAQ | Table / paragraph |
| what is erc-2981 | FAQ (2 sentences) | Paragraph |
| are nft royalties enforced | Royalties H3 bullets | List |
| how is nft metadata stored / ipfs vs arweave | Storage table + 2 FAQs | Table |
| best blockchain for nfts | Network table + FAQ | Table |
| nft development process | 10 numbered steps | List |

## 5. Images

| # | Placement | Image | File name | Alt text |
|---|---|---|---|---|
| 1 | Hero | One NFT shown as a ticket, membership, game item and artwork | `nft-development-company-hero.webp` | NFT development use cases: event ticket, membership card, game item and digital artwork |
| 2 | Services | Icon grid | `nft-development-services.webp` | Overview of ClickMasters NFT development services |
| 3 | Smart contracts | Standards comparison graphic (optional; the table already covers it) | `erc-721-vs-erc-1155-vs-erc-2981.webp` | Comparison of ERC-721, ERC-1155 and ERC-2981 NFT standards |
| 4 | Minting | Allowlist → public mint → reveal timeline | `nft-minting-phases-and-reveal.webp` | NFT minting phases from allowlist mint to public sale and delayed reveal |
| 5 | Marketplace | **Architecture diagram**: the highest-value original image | `nft-marketplace-architecture.webp` | NFT marketplace architecture with wallet, frontend, order book, indexer and smart contracts |
| 6 | Metadata | Contract → token URI → JSON → media on IPFS/Arweave | `nft-metadata-storage-flow.webp` | How NFT metadata links from the smart contract to JSON and media on IPFS or Arweave |
| 7 | Process | 10-step timeline | `nft-development-process.webp` | Ten-step NFT development process from discovery to maintenance |

Use WebP, under about 150 KB each, with width and height set. Lazy-load everything below the hero. **Avoid** stock "glowing ape/JPEG" art or metaverse imagery; it signals the 2021-era hype this page deliberately moves away from.

## 6. Internal links

30 unique contextual links, all returning 200. The full table is in 08.

## 7. External authoritative references (4–6, inline)

| Source | Placement |
|---|---|
| EIP-721: https://eips.ethereum.org/EIPS/eip-721 | Standards table |
| EIP-1155: https://eips.ethereum.org/EIPS/eip-1155 | Standards table |
| EIP-2981: https://eips.ethereum.org/EIPS/eip-2981 | Royalties H3. This is the primary source for "payment is voluntary" |
| OpenSea creator earnings policy: https://support.opensea.io/en/articles/8867026 | Royalties H3 |
| IPFS persistence: https://docs.ipfs.tech/concepts/persistence/ | Storage table |
| OpenZeppelin Contracts 5.x: https://docs.openzeppelin.com/contracts/5.x/ | Tech stack |

## 8. Remove from the current page

- **"OpenZeppelin Defender"** under Integrations. The product has been sunset.
- **The FAQ claim "Immutable zkEVM for gaming NFTs with zero gas fees".** It's unverified, and Immutable's chains are being merged and migrated (see 03).
- **The FAQ pricing "White-label marketplace (OpenSea clone…) $40,000–$90,000…"** It's unverified, and the "clone" framing invites trademark and quality concerns.
- **The "Quick estimate" and three-stage timeline blocks.** They contradict each other.
- **The "royalty enforcement systems" wording** in the title and meta. It overstates what the system does.
- The duplicate related-link blocks and the irrelevant location link (/locations/blockchain-development-los-angeles).

## 9. Pre-publish checks

- FAQ answers render as visible HTML accordions.
- Tables scroll horizontally on mobile.
- Anchor IDs `#nft-smart-contract-development` and `#nft-marketplace-development` exist.
- Show a "Last reviewed" date near the FAQ, because marketplace royalty policies change often.
- One CTA destination (/contact). No duplicate forms.
