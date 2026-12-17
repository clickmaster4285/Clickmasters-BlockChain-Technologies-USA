---
path: /glossary/advanced-blockchain-glossary
keywords: blockchain glossary
label: More advanced terms, L to Z
---

## More advanced terms, L to Z

The main list above runs from ABI to Keystore File. These additional definitions cover terms that come up just as often in audits, protocol design reviews and L2 work.

### Light Client

A node that verifies block headers and proofs instead of executing every transaction. Light clients let wallets, bridges and other chains check state with far less hardware, at the cost of relying on the security of the header chain and the proofs they receive.

### MEV-Boost and Proposer-Builder Separation (PBS)

On Ethereum, most validators outsource block construction through MEV-Boost: specialized builders assemble blocks, relays pass them on, and the proposer picks the most valuable header. PBS is the general design of separating those roles; enshrining it in the protocol is still an open research topic.

### Nonce (Account)

A per-account counter included in every transaction. Each nonce can be used once, in order, which prevents replay and orders transactions from the same sender. Stuck transactions are usually a nonce gap; replacing a pending transaction means sending a new one with the same nonce and a higher fee.

### Paymaster (ERC-4337)

A contract that agrees to pay gas for a user operation, either as sponsorship or in exchange for an ERC-20 token. Paymasters must stake with the EntryPoint and validate operations carefully, because a permissive paymaster can be drained by spam.

### Permit (EIP-2612) and Permit2

EIP-2612 adds a `permit` function so token approvals can be granted with an off-chain EIP-712 signature instead of a separate transaction. Permit2 is Uniswap's contract that extends signature-based approvals to any ERC-20. Both are convenient and both are phishing targets, since one signature can grant a large allowance.

### Reorg (Chain Reorganization)

When the canonical chain switches to a different fork, blocks near the head are replaced and transactions in them may be reordered or dropped. Indexers and exchanges handle this by waiting for confirmations or finality and by tracking block hashes, not only block numbers.

### Sequencer

The component of a rollup that orders transactions and produces L2 blocks. Most rollups still run a single sequencer operated by the team, which makes forced inclusion through L1 an important censorship-resistance guarantee to check.

### Slashing

The destruction of part of a validator's stake as a penalty for provably malicious behavior, such as signing two different blocks for the same slot. Slashing is distinct from smaller inactivity penalties for being offline.

### Storage Collision

A bug in proxy patterns where the proxy and implementation write different variables to the same storage slot. EIP-1967 reserves pseudo-random slots for proxy data, and upgrade tooling checks storage layouts between versions to prevent collisions.

### Transient Storage (EIP-1153)

Storage that lasts only for the current transaction, accessed with `TSTORE` and `TLOAD`. It is much cheaper than regular storage for values such as reentrancy locks or in-transaction accounting, and it is cleared automatically when the transaction ends.

## Standards and opcodes that come up in audits

Three more items that are referenced constantly in reviews and specifications.

### CREATE2

An opcode that deploys a contract to an address computed from the deployer, a salt and the init code hash. It allows addresses to be known before deployment, which counterfactual smart accounts and identical multi-chain deployments rely on.

### EIP-712 (Typed Structured Data)

A standard for signing structured data with a domain separator (name, version, chain ID, verifying contract) so signatures cannot be replayed on another contract or chain. Wallets use it to show users readable fields instead of raw hashes.

### EIP-7702

An Ethereum change, activated in the 2025 Pectra upgrade, that lets an externally owned account set a delegation to smart contract code. The account keeps its address but can use features such as batching and gas sponsorship. A malicious delegation is as dangerous as signing away the key, so wallets restrict which code users can delegate to.

For how several of these terms play out in real systems, see our guides to [DeFi protocol upgradeability](/services/defi-protocol-upgradeability) (storage layouts and proxies), [MEV protection](/services/defi-mev-protection) and [building a crypto wallet](/howto/how-to-build-crypto-wallet) (paymasters, EIP-7702 and signing).
