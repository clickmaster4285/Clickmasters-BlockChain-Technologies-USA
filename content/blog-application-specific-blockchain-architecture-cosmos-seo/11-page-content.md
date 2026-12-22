# Application-Specific Blockchain Architecture on Cosmos: Modules, Validators and IBC in Six Live Chains

On 22 December 2026 we queried six production Cosmos SDK chains through their public APIs: the Cosmos Hub, Osmosis, dYdX, Celestia, Injective and Akash. They share one framework but very little configuration. They run between 33 and 44 modules each. Active validator sets range from 21 to 180. Average block times over the last 1,000 blocks ran from 0.61 to 5.81 seconds. Two of the six set the slashing penalty for double-signing to zero, and three put no gas limit on a block at all.

That spread is the practical case for thinking about application-specific blockchain architecture as a set of decisions rather than a template. This guide walks through those decisions for a chain built with the Cosmos SDK:

- what the framework gives you and what you must build;
- how transactions and state work;
- what consensus and validators demand;
- how genesis, IBC and upgrades are configured;
- what a sovereign chain makes you responsible for.

It finishes with a worked, clearly hypothetical architecture for an enterprise use case, and the situations where an appchain is the wrong choice.

It is written for founders, CTOs, blockchain architects and enterprise technology leads evaluating custom blockchain infrastructure. Technical details were checked against the current Cosmos SDK, CometBFT and IBC documentation. Chain figures are a snapshot from the date above and will change through governance. For our delivery approach, see [Cosmos SDK appchain development](/services/cosmos-sdk-appchain-development).

## What an Application-Specific Blockchain Changes

An application-specific blockchain, or appchain, runs one application as the chain's own state machine instead of as a contract on a shared chain. The practical difference is not speed. It is who owns each decision.

| Decision | Smart contracts on a shared chain | Your own application-specific blockchain |
|---|---|---|
| Block space and fees | Shared with every other application; fee market set by the chain | Yours; you set gas limits, fees and who pays them |
| Execution logic | Limited to the chain's virtual machine | Native code in modules, plus a VM if you choose one |
| Validators and security | Inherited from the chain | Recruited, incentivised and monitored by you, or rented through shared security |
| Upgrades | Contract upgrade patterns, within the chain's rules | Coordinated software upgrades across every validator |
| Interoperability | Whatever bridges the chain supports | IBC connections you open, configure and keep alive |
| Failure modes | Contract bugs | Contract-level bugs plus consensus halts, validator failures, light-client expiry and upgrade failures |

Every row on the right is an engineering and operations commitment. The rest of this guide is about meeting those commitments.

## When an Appchain Makes Sense, and When It Does Not

An appchain is justified when the application needs something a shared chain cannot give it, and the team can carry the operating cost. Ask for evidence, not preferences:

| You need | Evidence that would justify an appchain | Usually better served by |
|---|---|---|
| Custom execution or ordering (for example an order book matched in consensus) | The logic cannot run in a VM within gas limits, or ordering must be enforced by validators | Contracts first, if a VM can do it |
| Predictable block space and fees | Measured contention or fee spikes on the current chain affect users | A rollup or a less congested chain |
| Control over who validates | Regulatory or consortium rules require named operators | A permissioned ledger, if public interoperability is not needed |
| Native cross-chain messaging with Cosmos chains | Assets or users already live on IBC-connected chains | Contracts on an IBC-connected chain |
| Your own fee or token economics at the protocol level | The business model depends on fees or staking that a host chain would capture | Often a token on an existing chain is enough |

If none of these applies, an appchain adds cost without adding capability. Our guide on [how to choose the right blockchain](/blogs/how-to-choose-the-right-blockchain) covers the wider platform decision.

## Six Production Chains, One Framework: The Snapshot

We read each chain's node information, module versions, staking, slashing, governance and consensus parameters, validator count, recent blocks and IBC state from public REST endpoints on 22 December 2026 at 08:57 UTC.

| Chain | Cosmos SDK | CometBFT | ibc-go | Modules | Active validators (cap) | Avg block time, last 1,000 blocks | Max gas per block |
|---|---|---|---|---|---|---|---|
| Cosmos Hub | v0.53 | 0.38.26 | v10.7.0 | 33 | 180 (180) | 5.62 s | 75,000,000 |
| Osmosis | v0.50 (fork) | 0.38.26 | v8.8.0 | 44 | 30 (30) | 0.93 s | 300,000,000 |
| dYdX | v0.50 (fork) | 0.38.5 | v8.5.1 | 41 | 21 (21) | 0.92 s | No limit (−1) |
| Celestia | v0.52 | 0.38.17 | v8.7.0 | 34 | 95 (100) | 2.83 s | No limit (−1) |
| Injective | v0.50 (fork) | 1.0.1 | v8.7.0 | 42 | 43 (43) | 0.61 s | 150,000,000 |
| Akash | v0.53 (fork) | 0.38.26 | v10.7.0 | 39 | 69 (100) | 5.81 s | No limit (−1) |

Versions are shortened from the strings each node reported; "fork" marks chains reporting a chain-specific build of the SDK, and the Cosmos Hub reported a v0.53 release candidate. Three findings matter for anyone designing a new chain:

- **Versions differ widely.** Production chains run different SDK, CometBFT and ibc-go lines at the same time. A new chain should start on a current supported release, but every integration (wallets, relayers, indexers) has to be tested against the versions its counterparties actually run.
- **Block time is a design choice.** Sub-second blocks on Osmosis, dYdX and Injective and five-second blocks on the Hub and Akash come from different configurations, validator counts and workloads. None of these numbers transfers to a new chain without testing.
- **"No gas limit" is common, but it is a decision.** A `max_gas` of −1 means unlimited ([Cosmos SDK x/consensus](https://docs.cosmos.network/sdk/latest/modules/consensus/README.md)), so block size alone bounds the work in a block. A chain that leaves gas unlimited needs other protections against expensive transactions.

### What the module lists show

The custom modules are where each chain's business lives:

- **dYdX:** `clob`, `perpetuals`, `prices` and `subaccounts`.
- **Celestia:** `blob`.
- **Akash:** `deployment`, `market` and `escrow`.
- **Osmosis:** `concentratedliquidity`, `poolmanager` and `superfluid`.
- **Injective:** `exchange`, `oracle` and `evm`.

The standard modules are configured, not rewritten. Some are on every chain we read: `auth`, `bank`, `staking`, `slashing`, `gov`, `upgrade`, `consensus`, `authz`, `ibc`, `transfer` and `interchainaccounts`. Others vary by chain:

| Optional component | Chains running it (of six) |
|---|---|
| Fee grants (`feegrant`) | 5: Hub, dYdX, Celestia, Injective, Akash |
| Packet-forward middleware | 4: Hub, Osmosis, Celestia, Injective |
| CosmWasm smart contracts (`wasm`) | 4: Hub, Osmosis, Injective, Akash |
| Token creation (`tokenfactory`) | 3: Hub, Osmosis, Injective |
| IBC rate limiting | 3: Hub and dYdX (`ratelimit`), Osmosis (`rate-limited-ibc`) |
| IBC hooks | 2: Osmosis, Injective |
| Interchain Security provider | 1: the Cosmos Hub (Akash's `provider` module is its own compute marketplace, not Interchain Security) |
| Circuit breaker (`circuit`) | 1: Celestia |

The lesson is that a Cosmos appchain is a composition. The architecture work is choosing which components to include, how to configure them and which logic is genuinely new.

## Cosmos SDK Architecture: Where Your Business Logic Lives

A Cosmos SDK chain has two layers. CometBFT handles networking and consensus, and the application, built from SDK modules, handles state and transaction execution. They talk through ABCI, the Application Blockchain Interface ([Cosmos SDK docs](https://docs.cosmos.network/sdk/latest/learn/intro/sdk-app-architecture)).

### Modules, keepers and the object-capability model

Each module owns a part of the state and the messages that change it. Other modules reach that state only through the module's keeper, which follows an object-capability model: "an object can send a message to another object only if it holds a reference to it" ([Cosmos SDK, object capabilities](https://docs.cosmos.network/sdk/latest/guides/module-design/ocap.md)). In practice, this means a custom module receives only the keepers it needs. A settlement module might get a restricted bank keeper that can move funds between escrow accounts, but not one that can mint.

Good module boundaries follow business ownership: one module per domain (receipts, settlement, membership), with explicit interfaces between them. Most bugs in custom chains come from what modules can do to each other, not from the code inside one module.

### Transaction processing

With ABCI 2.0, introduced in CometBFT 0.38 ([Cosmos SDK, ABCI](https://docs.cosmos.network/sdk/latest/guides/abci/abci.md)), a transaction passes through these steps:

| Step | What happens | Why it matters for your design |
|---|---|---|
| `CheckTx` | Each node checks a transaction before admitting it to its mempool | Cheap checks (signatures, fees, membership) belong here, so bad transactions never reach a block |
| `PrepareProposal` | The block proposer builds the block from its mempool | Where a chain can reorder, add or filter transactions before they are executed |
| `ProcessProposal` | Other validators check the proposed block before voting | Rejects blocks that break application rules |
| `FinalizeBlock` | The block is executed; it replaces `BeginBlock`, `DeliverTx` and `EndBlock` from ABCI 1.0 ([CometBFT ABCI spec](https://docs.cosmos.network/cometbft/latest/spec/abci/Methods.md)) | Your module's message handlers and begin- and end-block hooks run here |
| `Commit` | State is persisted and a new state root produced | The root that light clients and IBC proofs depend on |

ABCI 2.0 also adds vote extensions, which let validators attach data to their votes. dYdX enabled them at block height 17,560,004 according to its consensus parameters. Four of the other chains report an enable height of 0 (disabled), and Akash returned no ABCI parameters.

### State and determinism

All module stores are mounted in one multistore committed as a single state root, using IAVL, "a versioned AVL Merkle tree" ([Cosmos SDK, store](https://docs.cosmos.network/sdk/latest/learn/concepts/store.md)). Every validator must compute exactly the same state from the same block. That rules out several things in module code:

- iterating over Go maps without sorting;
- reading the local clock instead of the block time;
- floating-point arithmetic;
- calling external services.

Any of these can halt a chain, because validators disagree on the result.

## Protocol-Level Capabilities Versus Custom Implementation

Much of what teams want from an appchain already exists. What does not exist has to be designed, built, tested and audited.

| Requirement | Available in the framework | Needs custom implementation |
|---|---|---|
| Accounts, balances, transfers | `auth`, `bank` | Transfer restrictions tied to business rules |
| Proof-of-stake validator set | `staking`, `slashing`, `distribution` | Equal-weight or admission-controlled validator sets for consortia |
| On-chain governance | `gov`, with expedited proposals | Voting rules other than stake-weighted (for example one member, one vote) |
| Software upgrades | `upgrade`, plus Cosmovisor for binary switching | Upgrade handlers and state migrations for your modules |
| Fee sponsorship | `feegrant` | Rules for who sponsors whom |
| Delegated permissions | `authz` | Business-specific authorisation policies |
| Cross-chain token transfer | IBC `transfer` (ICS-20) | Allowlists for which channels and tokens are accepted |
| Cross-chain account control | Interchain accounts | Application flows that use them |
| Smart contracts | CosmWasm or an EVM module, if added | The contracts themselves |
| Business logic (order books, receipts, settlement, registries) | Nothing | Your modules |
| Membership, KYC and privacy | Nothing built in; state is visible to every full node | Ante-handler checks, membership modules and off-chain data with on-chain hashes |

The last two rows are where most enterprise appchain budgets go.

## CometBFT Consensus and Validator Infrastructure

CometBFT commits a block once validators holding more than two-thirds of voting power precommit it, and "any 1/3+ coalition of validators can halt the blockchain by not broadcasting their votes" ([CometBFT consensus spec](https://docs.cosmos.network/cometbft/latest/spec/consensus/Byzantine-Consensus-Algorithm.md)). For a small validator set, that turns into a hard operational requirement.

### How many validators can be offline

With equal voting power, a chain of N validators needs more than two-thirds online to produce blocks:

| Validators (equal power) | Must be online and signing | Can be offline before the chain halts |
|---|---|---|
| 4 | 3 | 1 |
| 7 | 5 | 2 |
| 9 | 7 | 2 |
| 10 | 7 | 3 |
| 13 | 9 | 4 |
| 21 | 15 | 6 |

Nine validators tolerate no more offline validators than seven do, so validator counts of 3k+1 (4, 7, 10, 13) use hardware most efficiently. With unequal stake, the same rule applies to voting power, not head count: a few large validators going offline can halt a chain that has many small ones.

### Slashing and liveness: what live chains chose

| Chain | Signed-blocks window | Minimum signed | Downtime jail | Double-sign slash | Downtime slash |
|---|---|---|---|---|---|
| Cosmos Hub | 10,000 blocks | 5% | 600 s | 5% | 0.01% |
| Osmosis | 80,000 blocks | 80% | 60 s | 5% | 0% |
| dYdX | 8,192 blocks | 20% | 7,200 s | 0% | 0% |
| Celestia | 10,000 blocks | 0.1% | 60 s | 2% | 0% |
| Injective | 100,000 blocks | 50% | 600 s | 0% | 0% |
| Akash | 10,000 blocks | 5% | 600 s | 5% | 0.01% |

Even with a zero slash fraction, a double-signing validator is still tombstoned: "they can not rejoin the validator set" ([Cosmos SDK x/slashing](https://docs.cosmos.network/sdk/latest/modules/slashing/README.md)). Liveness failures lead to jailing, not tombstoning.

For a new chain, these parameters encode how strict you want to be with your operators. A permissioned consortium may prefer no financial slashing and rely on contracts between members. A public chain usually wants a real cost for misbehaviour.

### Validator operations

- **Sentry nodes.** "A validator that peers directly with the internet can be found and flooded" ([Cosmos Hub validator security](https://docs.cosmos.network/hub/latest/validators/security.md)). Validators should sit behind sentry nodes that face the public network.
- **Key management.** Consensus keys should live in a remote signer or HSM, with a strict procedure that prevents the same key from ever running in two places, because that is how accidental double-signing happens.
- **Shared security.** If recruiting validators is the obstacle, Interchain Security lets Cosmos Hub validators secure a consumer chain. Partial Set Security "allows consumer chains to leverage only a subset of validators from the provider chain" ([Interchain Security docs](https://cosmos.github.io/interchain-security/features/partial-set-security)). It trades some sovereignty for borrowed security.

## Genesis and Network Initialisation

A Cosmos chain starts from a genesis file. During `InitChain`, each module's `InitGenesis` populates its store ([Cosmos SDK, store](https://docs.cosmos.network/sdk/latest/learn/concepts/store.md)). For a decentralised launch, each validator creates a signed genesis transaction with `gentx`, and the coordinator assembles them with `collect-gentxs` ([Cosmovisor guide](https://docs.cosmos.network/sdk/latest/guides/upgrades/cosmovisor.md)).

Everything in the snapshot tables above was once a genesis decision. A genesis checklist for a new chain:

| Decision | Live-chain range we observed | Questions to answer |
|---|---|---|
| Unbonding period | 14 to 21 days | How long must stake stay at risk after a validator leaves? This also bounds IBC trusting periods. |
| Maximum validators | 21 to 180 | How many operators can you recruit, monitor and coordinate for upgrades? |
| Block size and gas | 2 MB to 32 MB; 75M gas to unlimited | What is the most expensive block you are willing to process? |
| Slashing parameters | See the slashing table above | How strict are you with downtime and double-signing? |
| Governance voting period | 3 to 7 days, expedited 1 to 3 days | How fast must the network be able to change? |
| Governance quorum | 30% to 50% | Can you realistically reach it at launch? |
| Initial token allocation and vesting | Chain-specific | Who controls voting power on day one? |
| Enabled modules and their parameters | 33 to 44 modules | Which capabilities exist at launch, and which wait for an upgrade? |

Rehearse genesis on a testnet with the same validators, the same tooling and the same steps, including at least one failed start, before mainnet.

## IBC Interoperability: Clients, Connections, Channels and Relayers

IBC lets two chains verify each other's state with light clients instead of trusting a bridge operator. In IBC v1, each side runs a light client of the other chain. A connection pairs two light clients, and channels carry application traffic, such as ICS-20 token transfers, over a connection ([IBC v2 specification](https://ibcprotocol.dev/docs/ibc/spec/IBC_V2/README.md)).

### How a packet is verified

1. The sending chain commits a packet with a timeout.
2. A relayer submits the packet and a proof to the receiving chain.
3. The receiving chain's light client verifies the proof against a header it trusts.

A relayer "can never forge or alter a packet, because changing any of its contents breaks the proof the client checks" ([IBC overview](https://ibcprotocol.dev/docs/ibc/02-how-ibc-works/01-overview.md)). Relayers are trusted for liveness, not correctness: if no one relays, packets wait and may time out. Our [IBC relayer troubleshooting guide](/blogs/ibc-relayer-troubleshooting) covers what happens then.

### Trusting periods: what 653 live clients show

A Tendermint light client must be updated within its trusting period, and the specification requires `trustingPeriod < unbondingPeriod` ([ICS-07](https://ibcprotocol.dev/docs/ibc/spec/client/ics-007-tendermint-client/README.md)). The popular Hermes relayer defaults the trusting period to "2/3 of the unbonding period for Cosmos SDK chains" and says it "should be significantly less" than the unbonding period ([Hermes configuration](https://hermes.informal.systems/documentation/configuration/description.html)).

We read 653 Tendermint light clients hosted on the Cosmos Hub, Osmosis, dYdX and Akash:

- 457 (70%) use a trusting period of two-thirds of the counterparty's unbonding period.
- 12 use 95% or more of it, for example a 20.96-day trusting period against a 21-day unbonding period.
- 74 use less than half, including 17 shorter than a day.

A trusting period close to the unbonding period leaves almost no margin. A trusting period of a day or less means a relayer outage of a day can expire the client. For a new chain, the default two-thirds ratio and active monitoring of time since each client's last update are the safe starting points.

### IBC v1 and IBC v2

IBC v2 removes the connection and channel handshakes and introduces `RegisterCounterparty` ([IBC v2 specification](https://ibcprotocol.dev/docs/ibc/spec/IBC_V2/README.md)). ibc-go v10 adds IBC v2 support by wiring a new transfer stack next to the existing one ([ibc-go v10 migration](https://ibcprotocol.dev/docs/ibc-go/latest/migrations/v8_1-to-v10.md)). Two of the six chains we read report ibc-go v10; four were on v8. A new chain should decide which counterparties it needs and confirm which IBC versions they support before choosing.

Three of the six chains run an IBC rate-limit module, and four run packet-forward middleware. Rate limits are an inexpensive safeguard: they cap how much value can leave through a channel in a period if a counterparty or a light client is compromised.

## Upgrades and Network Governance

A Cosmos chain upgrades by stopping at an agreed height and restarting on new software. The `x/upgrade` module "prevents the blockchain state machine from proceeding once a pre-defined upgrade block height has been reached", and a plan is "typically" created through a governance proposal ([Cosmos SDK x/upgrade](https://docs.cosmos.network/sdk/latest/modules/upgrade/README.md)). Cosmovisor can switch binaries automatically, but "by default, cosmovisor will not auto-download new binaries" ([Cosmovisor](https://docs.cosmos.network/sdk/latest/guides/upgrades/cosmovisor.md)).

Because blocks need more than two-thirds of voting power, the chain stays halted until enough validators run the new binary. An upgrade therefore has to be planned like a coordinated release:

- a tested upgrade handler with state migrations;
- a testnet rehearsal at a realistic state size;
- validator communication and a fixed upgrade time;
- a rollback plan if the new binary fails.

Not every change needs an upgrade. The `x/consensus` module lets governance change CometBFT parameters such as block size and gas "on a live chain without a software upgrade" ([Cosmos SDK x/consensus](https://docs.cosmos.network/sdk/latest/modules/consensus/README.md)).

The governance parameters we read show how fast each network can act:

| Chain | Voting period | Expedited voting period | Quorum | Pass threshold | Veto threshold |
|---|---|---|---|---|---|
| Cosmos Hub | 7 days | 3 days | 40% | 50% | 33.4% |
| Osmosis | 5 days | 1 day | 30% | 50% | 33.4% |
| dYdX | 3 days | 1.5 days | 50% | 50% | 33.4% |
| Celestia | 7 days | 1 day | 33.4% | 50% | 33.4% |
| Injective | 4 days | 1 day | 33.4% | 50% | 33.4% |
| Akash | 7 days | 1 day | 33.4% | 50% | 33.4% |

For a security fix, a seven-day vote is too slow. Plan an emergency path (expedited proposals, a circuit breaker module or validator coordination outside governance) before you need it.

## Security Responsibilities in a Sovereign Chain

On a shared chain, the network's validators and core developers handle most of these. On your own chain, each one has an owner on your side:

| Responsibility | What can go wrong | Control |
|---|---|---|
| Module logic | A message handler moves funds it should not | Narrow keeper permissions, invariant tests, audits |
| Determinism | Validators compute different results and the chain halts | Code review for non-determinism, multi-node testnets |
| Consensus keys | Double-signing or key theft | Remote signers, HSMs, single-instance procedures |
| Validator availability | More than one-third offline halts the chain | Validator count of 3k+1, monitoring, geographic spread |
| Light clients | Expired clients freeze IBC routes | Relayer redundancy, alerts on time since last update |
| Cross-chain exposure | A compromised counterparty drains value | Rate limits, channel and token allowlists |
| Upgrades | A bad migration corrupts state | Rehearsals, exported-state testing, rollback plan |
| Governance | A rushed or captured proposal | Quorum and veto settings, expedited path for fixes only |

Our [blockchain engineering](/services/blockchain-engineering) team covers these across the stack, from module code to operations.

## Monitoring and Long-Term Operations

A chain that runs is not a chain that is healthy. At minimum, monitor:

| Signal | Why it matters |
|---|---|
| Missed blocks per validator, against the signed-blocks window | Jailing comes before downtime affects users |
| Voting power online | Below two-thirds plus a margin means a halt is close |
| Block time and block fullness | Early sign of load, spam or a misconfigured parameter |
| Time since last update for each IBC client, against its trusting period | Prevents client expiry |
| Pending packets and acknowledgements per channel | Shows relayer failure before users report stuck transfers |
| Mempool size and rejected transactions | Shows spam and fee problems |
| Disk growth and pruning | Full nodes and archive nodes have different storage needs |
| Governance proposals and upgrade heights | Missing an upgrade halts a validator |

Long-term maintenance also includes tracking security releases for the SDK, CometBFT and ibc-go, because the chain cannot take fixes without a coordinated upgrade.

## A Worked Architecture: Commodity Trade Settlement Appchain (Hypothetical)

This example is hypothetical. It describes no client or project, and its parameters are illustrations to show how the decisions above connect.

**The business case:** a consortium of commodity traders, banks and inspection firms wants warehouse receipts recorded once and settlement to happen only when receipt transfer and payment happen together. Payment is in a stablecoin that already circulates on IBC-connected chains.

### Requirements and design decisions

| Requirement | Design decision | Framework or custom |
|---|---|---|
| Only vetted members transact | A membership module plus a check in `CheckTx`, so non-members' transactions never enter the mempool | Custom |
| Warehouse receipts with inspection status | `x/receipts`: issue, inspect, pledge, transfer, release | Custom |
| Payment only against delivery | `x/settlement`: escrow both sides; one transaction transfers receipt and payment together or not at all | Custom, using the chain's atomic transaction execution |
| Stablecoin payments | ICS-20 transfer over IBC from the stablecoin's chain | Framework |
| Limit cross-chain exposure | Rate limit per channel; only allowlisted channels and denominations | Framework rate limiting plus custom allowlist |
| Members do not handle gas | Fee grants from an operator account | Framework (`feegrant`) |
| Upgrades agreed by members | `gov` and `upgrade`, with Cosmovisor on every validator | Framework, with a custom voting rule if one member, one vote is required |
| Commercial terms stay private | Contracts and prices off-chain; hashes and references on-chain | Custom, because all chain state is visible to every full node |

### Validators and consensus parameters

- **Validator set:** 10 member-operated validators with equal voting power, so the chain tolerates 3 offline (see the validator table). Equal power needs a custom admission rule or a proof-of-authority module, because `x/staking` weights by stake.
- **Unbonding period:** 21 days. This sets the IBC trusting period for counterparties at about 14 days with the two-thirds default.
- **Block limits:** finite `max_gas`, sized from load tests of the settlement module rather than copied from another chain.
- **Slashing:** jailing for downtime with no financial slash, and tombstoning for double-signing. Member agreements handle penalties.
- **Governance:** a voting period long enough for member sign-off, with an expedited path reserved for security fixes.

### Flow of one settlement

1. Seller issues a receipt; an inspection firm marks it inspected.
2. Buyer's bank transfers stablecoins in over IBC into the buyer's account.
3. Buyer and seller lock receipt and payment in the settlement module.
4. One transaction transfers the receipt to the buyer and the payment to the seller, or the escrow expires and both are returned.

### What this design does not solve

- **The link to the physical world.** If a warehouse issues a receipt for goods that are not there, the chain records it faithfully. Inspection and audit processes still matter.
- **Privacy from other members.** Everyone running a full node can read the state. Sensitive fields stay off-chain.
- **Legal finality.** Whether an on-chain transfer of a receipt transfers title depends on law and contracts, not on the chain.

For the enterprise side of a design like this, including ERP integration, identity and consortium governance, see [enterprise blockchain solutions](/services/enterprise-blockchain-solutions) and our guide to [blockchain consortium governance for banks](/blogs/blockchain-consortium-governance-for-banks).

## When You Should Not Build an Appchain

- **The application is one contract system with modest load.** A contract on an established chain is cheaper and inherits security.
- **You want sovereignty but cannot recruit or pay validators.** Consider shared security, or a rollup that inherits a base layer's security.
- **The main users and liquidity are on one chain.** Moving them away creates friction an appchain has to repay.
- **Participants need confidentiality from each other.** A permissioned ledger with private data may fit better. Our guide to [permissioned blockchain disaster recovery](/blogs/permissioned-blockchain-disaster-recovery) shows what operating one involves.
- **No one will own operations after launch.** Upgrades, relayers, monitoring and security releases are permanent work.

## Frequently Asked Questions

### What is an application-specific blockchain?

An application-specific blockchain is a blockchain built to run one application as its own state machine, rather than hosting many applications as smart contracts. The team controls execution logic, fees, validators, upgrades and interoperability, and in exchange takes responsibility for operating and securing the network.

### What are Cosmos SDK modules?

Cosmos SDK modules are self-contained components that each own part of the chain's state and the messages that change it, such as `bank` for balances or `staking` for validators. A chain is composed of standard modules plus custom ones for its own business logic. The six chains we read ran 33 to 44 modules each.

### How many validators does a Cosmos appchain need?

There is no fixed number. CometBFT needs more than two-thirds of voting power online to produce blocks, so with equal power four validators tolerate one offline and ten tolerate three. Live chains we read ran between 21 and 180 active validators. The right number depends on who must be trusted, how many operators you can coordinate, and whether you use shared security.

### What is CometBFT consensus?

CometBFT is the consensus engine used by Cosmos SDK chains. Validators propose and vote on blocks in rounds. A block is committed once validators holding more than two-thirds of voting power precommit it, which gives immediate finality. If more than one-third of voting power stops voting, the chain halts rather than forking.

### How does IBC connect Cosmos chains?

Each chain runs a light client of the other, so it can verify the other chain's state itself. In IBC v1, connections and channels are established on top of those clients, and relayers carry packets with proofs between chains. Relayers cannot forge packets, because the receiving chain checks every proof. IBC v2 simplifies setup by removing the connection and channel handshakes.

### Should we build an appchain or a rollup?

Build an appchain when you need control over validators, execution and fees, and can operate a network. Choose a rollup when you want to inherit a base layer's security and accept its constraints. Choose plain smart contracts when neither is needed. The deciding factors are evidence of need and the operating budget, not throughput claims.

## Plan Your Appchain Architecture

If you are deciding whether an application-specific blockchain fits your product, we can review the requirements, map them to framework capabilities and custom modules, and plan validators, genesis, IBC and operations before any code is written. See our [Cosmos SDK appchain development](/services/cosmos-sdk-appchain-development) service, or [book a free strategy call](/contact).

## Sources

- **Chain data:** public REST endpoints for the Cosmos Hub, Osmosis, dYdX, Celestia, Injective and Akash (publicnode.com), read 22 December 2026 at 08:57 UTC. Neutron and Noble endpoints did not respond and were excluded.
- Cosmos SDK, Cosmos architecture: [docs.cosmos.network](https://docs.cosmos.network/sdk/latest/learn/intro/sdk-app-architecture)
- Cosmos SDK, ABCI 2.0: [docs.cosmos.network](https://docs.cosmos.network/sdk/latest/guides/abci/abci.md)
- Cosmos SDK, object capabilities: [docs.cosmos.network](https://docs.cosmos.network/sdk/latest/guides/module-design/ocap.md)
- Cosmos SDK, store: [docs.cosmos.network](https://docs.cosmos.network/sdk/latest/learn/concepts/store.md)
- Cosmos SDK, x/consensus: [docs.cosmos.network](https://docs.cosmos.network/sdk/latest/modules/consensus/README.md)
- Cosmos SDK, x/slashing: [docs.cosmos.network](https://docs.cosmos.network/sdk/latest/modules/slashing/README.md)
- Cosmos SDK, x/upgrade: [docs.cosmos.network](https://docs.cosmos.network/sdk/latest/modules/upgrade/README.md)
- Cosmos SDK, Cosmovisor: [docs.cosmos.network](https://docs.cosmos.network/sdk/latest/guides/upgrades/cosmovisor.md)
- CometBFT, ABCI methods: [docs.cosmos.network](https://docs.cosmos.network/cometbft/latest/spec/abci/Methods.md)
- CometBFT, Byzantine consensus algorithm: [docs.cosmos.network](https://docs.cosmos.network/cometbft/latest/spec/consensus/Byzantine-Consensus-Algorithm.md)
- Cosmos Hub, validator security: [docs.cosmos.network](https://docs.cosmos.network/hub/latest/validators/security.md)
- IBC overview: [ibcprotocol.dev](https://ibcprotocol.dev/docs/ibc/02-how-ibc-works/01-overview.md)
- IBC v2 specification: [ibcprotocol.dev](https://ibcprotocol.dev/docs/ibc/spec/IBC_V2/README.md)
- ICS-07 Tendermint client: [ibcprotocol.dev](https://ibcprotocol.dev/docs/ibc/spec/client/ics-007-tendermint-client/README.md)
- ibc-go v8.1 to v10 migration: [ibcprotocol.dev](https://ibcprotocol.dev/docs/ibc-go/latest/migrations/v8_1-to-v10.md)
- Hermes configuration: [hermes.informal.systems](https://hermes.informal.systems/documentation/configuration/description.html)
- Interchain Security, Partial Set Security: [cosmos.github.io](https://cosmos.github.io/interchain-security/features/partial-set-security)
