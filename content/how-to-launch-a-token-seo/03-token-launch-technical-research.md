# 03 — Token Launch Technical Research

**Research date:** 30 November 2026

**Verification note:** during this session, the research fetch proxy refused most documentation domains. Facts were verified through search results quoting official documentation **[S]**, earlier fetches in this session **[F]**, or established background knowledge **[K]**. Every source URL is listed in §11.

---

## 1. What a token is

- A token is an entry in a smart contract's or program's ledger. The ledger records balances and the rules for moving them. On EVM chains, an ERC-20 contract stores balances and exposes `transfer`, `approve`, `transferFrom`, `balanceOf`, `allowance` and `totalSupply`, plus `Transfer` and `Approval` events. `name`, `symbol` and `decimals` are optional metadata in EIP-20 [K].
- What a token *represents* depends entirely on the rights and functions the project attaches to it:

| Token role | What it does | Design implications |
|---|---|---|
| Utility / access | Pays for or unlocks a product function | Needs a working product; demand depends on usage |
| Governance | Votes on protocol parameters or treasury | Needs voting contracts (e.g., OpenZeppelin Governor + ERC20Votes) and a timelock; concentration risk |
| Payment / medium of exchange | Used for payments | Volatility makes it hard to use; stablecoins are a separate regulated category (GENIUS Act, MiCA EMT/ART) |
| Reward / incentive | Distributed for actions (staking, liquidity, usage) | Emissions create sell pressure; needs sinks or real utility |
| Community / social | Membership, status | Low technical complexity; value comes from the community |
| Asset-backed / RWA | Represents a claim on off-chain assets | Usually a regulated security or financial instrument; needs permissioned standards (e.g., ERC-3643) and a legal structure |
| Security-like | Profit share, revenue rights, dividends | Securities law almost certainly in scope |

**When a token may be unnecessary:**
- The product works equally well with points, credits or a database.
- The token has no function beyond speculation.
- The team can't support liquidity, security and governance for years.
- Legal analysis shows that compliant distribution would be impractical.
- The token would simply add volatility to a product users want to be stable.

a16z's guide makes a related point: reach product-market fit first, because a launch is mostly irreversible [F, competitor research].

## 2. Blockchain and standard selection

| Ecosystem | Standard | Notes |
|---|---|---|
| Ethereum and EVM L2s (Arbitrum, Optimism, Base, Polygon, BNB Chain, Avalanche C-Chain) | ERC-20; ERC-2612 permit (Final) for signature approvals | Largest wallet, DEX, audit and tooling ecosystem. L2s cut fees but carry their own security and sequencer assumptions [F, DApp research] |
| Solana | SPL Token program; **Token-2022 (Token Extensions)** | A mint account has a **mint authority** and an optional **freeze authority**. Token-2022 extensions (metadata and metadata pointer, transfer fees, transfer hooks, mint close authority, and more) **must be enabled at mint creation**; most cannot be added later [S solana.com/docs/tokens/extensions; Chainstack]. Revoking the mint authority fixes supply [K] |
| Cosmos SDK chains | Native denoms (x/bank, often via tokenfactory) or CW20 (CosmWasm) | Native denoms travel over IBC natively. CW20 is a contract token, like ERC-20 [K] |
| Other (TON Jettons, Sui/Aptos Move coins, etc.) | Chain-specific | Out of scope for detailed coverage |

**Selection criteria:**
- **Users and liquidity:** where target users and trading pairs already are.
- **Fees and throughput:** fee levels and capacity relative to how often users transact.
- **Wallets:** wallet support among the target audience.
- **Infrastructure:** DEX and market-maker infrastructure, oracle availability, audit firm expertise and cost (ClickMasters' cost guide notes Rust/Solana audits often cost more [F]).
- **Security model:** L1, rollup or sidechain.
- **Interoperability:** bridge needs. Bridges add significant risk.
- **Operations:** long-term upgrade and operations burden.

**Single-chain vs multichain:**
- Launch on one chain unless there is a concrete reason not to.
- A multichain launch:
  - splits liquidity
  - multiplies deployment, audit and monitoring work
  - requires a bridge or a canonical "home" chain with mint/burn messaging
  - complicates supply reporting

ClickMasters has a multi-chain deployment guide (`/howto/how-to-deploy-smart-contract-multi-chain`) to link to rather than duplicate.

## 3. Tokenomics

**Core concepts:**
- **Total supply** vs **max supply** (a hard cap, as with ERC20Capped).
- **Fixed** vs **inflationary** supply (ongoing emissions).
- **Minting** (who can create tokens) and **burning** (permanent removal).
- **Circulating supply** (unlocked and transferable) vs **fully diluted valuation** (all tokens priced at market).
- **Allocations:** team, investors, community, ecosystem fund, treasury, liquidity, advisors.
- **Vesting:**
  - A **cliff** releases nothing until a date, then a lump sum or the start of linear release.
  - **Linear** vesting releases continuously.
  - **Unlock events** are dates on which large amounts become transferable.
- **Emissions:** rewards for staking or liquidity create continuous supply. Measure them against real demand drivers (fees paid in the token, collateral use, governance value, access rights).
- **Sinks:** fees that are burned, locked, or used for buybacks.

**Failure patterns:**
- Low float with a high FDV, followed by heavy unlocks.
- Emissions far exceeding demand.
- Utility that is only "stake to earn more tokens".
- Concentrated holdings that enable governance capture.
- Undisclosed or off-chain vesting.
- Allocations that don't add up across documents.

**Practitioner guidance from competitor research:**
- Enforce vesting on-chain (Tally docs).
- Model the economy under steep price drops (ClickMasters' pages use −70%).

These are practices, not standards. The article presents allocations only as **clearly labelled hypothetical examples**. There is no "standard" float percentage; the current ClickMasters page's "10–25%" claim is unsourced.

## 4. Smart contract architecture

**OpenZeppelin Contracts 5.x** [S: GitHub releases; the newest found was v5.7.0, 29 July, year unconfirmed]:
- ERC20 base, with the `_update` hook in 5.x [K].
- Extensions: **ERC20Capped**, **ERC20Burnable**, **ERC20Pausable**, **ERC20Permit**, **ERC20Votes** (since 5.0 it uses the Votes module and no longer implicitly includes Permit), ERC20FlashMint, ERC20Wrapper [S/K].
- **VestingWallet** and **VestingWalletCliff** (added in v5.2.0) [S].
- **Ownable2Step**, **AccessControl**, **AccessManager** [K/F ClickMasters smart contract page].

**Typical components:**

| Component | When needed | Key decisions |
|---|---|---|
| Token contract | Always | Fixed mint at deploy vs. a minter role; cap; burnable; pausable (adds admin power); permit; votes |
| Vesting contracts | Whenever any allocation is locked | Per-beneficiary or batched; revocable or irrevocable; cliff; start time |
| Distribution / claim contract | Airdrops, sales | Merkle claims; claim windows; unclaimed-token handling |
| Sale contract | On-chain sales | Caps, pricing, refunds, allowlists, KYC gating |
| Staking / rewards | Only if the design truly requires it | Reward accounting accuracy; emission source |
| Governance | If the token governs | Governor + timelock; quorum; proposal threshold |
| Treasury | Always | Multisig (Safe), signer distribution, policies |

**Principle:** every feature adds attack surface and admin power. A pause function, a blocklist, or an owner-controlled mint each change holder trust and audit scope.
- Prefer minting the full supply at deployment and renouncing minting where the design allows.
- Document every privileged function. ClickMasters' smart contract page recommends an "admin powers table" [F].

**Deployment:**
1. Test on a local fork.
2. Deploy to a public testnet. **Sepolia** is the current Ethereum application testnet [K]; Goerli is deprecated.
3. Deploy to mainnet with scripted deployment.
4. Verify source code on the block explorer (Etherscan, Blockscout, Sourcify).
5. Transfer ownership and roles to the multisig.

## 5. Security and audits

**OWASP Smart Contract Top 10 (2026)**, released February 2026 [S: OWASP mirror and press]:
- SC01 Access Control
- SC02 Business Logic
- SC03 Price Oracle Manipulation
- SC04 Flash-loan-amplified attacks
- SC10 Proxy & Upgradeability (new)
- Reentrancy reportedly falls to #8

The full official ordering was not retrieved, so the article should cite categories, not ranks. The list covers contract code only. Key theft, signer compromise and phishing are outside it but cause major losses [S].

**Token-specific risks:**
- an unprotected or overly broad minter
- missing cap enforcement
- privileged functions left with an EOA
- upgradeable proxies with weak admin control or storage collisions
- vesting math errors (revocation mid-cliff, start-time edge cases, rounding)
- claim contracts with replayable signatures or Merkle mistakes
- sale contracts vulnerable to reentrancy or front-running
- fee-on-transfer or rebasing designs that break integrations
- approve front-running (the known ERC-20 allowance race)

**Assurance layers:**

| Layer | What it catches | Limit |
|---|---|---|
| Unit and integration tests | Expected behaviour | Only tests what the team thought of |
| Fuzzing and invariant testing (Foundry, Echidna) | Unexpected inputs; property violations | Only as good as the invariants defined |
| Static analysis (Slither, Aderyn) | Known patterns | False positives; no business-logic understanding |
| Internal review | Design and logic flaws | Author bias |
| **Independent audit** | Expert adversarial review of a frozen scope | Point in time and scope-limited. **Not a guarantee** |
| Bug bounty (e.g., Immunefi) | Ongoing external research | Requires funds and triage capacity |
| Monitoring and incident response | Live exploitation, anomalies | Requires prepared runbooks and pause or guardian powers |

ClickMasters' cost guide states that its contracts go through internal review plus Slither, Mythril and Echidna before external audit [F]. A Trail of Bits page exists on the ClickMasters site, but the nature of that partnership is unverified [F] → [CONFIRM].

## 6. Distribution and fundraising

| Method | Mechanics | Key risks / obligations |
|---|---|---|
| Private sale (SAFT, token warrant, equity + side letter) | Contracts with investors; tokens delivered at TGE into vesting | Securities law; investor terms must match on-chain vesting |
| Public sale (own contract or launchpad / IDO) | On-chain sale with caps and allowlists | Securities and marketing laws; KYC; bots and sybils; smart contract risk |
| Launchpad | Third-party platform runs the sale | Platform fees and terms; jurisdictions; reputational dependency. ClickMasters has a launchpad *build* guide (`/howto/how-to-build-token-launchpad`) |
| Airdrop / retroactive distribution | Merkle claim or direct transfer based on criteria | Sybil farming; tax treatment; legal treatment varies; unclaimed tokens |
| Liquidity bootstrapping pool | Sale via weight-shifting AMM | See §7 |
| Fair launch / bonding-curve launch platforms | Permissionless launch, e.g., Solana launchpads with bonding curves (Raydium LaunchLab, Jupiter Studio) [S] | Speculative; little control over distribution; reputational risk |

**Sybil resistance tools:**
- historical activity scoring
- clustering analysis
- proof-of-personhood or KYC
- minimum-balance or time requirements

**Transparency:** publish allocation addresses, vesting contracts and the distribution methodology.

## 7. Liquidity and DEX launch

**AMMs:**
- **Uniswap v2:** a constant-product pool, x·y = k [K].
- **Uniswap v3:** concentrated liquidity within price ranges, with fee tiers [K].
- **Uniswap v4:** a singleton PoolManager with **hooks** [S].
  - Pools are created with `PoolManager.initialize()` using a starting price encoded as `sqrtPriceX96`. For a 1:1 price that value is 79228162514264337593543950336.
  - The hook address is fixed in the PoolKey [S developers.uniswap.org create-pool].
  - **Whoever initializes a pool sets its starting price.** Initialize and add liquidity atomically to avoid being front-run or sniped [K, consistent with docs].

**Balancer v3 LBPs** [S docs.balancer.fi]:
- Time-dependent weights shift linearly during a sale window. The project token starts dominant, so the starting price acts as a ceiling.
- Only the owner can add liquidity, and only before the sale starts.
- "Seedless" LBPs need no initial reserve token.
- Optional blocking of project-token sales back into the pool.
- After the sale, liquidity migrates to a weighted or reCLAMM pool, with an optional lock.
- Balancer's docs suggest 48–72 hours for token launches. That is a Balancer recommendation, not a standard.

**Concepts to explain:**
- **Price impact:** how much a trade moves the price, driven by pool depth.
- **Slippage tolerance:** the user's maximum acceptable deviation.
- **Impermanent loss** for liquidity providers.
- **Liquidity depth vs. market cap.**
- **LP token locking:** a time-locked LP position signals commitment, but it is not a guarantee against every exit route.
- **MEV and sniping at launch:** mitigations include atomic pool creation, anti-sniping hooks or LBPs, and private transaction submission.
- **Monitoring:** pool depth, price, large holders, and arbitrage across venues.

**No fixed liquidity amount or percentage is correct.** The existing ClickMasters pages give conflicting figures ($50k / $250k / $500k / $2M+, and 10–20% of market cap) with no sources. The article explains how to *size* liquidity:
1. Expected trade sizes.
2. Acceptable price impact.
3. The capital available.
4. Market-maker arrangements.

**Liquidity capital is not a development cost.** It is project capital placed at market risk.

## 8. Listings and market data

| Action | Gatekeeper | Verified facts |
|---|---|---|
| Create a DEX pool | None (permissionless) | — |
| Verify the contract on the explorer | Explorer verification tools | — |
| Update token info on Etherscan (logo, links) | Etherscan review | Requires a **verified contract**, **proof of ownership** (signed message from the owner address), an email from the **project's official domain** (or the primary email shown on the website), and submission **only via the official form**. Etherscan reviews requests and may label or remove tokens [S info.etherscan.com] |
| CoinGecko tracking | CoinGecko review | Request via the site's form ("New Coin/Token Listing"). The newer process requires a public post from an official social account linked from the project website, quoting the request ID. **Exact criteria are not disclosed**; generally the token must trade on a tracked exchange. A paid "Fast Pass" speeds review but does **not** guarantee approval. Standard review is reported free [S support.coingecko.com; fees per third parties → don't quote figures] |
| CoinMarketCap tracking | CMC review | Online request form; review criteria published on its support site (free-tier review criteria). Specifics were not retrieved from the official page → don't quote volume thresholds or fees [S] |
| Centralized exchange listing | Each exchange (some publish listing pages, e.g., Coinbase listings) | Requirements, fees and timelines vary by exchange and are often confidential. **Do not quote figures.** The current ClickMasters pages' "$1M+ daily volume" and "$50k–$500k listing fees" claims are unsourced |

**Official information channels:**
- one canonical website listing every contract address
- verified social accounts
- explorer profiles
- a public statement on which channels will never DM users

This is a phishing defence.

## 9. TGE operations

From a16z's operational guidelines and Kraken/Anchorage-style checklists (competitor research):
- **Custody:** qualified custodian or multisig for treasury and unvested tokens; signer selection and geographic distribution.
- **Allocation mechanics:** pre-mint vs. mint at TGE; delivery of investor tokens into vesting.
- **Accounting and tax** for the entity; legal entity structure.
- **Launch-day roles:** runbook, communications, monitoring, pause authority.
- **Dry run on testnet or a mainnet fork** with the real multisig.

## 10. Post-launch operations

- On-chain monitoring of admin actions, large transfers, pool health and unusual approvals.
- Treasury management policies.
- Vesting execution and **unlock communications** in advance.
- Governance operations.
- Transparency reports: actual vs. planned distribution.
- Security: bounty triage, dependency and upgrade management, incident runbooks.
- Market-data and explorer upkeep.
- Continuous product development that generates real token utility.

## 11. Source references

| Source | Supports | Status |
|---|---|---|
| https://eips.ethereum.org/EIPS/eip-20 | ERC-20 interface | [K] (proxy refused) |
| https://eips.ethereum.org/EIPS/eip-2612 | Permit | [K] |
| https://github.com/OpenZeppelin/openzeppelin-contracts/releases | OZ 5.x releases, VestingWalletCliff (5.2), ERC20Votes changes | [S] |
| https://old-docs.openzeppelin.com/contracts/5.x/api/token/erc20 | ERC20 extensions incl. ERC20Capped | [S] |
| https://solana.com/docs/tokens/extensions ; https://solana.com/docs/tokens/extensions/metadata | Token-2022 extensions and metadata | [S] |
| https://spl.solana.com/token-2022/extensions | MintCloseAuthority | [S] |
| https://developers.uniswap.org/docs/protocols/v4/guides/create-pool | v4 initialize, sqrtPriceX96 | [S] |
| https://docs.balancer.fi/concepts/explore-available-balancer-pools/liquidity-bootstrapping-pool/ | v3 LBP mechanics | [S] |
| https://info.etherscan.com/how-to-update-token-info | Etherscan token update | [S] |
| https://support.coingecko.com/hc/en-us/articles/7291312302617 | CoinGecko request process | [S] |
| https://support.coinmarketcap.com/hc/en-us/articles/360043659351 | CMC listing criteria | [S] (contents not retrieved) |
| https://scs.owasp.org/sctop10 | OWASP SC Top 10 2026 | [S] (via mirror and press) |
| https://docs.raydium.io/ ; https://docs.jup.ag/ ; https://docs.base.org/cookbook/launch-tokens | Launch platforms | [S] |
| https://a16zcrypto.com/posts/article/token-launch-operational-guidelines/ | TGE operations | Read during competitor research |
| ClickMasters smart contract page and cost guide | Company practices | [F] |

## 12. Technical limitations to state in the article

- An audit is a point-in-time review of a defined scope. It is not a guarantee.
- Immutable contracts can't be fixed; upgradeable ones add admin trust.
- Locking LP tokens doesn't prevent every form of price collapse or insider selling.
- Market-data and exchange listings are at the gatekeeper's discretion.
- No liquidity amount guarantees price stability or volume.
