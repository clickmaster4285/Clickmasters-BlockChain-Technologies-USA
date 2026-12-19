# ERC-4337 vs EIP-7702: Keyword and SERP Notes

Slug: `erc-4337-vs-eip-7702` (comparison guide, data entry in `new-guides.json`)
Researched: 18 December 2026 (WebSearch, standard mode)

Related existing content: `content/blog-ethereum-account-abstraction-erc-4337-seo/` (blog on ERC-4337). This guide is the head-to-head comparison; avoid repeating the blog's tutorial material.

## Primary keyword

- erc-4337 vs eip-7702

## Secondary keywords

- eip-7702 vs erc-4337 differences
- account abstraction ethereum
- eip-7702 explained
- smart accounts vs eoa
- pectra eip-7702
- paymaster gas sponsorship
- eip-7702 security risks
- eip7702auth user operation

## Competing pages reviewed

| Page | Covers | Misses |
|---|---|---|
| Pimlico docs, https://docs.pimlico.io/guides/eip7702/erc4337-vs-eip7702 | Complementary framing, how they combine | Infra-vendor doc; little on when neither fits |
| Gelato docs, https://docs.gelato.cloud/smart-wallets/introduction/erc-4337-vs-eip-7702 | Feature comparison | Vendor framing; brief on security |
| LUKSO docs, https://docs.lukso.network/learn/why-lukso/compare/erc4337-vs-eip7702/ | Comparison vs LUKSO's own account model | Promotes LSP accounts |
| Alchemy, https://www.alchemy.com/blog/account-abstraction | Account abstraction overview | Not a focused head-to-head |
| DEV Community (Lync), https://dev.to/lync/erc-4337-vs-erc-7702-breaking-down-the-key-differences-for-web3-developers-1bn0 | Developer overview | Mislabels 7702 as an ERC; no spec citations |
| arXiv EIP-7702 phishing paper, https://arxiv.org/pdf/2512.12174 | Delegation phishing risk | Academic; not a decision guide |

Gap our page fills: spec-verified mechanics and status for both, a full list of security considerations taken from the EIP-7702 spec, verified Pectra activation date, how ERC-4337 now carries 7702 authorizations, and a "When Neither Fits" section (MPC/custody, multisig, native-AA chains).

## Sources used for facts

- ERC-4337 specification (Final ERC, no consensus change, UserOperation, bundler, EntryPoint, paymaster, factory, eip7702Auth support): https://eips.ethereum.org/EIPS/eip-4337
- EIP-7702 specification (Final Core, type 0x04, authorization list, 0xef0100 delegation designator, clearing via zero address, security considerations incl. storage collisions, front-running and tx.origin): https://eips.ethereum.org/EIPS/eip-7702
- Ethereum Foundation, Pectra mainnet announcement (activation May 7, 2025; EOA owner can replace or remove delegation): https://blog.ethereum.org/2025/04/23/pectra-mainnet
- ethereum.org Pectra roadmap page: https://ethereum.org/roadmap/pectra/
- Coinbase Developer Platform Paymaster (sponsorship for ERC-4337 smart accounts; 7702 upgrades EOAs; ERC-7677): https://docs.cdp.coinbase.com/paymaster/introduction/welcome
- EIP-7702 phishing risk (qualitative mention only): https://arxiv.org/pdf/2512.12174
