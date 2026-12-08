# 02 — Competitor Research

**Reviewed:** 8 December 2026. Queries: "token burn mechanism design development services", "token burn mechanisms explained buyback and burn vs fee burn", "how to add burn function ERC20 smart contract burnable token". No keyword-volume tool was connected (Ubersuggest needs re-authorization); observations come from search results and the pages opened during fact-checking.

## Who ranks

| Query cluster | What ranks |
|---|---|
| "token burn mechanism(s)" | Explainers (Chainlink, Cointelegraph, The Block glossary, CryptoSlate, DEXTools 2026 guide, crypto.news), exchange academies (KuCoin, Gate), CSIRO blockchain patterns |
| "token burn mechanism design / development" | Agency and vendor pages (Chainscore Labs service and guide pages, RWaltz blog) |
| "ERC-20 burn function / burnable token" | OpenZeppelin docs and forum, thirdweb, Chainlink CCIP `BurnMintERC20` reference, Alchemy, Medium tutorials |

The SERP is mostly informational. Vendor pages exist but are thin; none ranks with evidence, incidents or regulation.

## Pages assessed

| Page | Type | Strength | Weakness | Score /100 |
|---|---|---|---|---|
| [Chainlink: What is token burning](https://chain.link/article/what-is-token-burning) | Explainer | Clear types; notes legal risk of team-run burns | Undated; no supply data, no code risks, no 2025–2026 changes | 45 |
| [Cointelegraph: token burning explained](https://cointelegraph.com/explained/token-burning-explained) | Explainer | Covers BNB, ETH examples | Consumer intent; dated figures; no engineering | 35 |
| [The Block glossary: burn mechanism](https://www.theblock.co/learn/glossary/crypto-burn-mechanism) | Glossary | Short, accurate | Thin | 25 |
| [DEXTools: token burn guide 2026](https://www.dextools.io/tutorials/what-is-token-burn-crypto-burn-mechanism-guide-2026) | Consumer guide | Recent; gross vs net supply | Trader intent; no builder content | 40 |
| [CSIRO: token burning pattern](https://research.csiro.au/blockchainpatterns/migration-patterns/token-burning) | Research pattern | Neutral design pattern | Narrow (migration use); old | 35 |
| [Chainscore: token burn mechanism design](https://www.chainscorelabs.com/services/depin-and-iot/tokenized-iot-access-control/token-burn-mechanism-design) | Vendor service page | Commercial intent match | Unverifiable claims (timeline, "up to 40%" gas); no sources, incidents or legal | 30 |
| [RWaltz blog](https://rwaltz.com/blog/token-burning:-a-powerful-deflationary-mechanism-for-crypto-projects) | Agency blog | Commercial | Promotional; implies price effect | 20 |
| [OpenZeppelin ERC-20 API](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20) | Library docs | Authoritative on `burn`/`burnFrom` | Not about mechanism design, economics or risk | 45 |
| [Chainlink CCIP BurnMintERC20](https://docs.chain.link/ccip/api-reference/evm/v1.6.2/burn-mint-erc20) | Library docs | Roles for burner/minter | Cross-chain only | 40 |
| [OpenZeppelin forum: burn token](https://forum.openzeppelin.com/t/burn-token/9554) | Q&A | Practical; dead address vs burn | Fragmentary | 30 |

**Typical competitor page (median of the 10): ~35/100.**

## Gaps this page fills

1. The distinction between a contract burn, a protocol burn, a dead-address transfer and "treated as burned", with 2025 examples (Uniswap, Hyperliquid).
2. Primary supply data (ultrasound.money, 8 Dec 2026) showing ETH supply rising despite the burn, instead of "ultrasound money" claims.
3. A dated 2025–2026 change log: Pectra, Fusaka, UNIfication, Hyperliquid vote, BNB burns, SEC Release 33-11412, SEC staff FAQ 2.5, CLARITY.
4. Burn-specific exploit lessons (SafeMoon 2023; SOF, LAXO, BFB 2026).
5. US legal, tax (IRS CCA 202302011) and accounting (ASU 2023-08 scope) points, stated as open questions for advisers.
6. A bounded buyback-and-burn sketch, and a plain statement that burns guarantee nothing about price.
