# 06 · Fact Check and Evidence

All checks on **11 December 2026**. Full working sheet (with partial and failed checks): session scratchpad `ebp/facts.md`. Status: **V** verified on a primary or official source; **P** partly (secondary source or mirror); only V claims are stated as fact on the page.

## Claims used on the page

| Claim on page | Source | Status |
|---|---|---|
| LF Decentralized Trust launched Sept 2024; Hyperledger Foundation projects became LFDT projects | https://www.linuxfoundation.org/press/linux-foundation-decentralized-trust-launches-with-17-projects-100-founding-members | V |
| Fabric latest release v3.1.5 (June 2026); 2.5 is the LTS line | https://github.com/hyperledger/fabric/releases ; https://hyperledger-fabric.readthedocs.io/en/latest/whatsnew.html | V |
| Fabric 3.0 GA Sept 2024 with SmartBFT ordering; Raft is the CFT option | https://www.lfdecentralizedtrust.org/announcements/version-3.0-of-hyperledger-fabric-an-lf-decentralized-trust-project-now-available ; whatsnew page | V (Raft-in-3.x stated generally) |
| Fabric execute-order-validate, channels, private data collections, MSP, chaincode in Go, Java, Node.js; Apache 2.0 | https://hyperledger-fabric.readthedocs.io/en/latest/whatis.html | V |
| Fabric "largely in maintenance mode with only occasional new features" | https://lf-decentralized-trust.github.io/governance/project-updates/2025/2025-Q4-Hyperledger-Fabric | V (as of Q4 2025) |
| Besu latest 26.11.3 (Nov 2026); repo github.com/besu-eth/besu | https://github.com/besu-eth/besu/releases | V |
| Besu: QBFT recommended; IBFT 2.0 supported for existing networks; Clique and Ethash no longer supported | https://docs.besu-eth.org/private-networks/how-to/configure/consensus | V |
| Besu sunset of Tessera privacy and smart-contract permissioning announced 24 Sept 2024; removals complete | https://www.lfdecentralizedtrust.org/blog/sunsetting-tessera-and-simplifying-hyperledger-besu ; https://www.lfdecentralizedtrust.org/blog/a-deep-dive-into-besu-milestones-2025-highlights-and-2026-goals | V |
| Besu also a mainnet client; Apache 2.0 | 2025 milestones blog; repo LICENSE | V |
| GoQuorum archived 5 June 2026, "no longer actively maintained or supported", not recommended for new projects; Tessera archived 1 June 2026 | https://github.com/Consensys/quorum ; https://github.com/Consensys/tessera | V |
| Corda: peer-to-peer nodes, no global broadcast, notaries check uniqueness and sequencing; Kotlin/JVM, contracts in Java and other JVM languages; Apache 2.0 open source | https://github.com/corda/corda | V |
| R3: $17bn tokenized RWAs across its platforms; R3 Labs launched (4 Sept 2025) | https://rss.globenewswire.com/news-release/2025/09/04/3144220/0/en/R3-reaches-17bn-in-tokenized-real-world-assets-on-chain-launches-R3-Labs-to-bridge-TradFi-to-DeFi-on-Solana.html | V |
| Canton "a public layer 1 blockchain designed for privacy-preserving transactions"; sub-transaction privacy (views) | https://docs.canton.network/overview/understand/what-is-canton | V |
| Global Synchronizer: 2/3 BFT, Super Validators; Canton Coin utility token; Canton Foundation with the Linux Foundation | https://docs.canton.network/global-synchronizer/understand/overview | V |
| Global Synchronizer live 25 June 2024; foundation announced 1 July 2024 with the Linux Foundation | https://www.linuxfoundation.org/press/leading-market-participants-partner-with-the-linux-foundation-to-form-the-global-synchronizer-foundation | V |
| Canton 3.8.1 (10 Dec 2026); Canton and Daml Apache 2.0 | https://github.com/digital-asset/canton/releases ; https://github.com/digital-asset/daml/releases | V |
| L2BEAT is now ETHBEAT; stage definitions; Base, Arbitrum One, OP Mainnet Stage 1 with a single/centralized sequencer | https://ethbeat.org/stages ; ethbeat.org project pages | V |
| Pectra live 7 May 2025 (blob target/max raised); Fusaka live 3 Dec 2025 (PeerDAS) | https://ethereum.org/roadmap/pectra/ ; https://ethereum.org/roadmap/fusaka/ | V |
| ERC-3643 is Final; tokens are permissioned | https://eips.ethereum.org/EIPS/eip-3643 | V |
| DTCC Tokenization Service live 28 Oct 2026, integrated with Canton and DTCC's private Besu network | https://www.dtcc.com/press-releases/2026/dtcc-tokenization-service-goes-live | V |
| Amazon Managed Blockchain closed to new customers 29 Oct 2026; end of support 29 Sept 2027 (product page says 30 Sept 2027) | https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/managed-blockchain-end-of-support.html ; https://aws.amazon.com/managed-blockchain/ | V (conflict noted on page) |
| IBM Blockchain Platform software end of support 30 April 2023; move to IBM Support for Hyperledger Fabric | https://www.ibm.com/support/pages/node/6952383 | V |
| Azure Blockchain Service retired 2021 | Azure update (title only rendered) | P — stated as year only |
| Oracle Blockchain Platform Release 25.4.1 (Dec 2025) runs Fabric 3.1.1 | https://docs.oracle.com/en/cloud/paas/blockchain-cloud/whats-new/ | V |
| FireFly and Cacti active, Graduated; Cacti connects Fabric, Besu, EVM and other ledgers | https://www.lfdecentralizedtrust.org/projects ; https://github.com/hyperledger-cacti/cacti | V |
| Cost rows: focused pilot $100,000–$200,000, 12–18 weeks; consortium $430,000–$840,000+, 36–52 weeks; integrations priced separately | /cost/enterprise-blockchain-cost (`data/costs.ts`) | Copied, labelled as ClickMasters planning estimates |

## Deliberately not published

| Item | Why |
|---|---|
| Corda 5 status, EOL dates, latest Corda Enterprise version, Corda commercial edition names | docs.r3.com and r3.com refused automated access; page tells readers to confirm with R3 |
| R3–Solana collaboration details, "Corda Protocol", Corda–Solana mainnet connection (Aug 2026) | Secondary sources only |
| Fabric "deterministic finality" wording | Not found on the doc page checked; page describes the ordering/validation flow instead |
| That Canton Coin pays network fees | Not stated on the pages read; page says only that Canton Coin is the utility token |
| Broadridge DLR volumes and platform; SDX on Corda; Partior's ledger | Unverified or not stated by the operator |
| Any TPS, latency or benchmark figure | Configuration-dependent; no tests run |
| Production deployment counts or market share | No reliable source |

## Legacy claims removed

| Old claim | Reason |
|---|---|
| "Quorum" as a current platform and "Private Ethereum (Besu / Geth with permissioning)" | GoQuorum archived; Besu listed twice; Geth not an enterprise permissioned client |
| "Fabric 2.x provides improved chaincode lifecycle" (as current) | 3.x current |
| ✅/⚠️ decision matrix ("Developer pool: Largest", "Smallest") | Unsupported ratings |
| "$80,000 … $150,000–$200,000 … above $300,000", "12–20 week pilot" | Unsourced; replaced by labelled rows from the cost page |
| "24/7 support", "fixed pilot scope", "fixed-scope engagement" | Forbidden claims |
| "platforms we evaluate on client projects", "in our projects" | Unevidenced experience claims |
| "Besu: limited native privacy (requires additional layers like Tessera)" | Tessera removed from Besu |
