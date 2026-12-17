# Competitor and SERP research: Ethereum account abstraction (17 Dec 2026)

Method: web search plus fetched pages, 17 Dec 2026. The search tool returns links only, so no SERP features, exact
positions, volumes or difficulty are claimed. "Near the top" means the order returned by the tool.

## SERP shape by query
| Query | What appears near the top |
|---|---|
| ethereum account abstraction | ethereum.org roadmap page, arXiv "Account Abstraction, Analysed", news/learn sites (crypto.news, Cointelegraph, The Block), Fireblocks, Visa |
| ERC-4337 | Specs (eips/ercs.ethereum.org, eth-infinitism GitHub), Alchemy, Chainlink, OpenZeppelin, Ledger Academy, security blogs (Zellic, Halborn, ChainLight), QuickNode, Polygon |
| what is a paymaster | Visa, Alchemy, Pimlico GitHub, ethereum.org, OtterSec, vendor docs (Biconomy, Circle, Coinbase, Base, MetaMask) |
| ERC-4337 bundler | MetaMask/Infura docs, specs, Rundler, Alchemy, HackerNoon, Particle |
| gasless transactions ethereum | Mixes legacy meta-transaction/GSN content with ERC-4337 paymaster content |
| ERC-4337 vs EIP-7702 | Vendor comparison pages (Pimlico, Gelato, Alchemy, Turnkey, LUKSO, ZeroDev); tables common |
| smart account vs smart contract wallet | Wallet help centres and glossaries; definitions conflict (thirdweb: smart account = ERC-4337; MetaMask/Trust Wallet count 7702-upgraded EOAs) |
| how to implement ERC-4337 | Spec, dev.to/HackMD/HackerNoon tutorials, GitHub; no single complete current walkthrough |

## Pages analysed
1. docs.erc4337.io: thin hub page; depth on sub-pages (smart accounts, bundlers, paymasters, 7702 guide, ERC-7562).
2. Alchemy "What is account abstraction? ERC-4337 explained" (updated 19 Oct 2026; brief URL /overviews/account-abstraction 404s): lifecycle, EntryPoint versions, 4337 vs 7702 table, FAQ; no factory, nonce, recovery mechanics, security section or failure cases.
3. ethereum.org roadmap/account-abstraction (updated 24 Jun 2026): conceptual; still says EIP-7702 "is scheduled for May 7, 2025"; no lifecycle or risks.
4. Pimlico: blog has no explainer; docs guide "ERC-4337 vs EIP-7702" is strong on 7702 trade-offs (still need bundler/paymaster, EOA key keeps control, chain-ID-0 risk, storage, revocation).
5. Biconomy paymaster FAQ: paymaster types, policies, spending caps, fallback; vendor-specific and internally inconsistent policy examples.
6. OpenZeppelin Contracts 5.x account abstraction: best on factory and ERC-7562 storage rules; no lifecycle, versions, nonce or 7702.
7. Cyfrin glossary ERC-4337: lifecycle, no factory/nonce/security/7702.
8. QuickNode guide part 1: framed around 2023, calls ERC-4337 a draft (outdated).
9. OtterSec "Paymasters in the EVM" (2 Dec 2025): only paymaster security deep-dive (unused-gas penalty drains deposits, postOp revert still pays, allowance revoked after simulation).

## Gaps this article fills
1. Failure outcomes and who pays (validation failure vs execution revert vs postOp).
2. Sponsorship abuse controls (caps, allowlists, expiry, rate limits, deposit monitoring).
3. EntryPoint version compatibility as a decision, not a list of addresses.
4. Bundler and paymaster fallback and status tracking.
5. When not to use account abstraction; EOA vs 7702 vs 4337 decision.
6. Nonce keys for parallel operations.
7. Factory and counterfactual deployment.
8. Recovery design (guardians, delays) and 7702 limits.
9. Testing plan (validation rules, invalid signatures, griefing, fork tests).
10. An accurate, dated status (ERC-4337 Final, 7702 live since Pectra).
