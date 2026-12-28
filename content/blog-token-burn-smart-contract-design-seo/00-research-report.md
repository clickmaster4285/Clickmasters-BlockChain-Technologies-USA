# 00 — Research Report: Token Burn Smart Contract Design

**Date:** 28 December 2026. **URL:** /blogs/token-burn-smart-contract-design
**Brief title (proposed, not used as-is):** "Token Burn Mechanisms in DeFi: Smart Contract Design, Supply Economics, and Governance". It was not used because "token burn mechanisms" is the primary keyword of /services/token-burn-mechanisms (see cannibalization below). The published title keeps the brief's scope: smart contract design, supply accounting (economics) and governance.

## 1. Site audit and cannibalization

| Page | Owns | Overlap risk | Decision |
|---|---|---|---|
| /services/token-burn-mechanisms (content page, 4,885 words) | "token burn mechanisms", mechanism taxonomy, Ethereum/BNB/Uniswap/Hyperliquid burns, 2025–26 changes, "do burns raise the price", design decisions, a buyback sketch, incidents, US legal/tax | High for the head term and explainer intent | Blog does not target the head term. It links to the service page as the overview and covers only the engineering layer: tested contracts, supply accounting definitions, governance bounds, monitoring and testing. Legal/tax, chain-level burns and price questions are referred to the service page. |
| /services/smart-contract-design-patterns (content page) | "smart contract design patterns", access control, CEI, timelocks, oracles | Low | Linked for general patterns; blog applies them to burns only. |
| /services/defi-protocol-revenue-models (legacy services.ts) | Fee taxonomy, revenue sources | Low | Linked as the step before a revenue-funded burn. |
| /templates/erc20-token-template, /howto/how-to-launch-a-token, /templates/tokenomics-audit-template | Token template, launch steps, tokenomics audit | Low | Linked contextually. |
| Blogs (data/blogs.ts, all blog 11-page-content files) | — | None | Grep for burn/buyback/deflationary found only incidental mentions in the tokenized-equity-administration and tokenized-real-estate-liquidity posts. No burn blog exists. |

## 2. Keyword research

**Ubersuggest:** unavailable (the claude.ai connector needs the user to sign in again; reconnect was refused). No search volumes or difficulty scores are claimed anywhere in this package.

**Fallback used:** Google and YouTube autocomplete (en-US), 34 seed queries, 28 December 2026. Bing's endpoint returned nothing. Autocomplete shows that queries exist, not how many people search them.

| Seed | Google suggestions (selection) | Reading |
|---|---|---|
| erc20 burn | erc20 burnable, erc20 burn address, burn erc20 token | Developer demand exists |
| burn erc20 token | what does it mean to burn a token | Mixed developer and explainer |
| buyback and burn | buyback and burn mechanism, buy back and burn token, hyperliquid/bnb/aster buyback and burn | Strong; mostly protocol-specific and trader intent |
| dead address | dead address ethereum/bsc/evm/solana/base, crypto dead address, dead address etherscan | Strong; supports the dead-address vs burn section |
| circulating supply vs total supply | … vs max supply, difference between…, what is circulating supply and total supply in crypto | Strong; supports the supply accounting section |
| burn and mint | burn and mint equilibrium, burn and mint bridge | Covered on the service page |
| how to burn tokens | on solana, phantom, pump fun, bnb chain | Consumer wallet how-to; not targeted |
| token burn / token burning / burn tokens | meaning, explained, meme, ai, tracker | Consumer and off-topic (AI token use); not targeted |
| token burn smart contract, burn function solidity, deflationary token smart contract, token burn governance, burn totalsupply, how to implement token burn | no suggestions | Long-tail with low or unmeasured demand; targeted as the precise topic anyway |
| fee burn | unrelated ("free burner") | Not a search phrase on its own |

**Developer demand (Stack Exchange API, question counts matching the query, 28 December 2026).** These are counts of existing questions, not search volumes:

| Site | Query | Questions |
|---|---|---|
| Ethereum Stack Exchange | burn token | 411 |
| Ethereum Stack Exchange | totalSupply burn | 193 |
| Ethereum Stack Exchange | burn erc20 | 153 |
| Ethereum Stack Exchange | burnFrom | 94 |
| Ethereum Stack Exchange | dead address | 29 |
| Ethereum Stack Exchange | circulating supply | 19 |
| Ethereum Stack Exchange | buyback burn | 0 |
| Stack Overflow | burn token solidity | 45 |
| Stack Overflow | burn erc20 | 38 |

Reading: engineers ask repeatedly how burns affect `totalSupply` and how `burnFrom` works. That supports the engineering angle and the supply-accounting section, even though autocomplete shows no suggestions for "token burn smart contract". Buyback questions are not asked as developer questions, so buyback-and-burn is covered as a section, not targeted as the main phrase.

**Chosen targets**
- Primary: **token burn smart contract** (the most precise phrase for the angle; no autocomplete signal, stated as such).
- Secondary: burn ERC-20 token / ERC20Burnable burnFrom; dead address vs burn / totalSupply; circulating supply vs total supply (burn accounting); buyback and burn mechanism (contract limits); token burn governance; burn events monitoring; testing a burn contract.
- Not targeted: "token burn mechanisms" (service page), "how to burn tokens on <wallet>", "token burn meaning", "buyback and burn tracker", protocol-specific buyback queries.

**Intent and audience:** informational / technical how-to with commercial investigation. Audience: DeFi founders, token issuers and Web3 engineering leads adding or reviewing a burn.

## 3. SERP and competitor review

Queries: "token burn smart contract", "burn erc20 token", "how to burn erc20 tokens solidity", "buyback and burn mechanism", "token burn mechanism defi governance", "dead address vs burn total supply" (28 December 2026). Pages opened unless marked.

| # | URL | Type | Strengths | Gaps | Code |
|---|---|---|---|---|---|
| 1 | https://doc.aurora.dev/blog/practical-erc20-burning (Sep 2023) | Engineering blog | Notes ERC-20 has no burn in the standard; explains why SELFDESTRUCT "burns" are unsafe; recommends 0x0 or 0x…dEaD | Does not say a dead-address send leaves totalSupply unchanged; no access control, governance, events or tests | No |
| 2 | https://www.chainscorelabs.com/guides/ (governance token burn mechanism guide, undated) | Vendor tutorial (closest competitor) | Roles, Governor + TimelockController, events, Dune/Graph/Tenderly, unit/fork/Certora testing | FAQ wrongly says `balanceOf(address(0))` rises after a burn; contradicts itself on UNI burns; its auto-burn swap uses `amountOutMinimum: 0`; no per-period caps, incidents or aggregator accounting | Yes, unaudited |
| 3 | https://web3.okx.com/learn/token-burns (Oct 2025) | Exchange explainer | Burn/eater addresses, proof-of-burn, EIP-1559 | No access control, events, testing; no totalSupply vs circulating | No |
| 4 | https://chain.link/article/what-is-token-burning (Jun 2026) | Explainer | Manual vs automated; regulatory note; misdirected funds and supply accounting | No totalSupply mechanics, access design, monitoring or tests | No |
| 5 | https://docs.chain.link/ccip/api-reference/evm/v1.6.0/burn-mint-erc20 | API docs | BURNER_ROLE burns; burns reduce supply | Signatures only; page says the contract is not yet audited | Signatures |
| 6 | CoinGecko / CoinMarketCap / Etherscan methodology pages | Methodology | How aggregators count supply | No engineering | No |
| 7 | docs.venly.io, portal.thirdweb.com ERC20Burnable, getfoundry.sh cast burn (seen in results only) | Vendor/tool docs | How to call burn via API/SDK/CLI | Design, accounting, governance | API/CLI |
| 8 | solana.com burn-tokens docs (seen only) | Chain docs | SPL Burn lowers mint supply | Not EVM | Yes |

**Gaps this article fills**
1. A clear three-way comparison (burn / dead address / out of circulation) with a tested numeric example.
2. How Etherscan, CoinGecko and CoinMarketCap each count dead-address burns, and why reported figures diverge from `totalSupply()`.
3. A real dead-address case (Uniswap Firepit, UNI has no burn function).
4. Governance bounds in production code (Sky SBEBeam, Uniswap threshold/nonce) beyond "use a timelock".
5. Buyback safety: oracle-based minimum output re-checked by the contract, size and cooldown caps (tested).
6. Exact OpenZeppelin 5 behaviour (custom errors, `_spendAllowance`, `_update`).
7. Events, reconciliation and alerting.
8. A 25-case test matrix plus production test types.

## 4. Internal links

Service pages (brief allowed 2–3): /services/token-burn-mechanisms, /services/smart-contract-design-patterns, /services/defi-protocol-revenue-models (all three, in body and in the blogs.ts service rail).
Contextual: /templates/erc20-token-template, /templates/tokenomics-audit-template, /howto/how-to-launch-a-token, /services/defi-mev-protection, /services/flash-loan-attack-simulation, /process/smart-contract-audit-process.
Back-links added: a Related line on /services/token-burn-mechanisms (content page markdown) and a relatedGuides card on the /services/defi-protocol-revenue-models entry in data/services.ts.
