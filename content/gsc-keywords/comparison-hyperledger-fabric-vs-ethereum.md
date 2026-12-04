---
path: /comparison/hyperledger-fabric-vs-ethereum
keywords: hyperledger fabric vs ethereum | ethereum vs hyperledger
title: Hyperledger Fabric vs Ethereum: Architecture Compared
description: Hyperledger Fabric vs Ethereum under the hood: execute-order-validate vs order-execute, chaincode vs Solidity, channels vs zk privacy, Raft/BFT vs PoS and QBFT.
label: Architecture deep dive
---

## Hyperledger Fabric vs Ethereum: two transaction pipelines

The deepest technical difference in Hyperledger Fabric vs Ethereum is the order in which a transaction is executed, agreed on and committed. Almost every other trade-off, from smart contract languages to throughput, follows from it.

**Ethereum uses order-execute.** A block proposer orders transactions into a block, and then every node executes them one after another in the EVM. Because every node runs every transaction, the EVM has to be fully deterministic, and the cost of each step is metered in gas.

**Fabric uses execute-order-validate.** The steps are:

1. A client sends a transaction proposal to the endorsing peers that the chaincode's endorsement policy requires.
2. Each endorsing peer simulates the chaincode against its copy of the world state and returns a signed read-write set. Nothing is written yet.
3. The client collects enough endorsements and submits the transaction to the ordering service, which puts transactions into blocks without executing them.
4. Every committing peer checks the endorsement policy and verifies that the versions of the keys read in step 2 have not changed (an MVCC check). Valid transactions update the state; invalid ones stay in the block, flagged as invalid.

The consequence engineers feel first: on Fabric, two transactions that touch the same key in the same block conflict, and the second fails the MVCC check. Ethereum never has that problem because execution is sequential, but it pays for it with every node doing all the work.

## Chaincode vs Solidity and the EVM

| Aspect | Hyperledger Fabric chaincode | Ethereum smart contracts |
|---|---|---|
| Languages | Go, Java, JavaScript/TypeScript | Solidity, Vyper |
| Runtime | Container or external service (chaincode-as-a-service) | EVM bytecode on every node |
| Determinism | Your responsibility; non-deterministic code causes endorsement mismatches | Enforced by the EVM |
| Metering | None; resource use limited by timeouts and ops | Gas per opcode |
| State model | Key-value world state (LevelDB or CouchDB for JSON queries) | Merkle Patricia trie per account |
| Rich queries | CouchDB selectors in chaincode | Not on-chain; use indexers or events |
| Upgrades | Lifecycle: orgs approve, then commit a new definition | Immutable code, or proxy patterns |

The practical difference in the Ethereum vs Hyperledger code base is that Fabric chaincode looks like ordinary back-end code, which is both a benefit (familiar languages, normal libraries) and a risk (a call to the system clock, a random number or an unordered map iteration can make endorsers disagree). Solidity is narrower and stranger to new developers, but the runtime forbids those mistakes.

## Privacy: channels and private data vs Ethereum techniques

Fabric gives you two built-in privacy tools:

- **Channels.** Each channel is a separate ledger with its own members and chaincode. Organizations not on the channel never receive its blocks.
- **Private data collections.** Within a channel, only a hash of the private data goes on the ledger, while the data itself is sent peer-to-peer to authorized organizations. Collections can be configured to purge data after a number of blocks.

Ethereum starts from full transparency, so privacy is added in layers:

- **Off-chain data with on-chain hashes**, the most common pattern in production.
- **Permissioned networks** such as Besu with node and account allowlists, which hide data from the public but not from other members. Besu's older private-transaction feature, which relied on the Tessera privacy manager, was deprecated from release 24.12, so do not design new systems around it.
- **Zero-knowledge proofs**, which let a contract verify a statement (a balance is sufficient, a credential is valid) without revealing the inputs. Privacy-focused rollups apply this to whole transactions, but they are younger than Fabric's mechanisms.

For member-to-member confidentiality today, Hyperledger Fabric vs Ethereum still favors Fabric. For proving facts to the public without exposing data, Ethereum's zk tooling is ahead.

## Consensus: Raft and BFT ordering vs PoS and QBFT

| Network | Consensus | Fault model | Finality |
|---|---|---|---|
| Fabric 2.x | Raft ordering service | Crash fault tolerant | Immediate once the block is committed |
| Fabric 3.x | Raft or SmartBFT ordering | Raft: crash; SmartBFT: Byzantine | Immediate |
| Ethereum mainnet | Proof of Stake (Gasper) | Byzantine, open validator set | About two epochs, roughly 13 minutes |
| Besu private network | QBFT (recommended), IBFT 2.0 | Byzantine, fixed validator set | Immediate |

In a Hyperledger Fabric vs Ethereum design review, the key point is that on Fabric consensus only orders transactions; correctness comes from endorsement policies. Raft assumes ordering nodes may crash but will not lie, which is acceptable when one trusted operator runs them and less so in a consortium of competitors. That is why SmartBFT in Fabric 3.0 matters for multi-company networks.

## Identity: MSP and certificates vs accounts

Identity is where an Ethereum vs Hyperledger design diverges most for compliance teams. Fabric identity is X.509-based. Each organization runs a certificate authority (Fabric CA or an existing enterprise PKI), and its membership service provider defines which certificates count as members, admins, peers or clients. Chaincode can read attributes from the caller's certificate and enforce role-based access.

Ethereum identity is a key pair: an address derived from a public key, with no built-in link to a legal entity. Smart contract accounts (ERC-4337) and, since the 2025 Pectra upgrade, EIP-7702 delegation add programmable rules, but mapping an address to a verified organization is something you build yourself, for example with allowlists or verifiable credentials.

## Throughput in practice

Treat any Ethereum vs Hyperledger TPS claim with caution. Published benchmarks for Fabric reach a few thousand transactions per second on tuned hardware, but production networks typically run at hundreds, limited by endorsement round trips, CouchDB queries and MVCC conflicts on hot keys. Ethereum mainnet processes roughly 15–30 transactions per second; rollups raise that substantially, and a private Besu network with QBFT typically handles hundreds per second. For most enterprise workloads, the bottleneck is integration and key design, not consensus. Our [Hyperledger Fabric setup guide](/howto/how-to-set-up-hyperledger-fabric) covers the network layout, and the [enterprise buyer comparison](/comparison/ethereum-vs-hyperledger-fabric-enterprise) covers cost and governance.

## FAQ

### What is execute-order-validate in Hyperledger Fabric?

It is Fabric's transaction flow: endorsing peers execute (simulate) the chaincode first, the ordering service then orders the endorsed transactions into blocks, and committing peers validate endorsements and read-set versions before updating state. Ethereum orders first and executes afterwards on every node.

### Can Hyperledger Fabric run Solidity contracts?

Not natively. Fabric's chaincode runs Go, Java or JavaScript. An EVM chaincode existed in the past (Fabric EVM, via Burrow), but it is not maintained. For Solidity on a permissioned network, use Besu instead; in a technical Ethereum vs Hyperledger evaluation, that is usually the cleaner route.

### Which is faster, Hyperledger Fabric or Ethereum?

A private Fabric network typically processes more transactions per second than Ethereum mainnet and finalizes immediately. Against an Ethereum L2 or a private Besu network the gap is much smaller, so the Hyperledger Fabric vs Ethereum speed question depends on which Ethereum deployment you mean.
