# 08 — Recommended Page Draft (publication-ready)

This is the full page draft. Its body is identical to `11-page-content.md`, which is the source compiled into the site by `scripts/content-pages/build.mjs`.

## Metadata

| Field | Value |
|---|---|
| URL | /process/blockchain-architecture-design (unchanged) |
| SEO title (54 chars) | Blockchain Architecture Design Services \| Clickmasters |
| Meta description (152 chars) | Blockchain architecture design for production: chain choice, data placement, keys, upgrades, indexing and RPC, with decision records and a threat model. |
| H1 (60 chars) | Blockchain Architecture Design: Systems Built for Production |
| Breadcrumb | Home › Development Process › Architecture Design |
| Primary keyword | blockchain architecture design |
| Secondary keywords | blockchain architecture design services; dapp architecture; web3 architecture; blockchain application architecture; blockchain solution architecture; smart contract architecture; blockchain technical design; blockchain architecture review; blockchain architecture diagram |
| Schema | Service, BreadcrumbList, FAQPage (12) |
| OG image | /images/blockchain-architecture-design/og-blockchain-architecture-design.webp |

## `[CONFIRM]` markers

1. "Building blockchain systems since 2014" and "1,000+ projects".
2. "Mutual NDA before the first call."
3. The FRAME method: name, outputs and durations.
4. Architecture engagement prices (review, sprint, full design).

---

# Page body

# Blockchain Architecture Design: Systems Built for Production

**We design the whole system around your smart contracts: which chain it runs on, what data goes on-chain, who holds the keys, how upgrades happen, and how the app reads and writes chain data reliably.** You get written decisions, diagrams, a threat model and a build plan that your team, an audit firm or another vendor can work from.

**[Book a Free Strategy Call](/contact)** · [See how we deliver](#the-frame-delivery-method)

- Building blockchain systems since 2014 [CONFIRM]
- Decisions recorded with the reasons behind them
- Threat model before code
- Mutual NDA before the first call [CONFIRM]

> - **What it is:** blockchain architecture design is the set of decisions that shape a blockchain application before it is built: network, data placement, contracts, keys and admin roles, upgrades, indexing, infrastructure and monitoring.
> - **Who it is for:** CTOs, founders and enterprise architects who have decided to build and need a design that holds up in production, or who want an existing design reviewed before launch or audit.
> - **Key trade-off:** every choice that adds control, such as upgradeable contracts or a central admin service, adds a key or a server that attackers can target. Good architecture decides where that control sits and how it is limited. A focused architecture engagement typically takes 2–8 weeks.

---

## What Our Blockchain Architecture Design Covers

This page is for teams that have decided a blockchain belongs in the product and now need to design it. If you are still deciding whether to use a blockchain at all, or which vendor to hire, start with our [blockchain consulting](/service/blockchain-consulting) service or our guide to [when a blockchain beats a database](/service/blockchain-vs-traditional-database).

An architecture engagement covers:

- **Network:** public layer 1, Ethereum layer 2, an app-specific chain or a permissioned network.
- **Data:** what is stored on-chain, what stays off-chain, and how personal data is kept off the ledger.
- **Contracts:** the contract map, roles, upgrade policy and the invariants the code must keep.
- **Keys and accounts:** user wallets, admin keys, signing workflows and recovery.
- **Data access:** indexing, RPC providers, caching and how the app handles chain reorganizations.
- **Operations:** monitoring, alerting, incident response and the cost of running the system.

The previous version of this page described four layers in about 600 words. Several references were out of date. "WalletConnect 2.0" is now simply the WalletConnect protocol, usually integrated through Reown AppKit ([Reown](https://docs.reown.com/appkit/overview)). "Gnosis Safe" has been called Safe since 2022. Alchemy no longer sells a "Growth" tier ([Alchemy](https://www.alchemy.com/docs/reference/pricing-plans)). OpenZeppelin Defender shut down on 1 July 2026 ([OpenZeppelin](https://www.openzeppelin.com/news/doubling-down-on-open-source-and-phasing-out-defender)).

Clickmasters has built blockchain systems since 2014 across 1,000+ projects. On an architecture engagement the first deliverable is a written list of the decisions to be made, the options for each and the facts still missing. [CONFIRM: since 2014 and 1,000+ projects are approved positioning]

## Why Most Blockchain Losses Are Architecture Failures

Contract bugs get the headlines, but most of the money lost in 2025 and 2026 went through keys, signing tools, front ends and cross-chain configuration. TRM Labs counted about $972 million stolen in the first half of 2026. Infrastructure and operational compromises were about 15% of incidents but about 76% of the value ([TRM Labs](https://www.trmlabs.com/resources/blog/h1-2026-crypto-hacks-reach-record-high-as-losses-fall-below-usd-1-billion)). CertiK's count for the same period was $1.32 billion, of which code vulnerabilities caused $151.6 million; wallet compromise ($444.5 million) and phishing ($366.3 million) caused far more ([CertiK](https://www.certik.com/blog/certik-hack3d-h1-2026-report)). Chainalysis put 2025 thefts above $3.4 billion ([Chainalysis](https://www.chainalysis.com/blog/crypto-hacking-stolen-funds-2026/)).

| Incident | Date | Loss | What failed | Architecture lesson |
|---|---|---|---|---|
| WazirX | July 2024 | ~$230M | A 4-of-6 multisig shared with a custody provider was drained; the two firms dispute the cause ([TechCrunch](https://techcrunch.com/2024/07/18/indias-wazirx-confirms-security-breach-after-230-million-suspicious-transfer)) | Signing workflow and vendor boundaries are part of the design |
| Radiant Capital | October 2024 | ~$50M | Malware on three signers' devices; the wallet interface showed normal transactions while malicious ones were signed | Verify what is signed on a second, independent path |
| Bybit | February 2025 | ~$1.5B | Attackers altered the Safe{Wallet} web interface through a compromised developer machine; Safe's contracts were not at fault ([FBI](https://www.ic3.gov/PSA/2025/psa250226)) | The front end and its hosting are inside the trust boundary |
| AWS outage | October 2025 | Service loss | An AWS region outage degraded major RPC providers' endpoints ([Infura status](https://status.infura.io/incidents/pwgyw2552rwk)) | Use independent RPC providers with failover |
| Drift (Solana perps) | April 2026 | ~$280M | Admin taken over through pre-signed multisig approvals obtained by social engineering ([The Block](https://www.theblock.co/post/396183/drift-280m-exploit-zachxbt-circle)) | Timelocks and signing policy limit what a stolen approval can do |
| Kelp DAO | April 2026 | ~$292M | A bridge set to trust one verifier; attackers compromised that verifier's RPC nodes and flooded the healthy ones ([LayerZero](https://layerzero.network/blog/kelpdao-incident-statement)) | No single point of trust; RPC integrity matters, not only uptime |

## Three Failure Modes in Blockchain Architecture

### 1. One key, one server or one verifier

A single admin key, a single bridge verifier or a single RPC provider is a single point of failure, whatever the contracts say. Kelp DAO's bridge relied on one verifier; Bybit's signers relied on one web interface. The fix is designed in: multiple independent parties, limits on what any one of them can do, and delays that give people time to react.

### 2. Data that cannot be taken back

Anything written to a public chain is permanent and public. The European Data Protection Board's blockchain guidelines, finalized in July 2026, say that "in general, it is not advisable to store personal data on the blockchain" and that erasure rights must be met by design ([EDPB](https://www.edpb.europa.eu/system/files/2026-07/edpb_guidelines_202502_blockchain_v2_en.pdf)). California's deletion right and about two dozen other US state privacy laws point the same way ([MultiState](https://www.multistate.us/insider/2026/10/28/twenty-four-states-now-have-comprehensive-consumer-privacy-laws)).

### 3. Upgrade and admin powers nobody limited

Upgradeable contracts let you fix bugs, but whoever controls the upgrade controls the funds. Drift's loss came from an admin takeover, not a code flaw. Upgrade rights need a multisig, a timelock long enough for users to exit, monitoring of queued changes and a plan for reducing those powers over time.

## The Layers of a Blockchain Application

| Layer | What it does | Decisions we make |
|---|---|---|
| Contracts | Holds assets and enforces the rules | Contract map, roles, invariants, upgrade policy, gas budget |
| Data and indexing | Turns chain events into queryable data | Subgraph or self-hosted indexer, reorg handling, data freshness |
| Off-chain services | Identity, notifications, compliance, analytics, admin tools | What may never block users' funds, what is cached, what is signed |
| Client and wallets | Web and mobile apps, wallet connection, transaction simulation | Wallet types, account abstraction, how users verify what they sign |
| Keys and operations | Admin keys, deploy and upgrade paths, monitoring, incident response | Multisig thresholds, timelocks, signer devices, alerting, runbooks |

### Contracts

We map every contract and every call between them before writing code, keep on-chain state to what must be shared and enforced (balances, ownership, positions, governance outcomes), and write down the invariants, such as "total shares never exceed total assets", that tests and audits will check. See [smart contract development](/service/smart-contract-development).

### Data and indexing

Chains are poor at queries, so most apps read through an indexer. The Graph's hosted service shut down on 12 June 2024, so subgraphs now run on The Graph Network or on managed hosts such as Goldsky ([The Graph](https://thegraph.com/blog/sunsetting-hosted-service/)). A self-hosted indexer such as Ponder, Envio or SQD fits when you need custom joins, very fresh data, your own database or control over how reorganizations are handled.

### Off-chain services

Login, notifications, KYC checks, analytics and admin tools run off-chain. The rule we design to is simple: if an off-chain service fails, users can still withdraw or exit through the contracts directly.

### Client and wallets

React front ends typically use wagmi and viem, with wallet connection through injected wallets and the WalletConnect protocol. Every transaction is simulated and decoded before the user signs it, so the user can see what they are approving. See [dApp development](/service/dapp-development) and [crypto wallet development](/service/crypto-wallet-development).

### Keys and operations

Admin and treasury keys sit in a multisig with hardware signers, and signers check each transaction's decoded data on a second device or tool, not only in the main interface. Monitoring watches admin actions, queued upgrades, oracle health and unusual flows. See [crypto wallet key management](/process/crypto-wallet-key-management).

## Choosing the Network

| Option | Good for | Watch for |
|---|---|---|
| Ethereum mainnet | High-value assets, settlement, DeFi that needs the deepest liquidity | Higher fees per transaction |
| Ethereum layer 2 (Base, Arbitrum, OP Mainnet and others) | Consumer apps, payments, games and new markets; the median L2 user fee was about 0.16 cents in November 2026 ([growthepie](https://www.growthepie.com/answers/are-ethereum-l2-fees-getting-cheaper)) | Each rollup's security stage; Base, Arbitrum One and OP Mainnet are rated Stage 1 by ETHBEAT, formerly L2BEAT ([ETHBEAT](https://ethbeat.org/scaling/summary)) |
| Solana | High-throughput trading and payments | Rust programs and a different account model; audits typically cost more |
| App-specific chain (OP Stack, Arbitrum Orbit, Cosmos SDK, Avalanche L1) | Products that need their own fee rules, throughput or governance | You run or rent sequencers or validators, bridges and liquidity |
| Permissioned network (Hyperledger Fabric, Besu, Canton) | Regulated firms sharing records with known participants | Fewer outside users; governance among members is the hard part |

Ethereum's last two upgrades changed the design space. Pectra (May 2025) added EIP-7702, which lets ordinary accounts act like smart accounts. Fusaka (3 December 2025) raised data capacity for rollups and added a native check for passkey signatures ([Ethereum Foundation](https://blog.ethereum.org/2025/11/06/fusaka-mainnet-announcement)). For deeper comparisons, see [layer 1 vs layer 2](/comparison/layer1-vs-layer2-blockchain), [optimistic vs ZK rollups](/comparison/optimistic-rollup-vs-zk-rollup), [Ethereum vs Solana](/comparison/ethereum-vs-solana), [public vs private vs consortium](/comparison/public-vs-private-vs-consortium-blockchain) and [Cosmos SDK appchain development](/service/cosmos-sdk-appchain-development).

## Data Placement and Privacy

| Data | On-chain | Off-chain |
|---|---|---|
| Balances, ownership, positions | Yes | Indexed copy for queries |
| Business rules that parties must trust | Yes, in contracts | Documentation and tests |
| Personal data (names, emails, IDs) | Never; at most a salted hash or commitment | Encrypted database you can delete from |
| Documents and media | Hash or content identifier | IPFS, Arweave, Filecoin or ordinary storage |
| Analytics and reporting | No | Warehouse fed by the indexer |

Storing only a salted hash means deleting the off-chain record leaves nothing readable on the chain. Our [on-chain vs off-chain storage](/comparison/on-chain-vs-off-chain-storage) comparison covers storage options in detail.

## Wallets, Accounts and Keys

User accounts come in three main forms: users' own wallets, embedded wallets created at sign-up, and smart accounts (ERC-4337, or ordinary accounts upgraded through EIP-7702) that allow gas sponsorship, batched actions and recovery. EIP-7702 brought a new phishing risk: Wintermute found that over 80% of early delegations went to "sweeper" contracts that drain wallets ([The Block](https://www.theblock.co/post/356481)). Interfaces must show clearly what a user is delegating.

For admin keys, a multisig is necessary but not enough. Radiant's and Bybit's signers approved malicious transactions because their screens lied to them. We design signing so that each signer decodes and checks the transaction independently, and so that privileged actions pass through a timelock that monitoring watches.

## Upgrades and Admin Control

OpenZeppelin now recommends UUPS proxies by default; a transparent proxy fits where a separate admin contract is preferred ([OpenZeppelin](https://docs.openzeppelin.com/contracts/5.x/api/proxy)). Since Contracts 5.0, upgradeable contracts use ERC-7201 namespaced storage, so moving a 4.x deployment to 5.x in place is unsafe ([ERC-7201](https://ercs.ethereum.org/ERCS/erc-7201)). We run storage-layout checks in CI, put upgrade rights in a multisig behind a timelock (often 24–72 hours, sized to how fast users need to exit), and plan when each power is reduced or removed. Immutable contracts are simpler to audit and fit when the logic is small and stable. See [smart contract upgrade patterns](/service/smart-contract-upgrade-patterns).

## Indexing, RPC and Infrastructure

| Component | Our default | Why |
|---|---|---|
| RPC | At least two independent providers, or one provider plus your own node, with health-checked failover | Provider outages happen, and Kelp DAO showed a poisoned node can feed false data |
| Dedicated or archive nodes | Added for sustained throughput, archive and trace calls, latency or compliance | Daily call counts alone are a poor guide: 100,000 simple calls a day costs about $40 a month on Alchemy's pay-as-you-go plan |
| Indexing | Subgraph for standard reads; self-hosted indexer for custom queries | Control over freshness, joins and reorg handling |
| Off-chain storage | Content-addressed (IPFS, Arweave) or ordinary storage with hashes on-chain | Integrity without putting files on-chain |
| Monitoring | OpenZeppelin Monitor (open source), Tenderly or Hypernative alerts on admin actions, upgrades and flows | Defender's shutdown in July 2026 left many teams to replace it |

We size RPC by throughput and method mix, not calls per day; Alchemy prices an `eth_call` at 26 compute units and `eth_getLogs` at 60 ([Alchemy](https://www.alchemy.com/docs/reference/compute-unit-costs)). Cross-chain designs and oracles have their own pages: [cross-chain bridge architecture](/process/cross-chain-bridge-architecture) and [blockchain oracle integration](/process/blockchain-oracle-integration).

## Architecture Anti-Patterns to Avoid

| Anti-pattern | What happens | Instead |
|---|---|---|
| Personal data on-chain | Permanent, public and impossible to delete | Off-chain data, salted hashes on-chain |
| One admin key or a small hot multisig | One stolen key or approval moves everything | Hardware-signer multisig, timelock, pause-only guardian |
| Trusting one interface to show what is signed | Signers approve what a compromised screen shows | Independent decoding and simulation before signing |
| One RPC provider | Outages, or false data from a poisoned node | Independent providers, health checks, failover |
| Front end querying the chain directly for lists and history | Slow pages and rate limits | An indexer and an API |
| Blocking the interface until a transaction confirms | Frozen screens and duplicate submissions | Optimistic updates with clear pending and failed states |
| Off-chain service required to withdraw funds | Users stuck when the service is down | A direct contract path for exits |
| Upgrades with no delay or monitoring | A stolen approval upgrades instantly | Timelock plus alerts on queued changes |

## What You Receive

- **Architecture decision records (ADRs):** one short document per decision with the context, options and reasons, following Michael Nygard's widely used format ([ADR](https://adr.github.io/)).
- **System diagrams:** context, container and component views in the C4 model ([C4 model](https://c4model.com/)).
- **Threat model:** assets, trust boundaries and threats by STRIDE category ([Microsoft](https://learn.microsoft.com/azure/security/develop/threat-modeling-tool-threats)), with the control for each.
- **Data map:** every data item, where it lives and who can read or delete it.
- **Key and role matrix:** every privileged role, who holds it, the threshold, the delay and the plan to reduce it.
- **Infrastructure plan:** RPC, indexing, storage, monitoring and their monthly costs.
- **Test and audit plan:** invariants, test approach and audit scope.
- **Build plan:** milestones, team and estimate for implementation.

## The FRAME Delivery Method

We run architecture work in five stages. Each ends with a document you can review, and nothing moves to build until the open questions are closed. [CONFIRM: method name, outputs and week ranges]

| Stage | What happens | Output | Typical length |
|---|---|---|---|
| 1. Frame | Goals, users, assets, constraints, regulatory questions | Requirements and decision list | 3–5 days |
| 2. Risks | Trust boundaries, threats, privileged roles | Threat model and key matrix | 3–5 days |
| 3. Architecture options | Network, data, contracts, accounts, infrastructure options compared | ADRs and C4 diagrams | 1–3 weeks |
| 4. Model and prove | Prototypes of the riskiest parts, gas and cost model | Prototype results and cost model | 1–2 weeks |
| 5. Execution plan | Test, audit and launch plan, team and estimate | Build plan and handoff session | 3–5 days |

## Cost and Timeline Ranges

These are our typical ranges for architecture work only, not quotes. [CONFIRM: architecture engagement prices]

| Engagement | Typical scope | Price | Typical length |
|---|---|---|---|
| Architecture review | Review an existing design or codebase before audit or launch; findings and fixes | $5,000–$15,000 | 1–2 weeks |
| Architecture and scoping sprint | One product on one chain; ADRs, threat model, build plan | $8,000–$20,000 | 2–3 weeks |
| Full architecture design | Several contracts and services, custody or compliance needs, or multiple chains | $25,000–$60,000 | 4–8 weeks |

For comparison, blockchain discovery packages listed on Clutch in 2026 ranged from $6,000 for one week to $24,500 for six weeks, and the packages that include architecture documents cost $15,000–$20,000 ([Clutch](https://clutch.co/profile/ideasoft-1/blockchain-package)). The architecture fee is priced separately from the build. Costs grow with the number of chains, organizations and integrations, custody and compliance requirements, and how much prototyping the risky parts need. Build costs for the product itself are on our [blockchain development services](/service/blockchain-development-services) and [startups](/service/blockchain-development-startups) pages.

## When We Are Not the Right Fit

- You have not yet decided whether a blockchain is needed: start with [blockchain consulting](/service/blockchain-consulting).
- You need a security audit of finished code: use an independent audit firm; our [audit process](/process/smart-contract-audit-process) page explains how to prepare.
- You want a design that keeps personal data on a public chain or launches without admin-key controls.
- You only need diagrams for a pitch deck, not a design to build from.

## Clickmasters Compared With a Typical Blockchain Vendor

| Question | Typical vendor | Clickmasters |
|---|---|---|
| Where design starts | A preferred chain and a feature list | Requirements, assets and threats, then options |
| How decisions are recorded | Slides | ADRs with reasons, plus C4 diagrams |
| Keys and admin roles | One deployer key, sorted out at launch | Key and role matrix, multisig, timelock, signing checks |
| Personal data | Decided during build | Data map before code |
| Infrastructure | One RPC provider | Independent providers, indexer, monitoring and costs |
| Evidence | Undated hack totals | Dated incidents and sources |
| Handoff | Locked to the vendor | Documents any team or auditor can use |

## Related Services and Guides

- [Blockchain consulting](/service/blockchain-consulting) for feasibility, platform and vendor decisions.
- [Enterprise blockchain solutions](/service/enterprise-blockchain-solutions) for permissioned networks and ERP integration.
- [DeFi development](/service/defi-development-company) for protocol architecture with economic risk.
- [Asset tokenization platform](/service/asset-tokenization-platform) for issuance and transfer-restriction design.
- [Enterprise blockchain governance](/process/enterprise-blockchain-governance) for multi-party networks.
- [Architecture for financial services](/industries/blockchain-development-finance) as an industry example.

## Frequently Asked Questions

### What is blockchain architecture design?

Blockchain architecture design is the set of decisions made before building a blockchain application: which network to use, what data goes on-chain, how contracts are structured and upgraded, who holds admin keys, how the app reads chain data and how the system is monitored. The output is a documented design a team can build and audit against.

### How much does blockchain architecture design cost?

Our architecture reviews typically cost $5,000–$15,000, a scoping sprint for one product $8,000–$20,000, and a full architecture design for complex or multi-chain systems $25,000–$60,000. Building the product is priced separately.

### How long does an architecture engagement take?

A review of an existing design takes one to two weeks. A sprint for one product on one chain takes two to three weeks. A full design with several services, custody or compliance needs takes four to eight weeks.

### What do we receive at the end?

Architecture decision records, C4 system diagrams, a threat model, a data map, a key and role matrix, an infrastructure plan with costs, a test and audit plan, and a build plan with an estimate. They are written so another team or an auditor can use them.

### Should we build on a layer 1, a layer 2 or our own chain?

Most consumer and business apps fit an established Ethereum layer 2, with low fees and Ethereum tooling. High-value settlement and deep-liquidity DeFi fit Ethereum mainnet. An app-specific chain fits only when you need your own fee rules, throughput or governance and can run validators or a sequencer.

### What data should go on-chain?

Only data that several parties must share and trust: balances, ownership, positions and the rules that move them. Personal data stays off-chain, with at most a salted hash on-chain, so it can be deleted. Documents are stored off-chain with their hash recorded on-chain.

### Should our smart contracts be upgradeable?

Use upgradeable contracts when the logic is complex or likely to change, and immutable contracts when it is small and stable. If upgradeable, OpenZeppelin recommends UUPS proxies, with upgrade rights in a multisig behind a timelock and monitoring on queued changes.

### How should we protect admin keys?

Put admin roles in a multisig with signers on separate hardware devices, add a timelock to upgrades and sensitive changes, limit any emergency role to pausing, and require each signer to decode and check the transaction outside the main interface. Bybit's $1.5 billion loss in 2025 came through a compromised signing interface, not a contract bug.

### How do you handle RPC nodes for a high-traffic app?

We use at least two independent RPC providers with health-checked failover, and add dedicated or archive nodes when throughput, trace and archive calls, latency or compliance require them. A daily call count alone is a poor guide.

### Do we still need The Graph?

Not necessarily. Subgraphs on The Graph Network or a managed host suit standard event-driven reads. A self-hosted indexer such as Ponder, Envio or SQD suits custom queries, very fresh data or full control of your database.

### Can you review an architecture another team designed?

Yes. An architecture review checks an existing design or codebase against the same decisions: network, data, keys, upgrades, infrastructure and monitoring. You get prioritized findings and fixes, usually within two weeks, before audit or launch.

### Do US rules affect blockchain architecture?

Yes. Stablecoin features must account for the GENIUS Act, which takes effect by 18 January 2027 at the latest. SEC staff have said certain non-custodial front ends need not register as broker-dealers if they meet conditions such as never holding users' keys ([SEC](https://www.sec.gov/newsroom/speeches-statements/staff-statement-regarding-broker-dealer-registration-certain-user-interfaces-utilized-prepare-staff-statement-regarding-broker-dealer-registration-certain-user-interfaces-utilized)). State privacy laws shape where personal data lives. See our [GENIUS Act explainer](/news/us-stablecoin-legislation) and ask counsel.

---

## Discuss Your Blockchain Architecture

Book a 30-minute call with a solution architect, with a mutual NDA signed before the call. Here is what happens next:

1. We review what you are building, the assets involved and the decisions already made.
2. We list the open architecture decisions and the risks to address first.
3. You receive a fixed-scope proposal for a review, a sprint or a full design.

**[Book a Free Strategy Call](/contact)** · [Request an architecture review](/contact)

*This page is general information, current to 4 December 2026. It is not legal advice.*
