# 01 — Page Audit (legacy)

**URL:** https://clickmastersblockchaintechnologies.com/services/blockchain-development-publishing-ebooks
**Audited:** 9 December 2026

## Where the legacy page came from

| Source | Finding |
|---|---|
| `data/services.ts` (line ~3204) | One entry, `slug: "blockchain-development-publishing-ebooks"`. Title "Blockchain Development for Publishing and eBook Platforms"; 1 text section (one sentence), 1 Solidity block, 1 FAQ. No `description` or `excerpt`. No duplicate entries |
| `md/services/05_design_patterns_database_nft_art_esop_publishing.md` (line ~438) | Same H1, intro, contract and FAQ as markdown source |
| `data/md-services.js` | Same text in the combined `design_patterns_database_nft_art_esop_publishing` record |
| `config/title-overrides-2026.ts` | Existing override "Blockchain for Publishing and eBooks \| Clickmasters" (replaced) |
| `config/description-overrides.ts` | None (added) |
| Inbound | No other page links to this URL (searched `data/`, `content/`, `scripts/content-pages/`) |

Approximate length: ~150 words of prose plus ~70 lines of code.

## Errors

| # | Problem | Type |
|---|---|---|
| 1 | `BlockchainPublishingPlatform` **does not compile**: no pragma or imports, so `ERC1155` is undeclared (DeclarationError). With the imports added it still fails: OpenZeppelin's `ERC1155` constructor needs a URI and none is passed (TypeError). Checked with solc 0.8.28 + OpenZeppelin 5.4.0 | Broken code |
| 2 | `royaltyBps` ("Author royalty on secondary") is stored but never used; no EIP-2981, no resale flow | Logic gap |
| 3 | Access is a separate `hasAccess` mapping, so a resold ERC-1155 token gives the buyer nothing and the seller keeps access, contradicting the FAQ's "used ebook resale" claim | Logic error |
| 4 | `editionSize` is minted to the author but never enforced in `purchase()`: unlimited buyers can pay for a "limited edition" | Logic error |
| 5 | `getContentHash` "returns hash only to verified buyers", but `publications` is a public mapping and all contract storage is readable: the access check protects nothing | Security misconception |
| 6 | `usdc.transferFrom` / `transfer` return values unchecked (no SafeERC20); `usdc` and `platformTreasury` never set (no constructor) | Code quality |
| 7 | Anyone can call `publishWork` and register any title as its author; no rights check | Missing control |
| 8 | Hard-coded `platformFeeBps = 1500; // 15%` presented as the model, without basis | Unsourced number |
| 9 | FAQ: blockchain "allows used ebook resale (the buyer resells their wallet-held access right, similar to used physical books)". In the US, first sale (17 U.S.C. §109) covers owned copies; Capitol Records v. ReDigi (2d Cir. 2018) held digital resale by file transfer infringes; resale needs the rights holder's licence | Wrong / legally misleading |
| 10 | FAQ: "verifiable author royalty tracking (readers can see exactly what percentage goes to the author vs platform)" and "genuine scarcity proofs": overstated, given points 2–5 | Overclaim |
| 11 | `internalLinks`: `/blockchain-photography-licensing/` (no such page: **dead**), `/nft-development-company/` (old-style path; live at `/services/nft-development-company`), `/blockchain-media-entertainment/` (old-style path; live only as `/comparison/blockchain-media-entertainment`) | Dead / legacy links |
| 12 | No mention of ISBNs, DRM standards, library lending, Hachette v. Internet Archive, the 2024 Copyright Office/USPTO NFT report or royalty-share securities risk | Missing coverage |
| 13 | Title 56 chars before the brand; no meta description; schema list claims FAQPage with one question; no images | On-page / thin |

What was right: a blockchain ownership record does not stop piracy on its own; DRM at the delivery layer is still needed.
