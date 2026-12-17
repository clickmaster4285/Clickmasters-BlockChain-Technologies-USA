<!--
PAGE METADATA (for implementation — not visible copy)
Source: research in 02-competitor-research.md and 03-keyword-research.md; fact-check in 06-fact-check-and-evidence.md
Page type: blog post (technical explainer for founders, CTOs and product teams planning a marketplace), category Guides
SEO title: NFT Marketplace Architecture Explained | Clickmasters
Meta description: How NFT marketplace architecture works: smart contracts, off-chain signed orders, on-chain settlement, indexers, reorgs, metadata caching and royalties.
URL: /blogs/nft-marketplace-architecture
Breadcrumb: Home › Blog › NFT Marketplace Architecture
Primary keyword: NFT marketplace architecture; secondary: NFT marketplace indexer, off-chain orders NFT, NFT order settlement, Seaport signed orders, NFT marketplace components, how NFT marketplaces work
Supports: /services/nft-development-company. Not targeted: NFT marketplace smart contract code (/services/nft-marketplace-smart-contract), royalty mechanics (/process/nft-royalty-mechanics), NFT development cost (/cost/nft-development-cost).
Author: Clickmasters Blockchain Team · Published 12 December 2026
Company claims: none. No benchmarks, volumes or client results.
-->

# NFT Marketplace Architecture Explained: Smart Contracts, Indexers, Off-Chain Orders and Settlement

**An NFT marketplace is a trading system split between the blockchain and ordinary servers. On-chain, NFT contracts record ownership and a settlement contract moves tokens and payment when a trade executes. Off-chain, sellers sign orders without paying gas, an order book stores them, an indexer turns blockchain events into searchable data, and a metadata service caches names, images and traits. The hard parts are keeping off-chain data consistent with the chain, including during chain reorganisations, and making sure that what a user signs is exactly what settles.**

This guide is for founders, CTOs and product teams planning a marketplace, or deciding whether to build one at all. It explains each component, what runs on-chain and off-chain, and the questions to settle before development starts. For the contract code itself, see our [NFT marketplace smart contract](/services/nft-marketplace-smart-contract) page.

> - **Two halves.** The chain is the source of truth for ownership and settlement; servers provide search, listings and speed.
> - **Signed orders, on-chain settlement.** Listing is a free signature; gas is paid only when a trade executes.
> - **The indexer is the product's memory.** Search, filters, prices and activity all come from it, so it must handle reorgs and missed events.
> - **Royalties are a policy choice.** ERC-2981 reports a royalty; your settlement code decides whether it is paid.

---

## What an NFT Marketplace Does

A marketplace lets people list NFTs for sale, find them, agree a price and complete the trade safely. Behind that sit a few jobs:

- **Discovery:** collections, search, traits, prices and activity.
- **Order management:** listings, bids, offers and their cancellation and expiry.
- **Settlement:** swapping the NFT for payment atomically, so neither side can be left short.
- **Fees:** the platform fee and any creator royalty.
- **Trust and safety:** verified collections, hidden scams, reports and moderation.

Only settlement and ownership must be on-chain. Everything else can, and usually should, run off-chain for speed and cost.

## The Main Components of NFT Marketplace Architecture

| Component | Runs | What it does |
|---|---|---|
| NFT contracts (ERC-721, ERC-1155) | On-chain | Record ownership, approvals and token metadata links |
| Settlement contract | On-chain | Validates an order and swaps NFT and payment in one transaction |
| Wallet and front end | Client | Connects wallets, shows listings, asks users to sign orders and transactions |
| Order book service | Off-chain | Stores signed orders, checks they are still valid, serves them to the UI |
| Indexer | Off-chain | Reads blockchain events into a database: transfers, sales, cancellations |
| Metadata and media service | Off-chain | Fetches token metadata and images, caches and resizes them |
| Search engine | Off-chain | Powers trait filters, sorting and full-text search |
| Admin and moderation | Off-chain | Collection verification, delisting, reports, fee settings |
| Monitoring | Off-chain | Alerts on indexer lag, failed settlements and unusual activity |

## NFT Smart Contracts and Settlement Contracts

The **NFT contracts** belong to each collection, not to the marketplace. ERC-721 emits a `Transfer` event "when ownership of any NFT changes by any mechanism" ([EIP-721](https://eips.ethereum.org/EIPS/eip-721)), which is what the indexer later reads.

The **settlement contract** is the marketplace's own code. When a buyer accepts a listing, it checks the order's signature, timing and price, transfers the NFT from seller to buyer, and splits the payment between seller, platform fee and royalty, all in one transaction. If any step fails, the whole transaction reverts.

To move a seller's NFT, the settlement contract (or a helper contract) needs approval. ERC-721's `setApprovalForAll` lets an operator "manage all of `msg.sender`'s assets" ([EIP-721](https://eips.ethereum.org/EIPS/eip-721)). That is powerful: whoever controls the approved contract can move every token in the collection the user approved. It is also the step phishing sites imitate, so the UI must explain it plainly. OpenSea's Seaport protocol uses **conduits**: sellers grant approval to a conduit contract tied to a conduit key, which then transfers tokens on Seaport's behalf ([Seaport documentation](https://github.com/ProjectOpenSea/seaport/blob/main/docs/SeaportDocumentation.md)).

## On-Chain Listings Versus Off-Chain Signed Orders

Early marketplaces stored every listing on-chain, so sellers paid gas to list, change a price or cancel. Most modern marketplaces use **off-chain signed orders** instead.

1. **The seller signs an order.** The order describes what is offered (the NFT), what is wanted (the price and fee splits), start and end times and a counter or salt. It is signed as typed structured data under [EIP-712](https://eips.ethereum.org/EIPS/eip-712), whose domain includes the `chainId` and the `verifyingContract`, so a signature for one chain or contract cannot be reused on another.
2. **The marketplace stores the order** in its order book and shows it as a listing. No gas has been spent.
3. **A buyer fulfils it.** The buyer submits a transaction to the settlement contract with the signed order and payment.
4. **The contract settles.** It verifies the signature, checks the order is still valid and not cancelled, transfers the NFT and pays each recipient. Seaport emits an `OrderFulfilled` event when this completes.

**Cancelling** needs care. Deleting an order from your database does not destroy the signature: anyone who copied it could still submit it. A real cancellation happens on-chain. In Seaport, an offerer can cancel individual orders with `cancel`, or invalidate all orders signed with their current counter at once with `incrementCounter`. Seaport orders can also name a **zone**, an optional account with extra privileges such as cancelling orders, which marketplaces use to add their own rules.

**Build on a proven order protocol or write your own?** Seaport is open source, audited and widely integrated, and it supports listings, offers and complex trades. Write custom settlement only when your rules genuinely need it, such as a closed marketplace for regulated assets, and budget for a full audit.

## Indexers and Blockchain Event Ingestion

A marketplace cannot query the blockchain for "all listings in this collection under 0.1 ETH with a gold background, newest first". Blockchains are built for verifying state, not for that kind of search. The **indexer** fills the gap.

It subscribes to, or polls for, events such as:

- `Transfer` and `TransferSingle`/`TransferBatch` from NFT contracts, to track ownership.
- Fulfilment and cancellation events from the settlement contract, to mark orders filled or cancelled.
- `ApprovalForAll`, to know whether a seller's listings are still executable.
- Metadata update events, to refresh tokens.

It writes them to a database that the API, search engine and analytics read from. Options include a self-hosted indexer reading from RPC nodes, or subgraphs on The Graph. Hosted NFT data APIs can speed up a first version, but several have shut down in recent years, so plan how you would replace one.

**Order validity is a moving target.** A listing can become unfillable without any marketplace event: the seller transfers the NFT elsewhere, revokes the approval, or spends the payment token an offer relies on. The order book must re-check orders when related events arrive, and before showing them, or buyers will hit failed transactions.

## Chain Reorganisations and Confirmation Handling

The most recent blocks on a chain can be replaced by a different version of history, called a **reorganisation** or reorg. A sale your indexer recorded may disappear, or appear in a different block.

A reliable indexer:

- **Tracks block hashes**, not just block numbers, and detects when a stored block's hash no longer matches the chain.
- **Rolls back and replays** events from the fork point when that happens.
- **Labels data by confidence:** shown immediately as "pending", treated as confirmed after a set number of blocks, and final only once the chain finalises it. On Ethereum, time is divided into 12-second slots and 32-slot epochs, and blocks are finalised once they sit under a supermajority link between two checkpoints ([ethereum.org](https://ethereum.org/en/developers/docs/consensus-mechanisms/pos/)), which in practice takes about two epochs, roughly 13 minutes. Layer 2 networks have their own confirmation and finality rules.
- **Is idempotent:** processing the same event twice does not create a duplicate sale.
- **Backfills gaps** after downtime by re-reading block ranges it missed.

Payouts, notifications and anything that cannot be undone should wait for the level of confirmation the business accepts.

## Metadata Retrieval, Caching and Search

Each token's contract stores a link (the token URI) to a JSON metadata file, which links to the image or media. Marketplaces fetch and cache these because the originals can be slow, large or unavailable.

- **Fetch from durable sources.** IPFS links stay available only while someone pins the content; Arweave is paid once; server-hosted metadata breaks if the server does. Use several IPFS gateways and retry with backoff. Our [IPFS vs Arweave vs on-chain storage](/comparison/ipfs-vs-arweave-vs-on-chain-nft) comparison covers the trade-offs.
- **Cache and resize media**, and serve it from a CDN, so collection pages load quickly.
- **Refresh on change.** [EIP-4906](https://eips.ethereum.org/EIPS/eip-4906) defines `MetadataUpdate` and `BatchMetadataUpdate` events that contracts emit when a token's metadata changes, so the indexer knows when to re-fetch. Also offer a manual refresh.
- **Sanitise everything.** Metadata is untrusted input. Strip scripts from SVGs and HTML, validate types and sizes, and never render it without escaping.
- **Index traits for search.** Attributes go into the search engine so users can filter by trait and sort by price or rarity.

## Wallet Connections and Transaction Signing

Users sign two very different things on a marketplace: **messages** (orders, logins), which cost nothing, and **transactions** (approvals, purchases, cancellations), which cost gas and change state.

- Support browser and mobile wallets through WalletConnect, and embedded wallets with email login if your audience is new to crypto.
- Show users what they are signing in plain language: which NFT, which price, which fees, and when it expires.
- Treat approvals as security events. Explain that `setApprovalForAll` lets the marketplace's contract move every token in that collection, and make it easy to see and revoke approvals.
- Simulate transactions before sending where possible, and show clear pending, confirmed and failed states with next steps.

## Fixed-Price Sales, Auctions and Offers

- **Fixed-price listings** are signed sell orders at a set price; the first valid buyer settles them.
- **Offers and collection bids** are signed buy orders, usually in a wrapped or stablecoin token the bidder has approved. The order book must check the bidder still holds and has approved enough of that token.
- **English auctions** (rising bids) are typically run off-chain as bids collected until the end time, then settled as one trade; fully on-chain auctions are simpler to trust but cost every bidder gas. Add a reserve price and a time extension against last-second sniping.
- **Dutch auctions** (falling price) can be expressed as an order whose price decreases over time; the first buyer to accept pays the current price.

## Marketplace Fees and Royalty Handling

The settlement contract splits each payment between seller, platform and, where applicable, creator.

ERC-2981 lets an NFT contract report a royalty rate and recipient, but the standard states that "the royalty payment must be voluntary, as transfer mechanisms such as `transferFrom()` include NFT transfers between wallets" ([EIP-2981](https://eips.ethereum.org/EIPS/eip-2981)). So:

- **Your marketplace decides.** Your settlement code can read ERC-2981 and pay the royalty on every sale it settles.
- **Other marketplaces decide for themselves.** Many major marketplaces treat creator fees as optional for most collections.
- **Wallet-to-wallet transfers pay nothing**, because no sale takes place.
- **Transfer-restricting contracts** can limit which marketplaces may move a token, supporting enforcement there, at the cost of blocking some legitimate wallets and apps.
- **Cap royalty payouts** in your settlement code, so a malicious NFT contract cannot report a royalty that takes the buyer's payment.

Our [NFT royalty mechanics](/process/nft-royalty-mechanics) and [royalty enforcement architecture](/services/nft-royalty-enforcement-architecture) pages go deeper.

## Collection Verification and Moderation

Open marketplaces attract copycat collections, stolen art and phishing links. Plan for:

- **Verified collections**: a badge granted after checking the contract address against the creator's official channels.
- **Spam and scam filtering**: hide unverified copies of popular collections, flag suspicious metadata and links.
- **Reports and takedowns**: a workflow for users and rights holders, with audit logs.
- **Delisting versus on-chain reality**: hiding a token removes it from your interface; it does not remove it from the chain or from other marketplaces.

## Security and Testing Considerations

- **Settlement contract:** unit, fuzz and invariant tests (for example "a trade never pays out more than the buyer paid"), reentrancy protection around token callbacks, signature and replay checks, royalty caps, and an independent audit if you write custom settlement code.
- **Order book:** reject orders with wrong chain, contract, expiry or counter; re-validate before display; rate-limit submissions.
- **Indexer:** reorg tests, replay tests and reconciliation jobs that compare the database with chain state.
- **Front end:** escaping of all metadata, clear signing prompts, protection against look-alike collections.
- **Operations:** monitoring of indexer lag, RPC errors and failed settlements; multisig control of any admin or fee-setting functions.

See our [smart contract audit process](/process/smart-contract-audit-process) and [NFT launch checklist](/tools/nft-launch-checklist).

## Build Versus Integrate an NFT Marketplace

| Option | Good for | Trade-off |
|---|---|---|
| List on existing marketplaces | A collection or brand drop that needs liquidity, not its own trading product | No control over fees, royalties or the experience |
| Embed trading using an existing order protocol | An app or game that wants trading inside its own interface | You still run an order book, indexer and UI |
| Build a custom marketplace on a proven protocol such as Seaport | A product where trading is core and you need your own fees, curation or rules | Full off-chain stack to build and operate |
| Write custom settlement contracts | Regulated or closed marketplaces with rules no existing protocol supports | Highest cost and audit scope |

Most teams should start from the top of this table and move down only when a real requirement forces it.

## NFT Marketplace Architecture Planning Checklist

- Which networks, token standards and payment tokens will you support?
- Will you use an existing order protocol, and which features (listings, offers, auctions) are in the first release?
- Where are orders stored, how are they re-validated, and how are cancellations made on-chain?
- How will the indexer ingest events, handle reorgs and recover from downtime?
- What confirmation level triggers notifications and payouts?
- How is metadata fetched, cached, sanitised and refreshed?
- What is your royalty policy, and how is it capped and implemented in settlement?
- How are collections verified and moderated?
- Who holds admin and fee-setting keys, behind which multisig?
- What will you monitor, and who responds to alerts?
- What will hosting, RPC, indexing, storage and moderation cost each month?

## Frequently Asked Questions

### How does an NFT marketplace work technically?

Sellers sign orders off-chain, which the marketplace stores and displays. When a buyer accepts one, a settlement contract on the blockchain checks the order and swaps the NFT for payment in a single transaction. An indexer reads blockchain events into a database to power search, prices and activity.

### Why does an NFT marketplace need an indexer?

Because blockchains cannot answer search queries such as "all listings in this collection under a price, filtered by trait". The indexer reads transfers, sales and cancellations from the chain into a database that the marketplace's API and search engine can query quickly.

### What are off-chain orders in an NFT marketplace?

Signed messages in which a seller or bidder commits to a trade on stated terms. They cost no gas to create. The trade only touches the blockchain when someone fulfils the order through the settlement contract.

### How do you cancel an off-chain NFT listing safely?

On-chain. Removing it from the marketplace database does not invalidate the signature. Protocols such as Seaport let users cancel individual orders, or invalidate all their existing orders at once by incrementing a counter.

### How do marketplaces handle chain reorganisations?

The indexer stores block hashes, detects when recent blocks are replaced, rolls back the affected data and replays events from the new chain. Irreversible actions wait until the transaction has enough confirmations or is finalised.

### Do NFT marketplaces have to pay royalties?

No. ERC-2981 only reports a royalty; each marketplace decides whether to pay it. A marketplace can pay royalties on every sale it settles, and transfer-restricting contracts can support enforcement on compatible marketplaces, with trade-offs.

### Should I build my own NFT marketplace?

Only if trading is central to your product and you need control over fees, curation or rules. Otherwise, listing on existing marketplaces or embedding trading through an existing order protocol is cheaper and faster.

## Sources

- Ethereum Improvement Proposals: [EIP-721](https://eips.ethereum.org/EIPS/eip-721), [EIP-712](https://eips.ethereum.org/EIPS/eip-712), [EIP-2981](https://eips.ethereum.org/EIPS/eip-2981), [EIP-4906](https://eips.ethereum.org/EIPS/eip-4906).
- OpenSea, [Seaport documentation](https://github.com/ProjectOpenSea/seaport/blob/main/docs/SeaportDocumentation.md).
- ethereum.org, [Proof-of-stake](https://ethereum.org/en/developers/docs/consensus-mechanisms/pos/).

## Related Guides and Services

- [NFT development company](/services/nft-development-company): contracts, minting platforms and custom marketplaces
- [NFT marketplace smart contract](/services/nft-marketplace-smart-contract): annotated listing, auction and settlement code
- [NFT royalty enforcement architecture](/services/nft-royalty-enforcement-architecture): designs that enforce creator fees, and their trade-offs
- [IPFS vs Arweave vs on-chain NFT storage](/comparison/ipfs-vs-arweave-vs-on-chain-nft): keeping metadata available
- [NFT development cost](/cost/nft-development-cost): indicative budgets for marketplaces and minting platforms
- [Crypto wallet development](/services/crypto-wallet-development): wallet and onboarding options

## Plan Your NFT Marketplace With Us

Tell us what will trade on your marketplace, who will use it and which rules matter, such as fees, curation or royalties. We will recommend whether to integrate, build on a proven order protocol or write custom settlement, and outline the indexer, storage and moderation you will need.

**[Book a Scoping Call](/contact)** · [See our NFT development services](/services/nft-development-company)

*This guide is general information, current to 12 December 2026.*
