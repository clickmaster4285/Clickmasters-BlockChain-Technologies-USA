# 05 — Technology Selection Framework

**Purpose:** a practical, requirement-led framework for choosing a blockchain platform. The framework itself does not depend on any platform's current figures. Platform facts with sources and dates are in file 04.

**Research and access date:** 2 Dec 2026.

---

## 1. Principle: requirements first, platform second

No platform is "best" in general. The right choice follows from:
- who participates;
- what must be trusted;
- what users will pay and wait for;
- what the team can build and operate;
- which regulations apply.

Many projects don't need a blockchain at all.

**Step 0: is a blockchain needed?**

| Source | Test |
|---|---|
| **Wüst & Gervais (2018)**, https://eprint.iacr.org/2017/375 | Do you need to store state? Are there multiple writers? Can an always-online trusted third party do the job? Are the writers known? Are they trusted? Is public verifiability needed? If a trusted third party is available, the answer is no blockchain |
| **NIST IR 8202 §8** (which reproduces the DHS S&T flowchart), https://nvlpubs.nist.gov/nistpubs/ir/2018/NIST.IR.8202.pdf | Its considerations include multiple distributed participants, avoiding a trusted third party, data visibility, tamper evidence, throughput and compliance |

**Choose a conventional database or non-blockchain architecture when:**
- one organisation can be trusted to operate the system;
- the data is personal and may need correcting or erasing (EDPB Guidelines 02/2025 v2.0 advise against storing personal data on-chain, https://www.edpb.europa.eu/system/files/2026-07/edpb_guidelines_202502_blockchain_v2_en.pdf);
- you need very high-volume, low-latency private processing;
- no partners will take part;
- tamper evidence is enough. In that case, signed append-only logs, or a database whose audit-log hashes are periodically anchored to a public chain, may be sufficient.

## 2. Network model

| Model | What it means | Typical fit | Main trade-off |
|---|---|---|---|
| **Public permissionless L1** (e.g., Ethereum, Solana, BNB Chain, Avalanche C-Chain) | Anyone can transact and, subject to the protocol, validate | Open applications, DeFi, assets needing broad access and composability | Data is public by default; fees and performance vary with demand |
| **Layer 2 on Ethereum** (rollups, e.g., Arbitrum, Base, plus validiums) | Executes off L1 and posts data or proofs to Ethereum | Lower-cost apps that want Ethereum settlement and its ecosystem | Security depends on the proof system, data availability, upgrade keys and sequencer design. Check the ETHBEAT (formerly L2BEAT; l2beat.com now redirects to ethbeat.org) "Stage" and risk analysis (https://ethbeat.org/scaling/risk) |
| **Application-specific chain (appchain)** (e.g., Cosmos SDK chains, Avalanche L1s, Polkadot rollups/parachains) | A chain dedicated to one application, with custom rules, fees and validator set or shared security | Products needing custom execution, fee or governance rules | You run or recruit validators and infrastructure; interoperability goes through IBC, bridges or a relay chain |
| **Permissioned / enterprise DLT** (e.g., Hyperledger Fabric) | Known members operate nodes; access and privacy are controlled | Multi-organisation records where members are identified | Requires consortium governance, operations and onboarding |

Definitions follow NIST IR 8202 §2: "If anyone can publish a new block, it is permissionless. If only particular users can publish blocks, it is permissioned."

## 3. Comparison criteria

| Criterion | Questions | How to measure honestly |
|---|---|---|
| **Security and trust assumptions** | What must you trust: validators, a sequencer, a bridge, a committee, upgrade-key holders? | For L2s, read ETHBEAT's (formerly L2BEAT) risk analysis and stage. For L1s, look at validator set size and distribution, client diversity and outage history |
| **Decentralisation and governance** | Who can change the protocol, and how fast? Who controls upgrades? | Governance documents; upgrade timelocks; security councils |
| **Throughput** | What sustained load does *your* workload need? | Use **observed** throughput under real demand, not theoretical maxima. Note whether vote or system transactions are counted, and transaction complexity. TPS for a simple transfer is not TPS for a swap |
| **Latency and finality** | How soon must a transaction be irreversible? | Distinguish block time, probabilistic finality, deterministic (economic) finality, and, for rollups, "soft" sequencer confirmation vs L1 finality vs withdrawal delay (optimistic challenge period) |
| **Fees** | What will users pay, and how predictable is it? | Use observed ranges with date and transaction type. Fees rise under congestion; L2 fees depend on L1 data costs (blobs since Dencun, March 2024) |
| **Congestion behaviour** | What happens at peak demand? | Fee markets, priority fees, local fee markets, outage history |
| **Smart-contract languages and tooling** | Solidity/Vyper (EVM), Rust (Solana, Arbitrum Stylus, CosmWasm), Go (Cosmos SDK, Fabric chaincode), Java/JavaScript (Fabric chaincode) | Tool maturity, testing frameworks, audit-firm availability for that language |
| **Interoperability** | Bridges, IBC, native messaging, EVM equivalence | Trust model of each bridge (bridges accounted for a large share of 2022 hacks — Chainalysis, https://www.chainalysis.com/blog/cross-chain-bridge-hacks-2022/) |
| **Wallets, APIs and data** | Wallet support, RPC providers, indexers, oracles, data availability | Provider coverage; data availability layer (L1 blobs, DA committee, external DA) |
| **Privacy, compliance, data residency** | Must data be confidential, stay in a region, or be erasable? | Permissioned channels or private data, off-chain storage, ZK techniques; involve legal advice |
| **Ecosystem maturity and support** | Developer activity, documentation, long-term support, roadmap stability | Release notes; LTS policies (e.g., Fabric v2.5 LTS); deprecation notices |
| **Upgrade path and lock-in** | Can you migrate if the platform changes or is deprecated? | Watch for **status changes**: product sunsets, renames and migrations (several occurred in 2024–2026; see file 04) |
| **Operational complexity** | Nodes, keys, monitoring, upgrades, incident response | Managed vs self-hosted; team skills |
| **Total cost** | Build, audits, infrastructure, fees, staffing, partner onboarding | Lifetime cost, not build cost alone |

## 4. Reading performance and cost numbers

- **Theoretical vs observed.** Advertised TPS figures usually describe test conditions or design targets. Observed throughput depends on demand and transaction mix. Some chains count consensus (vote) transactions in TPS.
- **Units differ.** "Transactions" vary in complexity. ETHBEAT (formerly L2BEAT) reports "UOPS" (user operations per second) over a 7-day window to compare L2 activity more fairly (https://ethbeat.org/scaling/summary).
- **Fees are dated snapshots.** Quote a range, the transaction type and the date. Expect change with demand, upgrades and token price.
- **Finality has layers.** For rollups, a sequencer confirmation is not L1 finality. For optimistic rollups, withdrawals to L1 wait for a challenge period.
- **TVL is a market metric, not a quality metric.** It changes daily and is measured differently by different trackers (DefiLlama TVL; ETHBEAT "value secured"). ETHBEAT itself warns that "stages do not reflect project security".

**Rule for the hub:** no unqualified figures. Either a dated, sourced, conditioned figure, or a qualitative description linked to a live source.

## 5. A practical selection sequence

1. **Decide whether a blockchain is needed** (§1). If not, stop.
2. **Choose the network model** (§2) from participants, privacy and governance needs.
3. **Set hard constraints:** finality target, peak load, cost ceiling per user action, language and team skills, regulatory constraints.
4. **Shortlist 2–3 platforms** that meet the hard constraints.
5. **Score the shortlist** against weighted criteria (§3) using current, dated data.
6. **Prototype the riskiest assumption** (performance under realistic load, integration, privacy) on testnet.
7. **Plan operations and security:** audits, keys, monitoring, upgrade path, exit plan.
8. **Revisit periodically.** Platforms change quickly.

## 6. Typical starting points (not recommendations)

| If your priority is… | Often-shortlisted models | Watch for |
|---|---|---|
| Maximum composability with existing DeFi and assets | Ethereum L1 or a mature Ethereum L2 | L1 fees; L2 trust assumptions |
| Low-cost consumer transactions | Ethereum L2s; high-throughput L1s | Outage history; sequencer centralisation; fee changes |
| Custom rules, fees or validator set | Appchains (Cosmos SDK, Avalanche L1s, Polkadot) | Validator recruitment; bridge and interoperability security; operations |
| Identified members, private data | Permissioned DLT (Hyperledger Fabric) | Governance and onboarding; whether a shared database would do |
| Gaming and NFT-heavy workloads | Gaming-oriented chains and high-throughput networks | Product status changes; data-availability model |

This table is orientation only. A recommendation requires the project's actual requirements.
