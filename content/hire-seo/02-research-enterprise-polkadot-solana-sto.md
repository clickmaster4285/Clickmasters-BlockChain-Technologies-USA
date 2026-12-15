# Hire-a-role pages: research (B) — as of 15 Dec 2026

Method: one Google-style search per head query (snippets only), plus direct reads of official docs/repos/specs. Facts below say whether I read the source directly (READ) or saw it only in search snippets (SNIPPET). No salary or rate figures are included.

## Cross-cutting SERP finding
All six head queries are dominated by **talent marketplaces** (Toptal, Upwork, Freelancer, Fiverr, Lemon.io, Arc, Turing, Flexiple, Codementor, CryptoJobsList, Braintrust, Uplers) and a few **offshore agencies** (BairesDev, Webisoft, ValueCoders, Fulminous, Merehead, Rejolut, Protofire). There are almost no independent hiring guides. Searchers want a fast route to a vetted person. The pages that rank are thin: generic skill lists, speed claims ("48 hours", "top 3%"), and rate cards. **The shared gap is stack accuracy that is current for 2025–26.** Marketplaces still describe Substrate parachain auctions, legacy Fabric SDKs, Tessera privacy and Anchor 0.2x.

---

## 1. hire-hyperledger-developer
**A. SERP (top ~6):** upwork.com/hire/hyperledger-freelancers (marketplace); toptal.com/hyperledger (marketplace); freelancer.com/hire/hyperledger (marketplace); bairesdev.com/technologies/hyperledger/hire-developers (agency); flexiple.com/hyperledger (marketplace); codementor.io/freelance/hyperledger (marketplace). Also ranking: lemon.io, arc.dev, turing.com, webisoft.com (agency).
**Intent:** "Get me someone who knows Hyperledger." Most searchers really mean Fabric. Some mean Besu.
**Gaps:**
1. No ranking page explains that Hyperledger now sits under **LF Decentralized Trust**, or that "Hyperledger" covers several unrelated stacks (Fabric = Go/Java/Node chaincode; Besu = Ethereum client/Solidity).
2. Nothing on picking Fabric vs Besu before you hire.
3. Dead projects are not flagged. Sawtooth and Burrow are no longer on the LFDT project list, and Tessera privacy is deprecated.
4. No mention of Paladin (the new Besu privacy direction) or Cacti/FireFly for integration.
5. No vetting steps specific to the stack, such as the LF certifications CHFD/CHFA. Those appear only on Freelancer, as a snippet.

**B. Facts:**
- LFDT project list (READ, lfdecentralizedtrust.org/projects, 15 Dec 2026):
  - Graduated: Besu, Cacti, Hiero, Hyperledger Fabric, Hyperledger FireFly, Hyperledger Indy, Hyperledger Iroha.
  - Incubating includes Paladin, Web3j, AnonCreds, Identus and others.
  - Sawtooth, Burrow, Aries and Solang are NOT listed.
  - Note that Besu is listed without the "Hyperledger" prefix.
- Besu consensus (READ, https://docs.besu-eth.org/private-networks/concepts/poa, 15 Dec 2026; the old besu.hyperledger.org redirects here):
  - "Besu implements the QBFT and IBFT 2.0 proof of authority (PoA) consensus protocols."
  - "Besu no longer supports the Clique consensus protocol."
  - "We recommend using QBFT or IBFT 2.0 networks with at least four nodes in production."
  - IBFT 2.0 is NOT marked deprecated on this page.
- Besu sunset plan (READ, https://www.lfdecentralizedtrust.org/blog/sunsetting-tessera-and-simplifying-hyperledger-besu, post dated 24 Sep 2024):
  - Targets Tessera privacy, smart-contract-based permissioning, PoW and Fast-Sync for deprecation and removal.
  - Recommends Bonsai storage and Snap-Sync.
- Tessera status (SNIPPET, besu.hyperledger.org privacy pages): the pages are labelled "(Deprecated)", and "Tessera-based privacy is deprecated in Besu version 24.12.0 and later." Exact removal release: UNVERIFIED.
- Paladin (SNIPPET, lf-decentralized-trust-labs.github.io/paladin): "a sidecar process that runs alongside a Hyperledger Besu node." Its Pente component provides private EVM contracts. Besu's PoA page links "Privacy with Paladin" (READ).
- Fabric facts: see role 2. They apply here as well.

## 2. hire-hyperledger-fabric-developer
**A. SERP:** upwork.com/hire/hyperledger-freelancers; toptal.com/hyperledger-fabric; freelancer.com/hire/hyperledger; flexiple.com/hyperledgerfabric; block.fiverr.com/hire/hyperledger-fabric; lemon.io/hire/hyperledger-fabric-developers. All are marketplaces, and BairesDev and Turing also rank. **This is almost the same result set as query 1.**
**Intent:** Hire someone to write chaincode or stand up and operate a Fabric network.
**Gaps:**
1. Nobody separates the chaincode developer role from the network operator/admin role (CAs, MSPs, orderers, channel config).
2. No ranking page covers the **Fabric Gateway** client API or the deprecation of the legacy SDKs.
3. No 2.5 LTS vs 3.x (SmartBFT) decision guidance.
4. Nothing on chaincode lifecycle (the legacy lifecycle is deprecated), private data collections, or upgrade and migration work.
5. No practical test task, such as writing chaincode plus a Gateway client against test-network.

**B. Facts:**
- Releases (READ, https://github.com/hyperledger/fabric/releases, 15 Dec 2026):
  - Latest are **v3.1.5** and **v2.5.16**, both 18 Jun 2026.
  - Deprecated per the notes: system channel, Solo and Kafka ordering, legacy chaincode lifecycle, gossip block dissemination.
- LTS (SNIPPET, whatsnew page and LFDT v3.0 announcement): v2.5 is "the current LTS release". The 3.x line is not described as LTS.
- v3.0/3.1 features (READ, https://hyperledger-fabric.readthedocs.io/en/latest/whatsnew.html, 15 Dec 2026):
  - "Fabric v3.0 is the first release to provide a BFT ordering service based on the SmartBFT consensus library". This needs the V3_0 channel capability.
  - Ed25519 is supported alongside ECDSA.
  - v3.1 adds batched chaincode writes and reads (`StartWriteBatch`, `GetMultipleStates`), which need fabric-chaincode-go v2.1+ or v2.2+.
- Chaincode languages (READ, https://hyperledger-fabric.readthedocs.io/en/latest/chaincode4ade.html): "Chaincode is a program, written in Go, Node.js, or Java…"
- Client API (READ, https://hyperledger.github.io/fabric-gateway/): the Gateway API is available in Go, Node and Java. The page calls the older SDKs "legacy Fabric client SDKs" and links a migration guide.
- Legacy SDK (READ, https://github.com/hyperledger/fabric-sdk-node):
  - "This API is deprecated as of Fabric v2.5." For "v2.4 and later, you should use the Fabric Gateway client API."
  - The repo was **archived 22 Apr 2025**.
  - fabric-sdk-java and fabric-sdk-go status: UNVERIFIED. Likely the same, but I did not read them.
- Certifications CHFD (developer) and CHFA (administrator) are mentioned by freelancer.com (SNIPPET). Current availability from LF Training: UNVERIFIED.

## 3. hire-enterprise-blockchain-developer
**A. SERP:** toptal.com/hire-blockchain-developers (marketplace); upwork.com blockchain pages (marketplace); arc.dev/hire-developers/enterprise-blockchain (marketplace); bairesdev Hyperledger page (agency); 10pearls.com/hire-blockchain-developers (agency); hackerearth.com/hire/blockchain-developers (assessment vendor).
**Intent:** A buyer at a company, often non-technical, wants a team for a permissioned or private-chain project. Google treats this as a near-synonym of "hire blockchain developer", so generic pages rank.
**Gaps:**
1. No platform-selection framework (Fabric vs Besu vs Corda vs Canton/Daml) tied to the use case.
2. Nothing on ERP/legacy integration patterns, such as event listeners, middleware like FireFly, or SAP/Oracle connectors.
3. Nothing on privacy models (Fabric channels and private data, Besu + Paladin, Canton sub-transaction privacy).
4. No consortium governance or operations (onboarding members, CA/identity, upgrades).
5. No PoC → pilot → production staging, and no vendor-lock warnings.

**B. Facts (in addition to the Fabric and Besu facts above):**
- Canton (SNIPPET):
  - docs.canton.network is consolidating the developer docs. Its "What's new" page lists Daml 3.4.x and Splice 0.5.4 as current.
  - Splice is the Global Synchronizer codebase and was introduced as a Hyperledger Lab (LFDT blog).
  - Canton technology comes from Digital Asset.
- Canton adoption signals (SNIPPET, news; usable as examples, not core facts):
  - Texture Capital is deploying its ATS and transfer agent on Canton.
  - HQLAx plans to migrate from Corda to Canton (Ledger Insights).
- Corda (UNVERIFIED; docs.r3.com returned 403):
  - Corda 5.x has an EOL schedule page (docs.r3.com/en/platform/corda/5.1/release-notes/support.html), but I could not read the dates.
  - A secondary source (genfinity.io, Aug 2026) says Corda Enterprise 4.14 ships a Solana notary implementation.
  - Recommendation: describe Corda generically as "Corda (Kotlin/JVM CorDapps)" and do not claim a version.
- Besu privacy: Tessera is deprecated (see role 1), so enterprise privacy on Besu now points to Paladin.

## 4. hire-polkadot-developer
**A. SERP:** toptal.com/polkadot; freelancer.com/hire/polkadot; lemon.io/hire/polkadot-developers (all marketplaces); cryptojobslist.com/talent/polkadot (job board/talent); fulminoussoftware.com/hire-polkadot-developers and merehead.com/blog/hire-polkadot-developers (agencies).
**Intent:** Hire Rust/Substrate talent to build a parachain, runtime pallets, or contracts.
**Gaps:**
1. Pages still pitch "parachain slot auctions". Those ended in 2024, replaced by Agile Coretime.
2. No split between an appchain/runtime engineer (Polkadot SDK, FRAME) and a contract developer on Polkadot Hub (Solidity via REVM/PVM).
3. ink! is promoted, but its discontinuation is never mentioned.
4. No coverage of XCM v5 or cross-chain asset flows.
5. Nothing on choosing a parachain vs deploying on Hub.

**B. Facts:**
- Polkadot SDK (READ, https://github.com/paritytech/polkadot-sdk, 15 Dec 2026):
  - It "is the amalgamation of 3 separate repositories… Substrate, Polkadot and Cumulus".
  - Components named: Substrate, FRAME, Cumulus, XCM.
  - Released "every three months as a `Polkadot stableYYMM` release". "Each stable release is supported for one year."
  - Copy tip: write "Polkadot SDK (which includes Substrate/FRAME)", not "Substrate was renamed".
- Hub smart contracts (READ, https://developers.polkadot.com/smart-contracts/overview/, 15 Dec 2026; docs.polkadot.com now redirects to developers.polkadot.com):
  - Two backends: **REVM** (unmodified EVM) and **PVM** (RISC-V; Solidity via `resolc`; Rust "tooling is maturing").
  - Works with MetaMask, Hardhat, Remix, Foundry, ethers, viem.
  - Described as "production-ready". ink! is not mentioned.
- ink! (READ, forum.polkadot.network, posts by the ink! Alliance):
  - 23 Dec 2025: "ink! v6 is not yet in production", and the project is unfunded.
  - "Discontinuation of ink!" thread (dated Jan 27 / Mar 10 2026 depending on view; READ): "ink! language development is therefore formally deprioritised"; betas "are not compatible with the current version of pallet-revive". Options given: the low-level pallet-revive Rust API, or rewrite in Solidity.
  - **Do not sell ink! as current.**
- Agile Coretime (SNIPPET, wiki.polkadot.network): "parachain lease auctions stopped… with the enactment of runtime upgrade 1.2.0 on the 19th of September 2024". Existing leases migrated to bulk coretime. Bulk coretime comes in 28-day periods, and on-demand coretime is bought per block (RFC-0001: https://paritytech.github.io/RFCs/approved/0001-agile-coretime.html).
- XCM (SNIPPET, docs.polkadot.com/develop/interoperability/versions/v5): "XCM V5… the current stable version". The v4 → v5 migration guide exists. The exact on-chain activation date is UNVERIFIED.

## 5. hire-solana-developer
**A. SERP:** toptal.com/solana (marketplace); cryptojobslist.com/talent/solana (job board/talent); usebraintrust.com/hire/solana-developers (marketplace); uplers.com/hire-solana-developers (staffing); lemon.io/answers/solana (marketplace); freelancer.com/hire/solana (marketplace).
**Intent:** Find a Rust/Anchor engineer quickly for a dApp, token or DeFi program.
**Gaps:**
1. Nobody mentions Anchor 1.x or its breaking changes (IDL, Solana 3.x toolchain).
2. No Token-2022/Token Extensions guidance for RWA or stablecoin projects.
3. Compute-unit and priority-fee optimisation is not offered as a vetting criterion.
4. Verified builds are not covered as a delivery requirement.
5. Pinocchio (native, low-CU programs) vs Anchor trade-offs are missing, and so is client-diversity context (Agave/Firedancer).

**B. Facts:**
- Anchor (READ, https://github.com/solana-foundation/anchor/releases and https://www.anchor-lang.com/docs/updates/release-notes/1-0-0, 15 Dec 2026):
  - The repo is now **solana-foundation/anchor**. Latest is **v1.2.2 (28 Oct 2026)**.
  - 1.0.0 is dated 2026-04-02 (changelog anchor).
  - Changes in 1.0: "targets Solana 3.x", with Solana 3.1.10 recommended. The CLI no longer depends on the `solana` CLI. The legacy on-chain IDL instructions are replaced by the Program Metadata Program.
  - 0.30–0.32 still receive patches.
- Token Extensions (SNIPPET, https://solana.com/docs/tokens/extensions; page returned 429):
  - Includes TransferHook, ConfidentialTransfer*, TransferFeeConfig, Pausable, ScaledUiAmount and others.
  - Some extensions are mutually incompatible, and most must be set at mint creation.
- Fees (SNIPPET, https://solana.com/docs/core/fees/compute-budget and /fee-structure):
  - Default 200K CU per non-builtin instruction, 1.4M max per transaction.
  - Base fee is 5,000 lamports/signature, 50% burned.
  - Priority fee = ceil(CU price × CU limit / 1,000,000) lamports, 100% to the validator (SIMD-0096). It is charged on the requested limit, not on usage.
- Pinocchio (SNIPPET, https://github.com/anza-xyz/pinocchio and docs.rs): Anza's no_std, zero-copy library for on-chain programs. Latest crate seen: 0.11.2.
- Verified builds (SNIPPET, https://solana.com/docs/programs/verified-builds):
  - The `solana-verify` CLI compares the on-chain hash with a Docker-built hash from a public repo. Remote verification goes through the OtterSec API (mainnet only).
  - Verified status shows in Solana Explorer, SolanaFM and Solscan.
- Clients (SNIPPET, The Block, 12 Dec 2025): full Firedancer was declared mainnet-ready at Breakpoint 2025. Agave (Anza) and Jito-Agave still hold majority stake. Exact stake shares: treat as UNVERIFIED and do not quote.

## 6. hire-security-token-developer
**A. SERP:** arc.dev/hire-developers/security-token (marketplace); protofire.io/services/erc-3643-development (agency); fiverr gigs (marketplace); eips.ethereum.org/EIPS/eip-3643 (spec); hacken.io ERC-3643 audit case study (auditor); dotsquares.com token-asset-development (agency). Job posts also rank (recruit.net, djinni). **The SERP is fragmented, with weak commercial pages, so it is the easiest to win.**
**Intent:** An issuer or platform needs a compliant token (ERC-3643/T-REX) plus identity, whitelisting and admin tooling.
**Gaps:**
1. No page maps the roles of developer vs transfer agent vs ATS/broker-dealer vs counsel.
2. Nothing on the SEC's Sept 2026 transfer-agent proposal and on-chain recordkeeping.
3. No ERC-3643 vs ERC-1400 status comparison (Final vs never-finalised).
4. No interview focus on agent/owner access control (the critical audit findings), forced transfer, recovery or freeze flows.
5. Non-EVM options (Solana Token-2022 transfer hooks, Canton) are missing.

**B. Facts:**
- ERC-3643 (READ, https://eips.ethereum.org/EIPS/eip-3643, 15 Dec 2026):
  - Status **Final**. Title: "T-REX - Token for Regulated EXchanges". Created 2021-07-09.
  - Components: ONCHAINID identity, Identity Registry (with country codes), modular Compliance, claim topics, trusted issuers, agent roles, forced transfer, freeze, recovery.
  - Reference implementation: Tokeny T-REX repo (SNIPPET).
- ERC3643 Association (READ, https://www.erc3643.org/): "A non-profit association under Luxembourg law"; "The open standard for permissioned tokens." The member count shown is 153; avoid citing it, or treat it as volatile.
- ERC-1400 (READ, https://github.com/ethereum/EIPs/issues/1411):
  - Header status "Draft". The issue was closed 11 Jun 2022 "for housekeeping purposes".
  - Never finalised. It composes ERC-1410/1594/1643/1644.
- Audit angle (SNIPPET, hacken.io case study): both critical findings in Hacken's T-REX review concerned access control.
- SEC (READ, Morgan Lewis, https://www.morganlewis.com/pubs/2026/09/sec-proposes-comprehensive-modernization-of-transfer-agent-rules-signals-further-progress-on-framework-for-tokenized-securities, 8 Sep 2026):
  - The SEC has **proposed**, not adopted, a transfer-agent rule modernisation.
  - The amendments "expressly contemplate electronic ownership records, distributed-ledger systems, and tokenized securities".
  - Comments are due 60 days after Federal Register publication.
  - SNIPPET only: proposed 1 Sep 2026; DLT permitted but not mandated as the master securityholder file; wallet addresses in position records.
  - Final-rule status as of 15 Dec 2026: UNVERIFIED (assume still pending).
- ATS status (all SNIPPET):
  - **INX**: acquired by Republic (OpenDeal), deal closed 10 Nov 2025, now private (republic.com/note/updates/inx-acquisition-closes).
  - **tZERO ATS**: still operating per 2025 press (tZERO Connect, 30 Oct 2025, nasdaq.com). No 2026 news found.
  - **Texture Capital**: no acquisition found. It joined Canton for its ATS and transfer agent, and a FINRA approval headline dated 16 Oct 2025 appeared (CB Insights).
  - Treat all three as UNVERIFIED for Dec 2026, or avoid naming ATSs.

---

## C. Distinctness
- **1 vs 2 (Hyperledger vs Hyperledger Fabric):** Effectively the same intent. The SERPs overlap about 80% (Upwork, Toptal, Freelancer, Flexiple, Lemon), and "Hyperledger developer" in practice means Fabric. **Recommendation:**
  - Consolidate: make /hire-hyperledger-fabric-developer the primary page and 301 or canonical the other to it, or
  - Keep 1 only as a thin "which Hyperledger/LFDT stack?" router (Fabric vs Besu vs FireFly/Cacti) that links to 2. Duplicating the content risks cannibalisation.
- **1/2 vs 3 (Hyperledger vs enterprise):** Genuinely different. Query 3 is platform-agnostic and buyer-led (SERP = generic "hire blockchain developer" pages). The searcher has not chosen a stack. Page 3 should lead with platform selection (Fabric/Besu/Corda/Canton), integration, privacy and governance, and link down to the Fabric page. Keep it separate.
- Other overlap note: 6 overlaps with Solana (Token-2022) and enterprise (Canton) only tangentially. It is distinct.
