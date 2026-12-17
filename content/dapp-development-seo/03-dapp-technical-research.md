# 03 — DApp Technical Research

**Research date:** 30 November 2026

This file has three parts:
- the technical facts the service page relies on, each tied to a source
- ClickMasters' verified capabilities, drawn from its own live pages
- the source log, with verification status

Status labels used in the source log (section 11):
- **Verified (fetched):** the official page was read directly.
- **Verified (search):** confirmed through search results that quote the official documentation, because the page itself was blocked by the research proxy.
- **Unverified:** could not be confirmed. Not relied on in the page copy.

---

## 1. DApp fundamentals

### 1.1 What a DApp is
- **Definition:** ethereum.org defines a dapp as an application whose backend runs on a decentralized peer-to-peer network, not on centralized servers. Its frontend can be hosted on decentralized storage such as IPFS, or anywhere else.
- **Structure:** a typical DApp combines one or more smart contracts with a user interface. The interface looks and feels like any web or mobile app.
- **Login:** users authenticate with a wallet (key pair), not a username and password.

### 1.2 Benefits and limitations (per ethereum.org's dapp page)
| Benefits | Limitations |
|---|---|
| No downtime once a contract is deployed and the network is live | Deployed code is hard to change; fixes need upgrade patterns or redeployment |
| Users do not need to give a real-world identity to interact | Performance overhead; scaling is harder than for centralized systems |
| Censorship resistance; no single party can block transactions | Network congestion can raise fees and slow confirmation |
| Data integrity: on-chain records are tamper-evident | User experience is harder (wallets, keys, fees) |
| Contract behaviour is predictable and publicly verifiable | Projects often drift back to centralized services (hosted keys, server-side logic) |

**Implication for the page:** be honest that decentralization adds trade-offs, and position UX and architecture work as the way to manage them. This also matches ClickMasters' About page, which says blockchain is not automatically the right answer for every product.

### 1.3 How transactions are processed (Ethereum; ethereum.org/developers/docs/transactions)
1. **Sign:** the user signs a transaction in their wallet. A transaction hash is produced on submission.
2. **Broadcast:** the transaction enters the mempool.
3. **Include:** a validator includes it in a block. This is the point at which it succeeded or reverted.
4. **Finalize:** the block becomes justified, then finalized.

**Fees under EIP-1559:**
- The base fee portion is burned. The priority fee (tip) goes to the validator.
- Transactions specify `maxFeePerGas` and `maxPriorityFeePerGas`.
- A plain ETH transfer uses 21,000 gas.

**Transaction types:**
- Type 2 (EIP-1559) is the default.
- Type 3 carries blobs (EIP-4844).
- Type 4 is EIP-7702 set-code (Pectra).

A reverted transaction still consumes the gas it used. This is standard EVM behaviour, and the reason pre-transaction simulation matters for UX.

### 1.4 Solana transaction fees (solana.com/docs/core/fees/fee-structure)
- **Total fee** = base fee + optional prioritization fee.
- **Base fee:** 5,000 lamports per signature. Half is burned and half goes to the validator.
- **Priority fee:** compute-unit price × *requested* compute-unit limit. It is not based on actual usage, so over-requesting the limit wastes money.
- **Failed transactions:** fees are charged whether the transaction succeeds or fails.

### 1.5 Wallets
- A wallet holds keys, signs transactions and messages, and acts as the user's identity.
- On EVM chains, browser wallets expose an EIP-1193 provider.
- **EIP-6963** (Final) lets a DApp discover *every* injected wallet through window events (`eip6963:requestProvider` / `eip6963:announceProvider`). This replaces the race for `window.ethereum` when a user has several extensions installed.

### 1.6 On-chain vs off-chain components
| Usually on-chain | Usually off-chain |
|---|---|
| Asset ownership, balances, transfers | Large files and media (decentralized storage or CDN) |
| Rules that need public verifiability (settlement, governance votes, escrow release) | Search, filtering, analytics, history views (indexers + databases) |
| Access control for protocol functions | User preferences, notifications, profile metadata |
| Events emitted for indexing | Business-system integration (ERP/CRM), KYC data, email |

The principle: put on-chain only what must be trust-minimized, publicly verifiable or composable. Storing everything on-chain is costly and often harmful to privacy.

### 1.7 Decentralized storage (IPFS)
- IPFS addresses content by a **CID** derived from the content itself, not by its location.
- **Persistence requires pinning.** The IPFS lifecycle documentation (docs.ipfs.tech/concepts/lifecycle) separates adding content from pinning it. Unpinned content can disappear from the network once no node holds it.
- Production DApps therefore use a pinning service or their own pinning nodes.
- Arweave is a common alternative when the goal is long-term, pay-once storage. ClickMasters' smart contract page already names IPFS and Arweave.

### 1.8 Blockchain indexing (The Graph)
- **Subgraphs** extract chain data, transform it and serve it through GraphQL APIs.
- **Substreams** is The Graph's parallelized, streaming indexing technology for high-throughput needs.
- **Why indexing matters:** reading history directly from RPC nodes, such as "all trades by this wallet", is slow and expensive. Indexers turn events into queryable tables.

---

## 2. Production-grade DApp architecture

| Layer | Role | Typical tools (current) | Notes |
|---|---|---|---|
| Frontend | UI, wallet connection, transaction composition, state display | React, Next.js, TypeScript; wagmi (React hooks) on top of viem; ethers v6 | Server-side rendering helps SEO and first-load speed |
| Wallet layer | Discovery, connection, signing, chain switching | Reown AppKit (WalletConnect), MetaMask, EIP-6963 discovery, embedded wallets (email/social/passkey) | Covers both mobile handoff and desktop extensions |
| Smart contracts | Trust-minimized business logic and state | Solidity / Vyper (EVM), Rust + Anchor (Solana); OpenZeppelin Contracts | Upgradeability is a deliberate decision, not a default |
| Blockchain network | Execution and settlement | Ethereum L1, L2s (Arbitrum, Optimism, Base), Polygon, BNB Chain, Avalanche C-Chain, Solana | Chosen per use case (see §4) |
| RPC access | Reading state, submitting transactions | Managed RPC providers (Alchemy, Infura, QuickNode) with fallback | Multiple providers plus retry logic for resilience |
| Indexing | Turning events into queryable data | The Graph subgraphs, Goldsky, or custom indexers | Powers history, dashboards, search |
| Backend services | Off-chain logic, APIs, notifications, integrations | Node.js, REST/GraphQL, event-driven workers | Optional: only where the product needs it |
| Data & caching | Fast reads, sessions, analytics | PostgreSQL, Redis | Cache indexed data; never cache signing state |
| Storage | Media, metadata, frontend hosting | IPFS (with pinning), Arweave, conventional CDN | Content addressing keeps NFT metadata stable |
| Monitoring | Contract events, infrastructure health, frontend errors | On-chain alerting, error tracking, RPC latency monitoring | Includes runbooks for incident response |

**How the components interact (typical write path):**
1. The user clicks an action.
2. The frontend builds the call and **simulates** it (`eth_call` / gas estimation).
3. The frontend shows a preview.
4. The wallet asks the user to sign.
5. The transaction goes to RPC, then the mempool, then a block.
6. The frontend tracks the receipt.
7. The contract emits an event.
8. The indexer picks up the event, and the UI and backend update from indexed data.

**Read path:**
- The UI reads from the indexer or cache for lists and history.
- It reads live state (balances, allowances) via RPC for anything that must be current at signing time.

---

## 3. Production-grade UX research

Full detail is in `04-production-grade-ux-strategy.md`. The facts that file relies on:

| Topic | Source fact |
|---|---|
| Wallet discovery | EIP-6963 (Final): multi-injected provider discovery through window events. Wallet `rdns` is self-attested, so it should not be used for security decisions |
| WalletConnect / Reown | WalletConnect Inc. rebranded as Reown. AppKit (docs.reown.com) provides connections to 600+ wallets via the WalletConnect Network, email and social login, smart accounts, multichain support, and mobile support. A project ID is required |
| Sign-In with Ethereum | ERC-4361 (Final). An off-chain signed message containing domain, address, URI, chain ID, nonce and issued-at timestamp. Wallets should check that the domain matches the requesting origin, to resist phishing. No gas required |
| Readable signatures | EIP-712 (Final). Typed structured data shows fields such as amount, spender and deadline instead of an opaque hex blob. It does not provide replay protection on its own; apps must use nonces or deadlines |
| Gas sponsorship | ERC-4337 (Final). UserOperations go through bundlers to the EntryPoint contract. Paymasters can sponsor gas |
| EOA upgrades | EIP-7702 (Final; Pectra). Type 0x04 transactions let an EOA delegate to contract code, which enables batching and sponsorship for existing wallets. The EIP warns that wallets must not let users sign authorizations to unaudited code |
| Chain switching | MetaMask docs: `wallet_switchEthereumChain` (EIP-3326). On error 4902 (chain not added), call `wallet_addEthereumChain` (EIP-3085). Call these only in response to a direct user action |
| Connection timing | Tezos dApp best practices (and general Web3 UX guidance): do not force wallet connection on page load; connect after the user takes an action |
| Accessibility | WCAG 2.2 is the current W3C Recommendation (published Oct 2023, updated Dec 2024; also ISO/IEC 40500:2025). It has 13 guidelines and adds 9 success criteria over 2.1. Level AA is the common target |

---

## 4. Blockchain networks — selection factors

ClickMasters' own pages name and describe these networks. Each row below is backed by a ClickMasters page.

| Network | Type | When it fits | Trade-offs | ClickMasters source |
|---|---|---|---|---|
| Ethereum mainnet | L1, EVM | High-value settlement, deepest liquidity and composability, maximum decentralization | Highest fees; slower UX for frequent actions | /technologies/ethereum-blockchain-development; smart contract page |
| Arbitrum One | Optimistic rollup L2, EVM | DeFi and DApps needing Ethereum security at lower cost | Native bridge withdrawals to L1 wait out a challenge period; sequencer dependence | /technologies/arbitrum-development |
| Optimism (OP Mainnet) | Optimistic rollup L2, EVM | Consumer and DeFi apps; OP Stack ecosystem | Same rollup trade-offs as above | Homepage, smart contract page (no dedicated technology page found) |
| Base | Optimistic rollup L2 (OP Stack), EVM | Consumer apps; Coinbase distribution | Sequencer operated by Coinbase (per the ClickMasters Base page) | /technologies/base-blockchain-development |
| Polygon PoS | EVM chain with checkpoints to Ethereum | Low-fee NFT, gaming and consumer DeFi | Different security model from a rollup | /technologies/polygon-blockchain-development |
| BNB Chain | L1, EVM | Large retail user base in some regions; low fees | More centralized validator set | Smart contract page; /technologies/bnb-chain-development (sitemap, not fetched) |
| Avalanche C-Chain | L1, EVM | EVM apps; option of dedicated chains later | Ecosystem smaller than Ethereum's | Smart contract page; /technologies/avalanche-blockchain-development (sitemap, not fetched) |
| Solana | L1, non-EVM (Rust/Anchor) | High-throughput, low-fee consumer, trading and NFT apps | Different programming model and wallet ecosystem; EVM code is not portable | /technologies/solana-development; smart contract page |
| Cosmos SDK appchain | Sovereign app-specific chain | Apps needing custom execution, fees or governance; IBC interoperability | Must bootstrap validators and security; longer timeline | /services/cosmos-sdk-appchain-development |
| Hyperledger Fabric / Besu | Permissioned | Enterprise consortia that need privacy and known participants | Not public; no open composability | /services/enterprise-blockchain-solutions |

**Selection criteria to explain on the page:**
- application requirements
- security assumptions (L1 vs rollup vs sidechain vs appchain)
- transaction cost and latency
- where the users and liquidity already are
- wallet support
- developer tooling and audit availability
- EVM compatibility (portability across EVM chains)
- regulatory or privacy needs (permissioned networks)

**Networks excluded from the page:** Cardano, Near, Sui, Polkadot and Immutable X appear only in the homepage logo strip or in unfetched sitemap pages. **[CONFIRM]** with ClickMasters before adding them.

---

## 5. Development technologies (current status)

| Tool | Status / notes | Source |
|---|---|---|
| Solidity | Primary EVM contract language. The docs site currently shows 0.9.x pre-release material; confirm the latest stable version before citing one (the page does not cite a version) | docs.soliditylang.org |
| Vyper | Python-like EVM language; named on ClickMasters' smart contract page | ClickMasters smart contract page |
| Rust + Anchor | Solana program development | ClickMasters smart contract page; Solana docs |
| Foundry | Forge (build/test/fuzz/deploy), Cast (CLI), Anvil (local node with forking), Chisel (REPL). Supports fuzz and invariant testing. Canonical docs moved from book.getfoundry.sh to getfoundry.sh | getfoundry.sh (fetched) |
| Hardhat 3 | Docs describe it as production-ready. Supports Solidity tests (unit, fuzz, invariant) alongside TypeScript tests, and has built-in coverage. Hardhat 2 has an end-of-life notice | hardhat.org/docs (search) |
| OpenZeppelin Contracts | Audited, standard library implementations (ERC-20/721/1155, AccessControl, upgradeable proxies) | ClickMasters pages; docs host unreachable from the research environment |
| viem | Low-level, stateless TypeScript interface for Ethereum | viem.sh (search) |
| wagmi | React hooks wrapping viem actions; multi-chain and connector-aware | wagmi.sh (search) |
| ethers.js v6 | Current major version (6.x); BigInt replaced BigNumber | docs.ethers.org/v6 (search) |
| web3.js | Named on ClickMasters' pages. **Note:** ChainSafe announced the sunset of web3.js in 2025 (from memory; **not verified in this research**). Do not promote it on the new page | — |
| Reown AppKit (WalletConnect) | Wallet connection UI and SDK | docs.reown.com (search) |
| MetaMask Connect | MetaMask's current connection SDK; replaces the legacy MetaMask SDK | docs.metamask.io (search) |
| The Graph / Goldsky | Indexing | thegraph.com/docs (search); ClickMasters mobile page |
| IPFS / Arweave | Decentralized storage | docs.ipfs.tech (search) |
| Node.js, REST/GraphQL, PostgreSQL, Redis, Docker, CI/CD, AWS | Backend and infrastructure | ClickMasters homepage |
| Slither | Static analysis for Solidity | ClickMasters smart contract page |

> **⚠ Flag — OpenZeppelin Defender.** ClickMasters' Web3 and DeFi pages list OpenZeppelin Defender as an integration. OpenZeppelin announced in 2025 that Defender would be phased out (new sign-ups closed mid-2025, final shutdown planned for 1 July 2026). That comes from the researcher's background knowledge and was **not re-verified in this session**, because the OpenZeppelin docs host could not be reached. The new page **does not mention Defender**. ClickMasters should check its existing pages.

---

## 6. Smart contract integration

**Architecture**
- Separate the contracts by responsibility: core logic, tokens, access control, upgrade proxy.
- Write down the admin powers.

**Development**
- Use OpenZeppelin implementations instead of hand-rolled standards.
- ClickMasters' smart contract page names Ownable2Step, AccessManager, UUPS/Transparent proxies and ERC-7201 namespaced storage.

**Deployment and verification**
- Deploy with scripts (Foundry or Hardhat Ignition).
- Verify source on block explorers (Etherscan, Blockscout, Sourcify), so users and wallets can read the contract.

**Interaction**
- The frontend calls contracts through typed ABIs (viem/wagmi). Reads go through `eth_call`. Writes are simulated, then signed and sent.

**Events**
- Contracts emit events for state changes.
- Indexers and backends subscribe to these events instead of polling.
- Event design is part of contract design.

**Gas optimization**
- Storage layout, packing, minimizing SSTOREs, batching, and calldata vs memory choices.
- Measure with gas snapshots.

**Access control**
- Role-based access, two-step ownership transfer, multisig plus timelock for admin actions.

**Upgradeability**
- Proxies (UUPS/Transparent) keep data while swapping logic, at the cost of admin trust and storage-collision risk.
- Immutable contracts maximize user trust but need a migration path.

**Testing**
- Unit, integration, fuzz and invariant tests, plus mainnet-fork tests.
- ClickMasters' QA page describes a five-layer strategy with a 95%+ coverage target and mutation testing.

---

## 7. Security and testing

### Smart contract risks (Solidity security considerations; OWASP Smart Contract Top 10)
| Risk | Description |
|---|---|
| Reentrancy | An external call hands over control and the callee re-enters before state is updated. Mitigate with checks-effects-interactions and reentrancy guards |
| Access control | Missing or incorrect role checks. Access control is ranked as a top category in the OWASP Smart Contract Top 10 (2025) |
| Logic errors, input validation | Listed in OWASP SC Top 10 |
| Price-oracle manipulation and flash-loan attacks | Listed in OWASP SC Top 10; mitigated with robust oracles (e.g., Chainlink with staleness checks) |
| `tx.origin` authorization; unbounded loops; unchecked math blocks | Flagged in the Solidity security considerations page |
| Signature replay | EIP-712 does not prevent replay; use nonces, deadlines and chain IDs |

The exact OWASP numbering conflicts between sources, and a 2026 edition may exist. The page names risk categories without citing ranks.

### Front-running and MEV
Transactions in a public mempool can be observed and reordered. Mitigations:
- slippage limits and deadlines
- commit-reveal schemes
- batch auctions
- private transaction submission where supported

ClickMasters has a /services/defi-mev-protection page in its sitemap (not fetched).

### Application and wallet security
- SIWE domain binding
- clear signature requests (EIP-712)
- never request unlimited approvals by default
- warn on EIP-7702 delegation requests
- Content Security Policy on the frontend
- dependency pinning and lockfiles (frontend supply-chain attacks are a real DApp risk)
- API rate limiting and authentication
- secrets kept out of client bundles

### Private keys
- Deployer and admin keys belong in hardware wallets or multisigs, never in repositories or CI variables in plain text.
- Backend signers (relayers) use managed key services.
- ClickMasters has a key-management process guide (referenced on /process).

### Testing layers
- unit tests
- integration tests
- fuzz and invariant tests
- fork tests
- testnet deployment with real wallets
- frontend end-to-end tests
- load and performance tests on RPC and indexers
- internal security review
- independent audit by a separate firm (where risk warrants)
- bug bounty after launch

**Language rule:** never claim complete security. ClickMasters' own smart contract page says its internal review "is not presented as an audit". Keep that framing.

---

## 8. Scalability and maintenance

**Two separate problems**

| | Network scalability | Application scalability |
|---|---|---|
| What it is | How many transactions the chain can process, and at what fee | Whether the DApp's frontend, RPC, indexers, APIs and databases stay fast as users grow |
| How it's addressed | Choose an L2 or high-throughput chain; batch operations | Caching, indexing, RPC redundancy, CDN, database tuning, horizontal scaling, rate limits |

**Layer 2 (ethereum.org scaling docs)**
- Rollups execute off-chain and post data or proofs to Ethereum L1, inheriting its security.
- **Optimistic rollups** assume transactions are valid and allow challenges.
- **ZK rollups** post validity proofs.
- Blob data (EIP-4844) lowered rollup costs.
- Sidechains and validiums do not inherit L1 security in the same way.

**Maintenance**
- Monitor contract events and admin actions.
- Watch RPC latency and error rates, plus indexer lag.
- Track frontend errors.
- Update dependencies.
- Keep up with wallet SDK changes.
- Run contract upgrades through a timelock where applicable.
- Rehearse the incident runbook (pause or guardian roles).
- Re-review whenever logic changes.

---

## 9. ClickMasters — verified capability inventory

These are drawn from live ClickMasters pages fetched on 30 Nov 2026. They are self-reported by the company and must be treated as **company claims to be confirmed internally**.

| Capability | Where stated |
|---|---|
| Full-stack dApps (Next.js/React), smart contract read/write integration, The Graph subgraphs, wallet connection (WalletConnect, MetaMask, social login), ERC-4337 account abstraction, real-time data via WebSockets | /services/web3-development-company |
| Deliverables: auditable contract source, test suite with CI, deployment scripts and infrastructure-as-code, monitoring dashboard and runbooks | /services/web3-development-company |
| Smart contracts in Solidity/Vyper (EVM), Rust/Anchor (Solana), Go chaincode (Hyperledger Fabric); tokens, DeFi, NFT, DAO governance, enterprise, smart accounts (ERC-4337/EIP-7702), review/upgrade/takeover | /services/smart-contract-development |
| Testing: unit, integration, fork, fuzz, invariant, Slither, gas snapshots; independent audit by a separate firm; internal review not presented as an audit | /services/smart-contract-development |
| EVM networks: Ethereum, Arbitrum, Optimism, Base, Polygon, Avalanche C-Chain, BNB Chain; plus Solana and Hyperledger Fabric | /services/smart-contract-development |
| Mobile dApps (React Native, Expo, Flutter, Swift, Kotlin); Reown AppKit, MetaMask Connect, Base Account, Solana Mobile Wallet Adapter; embedded wallets (Privy, Dynamic, Turnkey, MetaMask Embedded Wallets, Coinbase CDP); ERC-4337 paymasters; SIWE; OWASP MASVS | /services/web3-mobile-app-development |
| Hardware wallet integration for dApps (Ledger, Trezor via WalletConnect / Ledger Connect Kit), including UX for slow hardware confirmations | /services/hardware-wallet-dapp-integration |
| Chainlink price feeds, VRF and Automation integration | /partners/blockchain-partner-chainlink |
| DeFi protocols (AMM, lending, yield, staking, perpetuals) | /services/defi-development-company |
| NFT minting, marketplaces, royalties (ERC-2981) | /services/nft-development-company |
| Asset tokenization platforms (security tokens, KYC/AML) | /services/asset-tokenization-platform |
| GameFi economies and contracts | /services/gamefi-development-company |
| Cosmos SDK appchains (CometBFT, IBC, CosmWasm / Cosmos EVM) | /services/cosmos-sdk-appchain-development |
| Enterprise permissioned networks (Hyperledger Fabric, Besu) with ERP integration | /services/enterprise-blockchain-solutions |
| Infrastructure: AWS, Docker, CI/CD, PostgreSQL, Redis; Node.js, REST/GraphQL; IPFS | Homepage |
| Engagement: NDA before first meeting, fixed-price scoping after discovery, one accountable project lead, support after launch, free 30-minute strategy call | Homepage |

**Not verified and therefore not used on the page:**
- founding year, team size, headcount
- office address
- client names, project counts
- certifications, awards
- third-party review ratings
- named audit partners

The /partners/partners-trail-of-bits link appears on the QA page but was not fetched. The partnership nature is **[CONFIRM]**.

---

## 10. Published ClickMasters timelines and costs (internal reference)

| Item | Figure | Source | Note |
|---|---|---|---|
| Simple dApp (wallet connection + basic contract interaction) | 4–8 weeks | Web3 page FAQ | Conflicts with the same page's "quick estimate" section → **[CONFIRM]** |
| Full-featured DeFi interface with subgraph | 12–20 weeks | Web3 page FAQ | |
| Enterprise Web3 portal | 16–24 weeks | Web3 page FAQ | |
| WalletConnect integration into an existing mobile app | $17,000–$40,000 (3–6 weeks) | Web3 mobile page | Mobile-specific |
| Mobile app for an existing Web3 product | $60,000–$140,000 (10–16 weeks) | Web3 mobile page | |
| Wallet integration (cost index) | from $15,000 | /cost | |

**Recommendation:** the DApp page links to /cost and explains the cost drivers. It does **not** publish DApp-specific prices until ClickMasters confirms ranges for this service (see `10`).

---

## 11. Source log

| URL | Status |
|---|---|
| https://ethereum.org/developers/docs/dapps/ | Verified (fetched), updated 23 Oct 2026 |
| https://ethereum.org/developers/docs/transactions/ | Verified (fetched), updated 28 Oct 2026 |
| https://ethereum.org/developers/docs/scaling/ | Verified (fetched), updated 22 Oct 2026 |
| https://ethereum.org/developers/docs/ | Fetch failed; parent of verified pages |
| https://ethereum.org/developers/docs/gas/ | Fetch failed; EIP-1559 facts taken from the transactions page |
| https://docs.soliditylang.org/ | Verified (fetched) |
| https://docs.soliditylang.org/en/latest/security-considerations.html | Verified (fetched) |
| https://book.getfoundry.sh/ → https://getfoundry.sh/ | Verified (fetched; 301 redirect) |
| https://hardhat.org/docs | Verified (search) |
| https://docs.ethers.org/v6/ | Verified (search) |
| https://viem.sh/docs/introduction | Verified (search) |
| https://wagmi.sh/react/guides/viem | Verified (search) |
| https://docs.walletconnect.network/ | Proxy refused. AppKit docs verified at https://docs.reown.com/appkit/overview (search) |
| https://docs.metamask.io/metamask-connect/evm/reference/json-rpc-api/wallet_switchEthereumChain/ | Verified (search) |
| https://thegraph.com/docs/en/subgraphs/overview/ and /substreams/overview/ | Verified (search) |
| https://docs.ipfs.tech/concepts/lifecycle | Verified (search) |
| https://solana.com/docs/core/fees/fee-structure | Verified (search) |
| https://eips.ethereum.org/EIPS/eip-4361 | Verified (fetched), Final |
| https://eips.ethereum.org/EIPS/eip-712 | Verified (fetched), Final |
| https://eips.ethereum.org/EIPS/eip-6963 | Verified (fetched), Final |
| https://eips.ethereum.org/EIPS/eip-4337 | Verified (fetched), Final |
| https://eips.ethereum.org/EIPS/eip-7702 | Verified (fetched), Final |
| https://www.w3.org/WAI/standards-guidelines/wcag/ | Verified (fetched), updated 17 Sep 2026 |
| https://owasp.org/www-project-smart-contract-top-10/ | Proxy refused; partial confirmation via search (2025 edition; access control ranked high) |
| https://docs.openzeppelin.com/contracts | DNS failure from research environment; unverified |
| https://docs.tezos.com/dApps/best-practices | Seen in search (wallet connection timing guidance) |
