# 03 — Web3 Technical Research

**Checked:** 30 Nov 2026, against live official docs, GitHub release APIs, and the npm and PyPI registries.

**Limits of this check:** several Vercel-hosted doc sites (getfoundry.sh, viem.sh, wagmi.sh, solana.com, some hardhat.org pages) timed out or rate-limited from the research machine. For those, version numbers come from GitHub and npm instead. Anything I couldn't confirm from a primary source is marked **[UNVERIFIED]**.

---

## 0. Findings that change what the page should say

| # | Finding | Source | Consequence for content |
|---|---|---|---|
| 1 | **Web3.js has been sunset.** ChainSafe archived it on 4 Mar 2025 and recommends ethers.js or viem | https://blog.chainsafe.io/web3-js-sunset/ | Don't present Web3.js as a current choice. The **ClickMasters homepage "Trusted Technologies" block still lists Web3.js**, so flag it |
| 2 | **Truffle and Ganache have been sunset** (Consensys, announced Sept 2023, archived around Dec 2023) | https://consensys.io/blog/consensys-announces-the-sunset-of-truffle-and-ganache-and-new-hardhat | Don't list either |
| 3 | **OpenZeppelin Defender** stopped taking sign-ups on 30 Jun 2025. Shutdown was scheduled for 1 Jul 2026. Its replacements are the open-source OpenZeppelin Monitor and Relayer | https://www.openzeppelin.com/news/defender-sunset-faq | The **current target page lists "OpenZeppelin Defender" under Integrations**. Remove it |
| 4 | **MetaMask SDK** (`@metamask/sdk`) is deprecated and replaced by **MetaMask Connect** | https://docs.metamask.io/metamask-connect/evm/guides/migrate-from-sdk/ | Say "MetaMask" or "MetaMask Connect", not "MetaMask SDK" |
| 5 | **WalletConnect Inc. is now Reown.** The dApp SDK is **AppKit** (formerly Web3Modal) and the wallet SDK is **WalletKit**. The protocol keeps the **WalletConnect** name | https://reown.com/blog/walletconnect-is-now-reown ; https://docs.walletconnect.network/ (redirects to docs.walletconnect.com/network) | Write "WalletConnect (via Reown AppKit)" |
| 6 | **Coinbase wallet naming:** the wallet was renamed "Base app" in Jul 2025, then reverted to **Coinbase Wallet** on 10 Sep 2026. The SDK successor is the **Base Account SDK**, and the Coinbase Wallet SDK is now legacy | https://docs.base.org/base-account/guides/migration-guide (the name reversal is from a secondary source, The Block) | Use "Coinbase Wallet" and don't write "Base app" |
| 7 | **Polygon zkEVM has been shut down** (sequencer stopped around Jul 2026; funds can be claimed until 31 Dec 2027) | https://forum.polygon.technology/t/sunsetting-polygon-zkevm-mainnet-beta-in-2026/21020 | "Polygon" on the page means **Polygon PoS** only |
| 8 | **Base announced a move off the OP Stack** (18 Feb 2026). The move is phased and Base stays compatible for now | https://docs.base.org/base-chain/specs/overview ; The Block (secondary) | Describe Base as "an Ethereum L2 incubated by Coinbase", not as "an OP Stack chain" |
| 9 | **The Solidity docs root now defaults to a 0.9.0 pre-release.** The latest stable release is **0.8.39** (19 Nov 2026) | https://docs.soliditylang.org/ ; https://soliditylang.org/blog/category/releases/ | Link to `/en/latest/` or the stable docs. Don't cite version numbers in page copy |
| 10 | **The SWC Registry is no longer maintained.** Use the OWASP Smart Contract Top 10 and EEA EthTrust Security Levels v3 instead | https://swcregistry.io/ ; https://owasp.org/projects/smart-contract-top-10 | Reference OWASP and EthTrust, not SWC |
| 11 | **The Graph's hosted service shut down** on 12 Jun 2024. Use Subgraph Studio and The Graph Network. **Alchemy Subgraphs** was sunset on 8 Dec 2025 | https://thegraph.com/docs/en/sunrise ; https://www.alchemy.com/docs/alchemy-subgraphs/deprecation-notice | Don't mention "hosted service" |
| 12 | **Etherscan API V1 was deprecated** on 15 Aug 2025. V2 is multichain | https://docs.etherscan.io/v2-migration | Internal process note only |
| 13 | **Anchor (Solana)** is now 1.x and maintained under OtterSec. The npm package is renamed `@anchor-lang/core` | https://www.anchor-lang.com/docs/updates/release-notes/1-0-0 | Mention Anchor by name only |

---

## 1. Web3 fundamentals, written for decision-makers

- **What Web3 means in practice.** Apps where some of the state and rules (balances, ownership, permissions, settlement) live on a public blockchain, where no single operator can rewrite them. Users act through a wallet they control, not an account you hold for them. Source: https://ethereum.org/developers/docs/web2-vs-web3/
- **Web2 compared with Web3.** In a Web2 app, the company's server and database are the source of truth, and the company can change records, freeze accounts or shut the service down. In a Web3 app, the contract on the chain is the source of truth for whatever it governs. Anyone can read it and anyone can call it, within the contract's rules. The trade-offs are that writes cost gas, are slower than a database write, and are public by default. Source: https://ethereum.org/developers/docs/web2-vs-web3/
- **dApps.** A dApp's backend logic runs as smart contracts on a decentralized network, and it usually has an ordinary web frontend. Source: https://ethereum.org/developers/docs/dapps/
- **Smart contracts.** Programs deployed at an address on the chain that hold state and run deterministically when called. Once deployed they're immutable unless an upgrade pattern such as a proxy is designed in. Source: https://ethereum.org/developers/docs/smart-contracts/
- **Wallet-based authentication.** The user proves they control an address by signing a message. **Sign-In with Ethereum (ERC-4361, Final)** standardises the message format so a backend can issue a session. Source: https://eips.ethereum.org/EIPS/eip-4361 ; https://docs.login.xyz/
- **On-chain and off-chain split.** Put on-chain only what needs shared trust, such as ownership, value transfer, rules and audit trails. Keep large files, private data, search and analytics off-chain. ClickMasters already has comparison pages on this topic.
- **Decentralized storage.** **IPFS** is content-addressed: a CID identifies the content itself. It **does not guarantee persistence**, so content must be pinned or backed by Filecoin deals (https://docs.ipfs.tech/concepts/persistence/). **Arweave** positions itself as permanent storage (https://arweave.org/). The pay-once, endowment-backed model is well documented elsewhere but **[UNVERIFIED]** on the page fetched.
- **How users interact.** Connect a wallet, sign a message to log in, review and sign a transaction, wait for inclusion and confirmation, then see the updated state through the app's indexer or RPC reads.

## 2. Production Web3 architecture

| Layer | What it does | Typical tools (current) | What breaks without it |
|---|---|---|---|
| Frontend | UI, wallet connect, transaction building, status display | React, Next.js, TypeScript, **wagmi v3** (React hooks), **viem v2** (TypeScript client) or **ethers v6** | — |
| Wallet connection | Discovering and connecting browser, mobile and embedded wallets | **EIP-1193** provider API, **EIP-6963** multi-wallet discovery, WalletConnect (Reown AppKit), MetaMask Connect, Coinbase Wallet / Base Account SDK, embedded-wallet SDKs | Conflicts when several wallet extensions are installed (6963 fixes this). Mobile users can't connect |
| Smart contracts | Rules, assets, permissions | Solidity (stable **0.8.39**), Vyper (stable 0.4.3), Rust for Solana (Anchor 1.x), **OpenZeppelin Contracts 5.x** | — |
| RPC / node access | Reading state and broadcasting transactions | Managed providers (Alchemy, Infura, QuickNode), self-hosted nodes. Public RPCs are rate-limited and have no SLA | Slow reads, `eth_getLogs` range limits, outages |
| Indexing | Turning events into queryable data | **The Graph** subgraphs (Subgraph Studio / Network), **Substreams**, **Ponder** (TypeScript, EVM), Goldsky | The UI can't list history, filter, sort or aggregate efficiently. Reorgs aren't handled |
| Backend / API | Off-chain logic, SIWE sessions, notifications, webhooks, admin, KYC hand-offs, caching | Node.js, REST or GraphQL, event-driven workers, queues | Every feature becomes an on-chain call. There's nowhere to keep private data |
| Database | Off-chain records, user profiles, cached reads | Postgres and similar | — |
| Decentralized storage | NFT metadata, documents, frontend hosting | IPFS + pinning, Arweave, Filecoin | Metadata disappears if it isn't pinned |
| Oracles | External data on-chain (prices, randomness) | Chainlink and others (ClickMasters has an oracle integration page) | Price manipulation risk |
| Ops and monitoring | Alerts, admin actions, relayers | OpenZeppelin Monitor and Relayer (open source), Tenderly, multisig (Safe) admin | Incidents go unnoticed |

Sources:
- https://ethereum.org/developers/docs/apis/javascript/
- https://thegraph.com/docs/en/
- https://ponder.sh/docs/get-started
- https://docs.ethers.org/v6/
- https://viem.sh/
- https://wagmi.sh/
- https://eips.ethereum.org/EIPS/eip-1193
- https://eips.ethereum.org/EIPS/eip-6963
- https://ethereum.org/developers/docs/nodes-and-clients/nodes-as-a-service/

## 3. Networks

| Network | EVM? | Accurate one-line description | Source |
|---|---|---|---|
| Ethereum | Yes | The proof-of-stake L1 and settlement layer for rollups. It has the deepest liquidity and tooling, and the highest L1 fees | https://ethereum.org/developers/docs/ |
| Arbitrum One | Yes | Optimistic rollup L2 on Ethereum. Custom chains are now branded "Arbitrum chains" (formerly Orbit) | https://docs.arbitrum.io/ |
| OP Mainnet / OP Stack | Yes | Optimistic rollup. The OP Stack is an open-source rollup framework, and the Superchain is a network of OP Chains | https://docs.optimism.io/get-started/superchain |
| Base | Yes | Ethereum L2 incubated by Coinbase. Originally built on the OP Stack, and announced a phased move to its own stack in 2026 | https://docs.base.org/ |
| Polygon PoS | Yes | EVM proof-of-stake chain that checkpoints to Ethereum. Gas is paid in POL. (**zkEVM has been shut down**) | https://docs.polygon.technology/pos/overview |
| BNB Smart Chain | Yes | EVM chain using Proof of Staked Authority. opBNB is its L2 | https://docs.bnbchain.org/ |
| Avalanche C-Chain | Yes | EVM chain on the Primary Network. "Subnets" are now called **Avalanche L1s** | https://build.avax.network/docs |
| Solana | **No** (SVM) | High-throughput L1. Programs are mostly Rust, run on the SVM with parallel execution, and keep state in separate accounts | https://solana.com/docs |

**What chain choice depends on:**
- Where your users and liquidity already are.
- Fees and how predictable they are.
- Finality and latency needs.
- EVM vs non-EVM. This affects how reusable your code is, how many auditors are available, and which wallets work.
- Wallet support.
- Oracle and indexer availability.
- Bridge exposure.
- The decentralisation and maturity stage of the L2.
- Compliance comfort.
- Migration and exit cost.

**Gas context:**
- **EIP-1559** introduced a base fee (which is burned) plus a priority fee.
- **EIP-4844** blobs (Dencun, 13 Mar 2024) cut L2 data costs.
- **Fusaka** (PeerDAS, EIP-7594) has been live since 3 Dec 2025. Later blob-parameter forks raised blob capacity.

Sources:
- https://eips.ethereum.org/EIPS/eip-1559
- https://eips.ethereum.org/EIPS/eip-4844
- https://blog.ethereum.org/2025/11/06/fusaka-mainnet-announcement

**Don't claim universal chain support.** The ClickMasters site has technology pages for Ethereum, Polygon, Solana, Base, Arbitrum, BNB Chain, Avalanche, Cosmos, Polkadot, Hyperledger and Immutable X. The homepage says it covers "Ethereum, EVM-compatible chains, Solana, and enterprise ledger frameworks". The page should stay inside that scope.

## 4. Tools and frameworks (current status)

| Tool | Status (30 Nov 2026) | Role on the page | Source |
|---|---|---|---|
| Solidity | Stable 0.8.39; 0.9.0 in pre-release | EVM contract language | https://docs.soliditylang.org/en/latest/ |
| Vyper | Stable 0.4.3; 0.5.0 in beta | Pythonic EVM language, an alternative for specific cases | https://docs.vyperlang.org/ |
| Rust / Anchor | Anchor 1.x | Solana programs | https://www.anchor-lang.com/docs |
| Foundry | Stable 1.x (v1.10.1) | Solidity-native testing, fuzzing, invariant tests, scripting | https://getfoundry.sh/ |
| Hardhat | **Hardhat 3 is stable** (3.23.0). Hardhat 2 gets security fixes until the "Hegota" fork or 1 Jun 2027, whichever comes first | TypeScript-friendly development environment, plugins, deployment | https://hardhat.org/docs ; https://hardhat.org/docs/reference/hardhat-2-end-of-life |
| OpenZeppelin Contracts | 5.x (v5.7.0) | Audited building blocks: tokens, access control, proxies | https://docs.openzeppelin.com/contracts |
| ethers.js | v6 (6.17.0) | JS/TS blockchain library | https://docs.ethers.org/v6/ |
| viem | v2 | TypeScript Ethereum client | https://viem.sh/ |
| wagmi | **v3** | React hooks for wallets and contracts (built on viem) | https://wagmi.sh/ |
| Web3.js | **Sunset** | Legacy. Migrate away from it | https://blog.chainsafe.io/web3-js-sunset/ |
| WalletConnect / Reown AppKit | Current | Wallet connection across many wallets, including mobile via QR and deep links | https://docs.reown.com/ |
| The Graph | Current (Network + Studio, Substreams) | Indexing | https://thegraph.com/docs/en/ |
| Ponder | Current | TypeScript EVM indexer | https://ponder.sh/ |
| IPFS / Arweave / Filecoin | Current | Storage | https://docs.ipfs.tech/ ; https://arweave.org/ ; https://docs.filecoin.io/ |
| Slither | Active (0.11.6) | Static analysis | https://github.com/crytic/slither |
| Sourcify / Etherscan V2 | Current | Contract verification | https://docs.sourcify.dev/ ; https://docs.etherscan.io/ |
| OpenZeppelin Monitor / Relayer | Open source, current | Monitoring and transaction relaying (they replace Defender) | https://www.openzeppelin.com/news/defender-sunset-faq |

## 5. Wallet integration

- **Connection paths:**
  - Injected browser wallets, discovered through EIP-6963 and accessed through the EIP-1193 provider.
  - Mobile wallets, connected through WalletConnect (QR code or deep link).
  - Wallet SDKs: MetaMask Connect, and Coinbase Wallet / Base Account SDK.
  - **Embedded wallets**, which use email, social or passkey login. The current ClickMasters page mentions "social login", and it has a Magic/Privy partner page.
- **Custody model:**
  - **Non-custodial:** the user holds the keys.
  - **Custodial:** the operator holds the keys.
  - **Embedded / MPC:** the key is split or managed through an SDK, with a non-custodial or semi-custodial setup depending on the provider.
  - ClickMasters has comparison pages covering custody models.
- **Signing:**
  - `personal_sign`, used for SIWE login.
  - **EIP-712** typed data, for readable and replay-resistant off-chain signatures. Include a nonce, chainId and deadline.
  - Transactions.
- **Network switching:** `wallet_switchEthereumChain` and `wallet_addEthereumChain` (EIP-3326 / EIP-3085). Wallets differ in how they handle these, so design a fallback.
- **Account abstraction:**
  - **ERC-4337 (Final)** provides smart accounts through UserOperations, bundlers, the EntryPoint contract and **paymasters**. Paymasters enable gas sponsorship and paying gas in ERC-20 tokens. Smart accounts also support batching, session keys and passkey signers.
  - **EIP-7702 (Final)** lets an existing EOA delegate to contract code. It went live with **Pectra on 7 May 2025**, and gives existing addresses smart-account features without moving funds.
  - Sources: https://eips.ethereum.org/EIPS/eip-4337 ; https://eips.ethereum.org/EIPS/eip-7702 ; https://blog.ethereum.org/2025/04/23/pectra-mainnet
- **Session handling:** a SIWE-verified signature leads to a server session cookie or JWT. Re-check the session when the user changes account or chain, and use expiry and nonce rules from ERC-4361.
- **Transaction UX:**
  - Simulate before asking the user to sign.
  - Show a human-readable summary.
  - Track transaction states: pending, included, confirmed, failed or replaced.
  - Handle speed-up and cancel replacements.
  - Show block explorer links.
  - Handle the user rejecting the request gracefully.

## 6. Smart contract integration

- **Architecture:**
  - Contracts split into modules.
  - Roles managed with OpenZeppelin AccessControl or Ownable.
  - **Upgradeability**, if chosen: transparent or UUPS proxies, with a multisig and timelock admin. The alternative is immutable contracts, which have a smaller attack surface but can't be fixed.
- **Deployment:**
  - Deterministic, scripted deploys (Foundry scripts or Hardhat Ignition).
  - Testnet first.
  - Source verified on Etherscan or Sourcify.
  - Addresses and ABIs published to the frontend and indexer.
- **Interaction:**
  - Reads come through RPC calls or the indexer.
  - Writes are built in the frontend and signed by the user, or sent by a backend relayer for operator actions.
- **Events:** contracts emit events, the indexer turns them into queryable entities, and the backend and UI subscribe through WebSockets or polling. Handle reorgs by waiting for N confirmations before treating an event as final.
- **Gas estimation:** `eth_estimateGas` plus a buffer, with EIP-1559 fee fields. On L2s, account for the L1 data-fee component.
- **Testing:**
  - Unit tests.
  - Fuzz and invariant tests (Foundry).
  - Fork tests against mainnet state.
  - Integration tests from the UI through the contract to the indexer.
  - Testnet rehearsal.

## 7. Security and testing

**References:**
- **OWASP Smart Contract Top 10.** A 2026 edition exists. Secondary sources report Access Control as #1 and upgradeability/proxy issues as a new entry. **The exact ordering is [UNVERIFIED] from the primary source.** The page should list risk classes without ranks.
- **EEA EthTrust Security Levels v3**, now maintained by a W3C Community Group.
- **The SWC Registry is unmaintained.**

**Vulnerability classes to cover:**
- Reentrancy.
- Access-control flaws, including unprotected initialisers.
- Arithmetic. Solidity 0.8 and later check for overflow by default, but `unchecked` blocks skip the check, and precision and rounding errors still happen.
- Oracle and price manipulation, including flash loans.
- Signature replay and malleability. Defend with EIP-712 domain separation, nonces and deadlines.
- Front-running and MEV. Defend with slippage limits, commit-reveal schemes and private transaction routing where it's appropriate.
- Unchecked external calls.
- Proxy storage collisions.
- Business-logic errors.
- Denial of service through unbounded loops.

**Off-chain risks:**
- Private keys in env files or repos. Use HSM or KMS-backed signers, or multisig.
- Compromised frontend dependencies. There have been real supply-chain incidents in wallet-connector libraries. Pin and lock versions, use SRI where possible, and review updates.
- DNS or frontend hijacking.
- API authentication and rate limiting.
- Missing SIWE validation (domain, nonce, expiry).
- Phishing-style approval requests.

**Testing and review:**
- Unit, fuzz and invariant tests.
- Static analysis with Slither.
- Peer review.
- Testnet deployment.
- An independent audit for contracts that hold value. The ClickMasters About page recommends this "where assets are at risk".
- A bug bounty.
- Monitoring and an incident runbook.

**Testing reduces risk. It doesn't remove it.** The page must say this.

## 8. Use cases: the problem each one solves

| Use case | Problem it solves | Honest caveat |
|---|---|---|
| DeFi (lending, AMMs, staking) | Open, programmable financial services that settle without an intermediary, and whose reserves anyone can check on-chain | Economic attacks, regulation, liquidity bootstrapping |
| NFT platforms and marketplaces | Provable ownership and transfer of digital items, plus creator royalties (royalties are only enforceable on some marketplaces) | Royalties aren't universally enforced. Metadata permanence depends on storage |
| DAO platforms | Transparent rules for proposals and treasury spending, executed by contracts | Low turnout. Governance attacks such as vote buying and flash-loan voting |
| Web3 gaming | Player-owned items that can be traded outside the game | Token-economy sustainability. Most game logic stays off-chain |
| Tokenization / RWA | Fractional ownership, programmable transfer restrictions, faster settlement | Securities law. Off-chain asset custody still requires trust |
| Digital identity | Users carry verifiable credentials and wallet-based identity across apps | Standards are still maturing. Privacy |
| Decentralized social | Social graphs and content that users can take between apps | Moderation, spam |
| Supply chain | A shared, tamper-evident record across organisations that don't fully trust each other | Data entering the chain is only as good as its source (the "oracle problem") |
| Enterprise | Multi-party reconciliation, audit trails | Often better served by permissioned ledgers or a hybrid design |
| Wallets | User-controlled key management and asset access | Key-loss UX. Account abstraction helps |
| Cross-chain apps | Reach users and liquidity on several networks | Bridges have been the largest source of exploit losses, so minimise bridge trust |

## 9. Official sources used

Docs:
- https://ethereum.org/developers/docs/
- https://ethereum.org/developers/docs/web2-vs-web3/
- https://ethereum.org/developers/docs/dapps/
- https://ethereum.org/developers/docs/smart-contracts/
- https://ethereum.org/developers/docs/apis/javascript/
- https://docs.soliditylang.org/en/latest/
- https://soliditylang.org/blog/category/releases/
- https://getfoundry.sh/ (book.getfoundry.sh didn't connect, and getfoundry.sh is the current docs home)
- https://hardhat.org/docs
- https://docs.ethers.org/v6/
- https://viem.sh/
- https://wagmi.sh/
- https://docs.walletconnect.network/ (redirects to https://docs.walletconnect.com/network)
- https://docs.reown.com/
- https://docs.metamask.io/ (redirects to docs.metamask.com)
- https://docs.base.org/
- https://thegraph.com/docs/en/
- https://ponder.sh/
- https://docs.ipfs.tech/
- https://arweave.org/
- https://docs.filecoin.io/
- https://solana.com/docs
- https://www.anchor-lang.com/docs
- https://docs.openzeppelin.com/contracts
- https://docs.login.xyz/
- https://docs.arbitrum.io/
- https://docs.optimism.io/
- https://docs.polygon.technology/
- https://docs.bnbchain.org/
- https://build.avax.network/docs
- https://docs.etherscan.io/
- https://docs.sourcify.dev/

Standards:
- https://eips.ethereum.org/EIPS/eip-4361
- https://eips.ethereum.org/EIPS/eip-4337
- https://eips.ethereum.org/EIPS/eip-7702
- https://eips.ethereum.org/EIPS/eip-1193
- https://eips.ethereum.org/EIPS/eip-6963
- https://eips.ethereum.org/EIPS/eip-712
- https://eips.ethereum.org/EIPS/eip-1559
- https://eips.ethereum.org/EIPS/eip-4844

Security references:
- https://owasp.org/projects/smart-contract-top-10
- https://entethalliance.org/specs/ethtrust-sl/
- https://swcregistry.io/

Announcements:
- https://blog.ethereum.org/2025/04/23/pectra-mainnet
- https://blog.ethereum.org/2025/11/06/fusaka-mainnet-announcement
- https://blog.chainsafe.io/web3-js-sunset/
- https://consensys.io/blog/consensys-announces-the-sunset-of-truffle-and-ganache-and-new-hardhat
- https://www.openzeppelin.com/news/defender-sunset-faq
- https://reown.com/blog/walletconnect-is-now-reown
