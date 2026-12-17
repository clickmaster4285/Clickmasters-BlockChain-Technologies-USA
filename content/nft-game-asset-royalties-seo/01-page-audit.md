# 01 — Page Audit (legacy state)

**URL:** https://clickmastersblockchaintechnologies.com/services/nft-game-asset-royalties
**Audited:** 9 December 2026, from `data/services.ts` and the page rendered by the local dev server (port 3000) before registration.

## Where the legacy page came from

| Source | What it holds |
|---|---|
| `data/services.ts` (one entry, `slug: "nft-game-asset-royalties"`, ~line 3495) | Title, one code section (Unity C#), one FAQ, three `internalLinks` |
| `md/services/05_nonprofit_organic_p2p_reit_game_royalty_stablecoin.md` (~line 226) | Markdown source of the same text |
| `data/md-services.js` (~lines 7253 and 8612) | Two mirror copies of the same text (not routed at this URL) |
| `config/title-overrides-2026.ts`, `config/description-overrides.ts` | No entry before this change |

No duplicate `data/services.ts` entry. No redirect key in `config/content-redirects.json`.

## Rendered legacy page (before)

| Element | Value |
|---|---|
| Title | "NFT Royalties for Game Assets \| Clickmasters" |
| Meta description | "NFT Royalties for Game Assets — Implementing Marketplace Royalties in Unity and Unreal" (the H1 repeated; no summary) |
| H1 | "NFT Royalties for Game Assets" |
| H2s | "Unity Integration With Marketplace Royalties", then template blocks: "Technical deliverables", "Integrations", "Timeline" (Discovery / Build "3-8 weeks" / Launch), FAQ, "Quick estimate", sidebar |
| Body | ~250 words: one intro sentence, a 20-line C# sample, one FAQ |
| Images | None |
| Template related links | Included `/services/nft-royalty-enforcement-architecture` (legacy page describing OpenSea's Operator Filter) and `/technologies/immutable-x-development` |

## Errors found

| # | Legacy content | Problem | Severity |
|---|---|---|---|
| 1 | Unity C# sample `GameItemMarketplace` | **Does not compile:** writes to `royaltyText` and `sellerReceivesText`, which are never declared | High |
| 2 | Same sample: `ThirdwebManager.Instance.SDK` / `sdk.GetContract(...)` / `contract.ERC721.GetRoyaltyInfo` | Call pattern from the thirdweb Unity SDK v4 generation; the v4→v5 migration guide moves state off `ThirdwebManager.Instance.SDK` (and a v6 exists). Named a vendor SDK as if it were the way to do it | Medium |
| 3 | Sample design | Reads the royalty in the client for display only. Nothing in the page pays a royalty; the title promises "Implementing Marketplace Royalties" | High (misleading) |
| 4 | Sample math | Hard-codes a 1 USDC (6-decimal) sale price for an ERC-721 royalty query and parses an integer amount as a float percentage; ERC-2981 pays in the sale's own unit | Low |
| 5 | FAQ: game royalties "typically 2.5-5%", art "5-10%" | Unsourced benchmarks (also flagged by the GameFi package, file 05) | High |
| 6 | Same FAQ: royalties create "meaningful ongoing revenue" while keeping "healthy secondary market trading volume" | Implies royalties are paid on secondary sales generally; ERC-2981 says payment is voluntary, OpenSea fees optional since 2023 | High |
| 7 | Title "…in Unity and Unreal" | No Unreal content at all | Medium |
| 8 | `internalLinks`: `/gamefi-development-company/`, `/nft-royalty-enforcement/`, `/web3-gaming-blockchain-integration/` | Root-relative legacy paths; the last two match no page (`nft-royalty-enforcement` and `web3-gaming-blockchain-integration` have no entry anywhere) | Medium |
| 9 | Template timeline "Build 3-8 weeks" | Generic, unsupported | Low |
| 10 | Template related link to `/services/nft-royalty-enforcement-architecture` | Points readers to a page built around OpenSea's Operator Filter, disabled 31 August 2023 | Medium |
| 11 | Meta description | Repeats the title; no value proposition | Medium |

## What the page missed (vs intent)

Where a royalty is actually paid; current marketplace policies (OpenSea, Magic Eden's 2026 exit from EVM, Blur); ERC-721C / Creator Token Standards; game-controlled transfer paths; UGC creator shares; store rules (Apple, Google Play, Steam); how to set a rate; the SEC/CFTC 2026 position on creator royalties; cost; who does what.

## Verdict

Thin, partly wrong, with a non-compiling sample. Rewritten in full (file 11). The legacy `data/services.ts` entry is left in place and is shadowed by the registered content page.
