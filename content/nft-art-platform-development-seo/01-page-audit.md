# 01 — Page Audit

**URL:** https://clickmastersblockchaintechnologies.com/services/nft-art-platform-development
**Audited:** 9 December 2026, from the source that renders the page (`data/services.ts` entry `nft-art-platform-development`, lines ~3120–3200; mirror text in `md/services/05_design_patterns_database_nft_art_esop_publishing.md` lines ~214–334 and `data/md-services.js` slug `design_patterns_database_nft_art_esop_publishing`). No content page was registered, so `app/service/[...slug]` rendered the legacy template. One `data/services.ts` entry for this slug (no duplicates).

## What the live page shows

| Element | Live value | Problem |
|---|---|---|
| Title / H1 | "NFT Art Platform Development — Creator Tools and Secondary Market Infrastructure" | 80 characters; cut off in results; no override |
| Intro | One sentence: an art platform "requires four distinct systems: minting tools, a discovery and listing marketplace, a secondary trading mechanism, and a royalty distribution system" | Generic marketplace framing; nothing for artists, galleries or museums; no curation, rights, storage permanence, physical works or collector checks |
| Section "Creator Minting Interface" | Heading plus one sentence, then TypeScript | The TypeScript (`mintArtwork`) uses undefined helpers (`uploadToArweave`, `uploadMetadataToIPFS`, `NFT_CONTRACT_ADDRESS`, `ART_NFT_ABI`), calls a non-standard `mintEdition`, and reads `receipt.logs[0].args`, which ethers v6 does not provide on raw logs without parsing. Image on Arweave but metadata on IPFS with no pinning owner |
| `ArtNFTMarketplace` contract | Listings and `buy()` | **Does not compile** (solc 0.8.28: 4 "Undeclared identifier" errors — no imports for `IERC721` / `IERC2981`, no pragma). Logic flaws: `buy()` calls `royaltyInfo` on every NFT, so **any token without ERC-2981 reverts**; overpayment is kept, not refunded; royalty plus 2.5% fee can exceed price and revert; pays with `.transfer()` (2,300 gas), which can fail for multisig/contract wallets; listings stay "active" after the seller moves the token; no reentrancy guard or pull payments |
| FAQ (1) | "Foundation, SuperRare … built durable value"; "reliable royalty enforcement (artists care deeply about this)" | Out of date: Foundation closed in April 2026; royalty enforcement on open marketplaces ended when OpenSea made creator fees optional (Aug 2023). Unsourced "hundreds that have failed" |
| CTA | "Book a Free Strategy Call →" | Fine |
| Internal links (data) | `/nft-development-company/`, `/nft-marketplace-seaport-integration/`, `/nft-royalty-enforcement/` | All three dead: root-level legacy paths (live pages are under `/services/`), and the last two slugs do not exist |
| Schema | Service, FAQPage, BreadcrumbList declared | FAQPage with one outdated answer |

## Word count and depth

About 150 words of prose plus two code samples. Nothing on copyright vs token ownership, the absence of a US resale royalty right, the March 2026 SEC/CFTC release, storage permanence after platform closures, certificates for physical works, consignment, or art-market sanctions/AML. No dates on any claim. No cost, process or who-does-what.

## Errors to correct on the new page

1. Remove the marketplace contract and the TypeScript; replace with a compiled, labelled per-artwork record sketch (ERC-721 + ERC-2981 + freeze) and link to the marketplace contract page for listings.
2. Replace "reliable royalty enforcement" with the four levels of what a platform can enforce (ERC-2981 voluntary; OpenSea 2023).
3. Remove "Foundation … built durable value"; use dated events, including the 2026 closures.
4. Add copyright (USPTO/USCO 2024), no US resale right (Close v. Sotheby's 2018; ARTA 2025 not law), SEC/CFTC 33-11412, AML/sanctions (Treasury 2022 study, CRS 2026, OFAC 2020).
5. Fix internal links to live URLs.

## Score before

20/100 on the rubric in file 10 (thin, non-compiling contract and broken script, outdated success claims, dead links).
