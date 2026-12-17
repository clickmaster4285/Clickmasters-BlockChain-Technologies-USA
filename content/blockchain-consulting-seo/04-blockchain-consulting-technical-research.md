# 04 — Blockchain Consulting Technical Research

**Research and access date for all sources:** 2 December 2026.
**Confidence:** **High** means the primary source was read. **Med** means the fact comes from a reputable secondary source or a search excerpt of the primary. **Low** means it is unverified or sources conflict. Some primary sites refused automated access (EUR-Lex, r3.com/docs.r3.com, bis.org/bcbs index, congress.gov); affected items are marked.

**How to use this file:** it gives prospective clients' technical questions accurate background. The page itself (file 08) stays platform-neutral and uses few dated facts, so it ages slowly. Platform facts below are for editors and for the linked comparison pages, not for the consulting page body.

---

## 1. Blockchain feasibility: when a conventional database may be better

### 1.1 Authoritative frameworks

| Source | What it says | Conf. |
|---|---|---|
| **NIST IR 8202, *Blockchain Technology Overview*** (Yaga, Mell, Roby, Scarfone; final 3 Oct 2018; not withdrawn) — https://csrc.nist.gov/pubs/ir/8202/final | §8 "Application Considerations" lists features suggesting blockchain *may* be suitable: many participants; distributed participants; a want or need to avoid a trusted third party; transactional workflows; globally scarce digital identifiers; a decentralised naming service or ordered registry; cryptographically secure ownership; reduced manual reconciliation and dispute resolution; real-time monitoring between regulators and the regulated; full provenance shared among participants. | High |
| NIST IR 8202 §8.1 "Additional Blockchain Considerations" | Data visibility and personal data; full transaction history; fake data input (the oracle problem); tamper evidence (blockchain supports create/read, not update/delete); throughput needs; compliance (personal data, data residency); permission granularity; node diversity. NIST's advice: investigate blockchain "and use it if it is appropriate — not because it is new." | High |
| NIST IR 8202 §8 flowchart | **This is the US DHS Science & Technology Directorate flowchart, reprinted with permission (Figure 6). It is not NIST's own flowchart.** Attribute it to DHS S&T via NIST IR 8202. | High |
| **Wüst & Gervais, "Do you need a Blockchain?"** (CVCBT 2018, pp. 45–54; preprint IACR ePrint 2017/375) — https://eprint.iacr.org/2017/375 | Decision flow: (1) Need to store state? If no, don't use a blockchain. (2) Multiple writers? If no, don't. (3) Can an always-online trusted third party be used? If yes, don't. (4) Are all writers known? If no, use a permissionless chain. (5) Are all writers trusted? If yes, don't. (6) Is public verifiability needed? If yes, use public permissioned; if no, use private permissioned. NIST IR 8202 notes that in the interactive version "most paths lead to 'no'". | High |
| Frontiers in Blockchain (2023), "Blockchain feasibility assessment: A quantitative approach" — https://www.frontiersin.org/journals/blockchain/articles/10.3389/fbloc.2023.1067039/pdf | Feasibility covers technical suitability, high-level design, adoption approach, economic feasibility and business value. | Med (search excerpt) |
| TU Delft thesis (repository.tudelft.nl) | Common PoC failure modes: using blockchain where it isn't needed, and strategic impact not evident to the customer. | Med |

### 1.2 Practical feasibility tests (synthesis for the page)

1. **Shared state.** Is there a record that several parties rely on?
2. **Multiple writers.** Do several organisations need to create or update records?
3. **Trust in an operator.** Would all writers accept one party, or a neutral service, operating the system? If yes, a database or service with access controls is usually simpler.
4. **Verifiability.** Must outsiders be able to verify history without trusting the operator? If so, consider anchoring hashes of a database's audit log to a public ledger as a lighter alternative.
5. **Adoption.** Will participants run nodes or integrate, or will one party host for everyone? Hosting for everyone weakens the decentralisation case.
6. **Data.** Will personal or confidential data be involved? See §5. Immutability conflicts with correction and erasure.
7. **Total cost.** Governance, node operation, key management, audits and partner onboarding.

### 1.3 Hybrid and alternatives

- **Central database with partner access** (APIs or portal) plus append-only audit logs.
- **Digitally signed records** with timestamps.
- **Database plus periodic anchoring** of audit-log hashes to a public ledger, which makes later changes detectable.
- **Verifiable credentials** for credential/document verification use cases.

## 2. Network types

| Type | Definition (sources) | Implications |
|---|---|---|
| **Permissionless** | NIST IR 8202 §2: "If anyone can publish a new block, it is permissionless." | Open participation; economic security; public data by default; fees |
| **Permissioned** | NIST IR 8202: "If only particular users can publish blocks, it is permissioned." Reading and submitting may still be open or restricted. | Membership controlled; operators must govern and run infrastructure |
| **Public vs private** (read access) | EDPB Guidelines 02/2025 §3.1 classify chains on two axes, public/private and permissioned/permissionless. The most common are public permissionless (e.g., Bitcoin, Ethereum) and private permissioned. Wüst & Gervais: public permissioned means anyone can read; private permissioned means reading is restricted. | Visibility of data is a separate decision from who validates |
| **Consortium** | NIST IR 8202: permissioned networks are "often deployed for a group of organizations and individuals, typically referred to as a consortium." | Needs governance, cost sharing, legal arrangements and onboarding |
| **Layer 2** | Networks that settle to a base chain (e.g., Ethereum rollups). Decentralisation and trust differ widely; L2BEAT's "Stages" framework classifies rollups from Stage 0 (fully controlled by few entities) to Stage 2 (fully controlled by code) — https://l2beat.com/stages | Lower fees than L1; check stage, upgrade keys and exit guarantees. 2026 Stage-requirement proposals are unverified, so cite the live page. (Med) |

**Vocabulary standard:** ISO 22739:2024, *Blockchain and distributed ledger technologies — Vocabulary*, edition 2 (Jan 2024, ISO/TC 307), replaces the 2020 edition — https://www.iso.org/standard/82208.html. The term wording is paywalled, so don't quote it. (High on edition; Low on wording)

## 3. Platform selection

### 3.1 Criteria (synthesis: NIST IR 8202 §8.1; Consensys "30 platform business/technical factors" articles; academic multi-criteria selection methods; competitor gap analysis)

Access and governance · privacy model · finality and performance against the actual workload · integration and APIs · smart contract language and talent availability · ecosystem maturity, maintenance and support · operations (nodes, keys, upgrades, monitoring) · total cost of ownership · lock-in and exit · regulatory and data-protection constraints · cryptographic agility where required (e.g., approved algorithms in regulated sectors).

**Method:** list candidate platforms, then score them against weighted criteria using a multi-criteria method (one published method uses SMART). Validate the leading option with a targeted prototype if uncertainty remains. (Western Sydney University methodology; DTIC testbed example; arXiv MCDM papers; search excerpts, Med.)

### 3.2 Current platform facts (for editors; do not overload the consulting page)

| Platform | Verified fact | Conf. |
|---|---|---|
| **LF Decentralized Trust** | Linux Foundation launched LF Decentralized Trust on 16 Sep 2024 (announced 25 Jun 2024) with 17 projects. Hyperledger Foundation projects moved under it; some dropped the "Hyperledger" prefix (e.g., Besu). — linuxfoundation.org press release | High |
| **Hyperledger Fabric** | Fabric 3.0 GA (16 Sep 2024) added a SmartBFT Byzantine-fault-tolerant ordering service. Latest releases are v3.1.5 and v2.5.16 (Jun 2026). **v2.5 remains the LTS release.** | High |
| **Besu** | Tessera-based private transactions deprecated in 24.12.0 and **removed in 25.6.0**; EEA/PRIV RPC removed in 25.7.0; on-chain (smart-contract) permissioning removed; local permissioning and the plugin remain. Repo now github.com/besu-eth/besu. **Implication: Besu no longer provides built-in private transactions, so privacy needs another design.** | High |
| **Corda** | Corda Enterprise 4.x continues to be released; Corda 5.2 reportedly reaches end of support Apr 2026. R3 pages blocked to fetch. Wording: "Corda 4.x Enterprise remains R3's supported platform line." | Low–Med |
| **Ethereum** | Proof of stake since the Merge (15 Sep 2022); Dencun with EIP-4844 blobs (13 Mar 2024); Pectra (7 May 2025); Fusaka with PeerDAS (3 Dec 2025), followed by blob-parameter-only forks raising blob capacity. Next upgrade named "Glamsterdam". | High |
| **Solana** | Alpenglow consensus (SIMD-0326) passed governance Sep 2025; mainnet activation targeted Q3 2026. **Live status unconfirmed.** | Med / Low |
| **Polkadot** | "Polkadot 2.0" features (async backing, Agile Coretime, Elastic Scaling) completed with Oct 2025 releases; Asset Hub migration 4 Nov 2025. | Med |
| **Cosmos / IBC** | ibc-go v10 ships IBC classic and IBC v2 together; v2 supports light-client, multisig, ZK and attestation verifiers. | Med–High |
| **Avalanche** | Subnets renamed "Avalanche L1s"; Etna/Avalanche9000 (incl. ACP-77) on mainnet 16 Dec 2024, removing the requirement for L1 validators to stake 2,000 AVAX on the Primary Network. | High |
| **Indy / Aries** | Aries archived (request Apr 2025); ACA-Py and Credo moved to the OpenWallet Foundation. **Indy remains an LF Decentralized Trust project.** | Med–High |
| **Canton Network** | Privacy-preserving network; Global Synchronizer governed by the Global Synchronizer Foundation (Linux Foundation-supported) since Jul 2024; Goldman Sachs, HKFMI and Moody's joined Mar 2025. Other partnership reports are secondary only. | Med |

**Site consistency issues found:**
- `/services/enterprise-blockchain-solutions` says "Fabric v2.5 remains the long-term support release" — **consistent with verified facts.**
- The same page claims "Amazon Managed Blockchain stopped accepting new customers in October 2026". **Verified:** AWS documentation says AMB "will no longer accept new customers beginning October 29, 2026"; existing customers can use it until 29 Sep 2027; AWS offers Fabric users migration options including moving "to an AWS database" if "you no longer require a blockchain" — https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/managed-blockchain-end-of-support.html (High).
- Comparison pages quote fixed TPS figures (Ethereum "15–30", Polygon "65,000", Solana "50,000+") and PostgreSQL figures that conflict between pages. Throughput depends on workload, configuration and layer. **Recommend replacing them with workload-based guidance.**

## 4. Architecture, interoperability, scalability, privacy and operations

| Topic | Key considerations | Sources |
|---|---|---|
| **On-chain/off-chain split** | Keep only data and logic needing shared verification on-chain; store bulk and personal data off-chain with references or hashes | NIST IR 8202 §8.1; EDPB 02/2025 |
| **Integration** | ERP, identity, payments, data feeds; oracles bring external data on-chain and carry the "fake data input" risk | NIST IR 8202 §8.1 |
| **Interoperability** | Cross-chain messaging adds trust assumptions. Examples: Chainlink CCIP uses a separate Risk Management Network with independent code and nodes, emergency halt and rate limits (Chainlink docs); LayerZero v2 relies on app-configured Decentralized Verifier Networks, and its docs advise at least one required DVN not run by LayerZero Labs; IBC v2 supports several verifier types. Describe Hyperlane only generically (not verified). | docs.chain.link; docs.layerzero.network; docs.cosmos.network (Med) |
| **Bridge risk** | Chainalysis (Aug 2022): attacks on bridges accounted for **69% of funds stolen in 2022 to that date** (about US$2bn across 13 hacks). Label it as a 2022 figure. | https://www.chainalysis.com/blog/cross-chain-bridge-hacks-2022/ (High) |
| **Scalability** | Size against measured or forecast workload, not published maximums; consider L2s, batching, off-chain computation; finality time matters as much as throughput | — |
| **Privacy** | Permissioned visibility, channels/private data collections (Fabric), off-chain storage, salted/keyed hashes, commitments, zero-knowledge proofs | EDPB 02/2025 |
| **Key management** | Custody model, HSM/MPC, multisig, rotation and recovery; a major operational risk (see the audit-process project's Ronin and Bybit examples) | — |
| **Upgradeability** | Contract upgrade patterns, timelocks, governance of upgrades | OpenZeppelin docs (prior project) |
| **Operations** | Node hosting, monitoring, incident response, version upgrades (e.g., Besu feature removals show platform features can be withdrawn) | Besu changelog |
| **Managed services** | Can be discontinued; plan exit and portability | Example: Amazon Managed Blockchain closed to new customers from 29 Oct 2026, end of access 29 Sep 2027 (AWS docs) |

## 5. Personal data and privacy-by-design

- **EDPB Guidelines 02/2025 on processing personal data through blockchain technologies:** v1.1 adopted 8 Apr 2025 for consultation; **final v2.0 adopted 7 Jul 2026** — https://www.edpb.europa.eu/system/files/2026-07/edpb_guidelines_202502_blockchain_v2_en.pdf (High). Key points:
  - The choice of blockchain must satisfy the GDPR necessity principle and be documented.
  - "In general, it is not advisable to store personal data on the blockchain."
  - Public blockchains only where public access is necessary for at least one purpose (Art. 25(2)).
  - "Technical impossibility cannot be invoked to justify non-compliance."
  - Techniques: off-chain storage; salted or keyed hashes (unkeyed hashes generally insufficient); commitments; PETs including ZK proofs.
  - DPIA where processing is likely high-risk.
- **CNIL (Sep 2018), "Blockchain and the GDPR: Solutions for a responsible use"** — https://www.cnil.fr/en/blockchain-and-gdpr-solutions-responsible-use-blockchain-context-personal-data (High). Covers necessity, participant roles, avoiding cleartext personal data, commitments and hashes.
- **Page implication:** architecture planning should treat personal data as off-chain by default. The legal assessment belongs with qualified counsel or a DPO.

## 6. Smart contracts, wallets, integrations and infrastructure

- **Smart contracts:** language and framework depend on the platform (Solidity/Vyper on EVM; chaincode in Go/Java/JavaScript on Fabric; Rust on Solana; Move on Sui/Aptos; Cairo on Starknet). Each has different tooling and auditor availability.
- **Wallets and keys:** self-custody vs custodial vs MPC; user experience vs control; recovery.
- **Infrastructure:** self-hosted nodes vs node providers vs managed networks; RPC reliability; monitoring.
- **Standards references:** NIST IR 8301 (token design, Feb 2021), NIST IR 8403 (blockchain for access control, May 2022), NIST IR 8472 (NFT security, Mar 2024). (High)

## 7. Security and audit planning

- **OWASP Smart Contract Top 10, 2026 edition** (current): SC01 Access Control; SC02 Business Logic; SC03 Price Oracle Manipulation; SC04 Flash Loan–Facilitated Attacks; SC05 Lack of Input Validation; SC06 Unchecked External Calls; SC07 Arithmetic Errors (Rounding & Precision); SC08 Reentrancy; SC09 Integer Overflow/Underflow; SC10 Proxy & Upgradeability — https://scs.owasp.org/sctop10/ (High)
- **EEA EthTrust Security Levels v3** (2025): [S] automated, [M] stricter analysis plus human judgement, [Q] business-logic review. Maintained by the W3C EthTrust Community Group since Apr 2026; v4 not yet released — https://w3c-cg.github.io/EthTrust/ (High; month Med)
- **Consulting-stage security decisions:** privileged roles and key custody; upgrade governance; dependency trust; oracle choice; monitoring and incident response; audit scope and timing. The audit itself should be independent of the code's authors (see the smart-contract-audit-process project, file 04).

## 8. Discovery, proof of concept, implementation planning and launch readiness

| Stage | Purpose | Outputs |
|---|---|---|
| Discovery / feasibility | Decide whether and why | Feasibility brief, requirements, assumptions |
| Platform and architecture | Decide how | Criteria scoring, architecture outline, risk register |
| Business case | Decide whether it's worth it | Costs, benefits, risks (see /howto/how-to-write-blockchain-business-case) |
| PoC | Answer a specific unresolved question | Defined success/failure criteria and go/no-go |
| Pilot | Test with real participants and data under controls | Adoption and operations evidence |
| Implementation | Build to specification | Spec, test plan, audit plan |
| Launch readiness | Ready to operate safely | Audit complete; keys, monitoring, incident response, governance in place |

**Observed industry patterns (vendor descriptions, Med):** BCG: workshop → sprints → PoC (platform and architecture selection) → commercialisation. Avasant: opportunity/readiness → impact/risk → deployment plan with proof of value. A Microsoft-partner offer scores use cases on value × feasibility. SoluLab uses go/no-go gates between phases.

## 9. Where advice depends on project requirements

The following cannot be answered generically and must be determined per engagement: whether blockchain is appropriate; network type; platform; throughput and finality targets; privacy technique; custody model; interoperability approach; regulatory constraints; total cost; timeline.

## 10. Uncertain / unverified items (do not state as fact)

ISO 22739:2024 term wording; Corda 5 status; whether Solana Alpenglow is live; 2026 L2BEAT stage changes; Hyperlane architecture; Canton partnership reports; OWASP 2026 exact release date; the EthTrust v3 month.

## 11. Sources (accessed 2 Dec 2026)

NIST IR 8202 https://csrc.nist.gov/pubs/ir/8202/final · NIST IR 8403 https://csrc.nist.gov/pubs/ir/8403/final · NIST IR 8301 https://nvlpubs.nist.gov/nistpubs/ir/2021/NIST.IR.8301.pdf · NIST IR 8472 https://csrc.nist.gov/pubs/ir/8472/final · Wüst & Gervais https://eprint.iacr.org/2017/375 · ISO 22739:2024 https://www.iso.org/standard/82208.html · EDPB 02/2025 v2.0 https://www.edpb.europa.eu/system/files/2026-07/edpb_guidelines_202502_blockchain_v2_en.pdf · CNIL https://www.cnil.fr/en/blockchain-and-gdpr-solutions-responsible-use-blockchain-context-personal-data · LF Decentralized Trust https://www.linuxfoundation.org/press/linux-foundation-decentralized-trust-launches-with-17-projects-100-founding-members · Fabric https://github.com/hyperledger/fabric/releases ; https://hyperledger-fabric.readthedocs.io/en/latest/whatsnew.html · Besu https://raw.githubusercontent.com/besu-eth/besu/main/CHANGELOG.md · Corda https://docs.r3.com/en/platform/corda/eol-schedule.html · Ethereum https://ethereum.org/roadmap/merge/ ; https://blog.ethereum.org/2025/11/06/fusaka-mainnet-announcement · L2BEAT https://l2beat.com/stages · Solana https://solana.com/upgrades/alpenglow · IBC https://docs.cosmos.network/ibc/v10.1.x/intro · Avalanche https://docs.avax.network/docs/acps/77-reinventing-subnets · Aries/Indy https://www.lfdecentralizedtrust.org/blog/blockchain-pioneers-hyperledger-aries · Canton https://www.linuxfoundation.org/press/largest-financial-institutions-join-the-global-synchronizer-foundation · CCIP https://docs.chain.link/ccip/concepts/architecture/key-concepts · LayerZero https://docs.layerzero.network/v2/concepts/verification-execution-services · Chainalysis https://www.chainalysis.com/blog/cross-chain-bridge-hacks-2022/ · OWASP https://scs.owasp.org/sctop10/ · EthTrust https://w3c-cg.github.io/EthTrust/ · Frontiers feasibility https://www.frontiersin.org/journals/blockchain/articles/10.3389/fbloc.2023.1067039/pdf · Consensys factors https://consensys.io/blog/30-blockchain-platform-technical-factors
