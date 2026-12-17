---
path: /comparison/ipfs-vs-arweave-vs-on-chain-nft
keywords: ipfs nft | nft metadata storage
title: NFT Metadata Storage: IPFS vs Arweave vs On-Chain
description: NFT metadata storage compared: how an IPFS NFT works, pinning and gateways, Arweave permanence, on-chain SVG, mutability and Solana metadata.
label: NFT metadata storage in depth
---

## How an IPFS NFT actually works

An IPFS NFT does not store the image in the token. The smart contract stores a pointer, and the pointer leads to a JSON metadata file, which in turn points to the image. The chain looks like this:

1. The contract's `tokenURI(tokenId)` returns something like `ipfs://<metadata-CID>/42.json`.
2. That JSON file holds the name, description, attributes and an `image` field such as `ipfs://<image-CID>/42.png`.
3. A wallet or marketplace fetches both files through an IPFS gateway and renders the token.

This works the same way on every major NFT network, so the storage decision is separate from the chain decision. If you have not chosen a chain yet, compare [NFT networks](/listicles/best-blockchain-for-nfts) first.

The important property is that an IPFS address is a content identifier (CID): a hash of the file itself. If anyone changes a single byte of the image or the JSON, the CID changes. So an IPFS NFT is tamper-evident. What IPFS does not guarantee is that anyone keeps serving the file. That is the job of pinning.

## Pinning: the part that keeps IPFS NFT metadata online

A file on IPFS stays available only while at least one node "pins" it, meaning it stores and serves it. If every node holding your files deletes them, the CID still exists in your contract but resolves to nothing, and the token shows a blank image.

For reliable IPFS NFT metadata, we use three layers:

- **A paid pinning service** (for example Pinata or Filebase) as the primary copy, on an account owned by the project, not by an individual developer.
- **A second, independent pin**, either a second provider or a self-hosted IPFS node, so one vendor's policy change or billing lapse cannot take the collection offline.
- **A Filecoin storage deal or an Arweave backup** for long-term persistence.

Free pinning tiers have changed more than once. The original free NFT.Storage upload service stopped accepting new uploads in 2024, so do not plan a new collection around a free tier being available for decades. Treat pinning as an ongoing operating cost, even if it is small.

## IPFS NFT best practices for collections

- **Use `ipfs://` URIs in the contract, not gateway URLs.** A hard-coded `https://somegateway.io/ipfs/...` link breaks if that gateway shuts down. Marketplaces and wallets resolve `ipfs://` through their own gateways.
- **Upload the folder, not single files.** Uploading the whole metadata directory gives one root CID, so the contract stores one `baseURI` and appends the token ID.
- **Use CIDv1.** It is case-insensitive and works in browser subdomain gateways.
- **Reveal mechanics:** for a hidden-then-revealed drop, the contract switches `baseURI` from a placeholder CID to the final CID. Emit the ERC-4906 `BatchMetadataUpdate` event so marketplaces refresh.
- **Freeze when done.** Once the reveal is final, lock the `baseURI` (for example, a one-way `freezeMetadata()` function) so holders know the metadata will not change later.

## NFT metadata storage options compared by risk

The table above compares cost. For NFT metadata storage decisions we also compare what can go wrong:

| Risk | IPFS (pinned) | Arweave | On-chain |
|---|---|---|---|
| Files disappear | If all pins lapse | Low: storage is paid up front for the long term | None while the chain runs |
| Content changed after mint | Not possible for a given CID; possible if the contract owner can change `baseURI` | Not possible for a given transaction ID; same contract caveat | Only if the contract allows it |
| Gateway outage | Images fail to load until another gateway is used | Images fail to load until another gateway is used | Not applicable |
| Main operating cost | Ongoing pinning fees | One-time upload fee, priced in AR | Gas at mint or deploy |

The pattern is clear: permanence of files and permanence of the pointer are two separate questions. Good NFT metadata storage needs both, which means durable storage and a contract that cannot silently switch to a different `baseURI`.

## NFT metadata storage on Solana

On Solana, the Metaplex standards play the role of `tokenURI`. Each NFT has a metadata `uri` field pointing to an off-chain JSON file in the same general shape as the Ethereum one. Arweave is the most common choice for Solana NFT metadata storage, usually uploaded through Irys or a similar bundling service, though IPFS works as well. Compressed NFTs store token data in a Merkle tree to cut mint costs, but the off-chain JSON and image still need durable storage.

## Choosing NFT metadata storage: our checklist

1. **What is the token worth, and for how long?** A low-cost membership pass can live on pinned IPFS; a high-value art piece deserves Arweave or on-chain storage.
2. **Will metadata change?** Dynamic NFTs (game items, evolving art) need an update path; fixed art should be frozen.
3. **Who pays for storage in year five?** If nobody will, use Arweave or on-chain storage instead of a setup that depends on a pinning bill.
4. **Does the image fit on-chain?** Small SVG or generative art can live in the contract; photos and video cannot.

Our [NFT development](/services/nft-development-company) team sets up storage, reveal mechanics and metadata freezing as part of every collection, and our [NFT launch guide](/howto/how-to-launch-nft-collection) covers the steps around it.

## FAQ

### What is an IPFS NFT?

An IPFS NFT is a token whose metadata and media are stored on IPFS and referenced by content hash (CID) from the smart contract. The token itself lives on the blockchain; the files live on IPFS nodes that pin them.

### Can IPFS NFT images disappear?

Yes, if no node keeps the files pinned. The CID will still be in the contract, but nothing will serve it. Paid pinning with a second backup, or an Arweave copy, prevents this.

### Is Arweave better than IPFS for NFT metadata storage?

For permanence, usually yes, because storage is paid once up front for the long term. IPFS is more flexible and widely supported, and works well when pinning is managed properly. Many projects use both: IPFS for compatibility and Arweave as the permanent copy.
