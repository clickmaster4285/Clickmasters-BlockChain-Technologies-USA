<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research in 01–07; fact-check in 06)
Page type: service page (no nav item). Game-specific royalty page: royalties on in-game items, the game's own market, creator and UGC shares, store rules. Sits under /services/gamefi-development-company and beside /industries/blockchain-development-gaming and /services/sustainable-play-to-earn-design; links to /process/nft-royalty-mechanics for generic royalty mechanics.
SEO title: NFT Royalties for Game Assets and Creators | ClickMasters
Meta description: NFT royalties for game assets: ERC-2981 item royalties, in-game markets that enforce them, UGC creator shares, and what outside marketplaces pay in 2026.
URL: /services/nft-game-asset-royalties
Breadcrumb: Home › Services › NFT Royalties for Game Assets
Primary keyword: NFT royalties for game assets (secondary: in-game item royalties, game NFT marketplace royalties, royalties on in-game NFTs, UGC creator royalties in games, ERC-2981 for game items, enforce royalties in a game marketplace, ERC-721C for games)
Not targeted (owned elsewhere): generic "NFT royalties" / "EIP-2981 explained" / "NFT royalty enforcement" (/process/nft-royalty-mechanics), "NFT artist royalties" (/services/nft-art-platform-development), "GameFi development company" (/services/gamefi-development-company), "blockchain development for gaming" and store rules in depth (/industries/blockchain-development-gaming), "play-to-earn game design" (/services/sustainable-play-to-earn-design), "NFT marketplace smart contract" (/services/nft-marketplace-smart-contract), "GameFi development cost" (/cost/gamefi-development-cost), "NFT development company" (/services/nft-development-company).
Company claims: approved "since 2022", "1,000+ projects", one project lead, client owns code/keys/accounts, independent audit of a frozen commit before launch, four ways to work, written scope and estimate after a first call. No game clients or past projects claimed; every named marketplace, store and platform is a public example with no relationship. Price: labelled starting points copied from /cost/gamefi-development-cost. Not used: client names, NDA, fixed price, 24/7, uptime, awards, "compliant". Not legal or tax advice; ClickMasters is an engineering firm. External facts are dated and sourced (file 06).
-->

# NFT Royalties for Game Assets: In-Game Markets and ERC-2981

**NFT royalties for game assets are the share of each resale of an in-game item (a skin, weapon, card or player-made creation) that goes to the studio or the item's creator. A royalty is paid reliably only where the game controls the trade: its own market, or a contract that lets items move only through markets that pay. Outside marketplaces may pay or may ignore it. We design and build item contracts, in-game markets and creator revenue shares for US game studios and publishers, with the limits stated up front.**

**[Book a Free Strategy Call](/contact)** · [See where a royalty is paid and where it is not](#where-a-game-item-royalty-is-paid-and-where-it-is-not)

- Building blockchain systems since 2022
- 1,000+ projects delivered
- You own the contracts, admin keys and the market

> - **Who this is for:** product, economy and platform leads at game studios and publishers that sell or plan to sell tradable items, and UGC platforms that pay creators.
> - **The short version:** ERC-2981 tells a marketplace what royalty an item asks for; the standard itself says payment is voluntary. Your own in-game market can always pay it. Outside marketplaces pay only under their own policy or when the contract restricts which markets can move the item, which costs players some freedom.
> - **What this page is not:** a general guide to NFT royalties (see [NFT royalty mechanics](/process/nft-royalty-mechanics)), or to game economy design (see [sustainable play-to-earn design](/services/sustainable-play-to-earn-design)). Nothing here is legal or tax advice.

---

## Where a Game Item Royalty Is Paid, and Where It Is Not

An item can change hands in four places. The royalty depends on which one:

| Where the item trades | Is the royalty paid? | Why |
|---|---|---|
| Your in-game market | Yes, every time | Your market contract reads the item's royalty and pays it in the same transaction as the sale |
| An outside marketplace that enforces creator fees | Yes, while the contract is set up for it | The marketplace honours a contract-level restriction, such as Limit Break's Creator Token Standards (ERC-721C and ERC-1155C), only for collections configured that way |
| An outside marketplace with optional fees | Sometimes | The buyer or seller chooses. [ERC-2981](https://eips.ethereum.org/EIPS/eip-2981) says the payment "must be voluntary" and that a marketplace which does not implement it pays nothing |
| A direct transfer between wallets | No | No sale price is visible to the contract, so there is nothing to take a share of. A player can sell for cash outside the game and hand over the item |

This is the single fact most game royalty plans miss. A royalty is reliable income only on trades the game settles. Everything else is a request, and the more of the trading you push into your own market, the more of the royalty you keep.

## Marketplace Royalty Policies in December 2026

Royalty policies change, and two of the best-known have changed since 2023. Checked 9 December 2026; we have no relationship with any marketplace named here:

| Marketplace | Current position on creator royalties | What it means for game items |
|---|---|---|
| OpenSea | Creator earnings are "either optional or enforced." Enforcement needs a contract that follows ERC-721C or ERC-1155C (or can be upgraded to it), set up in OpenSea's creator tools; collections deployed through its own tools before 2 April 2024 can only set optional earnings ([OpenSea help center](https://support.opensea.io/en/articles/8867026-how-do-i-set-creator-earnings-on-opensea), dated 20 January 2026; [developer docs](https://docs.opensea.io/docs/creator-fee-enforcement), updated August 2026). Creator fees became optional for new collections from 31 August 2023 | Enforced only if you build on the Creator Token Standards and configure the collection. A plain ERC-2981 item gets optional fees |
| Magic Eden | Announced on 27 February 2026 that it would close its Bitcoin and Ethereum-compatible marketplaces and keep its Solana marketplace ([Decrypt](https://decrypt.co/359422/magic-eden-pulls-plug-bitcoin-ethereum-doubles-down-solana)). On Solana, optional royalties apply to collections that have not adopted its MIP-1 standard ([Magic Eden help center](https://intercom.help/magiceden/en/articles/6645652-how-optional-royalties-work-on-magic-eden-s-solana-marketplace), July 2025) | Not a venue for EVM game items now. Solana items need an enforceable standard to keep full royalties there |
| Blur | As of November 2024, charged no marketplace fee and enforced a 0.5% minimum creator royalty; a governance proposal that month sought to remove that minimum ([The Block](https://www.theblock.co/post/325532/blur-proposal-suggests-adding-trading-fees-and-eliminating-creator-fee-guarantees)). We could not confirm its current setting | Treat as optional or minimum-only; check before launch |
| Your own market | Whatever your contract and terms say | The only venue where the rate you set is the rate paid |

On Solana, the Metaplex Core royalties plugin can enforce royalties with an allowlist of programs allowed to transfer an asset; with no rule set, "royalties are advisory only" ([Metaplex docs](https://www.metaplex.com/docs/smart-contracts/core/plugins/royalties)).

## Enforcing Royalties: Three Designs and Their Costs

There are three ways to set up an item contract. Each trades royalty income against player freedom:

| Design | Royalty | What players lose | Fits |
|---|---|---|---|
| **Signal only:** ERC-2981 on an open ERC-721 or ERC-1155 | Paid by your market; optional elsewhere | Nothing | Items you want traded widely, where the royalty is a bonus, not the business |
| **Approved markets:** Creator Token Standards (ERC-721C, ERC-1155C) with a transfer validator, or a Metaplex Core allowlist on Solana | Paid on your market and on outside markets that honour the restriction | Trades only on approved markets; some wallets, lending and other protocols may not be able to move the item | Items with real trading outside the game where the royalty matters |
| **Game-only trading:** transfers between players run only through your market | Paid on every trade | No outside marketplaces at all; moving to the player's other wallet needs an allowed path | Items whose value comes from the game, where you want the economy in one place |

The Creator Token Standards are an open-source library from Limit Break, published under the MIT licence on [GitHub](https://github.com/limitbreakinc/creator-token-standards); they are not a finalized Ethereum standard like ERC-2981. In every design, a cash sale outside the game followed by a direct handover cannot be taxed by code; your terms of service and the game's support for trading in-game are what keep players in your market.

### An item contract that trades only through the game's market

Unity samples for this often fail to compile: they write to text fields they never declare, or use a call pattern from an older thirdweb Unity SDK generation that the SDK's [v4 to v5 migration guide](https://portal.thirdweb.com/unity/v5/migration-guide) replaces. Reading the royalty in the client is also the wrong place to start. The royalty has to be paid by the contract that settles the trade. This sketch shows the third design: ERC-1155 items, a royalty fixed per item type when it is first minted (to the studio or a player creator), and a market that pays the seller, the creator and the studio fee in one transaction:

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import {ERC1155} from "@openzeppelin/contracts/token/ERC1155/ERC1155.sol";
import {ERC2981} from "@openzeppelin/contracts/token/common/ERC2981.sol";
import {AccessControl} from "@openzeppelin/contracts/access/AccessControl.sol";
import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/// Illustrative sketch, not tested or audited. In-game items whose
/// player-to-player transfers run only through the game's own market,
/// with a per-item ERC-2981 royalty for the item's creator (studio or
/// a player who made it), set when the item is minted.
contract GameItems is ERC1155, ERC2981, AccessControl {
    bytes32 public constant MINTER_ROLE = keccak256("MINTER_ROLE");
    bytes32 public constant MARKET_ROLE = keccak256("MARKET_ROLE");
    uint96 public constant MAX_ROYALTY_BPS = 1000; // 10%, a game policy

    mapping(uint256 => bool) public created;

    event ItemTypeCreated(uint256 indexed id, address indexed creator, uint96 royaltyBps);

    constructor(address admin, string memory uri_) ERC1155(uri_) {
        _grantRole(DEFAULT_ADMIN_ROLE, admin);
        _grantRole(MINTER_ROLE, admin);
    }

    /// The first mint of an item type fixes its creator and royalty;
    /// later mints of the same type cannot change them.
    function mintItem(address to, uint256 id, uint256 amount, address creator, uint96 royaltyBps)
        external
        onlyRole(MINTER_ROLE)
    {
        if (!created[id]) {
            require(royaltyBps <= MAX_ROYALTY_BPS, "royalty too high");
            created[id] = true;
            if (royaltyBps > 0) _setTokenRoyalty(id, creator, royaltyBps);
            emit ItemTypeCreated(id, creator, royaltyBps);
        }
        _mint(to, id, amount, "");
    }

    /// Mints and burns are free; transfers between players must be
    /// executed by an approved game market.
    function _update(address from, address to, uint256[] memory ids, uint256[] memory values)
        internal
        override
    {
        if (from != address(0) && to != address(0)) {
            require(hasRole(MARKET_ROLE, _msgSender()), "trade through the game market");
        }
        super._update(from, to, ids, values);
    }

    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC1155, ERC2981, AccessControl)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
}

/// The game's market: pays the creator royalty (read from ERC-2981),
/// the studio fee and the seller in one transaction, in one ERC-20.
contract GameMarket is ReentrancyGuard {
    using SafeERC20 for IERC20;

    struct Listing { address seller; uint256 id; uint256 amount; uint256 unitPrice; }

    GameItems public immutable items;
    IERC20 public immutable currency;   // e.g. a stablecoin
    address public immutable studio;
    uint256 public immutable studioFeeBps; // e.g. 250 = 2.5%

    uint256 public nextListing = 1;
    mapping(uint256 => Listing) public listings;

    event Listed(uint256 indexed listingId, address indexed seller, uint256 id, uint256 amount, uint256 unitPrice);
    event Sold(uint256 indexed listingId, address indexed buyer, uint256 price, uint256 royalty, uint256 fee);

    constructor(GameItems items_, IERC20 currency_, address studio_, uint256 feeBps) {
        require(feeBps <= 1000, "fee too high");
        items = items_;
        currency = currency_;
        studio = studio_;
        studioFeeBps = feeBps;
    }

    function list(uint256 id, uint256 amount, uint256 unitPrice) external returns (uint256 listingId) {
        require(amount > 0 && unitPrice > 0, "bad listing");
        require(items.balanceOf(msg.sender, id) >= amount, "not enough items");
        listingId = nextListing++;
        listings[listingId] = Listing(msg.sender, id, amount, unitPrice);
        emit Listed(listingId, msg.sender, id, amount, unitPrice);
    }

    function cancel(uint256 listingId) external {
        require(listings[listingId].seller == msg.sender, "not seller");
        delete listings[listingId];
    }

    /// Buyer approves `currency` first; seller has called setApprovalForAll(market).
    function buy(uint256 listingId) external nonReentrant {
        Listing memory l = listings[listingId];
        require(l.seller != address(0), "no listing");
        delete listings[listingId];

        uint256 price = l.amount * l.unitPrice;
        (address creator, uint256 royalty) = items.royaltyInfo(l.id, price);
        uint256 fee = (price * studioFeeBps) / 10_000;
        require(royalty + fee <= price, "fees exceed price");

        currency.safeTransferFrom(msg.sender, l.seller, price - royalty - fee);
        if (royalty > 0) currency.safeTransferFrom(msg.sender, creator, royalty);
        if (fee > 0) currency.safeTransferFrom(msg.sender, studio, fee);

        items.safeTransferFrom(l.seller, msg.sender, l.id, l.amount, "");
        emit Sold(listingId, msg.sender, price, royalty, fee);
    }
}
```

Before production, three things change. The admin and market roles sit behind a multisig and a timelock, so no single key can redirect royalties or approve a new market. Players need an allowed way to move items to their own other wallet, or the restriction will feel like a trap. And the 10% cap and studio fee are settings for your economy team, not recommendations. The sketch compiles with Solidity 0.8.28 and OpenZeppelin Contracts 5.4.0; it is illustrative, not tested or audited. Listings and auctions for open NFT markets are covered on our [NFT marketplace smart contract](/services/nft-marketplace-smart-contract) page.

## Creator and UGC Revenue Shares

When players make items (skins, maps, cards, cosmetics), a royalty lets them earn on every resale, not just the first sale. The model is older than blockchain. Roblox, for example, splits a community-created Limited item's resale price 50% to the reseller, 10% to the creator, 10% to the seller or affiliate and 30% to Roblox, with resale enabled by the creator and limited to subscribing members ([Roblox Creator Hub](https://create.roblox.com/docs/marketplace/marketplace-fees-and-commissions), checked 9 December 2026; no relationship). It works because Roblox settles every trade. A blockchain version does the same through your market, and adds a record the creator can check.

How we set up creator shares:

- **The royalty goes to the creator's address, not the holder's.** Each item type records its creator and rate when it is first minted and cannot be changed by whoever owns the item later.
- **Several creators split through a payment splitter.** ERC-2981 returns one address, so a team or a studio-and-creator split points that address at a splitter contract that divides each payment.
- **Studio fee and creator royalty stay separate.** The market pays both in the same sale, and both show on the listing.
- **Creators sign terms.** Who owns the item's IP, what the studio may remove, and how disputes over copied work are handled belong in the creator agreement, not in the contract.
- **Holders never get a share of revenue.** The SEC and CFTC release of March 2026 lists in-game items among digital collectibles and says a creator royalty "does not change a digital collectible into a security," because the holder receives no part of it ([release 33-11412](https://www.sec.gov/files/rules/interp/2026/33-11412.pdf), p. 18, fn. 60). Paying holders a cut of market fees or game revenue would remove that footing; your counsel reviews the design.

Creator payouts are also income to the creator, and the platform may have tax reporting duties for them. Your tax advisers decide what applies; we build the payout records they need.

## Store Rules That Affect Item Royalties

Where the game is distributed decides where the market can live. Checked 9 December 2026; the [blockchain for gaming](/industries/blockchain-development-gaming#app-store-google-play-and-steam-rules-for-blockchain-games) page covers store rules in more depth:

| Store | Rule | What it means for royalties |
|---|---|---|
| Apple App Store | Guideline 3.1.1: apps "may use in-app purchase to sell and sell services related to non-fungible tokens (NFTs), such as minting, listing, and transferring" (the duplicated word is in Apple's text). Apps may show users their own NFTs, "provided that NFT ownership does not unlock features or functionality within the app" ([App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/), last updated 16 October 2026) | Listing and transfer fees charged inside the iOS app fall under Apple's in-app purchase rules, and owned items cannot unlock gameplay there. Many designs keep the market on the web or in builds where these rules do not apply |
| Google Play | Apps with tokenized digital assets must declare them and label in-app products that are tokenized assets; they may not "promote or glamorize any potential earning from playing or trading activities"; paid NFTs of unknown value are allowed only in approved gambling apps; purchased NFTs "should be consumed or used in the game" ([Google Play policy](https://support.google.com/googleplay/android-developer/answer/13607354), checked 9 December 2026) | Do not market resale or creator royalties as a way to earn. No paid randomized item packs |
| Steam | Does not accept "applications built on blockchain technology that issue or allow exchange of cryptocurrencies or NFTs" ([Steamworks onboarding](https://partner.steamgames.com/doc/gettingstarted/onboarding)) | A Steam build leaves out NFT items and the market entirely |

These rules change often, so we re-read them in discovery and again before launch. Your counsel and platform contacts confirm how they apply to your build.

## Setting the Royalty Rate

There is no standard rate for game items, and we do not quote a typical range: published "averages" are rarely sourced and vary by game. What we look at with your economy team:

- **Item prices.** A royalty on a cheap, frequently traded item adds up for the studio but makes small trades feel taxed. Low-price items may carry a lower rate, or none.
- **Liquidity.** Every point of royalty widens the gap between what buyers pay and sellers receive. If items stop trading, there is no royalty to collect.
- **Who earns it.** Studio items and player-made items can carry different rates; ERC-2981 allows a rate per item type.
- **The cap.** The contract stores a maximum, so a later admin error or pressure cannot raise it beyond what players were told.
- **The currency.** ERC-2981 says the royalty is paid in the same unit as the sale. If the market settles in a stablecoin, so does the royalty.
- **Changes.** Lowering a rate is easy to explain; raising one on items players already hold is not. We record who can change what, behind a timelock.

We model the effect of a rate on trading before launch, using the same approach as our [sustainable play-to-earn design](/services/sustainable-play-to-earn-design) work.

## Showing Royalties to Players

Players should see what they will receive before they list an item. In a Unity or Unreal client, the screen shows the sale price, the creator royalty, the studio fee and the seller's net amount. Those figures come from your game server or indexer, which reads the item contract's royalty and the market's fee, not from values typed into the client. The server also stops listings that would fail, such as an item the player has already sold.

Other details we build in:

- A receipt for every sale, showing each share.
- A creator dashboard with earnings per item and payouts.
- Clear wording when an item can only be traded in the game, shown before purchase.
- A log of every change to rates, fees and approved markets.

## Mistakes We Correct

These come up when we review game item royalty plans:

- **"Royalties on every secondary sale."** Only on sales your market or an enforcing marketplace settles. ERC-2981 alone is a request.
- **Royalty logic in the game client.** The client can display a royalty; only the settling contract can pay it.
- **Relying on retired tools.** OpenSea disabled its Operator Filter on 31 August 2023, and collections that had used it lost enforced fees after 29 February 2024. Magic Eden announced in February 2026 that its EVM marketplace would close in March. Older contracts may still be built around either.
- **Unsourced rate benchmarks.** "Typical" game royalty ranges are usually guesses. Set the rate from your item prices and trading model.
- **A royalty that the owner of the item can redirect.** The receiver should be fixed per item type, with changes behind a multisig and timelock.
- **Selling the royalty as earnings.** Marketing resale income to players conflicts with Google Play's rules and pulls items toward investment products.

## Who Does What

| Task | Us | You and your partners |
|---|---|---|
| Item contracts, royalty settings, market contract, approved-market rules | We build them | You approve rates, fees and rules |
| Game client screens and server integration | We build or integrate with your team | Your game team owns the client |
| Economy model and rate setting | We model options with your team | Your economy and product leads decide |
| Creator agreements, IP and content moderation | We build the tools | Your legal and community teams |
| Securities, consumer, gambling and tax review | We build to what counsel decides | Your counsel and tax advisers |
| Store submissions | We prepare builds that fit the rules | Your platform contacts |

## How We Build It

You talk to one project lead from discovery to launch and after. We work in four ways:

- **Full build:** item contracts, the in-game market, creator payouts and the client screens.
- **Team extension:** our engineers join your team to build the contracts or the market.
- **Architecture only:** a design your team builds, with the enforcement choice, contracts, roles and data flows written down.
- **Takeover or rescue:** we review items or a market that is stuck (royalties not being paid, a marketplace that closed, a contract on a retired filter) and fix or migrate it. Inherited code starts with a [blockchain technical due diligence](/tools/blockchain-technical-due-diligence) review.

How an engagement runs:

1. **Discovery:** which items trade, who creates them, which stores and chains, which outside marketplaces matter, and what counsel has decided.
2. **Specification:** the enforcement design, rates, caps, fees, approved markets and who can change each one.
3. **Build and integration:** contracts, the market, payouts, the indexer and the client screens.
4. **Testing:** trades that try to skip the market, rate and fee edge cases, splitter payouts, failed payments and store builds.
5. **Launch:** contracts are independently audited on a frozen commit before launch; see our [smart contract audit process](/process/smart-contract-audit-process).
6. **After launch:** new item types, rate changes and marketplace policy changes go through the same review; see [blockchain maintenance and support](/services/blockchain-post-launch-support).

You own the code, the contracts and admin keys, and the market throughout.

## Cost

Our [GameFi development cost guide](/cost/gamefi-development-cost) lists an in-game marketplace, including audit, from $50,000 (published range $50,000–$110,000), and an NFT in-game asset system, including audit, from $70,000 (published range $70,000–$150,000). Royalties for an existing item contract sit near the first figure; new items, a market and creator payouts sit nearer the second. These are starting points, not quotes, and they exclude legal review, store and payment provider fees. You get a written scope and estimate after a first call.

## Related

- [GameFi development company](/services/gamefi-development-company) for the full game build.
- [Blockchain for gaming](/industries/blockchain-development-gaming) for use cases, store rules and US law in depth.
- [Sustainable play-to-earn design](/services/sustainable-play-to-earn-design) for the economy the royalty sits in.
- [NFT royalty mechanics](/process/nft-royalty-mechanics) for how ERC-2981 works outside games.
- [NFT marketplace smart contract](/services/nft-marketplace-smart-contract) for listing and auction contracts.
- [NFT royalty smart contracts](/blogs/nft-royalty-smart-contracts) for royalty settlement, payment splits, bundles and reporting outside games.
- [NFT art platform development](/services/nft-art-platform-development) for artist royalties.
- [GameFi smart contract suite](/services/gamefi-smart-contract-suite) for other game contracts.

## FAQ

### How do NFT royalties work for game assets?

Each item records a royalty rate and receiver, usually with ERC-2981. When the item is resold through a market that reads it, that share of the price goes to the studio or the item's creator. Your own in-game market can pay it every time; outside marketplaces pay only under their own policy or a contract restriction.

### Can a game enforce royalties on every resale?

On every resale through its own market, yes. Making in-game transfers possible only through that market closes the other on-chain routes. No contract can take a share of a cash sale made outside the game and followed by a direct handover.

### Does OpenSea pay royalties on in-game items?

Creator earnings on OpenSea are optional or enforced. Enforcement needs a contract that follows ERC-721C or ERC-1155C and is set up in OpenSea's creator tools. An item contract with plain ERC-2981 gets optional earnings that the buyer can decline. Checked 9 December 2026.

### What is ERC-721C?

Part of Limit Break's Creator Token Standards, an open-source library under the MIT licence. It adds a transfer validator that lets the creator choose which markets and operators can move tokens, so royalties can be enforced on markets that honour it. It is not a finalized Ethereum standard like ERC-2981.

### What royalty rate should a game item have?

There is no standard rate. Set it from item prices, how often items trade and who earns it, and store a cap in the contract. High rates on cheap items discourage trading, and with no trading there is no royalty.

### How do player creators get paid royalties?

The item records the creator's address and rate when it is first minted. Each sale through the game's market pays the creator's share in the same transaction, or to a splitter if several people share it. A creator agreement covers IP, removals and disputes.

### Do royalties make game items securities?

The SEC and CFTC release of March 2026 lists in-game items among digital collectibles and says a creator royalty does not by itself make a collectible a security, because holders receive no share of it. Paying holders part of game or market revenue changes that. Counsel should review.

### Can iOS games sell NFT items and charge royalties?

Apple's guidelines say apps may use in-app purchase for NFT services such as minting, listing and transferring, and that owned NFTs may not unlock features in the app. Fees charged inside the iOS app therefore follow Apple's in-app purchase rules; many games keep the market on the web.

### What happened to OpenSea's Operator Filter?

OpenSea disabled it on 31 August 2023. Creator fees became optional for new collections from that date, and for collections that had used the filter after 29 February 2024. Enforcement on OpenSea now runs through ERC-721C and ERC-1155C contracts.

### How much does an in-game market with royalties cost?

Our GameFi cost guide lists an in-game marketplace from $50,000 (published range $50,000–$110,000) and an NFT in-game asset system from $70,000 (published range $70,000–$150,000), both including audit. These are starting points, not quotes. You get a written scope and estimate after a first call.

## Plan Your Item Royalties

Tell us which items trade, who makes them, where the game is distributed and which marketplaces matter to your players. A solution architect will show you which enforcement design fits, what it costs players in freedom, and where the royalty will and will not be paid.

**[Book a Free Strategy Call](/contact)**
