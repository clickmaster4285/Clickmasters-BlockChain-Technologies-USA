# 03 — NFT Technical Research

**Checked:** 30 Nov 2026. Sources were official specs and docs, plus GitHub and npm. Several hosts were rate-limited or unreachable from the research machine: ethereum.org (some of the time), solana.com, metaplex, and docs.opensea.io (some of the time).

**Labels:**
- **[V]** I read this on the official page or repository.
- **[S]** Taken from secondary sources or search summaries. Re-check before quoting.
- **[U]** General practice, with no official source fetched.

---

## 0. Findings that change what the page should say

| # | Finding | Source | What it means for the page |
|---|---|---|---|
| 1 | **ERC-2981 only signals royalties.** The spec says "The royalty payment must be voluntary" and "If a marketplace chooses not to implement this EIP, then no funds will be paid for secondary sales." [V] | https://eips.ethereum.org/EIPS/eip-2981 ; OZ: "does not enforce its payment" https://docs.openzeppelin.com/contracts/5.x/api/token/common | Never claim royalties are "automatic" or "perpetual". The **current live page claims "royalty enforcement systems"**, so word this carefully |
| 2 | **OpenSea's Operator Filter is deprecated.** New collections moved to optional fees from 31 Aug 2023. Legacy enforcement ended 29 Feb 2024 [V/S] | https://github.com/ProjectOpenSea/operator-filter-registry | Explain what changed |
| 3 | **OpenSea can enforce earnings only in some cases:** collections created in OpenSea Studio after 2 Apr 2024, and **ERC721-C / ERC1155-C** compatible contracts. Enforced sales work only on OpenSea and on marketplaces that use Limit Break's Payment Processor (currently Magic Eden). The maximum rate is 10% [V] | https://support.opensea.io/en/articles/8867026 (updated 20 Jan 2026) | You *can* get enforced royalties, but only with specific contract designs and on specific marketplaces |
| 4 | **Limit Break Creator Token Standards (ERC721-C)** is a library, not an EIP. Transfer validators restrict which operators can move tokens. The README says it is **not for upgradeable proxies** [V] | https://github.com/limitbreakinc/creator-token-standards | This is a trade-off. Restricting transfers can break wallet-to-wallet or protocol use |
| 5 | **Blur's website (blur.io) was retired on 12 Nov 2026.** Its contracts stay live on-chain [S] | https://decrypt.co/380802 | Don't list Blur as a live marketplace |
| 6 | **Reservoir shut down its NFT API on 15 Oct 2025** [S] | https://crypto.news/reservoir-infra-provider-for-coinbase-and-metamask-shuts-down-nft-services/ | Don't recommend it |
| 7 | **NFT.Storage Classic stopped new uploads on 30 Jun 2024** [S/V] | https://nft.storage/blog/28-june-2024-nft-storage-community-update | Don't recommend it. Mention it as an example of why storage plans need redundancy |
| 8 | **Polygon zkEVM was shut down** (sequencer stopped 3 Jul 2026) [S] | https://forum.polygon.technology/t/sunsetting-polygon-zkevm-mainnet-beta-in-2026/21020 | "Polygon" on the page means Polygon PoS |
| 9 | **Immutable X has been merged into Immutable zkEVM to form "Immutable Chain"** [S, sources conflict on timing] | https://decrypt.co/314139 | Say "Immutable Chain (EVM)". The current page's **"Immutable zkEVM… zero gas fees"** FAQ claim is unverified, so remove it |
| 10 | **ERC-6551 is still in Review. ERC-7572 (contractURI) is still a Draft** [V] | https://eips.ethereum.org/EIPS/eip-6551 ; https://eips.ethereum.org/EIPS/eip-7572 | Don't describe them as finalised standards |
| 11 | **Metaplex docs moved:** developers.metaplex.com now redirects (308) to metaplex.com/docs [V] | https://metaplex.com/docs/ | Update link targets |
| 12 | **OpenZeppelin Defender has been sunset** (see the Web3 research, 03) | https://www.openzeppelin.com/news/defender-sunset-faq | The current page lists it under Integrations. Remove it |
| 13 | **Chainlink VRF is now v2.5.** V1 and V2 were deprecated on 29 Nov 2024 [S] | https://docs.chain.link/vrf | Say "Chainlink VRF". Don't name old versions |
| 14 | **OpenZeppelin version:** v5.7.0 on GitHub, npm `latest` 5.6.1 [V] | https://github.com/OpenZeppelin/openzeppelin-contracts/releases | Write "OpenZeppelin Contracts 5.x" |
| 15 | **ClickMasters' own marketplace contract page** (/services/nft-marketplace-smart-contract) imports `@openzeppelin/contracts/security/ReentrancyGuard.sol`. That is a 4.x path, and in 5.x the module lives under `utils/`. Its page also lists Defender | Site page | Separate fix, out of scope (noted in 10) |

---

## 1. NFT fundamentals (plain language)

- **What an NFT is.** A token with a unique ID inside a smart contract. The contract keeps a ledger saying which wallet owns which ID. Fungible tokens (ERC-20) are interchangeable, like dollars. Each NFT ID is distinct, like a numbered ticket.
  - Source: https://ethereum.org/developers/docs/standards/tokens/erc-721/
- **How ownership is recorded.** `ownerOf(tokenId)` returns the owner's address. A transfer changes that entry and emits a `Transfer` event. Anyone can check ownership by calling the contract or reading those events.
- **What the token ID represents.** Whatever the product defines: an artwork, a seat, a membership tier, a game item, or a certificate. The meaning comes from the **metadata** linked to the token, plus the product's own rules.
- **What the chain does and doesn't prove.** It proves who holds a token and its transfer history. It doesn't prove that the off-chain item exists or is authentic. That still depends on whoever issues the token.
- **How dApps use NFTs.** A dApp can check ownership to unlock content (token gating), admit someone to an event, apply a discount, or show items in a game.

## 2. Standards

| Standard | Status | What it does | Typical use |
|---|---|---|---|
| **ERC-721** | Final [V] | One contract, many unique tokens. `ownerOf`, `transferFrom` / `safeTransferFrom`, `approve` / `setApprovalForAll`, and the receiver hook `onERC721Received`. The metadata (`tokenURI`) and enumeration extensions are **optional** | 1-of-1s, profile-picture collections, certificates, unique tickets |
| **ERC-1155** | Final [V] | Multi-token. `balanceOf(account, id)` and `safeBatchTransferFrom`. One contract can hold both fungible and non-fungible IDs. The URI uses `{id}` substitution (lowercase hex, 64 characters) | Game items, editions, ticket tiers, loyalty tiers |
| **ERC-2981** | Final [V] | `royaltyInfo(tokenId, salePrice)` returns `(receiver, amount)`. It **only signals** royalties and doesn't enforce them | Royalty information for marketplaces that choose to honour it |
| ERC-4906 | Final [V] | `MetadataUpdate` / `BatchMetadataUpdate` events, so marketplaces know when to refresh | Reveals, dynamic NFTs |
| ERC-5192 | Final [V] | Minimal soulbound standard: `locked(tokenId)` | Non-transferable credentials, memberships |
| ERC-4907 | Final [V] | Adds a time-limited "user" role alongside the owner | Rentals |
| ERC-6551 | **Review** [V] | Token-bound accounts, so an NFT can own assets | Game characters with inventories (still experimental) |
| ERC-7572 | **Draft** [V] | `contractURI()` for collection-level metadata | Collection info |
| ERC-721A | **Not an EIP.** A Chiru Labs implementation (v4.3.0) [V] | ERC-721-compliant, with big gas savings when minting several tokens in one transaction | Large drops. **Trade-off:** later transfers and ownership lookups cost more [U] |
| ERC721-C / ERC1155-C | **Not an EIP.** Limit Break library [V] | Restricts which operators can transfer tokens, to make royalty enforcement possible | Royalty-critical collections, with trade-offs |
| Solana (Metaplex Core, Token Metadata, Bubblegum v2 compressed NFTs) | Metaplex programs [S] | Non-EVM. ERC standards **don't apply**. Compressed NFTs keep state in Merkle trees and need a DAS-API RPC to read | Mass airdrops, loyalty at scale |

**Choosing between them:** use ERC-721 when each item is unique and tracked on its own. Use ERC-1155 for editions or multiple item types in one contract, especially where batch transfers matter, as in games and ticket tiers. Use ERC-5192 when tokens must not be resold.

## 3. NFT smart contract development

- **Architecture.** Usually built on OpenZeppelin Contracts 5.x `ERC721` / `ERC1155`, adding the extensions the product needs:
  - `ERC721URIStorage`: per-token URIs. `_setTokenURI` emits ERC-4906.
  - `ERC721Royalty` / `ERC2981`: royalty info. `_setDefaultRoyalty` and `_setTokenRoyalty` use basis points out of 10,000.
  - `ERC721Burnable`.
  - `ERC721Pausable`: you add the pause and unpause functions yourself.
  - `ERC721Enumerable`: the docs flag a "large gas overhead".
  - `ERC721Consecutive`: ERC-2309 batch minting at construction only.
  - Source: https://docs.openzeppelin.com/contracts/5.x/api/token/erc721
- **Minting functions.** Owner mint, public mint with payment, allowlist mint, signature-authorised mint, or claim. Enforce a **supply cap**, **per-wallet and per-transaction limits**, sale **phases**, and price.
- **Allowlists.**
  - **Merkle proofs:** only the Merkle root is stored on-chain, and users submit a proof. OpenZeppelin warns against 64-byte leaves, and its merkle-tree library double-hashes leaves to prevent second-preimage attacks. [V] Sources: https://docs.openzeppelin.com/contracts/5.x/api/utils/cryptography ; https://github.com/OpenZeppelin/merkle-tree
  - **EIP-712 signatures:** a backend signs mint permissions. The domain separator binds the signature to chainId and the contract. Add nonces and expiry to stop replay. Source: https://eips.ethereum.org/EIPS/eip-712
- **Payments.** Native token or ERC-20 payments. Use withdraw patterns or splitters. Avoid sending funds in the middle of a mint.
- **Burn.** For redemption: burn the token to receive a physical item or an upgrade.
- **Access control.** `Ownable2Step` or `AccessControl` roles (minter, admin). Admin actions go through a multisig.
- **Upgradeability.** Proxies (UUPS or transparent) let you fix bugs, but holders have to trust the admin. Immutable contracts are simpler. Note that ERC721-C isn't designed for upgradeable proxies.
- **Contract verification.** Publish the source on Etherscan or Sourcify so marketplaces and users can read it.
- **Gas optimisation.** ERC-721A or ERC-1155 for batch minting. Avoid Enumerable. Use Merkle roots instead of storing allowlists on-chain. Use packed storage. Deploy to an L2.

## 4. Marketplace architecture

- **Contracts.** Listing and sale logic: fixed price, English auctions (with reserve and anti-sniping extensions), Dutch auctions, offers and bids. Fee and royalty payout logic. Escrow or approval-based settlement.
- **Signed off-chain orders.** Most large marketplaces keep orders off-chain as signatures and settle them on-chain. **Seaport 1.6** is the deployed version, at the same address on every chain, and OpenSea uses it for all orders [V]: https://github.com/ProjectOpenSea/seaport. This saves gas when listing, but needs an order-book backend.
- **Royalty safety.** Cap the royalty amount read from `royaltyInfo` so a malicious NFT contract can't take the buyer's payment. ClickMasters' existing marketplace contract page caps it at 10%.
- **Indexer.** Ingests `Transfer`, listing and sale events. Handles chain reorganisations. Fetches and caches metadata, and refreshes it on ERC-4906 events. Feeds search.
- **Backend and API.** Collections, profiles, activity history, search and filtering (traits, price), notifications, analytics, admin and moderation (hide, delist, report), and a media CDN.
- **Frontend.** Wallet connection, listing and buying flows, a clear approval step, and transaction states.
- **External data.** The OpenSea API covers about 30 chains [V]: https://docs.opensea.io/
- **Things to watch.** The approval (`setApprovalForAll`) is the main phishing target, so explain it to users. Validate signed orders, including expiry, nonce and chainId.

## 5. Metadata and storage

- **Structure.** `tokenURI` (721) or `uri` (1155) points to JSON with `name`, `description`, `image`, `attributes`, `animation_url` and `external_url`.
  - Source: OpenSea metadata standards, https://docs.opensea.io/docs/metadata-standards [V]
- **IPFS.** Content addressing: the CID is derived from the content itself, so altered content gets a different CID. **It doesn't guarantee persistence.** Unpinned data can be garbage-collected, so you need pinning, preferably with more than one provider.
  - Source: https://docs.ipfs.tech/concepts/persistence/ [V]
  - Use `ipfs://` URIs in metadata, not a single company's HTTP gateway.
- **Arweave.** Pay once into a storage endowment designed to fund roughly 200 years of replicated storage at current prices. "Permanent" comes from the economic model, not a guarantee.
  - Sources: https://docs.arweave.org/developers/development/overview ; https://arweave.org/ [S]
- **On-chain metadata.** SVG or JSON encoded as `data:` URIs in the contract. It's the most durable option, but costs the most gas and only suits small or generative art. [U]
- **Centralised (HTTPS/cloud).** Cheap and editable, but the token breaks if the server goes away.
- **Immutability.** Freeze metadata after the reveal by locking `baseURI`, emitting an event, and if needed renouncing the setter. Use mutable metadata only for dynamic NFTs, and make it transparent with ERC-4906 events.
- **Lesson from NFT.Storage.** A free service stopped taking uploads in 2024. Storage plans need an owner, a budget and redundancy.

## 6. Minting and collections

- **Single, batch and lazy minting.** Lazy minting means the creator signs a voucher and the buyer mints at purchase. It's a vendor pattern, not a standard. [U]
- **Generative pipeline.** Layer art, set trait rarity weights, check for duplicates, generate images and JSON, and upload to IPFS or Arweave.
  - The current ClickMasters page names HashLips and custom pipelines with trait weighting.
- **Delayed reveal.** Publish a **provenance hash** before the mint. Use placeholder metadata, then reveal using verifiable randomness (Chainlink VRF) or a commit-reveal scheme. Don't use `block.prevrandao` or a timestamp for valuable randomness. [S/U]
  - Source: https://docs.chain.link/vrf
- **Phases.** Allowlist (Merkle or signature), then public. Per-wallet limits, a supply cap, and pause controls.
- **Launchpad.** Multi-collection deployment through factories or clones, creator dashboards, and allowlist management.

## 7. Networks

| Network | EVM? | NFT notes |
|---|---|---|
| Ethereum | Yes | The most collector trust and the deepest marketplaces. Mint gas is highest here |
| Base | Yes | Low fees and a large consumer audience |
| Arbitrum | Yes | Low fees, broad tooling |
| Polygon PoS | Yes | Low fees and a long record of brand and loyalty projects. (zkEVM has been shut down) |
| BNB Chain | Yes | Low fees. BEP-721 and BEP-1155 mirror the ERC standards |
| Avalanche C-Chain | Yes | EVM, and custom L1s are possible |
| Immutable Chain | Yes | Focused on gaming. Check fees and migration status directly with Immutable |
| Solana | **No** | Metaplex standards. Compressed NFTs (Bubblegum v2) make large-scale distribution cheap. Different wallets and tooling |
| Flow | Both | Cadence NFTs have their own standard. Flow EVM supports ERC-721 |

ERC-721 and ERC-1155 contracts behave the same on any EVM chain. **They don't carry over to Solana or Cadence.**

## 8. Use cases: what problem each one solves

| Use case | Problem | How NFTs help | Caveat |
|---|---|---|---|
| Art and collectibles | Proving the original and earning from resales | Provable ownership and provenance, plus royalty signalling | Royalties are optional on most marketplaces |
| Gaming assets | Items locked inside one game | Player-owned items that can be traded | Economy design, and per-action costs |
| Membership and access | Shared passwords, manual member lists | Wallet-verified token gating | Users need wallets (solved with embedded wallets) |
| Ticketing | Counterfeits, secondary sales the organiser can't see | Unique, verifiable tickets with transfer rules | Consumer-protection and resale laws, and door scanning |
| Loyalty | Points that expire unused, and siloed programs | Portable reward tiers customers hold | Adoption among non-crypto customers |
| Certificates and credentials | Forgery, slow verification | Issuer-signed soulbound tokens anyone can verify | Privacy. Keep personal data off-chain |
| Product authentication (phygital) | Counterfeit goods | A digital passport linked to the product (e.g. via NFC chip) | Only as strong as the physical link |
| Real-world assets | Paper-based ownership records | A token representing a claim | Securities law, custody. See asset tokenization |
| Music and entertainment | Direct fan relationships | Editions, access, collectibles | Rights and licensing terms |
| IP licensing | Tracking who holds which rights | Licence terms tied to the token | Legal enforceability happens off-chain |

## 9. Security

- **References:**
  - OWASP Smart Contract Top 10, 2026 edition [V]: SC01 Access Control, SC02 Business Logic, SC05 Input Validation, SC06 Unchecked External Calls, SC07 Arithmetic, SC08 Reentrancy, SC10 Proxy & Upgradeability. https://scs.owasp.org/sctop10/
  - The SWC Registry is no longer maintained [V].
- **NFT-specific risks:**
  - Reentrancy through `onERC721Received` / `onERC1155Received` callbacks. OpenZeppelin warns that `safeTransferFrom` "adds an external call which potentially creates a reentrancy vulnerability". [V]
  - Unprotected mint or withdraw functions.
  - Supply off-by-one errors.
  - Missing per-wallet limits.
  - Signature replay across chains or contracts.
  - Merkle second-preimage attacks.
  - Weak randomness for reveals.
  - Mutable `baseURI` used to swap art after the sale.
  - Rug-pull backdoors, such as hidden owner mints.
  - Approval phishing (`setApprovalForAll`).
  - Marketplace order-signature validation.
  - Royalty-amount abuse.
- **Process:**
  - Unit, fuzz and invariant tests (supply never exceeds the cap, balances stay consistent).
  - Mint-day load testing on testnet.
  - Static analysis with Slither.
  - Peer review.
  - An independent audit for contracts that handle money.
  - Verified source code.
  - Multisig admin.
  - Monitoring.

## 10. User experience

- **Embedded wallets** (email or social login). The current ClickMasters page lists Magic Link onboarding.
- **ERC-4337 paymasters** for gasless minting [V]: https://eips.ethereum.org/EIPS/eip-4337
- **EIP-7702** (Pectra, 7 May 2025) [V]: https://eips.ethereum.org/EIPS/eip-7702
- **Card checkout.**
- **Clear transaction states**, gas estimates, previews, and a mobile-first layout.

## Sources

- https://ethereum.org/developers/docs/standards/tokens/erc-721/
- https://ethereum.org/developers/docs/standards/tokens/erc-1155/
- https://eips.ethereum.org/EIPS/eip-721
- https://eips.ethereum.org/EIPS/eip-1155
- https://eips.ethereum.org/EIPS/eip-2981
- https://eips.ethereum.org/EIPS/eip-4906
- https://eips.ethereum.org/EIPS/eip-5192
- https://eips.ethereum.org/EIPS/eip-4907
- https://eips.ethereum.org/EIPS/eip-6551
- https://eips.ethereum.org/EIPS/eip-7572
- https://eips.ethereum.org/EIPS/eip-712
- https://eips.ethereum.org/EIPS/eip-4337
- https://eips.ethereum.org/EIPS/eip-7702
- https://docs.openzeppelin.com/contracts/5.x/
- https://docs.openzeppelin.com/contracts/5.x/api/token/erc721
- https://docs.openzeppelin.com/contracts/5.x/api/token/common
- https://docs.openzeppelin.com/contracts/5.x/api/utils/cryptography
- https://github.com/OpenZeppelin/merkle-tree
- https://github.com/chiru-labs/ERC721A
- https://github.com/limitbreakinc/creator-token-standards
- https://github.com/ProjectOpenSea/seaport
- https://github.com/ProjectOpenSea/operator-filter-registry
- https://support.opensea.io/en/articles/8867026
- https://docs.opensea.io/docs/metadata-standards
- https://docs.ipfs.tech/concepts/persistence/
- https://docs.arweave.org/developers/development/overview
- https://arweave.org/
- https://metaplex.com/docs/
- https://solana.com/docs (unreachable during research)
- https://docs.chain.link/vrf
- https://scs.owasp.org/sctop10/
- https://swcregistry.io/
