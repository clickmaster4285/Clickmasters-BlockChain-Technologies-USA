# 06 — Fact-Check and Evidence

All checks 9 December 2026. "Page read" = page fetched and read; "PDF read" = text extracted from the downloaded PDF (pypdf, `python -I`) and read; "Search" = confirmed from search result text and the sources named; "Compiled" = verified by compiling. Link status from `curl` the same day: all external links on the page return 200 except sec.gov and theblock.co (403 to `curl`, bot blocking; both read through the web fetcher or from the saved PDF text). Redirecting URLs (OpenSea help, Magic Eden help, Metaplex docs) were replaced with their final URLs.

## Claims used on the page

| Claim | Source | Status |
|---|---|---|
| ERC-2981: Final; `royaltyInfo(tokenId, salePrice)` returns receiver and amount; "The royalty payment must be voluntary"; "If a marketplace chooses not to implement this EIP, then no funds will be paid for secondary sales"; royalty is a percentage of sale price; paid "in the same unit of exchange as that of the _salePrice" | https://eips.ethereum.org/EIPS/eip-2981 | Page read |
| OpenSea: creator earnings "either optional or enforced"; enforcement needs a contract that adheres to ERC721-C or ERC1155-C "or be upgradeable to it"; Studio collections deployed before 10:00am PT 2 April 2024 can only set optional earnings | https://support.opensea.io/en/articles/8867026-how-do-i-set-creator-earnings-on-opensea (dated 20 January 2026 under the title) | Page read |
| OpenSea (Seaport) supports creator earnings enforcement for ERC721-C and ERC1155-C via Seaport hooks; collection eligible once the owner sets an approved transfer validator | https://docs.opensea.io/docs/creator-fee-enforcement (updatedAt 17 August 2026) | Page read |
| ERC-721C contracts are not purchasable on OpenSea unless 721-C compatibility is turned on in its creator tools | OpenSea blog "Creator earnings: ERC721-C compatibility on OpenSea" (April 2024) | Search (OpenSea's own post). Page says "set up in OpenSea's creator tools" |
| OpenSea disabled the Operator Filter on 31 August 2023; creator fees optional for new collections after that date; collections that used the filter kept enforced fees through 29 February (2024) | The Block, 17 August 2023, https://www.theblock.co/post/246095/opensea-disables-royalty-enforcement-tool-makes-creator-fees-optional | Page read (via fetcher) |
| Magic Eden announced on 27 February 2026 that it would wind down its Bitcoin and EVM marketplaces and keep Solana | Decrypt, 27 Feb 2026 (https://decrypt.co/359422/…); crypto.news, 27 Feb 2026 ("first week of March 2026") | Page read (both). Page says "announced… would close", and "close in March" in the mistakes list |
| Magic Eden Solana: optional royalties only for collections that have not adopted MIP-1; buyers choose full, half or none | https://intercom.help/magiceden/en/articles/6645652-how-optional-royalties-work-on-magic-eden-s-solana-marketplace (dated 29 July 2025) | Page read |
| Blur: as of November 2024, 0% marketplace fees and an enforced 0.5% minimum creator royalty; Split Capital proposal (11 Nov 2024) to remove it | The Block, 11 Nov 2024, https://www.theblock.co/post/325532/… | Page read (via fetcher). **Current status not confirmed**; page says so |
| Creator Token Standards (ERC721-C, ERC1155-C): Limit Break library, MIT licence, transfer validator with whitelists/allowlists and security levels; not a ratified EIP | https://github.com/limitbreakinc/creator-token-standards ; Limit Break Medium posts (security levels) | Page read (repo README). Page avoids level numbers |
| Metaplex Core royalties plugin: allowlist rule set restricts transfers to listed programs; with no rule set "royalties are advisory only" | https://www.metaplex.com/docs/smart-contracts/core/plugins/royalties | Page read |
| Roblox community Limited resale split: 50% reseller, 10% creator, 10% seller/affiliate, 30% Roblox; creator must enable reselling; buyer must be Roblox Plus or Premium; holding period up to 30 days | https://create.roblox.com/docs/marketplace/marketplace-fees-and-commissions (undated; ©2026) | Page read. Page says "subscribing members" |
| SEC/CFTC release 33-11412: digital collectibles "may represent or convey rights to … in-game items"; fn 60: royalties go to the creator, the holder gets no share, "the existence of a creator royalty does not change a digital collectible into a security" | https://www.sec.gov/files/rules/interp/2026/33-11412.pdf | PDF read (text saved for the sports package, re-read): definition on p.17, fn 60 on p.18 |
| Apple 3.1.1: apps "may use in-app purchase to sell and sell services related to non-fungible tokens (NFTs), such as minting, listing, and transferring"; may let users view own NFTs "provided that NFT ownership does not unlock features or functionality within the app" | https://developer.apple.com/app-store/review/guidelines/ ("Last Updated: October 16, 2026") | Page read. Duplicated word noted on the page |
| Google Play: declare via Financial features declaration; label in-app products that are tokenized assets; "You may not promote or glamorize any potential earning from playing or trading activities"; no money for NFTs of unknown value outside approved gambling apps; purchased NFTs "should be consumed or used in the game" | https://support.google.com/googleplay/android-developer/answer/13607354 (undated) | Page read |
| Steam: does not accept "Applications built on blockchain technology that issue or allow exchange of cryptocurrencies or NFTs" | https://partner.steamgames.com/doc/gettingstarted/onboarding | Page read |
| thirdweb Unity SDK v4→v5 moves state off `ThirdwebManager.Instance.SDK` (`GetContract` becomes `ThirdwebManager.Instance.GetContract`); a v6 exists | https://portal.thirdweb.com/unity/v5/migration-guide ; v6 migration guide | Search (official portal pages) |
| OpenZeppelin ERC2981: fee denominator 10000 (basis points); `_setTokenRoyalty`, `_setDefaultRoyalty` | `@openzeppelin/contracts@5.4.0` source (`token/common/ERC2981.sol`) | Read in the installed package |
| `GameItems` + `GameMarket` sketch compiles | solc 0.8.28 (npm `solc`), `@openzeppelin/contracts@5.4.0`, scratch folder outside the repo | **Compiled: 0 errors, 0 warnings.** Not tested or audited; labelled on the page |
| Cost starting points: in-game marketplace $50,000–$110,000 total incl. audit; NFT in-game asset system $70,000–$150,000 total incl. audit | `data/costs.ts` (`gamefi-development-cost`, "GameFi Platform Cost by Scope" table), rendered at `/cost/gamefi-development-cost` | Copied from our own cost guide |

## Hedged statements (kept general, no single source)

- "Many designs keep the market on the web or in builds where these rules do not apply" — a design option, not a statistic.
- "The platform may have tax reporting duties" for creator payouts — no form or threshold named; tax advisers decide.
- "Some wallets, lending and other protocols may not be able to move the item" under transfer restrictions — general consequence of allowlists; no protocol named.
- "Published 'averages' are rarely sourced and vary by game" — editorial judgement replacing the legacy benchmark.

## Legacy claims removed

| Legacy claim | Why removed |
|---|---|
| Game item royalties "typically 2.5-5%", art "5-10%" | Unsourced; no primary data found |
| Royalties create "meaningful ongoing revenue" with "healthy secondary market trading volume" | Implies royalties are generally paid; ERC-2981 voluntary, OpenSea optional unless ERC-721C |
| Unity `GameItemMarketplace` sample | Does not compile (undeclared fields); old thirdweb v4 call pattern; display-only |
| "…in Unity and Unreal" (title) | No Unreal content; page now covers clients generically |
| Template "Build 3-8 weeks" timeline | Unsupported |
| Links to `/nft-royalty-enforcement/`, `/web3-gaming-blockchain-integration/` | Dead |

## Not used

Immutable's royalty allowlist (only 2022 sources found for its current zkEVM policy), Epic Games Store (no royalty-specific policy; covered on the gaming industry page), Enjin royalty claims (vendor docs), Galaxy's "$1.8bn" royalty figure (2022, not game-specific), illustrative vendor split examples.
