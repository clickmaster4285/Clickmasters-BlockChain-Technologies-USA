# Fact check and evidence: NFT Royalty Smart Contracts

Checked 21 December 2026. Quotes were matched against the source text (raw markdown downloaded from GitHub for EIP-2981, Limit Break, Manifold and 0xSplits; fetched pages for OpenZeppelin, OpenSea and a16z).

## Claims and sources

| Claim in the article | Source | Status |
|---|---|---|
| ERC-2981 is Final, created 2020-09-15 | ethereum/ERCs erc-2981.md front matter | Verified |
| royaltyInfo notice "Called with the sale price to determine how much royalty is owed and to whom" | erc-2981.md interface (wrapped across two comment lines) | Verified |
| "MUST calculate a percentage", "MUST NOT return a fixed/constant royaltyAmount", MAY round | erc-2981.md Specification | Verified |
| "MUST pay the royalty in the same unit of exchange" | erc-2981.md Specification | Verified |
| "This EIP does not specify the manner of payment to the royalty recipient." | erc-2981.md Rationale | Verified |
| Interface has no event | erc-2981.md interface (royaltyInfo and supportsInterface only) | Verified |
| "The royalty payment must be voluntary, as transfer mechanisms such as transferFrom() include NFT transfers between wallets, and executing them does not always imply a sale occurred." | erc-2981.md Abstract | Verified |
| "It is impossible to know which NFT transfers are the result of sales, and which are merely wallets moving or consolidating their NFTs." | erc-2981.md Rationale | Verified |
| "SHOULD NOT send a zero-value transaction" | erc-2981.md | Verified |
| OpenZeppelin: default + per-token royalty, basis points (denominator 10,000), receiver not zero address, fee ≤ denominator, "ERC-2981 allows setting the royalty to 100% of the price.", "only specifies a way to signal royalty information and does not enforce its payment." | docs.openzeppelin.com/contracts/5.x/api/token/common | Verified by fetch |
| Royalty Engine "provides a common interface to unify the lookup for various royalty specifications"; Rarible, Foundation, Manifold and EIP2981; returns recipient and amount arrays; override by token contract owner | manifoldxyz/royalty-registry-solidity README | Verified |
| ERC721-C "Extends OpenZeppelin's ERC721 implementation, adding creator-definable transfer security profiles"; MIT; multisig recommendation | limitbreakinc/creator-token-standards README | Verified |
| V5 rulesets Vanilla/Blacklist/Whitelist/Soulbound and quoted descriptions; default Allow OTC enabled, 7702 and smart-wallet OTC disabled; setTransferValidator; default lists include Payment Processor; "may be patched and upgraded by Limit Break as EVM evolves"; OTC quote | limitbreakinc/creator-token-transfer-validator README | Verified |
| OpenSea enforcement needs ERC721-C/1155-C with StrictAuthorizedTransferSecurityRegistry and SignedZone orders; page updated 17 Aug 2026 | docs.opensea.io/docs/creator-fee-enforcement | Verified by fetch |
| 0xSplits v1: allocations sum to exactly 100%, anyone can distribute, withdraw, immutable without controller, distributor fee ≤ 10%; v2 recommended for new splits; "no longer runs the protocol Explorer" | 0xSplits/protocol README and docs/split-v1.md | Verified |
| a16z: "NFT smart contracts have no idea if there is a sale price associated with a transfer."; "The more strictly the creator prevents transfers, the less composable the NFT"; $0-sale loophole (paraphrased) | a16zfrontier.com/posts/article/how-nft-royalties-work (26 Jun 2024; a16zcrypto.com URL 301s here) | Verified by fetch |
| "Some settlement systems let creators set minimum prices" | Metalamp article on Payment Processor min/max price limits | Paraphrase, not cited inline |

## Worked examples

All scenario numbers are illustrations calculated for this article (2.5% platform fee, round prices), checked by hand:

- 2 ETH, 5% royalty: 0.10 royalty (0.07 / 0.02 / 0.01 split), 0.05 fee, 1.85 seller. Sum 2.00.
- 1.5 WETH offer: 0.075 royalty, 0.0375 fee, 1.3875 seller. Sum 1.5.
- Auction 3.2 ETH: 0.16 at 5%, 0.32 at 10%.
- Bundle 3 ETH: equal allocation 0.05 + 0.05 + 0.10 = 0.20; declared 1.4/1.4/0.2 gives 0.07 + 0.07 + 0.02 = 0.16.
- ERC-1155: 4 × 0.03 = 0.12 ETH; 7.5% = 0.009 ETH.

## Deliberately not claimed

- No claim that any standard or design guarantees royalties on every marketplace or transfer.
- No royalty-income, volume or market-share figures; no "X% of marketplaces" claims.
- No named marketplace's current policy other than OpenSea's developer documentation; readers are pointed to the game asset page's dated policy table.
- No deployed contract addresses.
- The 10% royalty cap is labelled an example, matching /services/nft-marketplace-smart-contract.

## Not read

- Art Blocks ABX royalty enforcement guide: DNS failure.
- Limit Break Medium post on ERC721-C: 403.
- docs.splits.org redirects to the Splits app docs; the protocol repo was used instead.

## Consistency with other pages

- The 10% example cap matches /services/nft-marketplace-smart-contract.
- The OpenSea position matches the game asset page's December 2026 table (ERC-721C/1155C enforcement).
- The service page's "Enforceability: 100%" for a closed marketplace is stronger than this article's wording (off-chain sales still bypass). Flagged to the owner in README, not edited (scope).
