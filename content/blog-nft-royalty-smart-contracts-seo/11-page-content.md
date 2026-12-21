# NFT Royalty Smart Contracts: ERC-2981, ERC-721C and Royalty Settlement Design

A creator sets a 5% royalty, the collection sells out, and the secondary market gets busy. Months later the royalty income is a fraction of what the trading volume suggested. Nothing in the contract failed. The royalty was a number that each marketplace could read and then choose to pay or not, and much of the trading happened in places that chose not to, or never saw a sale price at all.

Any team building NFT royalty smart contracts runs into this. Royalty income depends on two pieces of code that are usually written by different people: the NFT contract, which publishes the royalty and may restrict transfers, and the settlement contract, which moves the money when a sale happens. This guide is for NFT marketplace founders, Web3 businesses, gaming studios, commercial creators and the engineers who build for them. It covers:

- how royalty information is represented and queried, and what ERC-2981 does not do;
- the difference between signalling a royalty and enforcing it;
- transfer restrictions with the Creator Token Standards (ERC-721C and ERC-1155C);
- royalty settlement: atomic payment splitting, caps and lookups;
- worked examples for fixed-price sales, offers, auctions, bundles and partial fills;
- gifts and direct transfers, cross-marketplace composability and game items;
- configuration, reporting, security and testing.

Each design choice has its own page on our site, and this guide links to them rather than repeating them. Enforcement designs are compared on [NFT royalty enforcement architecture](/services/nft-royalty-enforcement-architecture), listing and auction code is on [NFT marketplace smart contract](/services/nft-marketplace-smart-contract), and in-game trading is on [NFT royalties for game assets](/services/nft-game-asset-royalties).

## How NFT Royalty Information Is Represented

The common format on EVM chains is [ERC-2981](https://eips.ethereum.org/EIPS/eip-2981), a Final-status standard first proposed in 2020. It adds one read function to an ERC-721 or ERC-1155 contract. A marketplace calls royaltyInfo with a token ID and a sale price, and the contract returns a receiver address and a royalty amount. The standard describes it as "Called with the sale price to determine how much royalty is owed and to whom."

A few rules in the standard shape everything that follows:

- **The royalty is a percentage.** Implementers "MUST calculate a percentage" of the sale price and "MUST NOT return a fixed/constant royaltyAmount". Rounding up or down is allowed.
- **Same currency as the sale.** Marketplaces "MUST pay the royalty in the same unit of exchange" as the sale price. A sale in WETH pays the royalty in WETH. The contract itself doesn't know which currency is being used.
- **One receiver per query.** The function returns one address. Splitting income between a creator, collaborators and a publisher happens behind that address, in a split contract or off-chain.
- **No payment mechanism.** The standard says "This EIP does not specify the manner of payment to the royalty recipient." Its interface has no event for royalty changes.

OpenZeppelin's ERC2981 implementation, which most new collections use, stores a default royalty for the whole contract and optional per-token overrides. Rates are fractions of the sale price in basis points by default (a denominator of 10,000), the receiver cannot be the zero address, and the rate cannot exceed 100% ([OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts/5.x/api/token/common)). That last point matters for marketplaces: "ERC-2981 allows setting the royalty to 100% of the price."

Older collections that predate ERC-2981 publish royalties in other formats, or not at all. The [Royalty Registry](https://github.com/manifoldxyz/royalty-registry-solidity) was built for this. Its Royalty Engine "provides a common interface to unify the lookup for various royalty specifications" (Rarible, Foundation, Manifold and EIP-2981), and returns a list of recipients and a list of amounts. The owner of a token contract can register an override that points the lookup to another contract, which lets a legacy collection add royalties without redeploying.

## Royalty Signalling Versus Royalty Enforcement

ERC-2981 communicates royalty information. It does not force anyone to pay it. The standard says so in its first paragraph: "The royalty payment must be voluntary, as transfer mechanisms such as transferFrom() include NFT transfers between wallets, and executing them does not always imply a sale occurred." OpenZeppelin's documentation puts it more plainly: ERC-2981 "only specifies a way to signal royalty information and does not enforce its payment."

The reason is structural. An NFT transfer function moves a token from one address to another. It never sees the payment. As a16z crypto's analysis puts it, "NFT smart contracts have no idea if there is a sale price associated with a transfer" ([a16z crypto](https://a16zfrontier.com/posts/article/how-nft-royalties-work)). The payment happens in the marketplace's settlement contract, or off-chain, or not at all.

So royalty enforcement can only come from one of two places:

1. **The settlement layer.** A marketplace pays the royalty on every sale it settles because its own contract does so. This works only for sales on that marketplace.
2. **The token layer.** The NFT contract refuses transfers that don't go through approved settlement code. This pushes enforcement onto every venue, at the cost of where and how the token can move.

Every enforceable NFT royalty design is a combination of the two. Neither one guarantees royalties on every transfer, because neither can see a payment that happens outside the chain.

## Transfer Restrictions With the Creator Token Standards

Limit Break's [Creator Token Standards](https://github.com/limitbreakinc/creator-token-standards) are the most widely used token-layer approach. ERC721-C "Extends OpenZeppelin's ERC721 implementation, adding creator-definable transfer security profiles", and ERC1155-C does the same for ERC-1155. The library is MIT-licensed. It is not a finalized Ethereum standard in the way ERC-2981 is; the "ERC" in the name is a label.

The collection calls an external transfer validator on each transfer, and the validator applies rules the creator sets. In the current [Version 5 validator](https://github.com/limitbreakinc/creator-token-transfer-validator), the numbered security levels from earlier versions are replaced by rulesets:

| Ruleset | What it allows | Royalty effect |
|---|---|---|
| Vanilla | "Allows all transfers." | None; equivalent to ERC-2981 alone |
| Blacklist | All transfers unless the operator is blocked by address or code hash | Blocks known non-paying venues, after they are known |
| Whitelist (the default) | "Blocks all transfers, unless allowed through an authorizer, a whitelist, or other whitelisting option." | Trading only through approved operators |
| Soulbound | "Blocks all transfers." | Not for traded assets |

The Whitelist ruleset has options that decide what happens to transfers an owner makes directly. By default, owner-initiated (OTC) transfers from ordinary wallets are allowed, while OTC transfers from smart wallets and EIP-7702 delegated accounts are blocked. Creators can also block all OTC transfers, or block transfers to smart wallets and unverified receivers. The validator repository's own view is that "OTC (owner-initiated transfers) has not led to any significantly scalable ways to get around creator royalties."

Three practical points from the documentation:

- **The owner controls the rules.** Only the collection contract, its owner or an admin can change the ruleset and lists. Limit Break's README says it "is strongly encouraged to transfer ownership of your contracts to a multi-sig".
- **The validator can be swapped.** A live collection can call setTransferValidator to move to a new validator version. That is useful for upgrades and is also an admin power to protect.
- **Defaults are managed by Limit Break.** The default lists include Payment Processor, and the README says the default ruleset "may be patched and upgraded by Limit Break as EVM evolves". Collections that need fixed rules should use their own lists and ruleset.
- **Marketplace support is per marketplace.** [OpenSea's developer docs](https://docs.opensea.io/docs/creator-fee-enforcement) (updated August 2026) say creator earnings enforcement on Seaport works for ERC721-C and ERC1155-C tokens whose owner sets the StrictAuthorizedTransferSecurityRegistry as the validator, with orders that use a signed zone to attest that creator fees are included.

The trade-off is composability. Every protocol that needs to move the token, from lending markets and bridges to staking contracts and some smart wallets, has to be allowed by the rules. a16z's summary is accurate: "The more strictly the creator prevents transfers, the less composable the NFT."

## Royalty Implementation Approaches Compared

| Approach | Where the royalty is paid | Venue reach and liquidity | Wallet and DeFi composability | Owner freedom | Main weakness |
|---|---|---|---|---|---|
| ERC-2981 only | Wherever a marketplace chooses to pay | Every ERC-721 or ERC-1155 venue | Full | Full | Royalty is optional on venues that don't pay |
| Marketplace-level enforcement | Every sale your settlement contract settles | Unchanged for the token | Full | Full | Covers only your own venue |
| Creator Token Standards, Blacklist | Venues that are not blocked and choose to pay | Most venues | High | Full | Reactive: a new venue or wrapper works until it is blocked |
| Creator Token Standards, Whitelist with OTC allowed | Approved operators, such as enforcing marketplaces | Approved operators only | Only allowed protocols can move the token | Owners can still send directly from ordinary wallets | Off-platform sale followed by a direct transfer |
| Creator Token Standards, Whitelist with OTC blocked | Approved operators only | Approved operators only | Lowest | Gifts and moves between own wallets need an approved path | User friction and support load |
| Closed market (single venue) | Every trade, in your market | Your market only | Minimal outside your system | None outside your market | Liquidity depends on one venue |

There is no row that pays royalties on every transfer everywhere. Stronger enforcement moves royalty income up and liquidity, interoperability and user freedom down. The [enforcement architecture](/services/nft-royalty-enforcement-architecture) page covers how to choose between them for a given collection.

## Marketplace-Level Royalty Settlement: The Atomic Sale

On the settlement side, a royalty-aware sale is one transaction that either completes every payment or reverts:

1. **Validate the order.** Check the signature, expiry, nonce, price, currency and that the seller still owns and has approved the token.
2. **Look up the royalty.** Call royaltyInfo on the collection (or the Royalty Engine for older collections) with the price of this token in this sale.
3. **Apply the marketplace's policy.** Cap the amount, skip a zero amount (the standard says marketplaces "SHOULD NOT send a zero-value transaction"), and decide what happens if the lookup reverts or uses too much gas.
4. **Pay everyone and move the token.** Pay the royalty receiver, the platform fee to the treasury and the remainder to the seller, then transfer the NFT. If any payment fails, the whole sale fails, so nobody receives an NFT without paying or is paid without delivering.
5. **Emit an event for each payment** with the order, collection, token, currency, recipient and amount, so reporting doesn't depend on guessing from transfers.

The cap is not optional. A marketplace calls royaltyInfo on contracts it doesn't control, and a malicious or misconfigured contract can report a royalty equal to the entire price. Settlement code should cap it, for example at 10%, or allow higher rates only for verified collections. The [NFT marketplace smart contract](/services/nft-marketplace-smart-contract) page shows the listing and auction code around this step, and our [NFT marketplace architecture](/blogs/nft-marketplace-architecture) guide covers the indexers and order books around the contract.

### Distribution between creators, collaborators, publishers and the platform

The royalty and the platform fee are different payments with different owners. The platform fee belongs to the marketplace's treasury. The royalty belongs to whoever the collection names. When several people share the royalty, that address is usually a split contract.

Taking the open-source [0xSplits v1 contracts](https://github.com/0xSplits/protocol) as an example: a split holds a list of recipients and percentages that must add up to exactly 100%. Anyone can trigger a distribution, which credits each recipient's share, and recipients withdraw from there. A split with no controller is immutable; one with a controller can change recipients. An optional distributor fee of up to 10% rewards whoever triggers the distribution. Splits recommends its v2 contracts for new splits, and states that it no longer runs the protocol Explorer or data API, so plan your own reporting rather than relying on theirs.

Per-token receivers handle cases where different tokens owe different people: OpenZeppelin's per-token royalty lets a user-generated item pay its own creator while the rest of the collection pays the studio.

## Transaction Scenarios and Royalty Calculations

The examples below are illustrations with round numbers, not recommendations. Each uses a 2.5% platform fee.

### Fixed-price sale with a three-way split

A buyer pays 2 ETH for a token with a 5% royalty paid to a split (creator 70%, collaborator 20%, publisher 10%).

| Payment | Calculation | Amount |
|---|---|---|
| Royalty to split | 5% of 2 ETH | 0.10 ETH |
| Creator (via split) | 70% of 0.10 ETH | 0.07 ETH |
| Collaborator (via split) | 20% of 0.10 ETH | 0.02 ETH |
| Publisher (via split) | 10% of 0.10 ETH | 0.01 ETH |
| Platform fee | 2.5% of 2 ETH | 0.05 ETH |
| Seller | 2 − 0.10 − 0.05 | 1.85 ETH |

All of it settles in the sale transaction. The split pays its recipients later, when a distribution is triggered.

### Accepted offer in WETH

A collector offers 1.5 WETH and the holder accepts. The royalty is 0.075 WETH (5%), the platform fee 0.0375 WETH and the seller receives 1.3875 WETH. Because the royalty must be paid in the sale's unit of exchange, the settlement contract pays it in WETH, not ETH. Collection-wide offers work the same way, but the token ID is only known when the offer is accepted, so the royalty lookup must happen at acceptance with the token actually delivered.

### Auction with a royalty change during bidding

An auction opens with a 1 ETH reserve and closes at 3.2 ETH. At settlement the royalty is 0.16 ETH at 5%. If the creator raised the rate to 10% while the auction was running, a lookup at settlement would take 0.32 ETH from the seller. Decide in advance whether to read the royalty at settlement or snapshot it when the auction opens, and show the seller which one applies.

### Bundle across two collections

A seller lists three tokens for 3 ETH together: A1 and A2 from collection A (5% royalty) and B1 from collection B (10%). ERC-2981 is queried per token with that token's price, so the bundle price has to be split between the tokens first:

| Allocation | A1 | A2 | B1 | Total royalty |
|---|---|---|---|---|
| Equal (1 / 1 / 1 ETH) | 0.05 | 0.05 | 0.10 | 0.20 ETH |
| Seller-declared (1.4 / 1.4 / 0.2 ETH) | 0.07 | 0.07 | 0.02 | 0.16 ETH |

The seller-declared allocation shifts value onto the lower-royalty collection and cuts collection B's royalty from 0.10 to 0.02 ETH. A marketplace needs a policy: limit bundles to one collection, require per-token prices in the signed order and check them against a reference such as recent sales, or apply the highest rate in the bundle to the whole price. Each has a cost. The first limits product features, the second needs a price reference, and the third overpays collection A's creator.

### Partial fill of an ERC-1155 listing

A seller lists 10 units of an ERC-1155 item at 0.03 ETH each, and a buyer takes 4. The sale price for this fill is 0.12 ETH, and at a 7.5% royalty the royalty is 0.009 ETH. Query the royalty once on the total fill price, not per unit and then multiplied: the standard lets implementations round, and rounding per unit can add up to a visible error on cheap items with many units.

## Direct Transfers, Gifts and the Zero-Price Sale

A direct transfer between wallets can be a gift, a move to the owner's cold wallet, an over-the-counter sale paid on another chain, or a sale settled in cash. On-chain they look identical. The ERC-2981 rationale says it directly: "It is impossible to know which NFT transfers are the result of sales, and which are merely wallets moving or consolidating their NFTs."

That leaves three options, each with a cost:

- **Allow direct transfers** and accept that some sales will avoid the royalty. This keeps gifts, wallet moves and custody migrations simple.
- **Block direct transfers** with a Whitelist ruleset that blocks OTC. Every move then needs an approved path, including moving to a new wallet, which creates support work.
- **Charge on transfer anyway.** A flat transfer fee is not a royalty, because the contract has no price to take a percentage of, and it also taxes gifts.

A related loophole is the zero-price sale: a buyer and seller use a royalty-paying venue to transfer the token at a price of zero (or close to it) and settle the real price on the side. a16z's analysis describes this as a way around even allowlist designs. Some settlement systems let creators set minimum prices, which raises the cost of the loophole without closing it. Report these transfers as "settled at zero or near-zero price" rather than pretending to know they were sales.

## Cross-Marketplace Compatibility and Composability

Royalty settings travel with the NFT contract, so cross-marketplace NFT royalties depend on two things. Each venue has to read the same royalty information, and the token's transfer rules have to let that venue's contracts move it.

- **Use ERC-2981 even when you restrict transfers.** It is the format most venues read. Restricted collections still need it to publish the rate and receiver.
- **Register legacy collections** in the Royalty Registry rather than redeploying, so engines that use it find the right receiver.
- **List what has to move the token before you choose a ruleset**: marketplaces, lending protocols, bridges, staking contracts, custody providers and smart wallets. Each one not on the allowlist either needs an exception or cannot hold the token.
- **Check each marketplace's current policy before launch.** Royalty policies have changed several times since 2022. Our [game asset royalties](/services/nft-game-asset-royalties) page lists the positions we confirmed in December 2026, with sources.

## NFT Game Asset Royalties and In-Game Trading

Games are where the stricter designs make most sense. Items usually get their value from the game, trades often happen in the game's own market, and players already expect items to have trading rules. The settlement rules above still apply. Royalties are reliable on trades the game's market settles, a per-item receiver can pay a player creator, and the studio's share is a separate payment from the platform fee. The rate setting, store rules and UGC revenue shares for game items are covered on [NFT royalties for game assets](/services/nft-game-asset-royalties).

## Royalty Configuration, Monitoring and Reporting

Royalty settings are money settings, and they deserve the same controls as a treasury.

**Configuration and admin controls:**

- Hold the royalty receiver, the rate and the transfer validator settings in a multisig, not a single deployer key.
- Put rate increases behind a timelock and announce them, so sellers with open listings aren't surprised.
- Emit your own events when the rate, receiver or validator changes. ERC-2981 has only a read function, so indexers can't see changes unless your contract announces them.
- Decide who can change split recipients. An immutable split protects collaborators; a mutable one lets a publisher replace a departed collaborator.

**Monitoring and reporting:**

- Record royalty owed (the capped royaltyInfo result at the sale price) and royalty paid for every sale your marketplace settles, from your own payment events.
- Count transfers that didn't go through a royalty-paying venue separately. They are not "missed royalties": some are gifts and wallet moves.
- Reconcile the split contract: royalties received, distributions triggered and withdrawals by each recipient.
- Alert on royalty lookups that revert, return amounts above the cap or change between listing and sale.

## Security, Upgradeability and Testing

**Security risks in royalty settlement:**

- **Inflated royalties.** Cap amounts and reject or limit unverified collections, because the standard permits a 100% royalty.
- **Hostile royalty receivers.** If the receiver is a contract that reverts on payment, a push payment can block every sale of the collection. Either accept that the creator can only block their own sales, or credit the royalty to a balance the receiver withdraws.
- **Expensive or reverting lookups.** Limit the gas for royalty lookups and define a fallback, such as paying no royalty and flagging the sale, or refusing the sale.
- **Reentrancy.** Payments and token transfers call external code. Update state before external calls and use a reentrancy guard.
- **Unusual ERC-20 tokens.** Allow-list payment tokens; fee-on-transfer and rebasing tokens break exact payout maths.

**Upgradeability:** an upgradeable settlement contract can fix bugs, and it can also change the royalty policy on every collection at once. If you use a proxy, put upgrades behind a timelock and multisig. Our [smart contract upgrade patterns](/services/smart-contract-upgrade-patterns) page covers the options. On the token side, the transfer validator address is effectively an upgrade path: it should have the same controls as the contract owner.

**Testing:** the most useful tests are invariants rather than single examples:

- The seller payment, platform fee and all royalties always add up to exactly the price paid.
- No royalty ever exceeds the cap, and a zero royalty sends no payment.
- Bundle allocations add up to the bundle price.
- A reverting receiver, a reverting lookup and a gas-heavy lookup each produce the defined fallback.
- Partial fills and rounding never pay out more than the buyer paid.

Fuzz prices, rates and quantities, run fork tests against the real Royalty Engine and validator contracts, and have custom settlement code independently audited before it holds user funds. [Smart contract development](/services/smart-contract-development) and [blockchain QA and testing strategy](/services/blockchain-qa-testing-strategy) cover how we test contracts like these.

## Frequently Asked Questions

### Does ERC-2981 enforce NFT royalties?

No. ERC-2981 is a read function that tells a marketplace the royalty receiver and amount for a sale price. The standard says the payment "must be voluntary", because a transfer doesn't reveal whether a sale happened. Payment depends on each marketplace's settlement code, or on transfer restrictions added to the token contract.

### What is ERC-721C, and does it guarantee royalties?

ERC721-C is part of Limit Break's open-source Creator Token Standards. It adds a transfer validator that can block transfers by unapproved operators, so sales must go through venues that pay creator fees. It does not guarantee royalties everywhere: owners can still transfer directly unless OTC is blocked, a sale can be settled off-chain, and every protocol the token must move through has to be allowed.

### How are royalties calculated on offers, auctions and bundles?

The royalty is a percentage of the price for that token in that sale, paid in the same currency. Offers use the accepted price, auctions the final price (or a rate snapshot taken at the start, if the marketplace says so), and bundles need the total split between tokens before each token's royalty is looked up. ERC-1155 partial fills use the price of the units actually sold.

### Can NFT royalties be split between several creators?

Yes, but not inside ERC-2981, which returns one receiver per token. The usual pattern is to set the receiver to a split contract that divides income by fixed percentages, or to use per-token receivers when different tokens owe different creators. The marketplace pays the split, and recipients withdraw their shares from it.

### Do royalties apply to wallet-to-wallet transfers or gifts?

Not under ERC-2981, because a transfer has no sale price. Collections can block direct transfers with a transfer validator, which also blocks gifts and moves between the owner's own wallets unless an approved path is provided. Most collections allow direct transfers and accept that some sales will avoid the royalty.

### Which NFT marketplaces enforce creator royalties?

Policies vary and change. OpenSea's developer documentation describes enforcement for ERC721-C and ERC1155-C collections configured with its supported transfer validator; other collections and other venues may treat royalties as optional. Check each venue's current documentation before launch, and only count on royalties from trades settled by contracts you have reviewed.

## Where ClickMasters Fits

We design and build the contracts on both sides of the royalty: NFT contracts with ERC-2981 and, where it fits, Creator Token Standards rulesets, and marketplace settlement contracts with capped royalty lookups, payment splitting, offers, auctions and bundles. We also set up the reporting and admin controls around them, and test them with invariant and fork tests. We don't promise royalty income; we build the system so that you know which trades pay, and why.

## Related Guides and Services

- [NFT royalty enforcement architecture](/services/nft-royalty-enforcement-architecture) for choosing between signal-only, transfer-restricted and closed-market designs.
- [NFT marketplace smart contract](/services/nft-marketplace-smart-contract) for listing, auction and settlement code with capped royalties.
- [NFT royalties for game assets](/services/nft-game-asset-royalties) for in-game markets, player creators and store rules.
- [NFT marketplace architecture](/blogs/nft-marketplace-architecture) for indexers, signed orders and settlement around the contract.
- [Smart contract upgrade patterns](/services/smart-contract-upgrade-patterns) for proxies, timelocks and upgrade governance.

## Plan Your Royalty Architecture

Tell us what will trade, where it should trade and who should be paid. We will map which transfers your design can charge, recommend an enforcement level and a settlement design, and outline the split, reporting and testing work before any code is written.

## Sources

- Ethereum Improvement Proposals: [EIP-2981, NFT Royalty Standard](https://eips.ethereum.org/EIPS/eip-2981).
- OpenZeppelin: [Contracts 5.x, token common (ERC2981)](https://docs.openzeppelin.com/contracts/5.x/api/token/common).
- Limit Break: [Creator Token Standards](https://github.com/limitbreakinc/creator-token-standards) and [Creator Token Transfer Validator](https://github.com/limitbreakinc/creator-token-transfer-validator).
- OpenSea Developer Docs: [Creator fee enforcement](https://docs.opensea.io/docs/creator-fee-enforcement) (updated August 2026).
- Manifold: [Royalty Registry contracts](https://github.com/manifoldxyz/royalty-registry-solidity).
- 0xSplits: [Protocol contracts](https://github.com/0xSplits/protocol).
- a16z crypto: [How NFT royalties work: Designs, challenges, and new ideas](https://a16zfrontier.com/posts/article/how-nft-royalties-work) (June 2024).
