# 03 — Keyword Research

No keyword-volume tool was connected (Ubersuggest needs re-authorisation), so clusters come from SERP patterns, question-style queries, the legacy title, inbound anchors on our own pages ("blockchain disaster recovery planning", "disaster recovery planning") and the ownership in file 05. Volumes are relative, not measured.

| Keyword | Intent | Role | Placement |
|---|---|---|---|
| blockchain disaster recovery planning | Commercial | **Primary** | Title, H1, first sentence, meta, FAQ 1, OG, hero image |
| blockchain disaster recovery | Commercial / informational | Secondary | H2 "What Blockchain Disaster Recovery Covers", FAQ 2 |
| RTO and RPO for blockchain / recovery targets | Informational | Secondary | H2 "Recovery Targets: RTO and RPO for Each Component", diagram, FAQ 3 |
| multisig signer recovery / lost multisig key | Informational | Secondary | H2 "Key and Signer Recovery", diagram, FAQ 4 |
| MPC / HSM key backup and recovery | Informational | Supporting | Signer table, FAQ 5 |
| smart contract pause runbook / emergency pause | Informational | Supporting | H2 "Contract Pause and Upgrade Runbooks", code, FAQ 6 |
| RPC failover / node provider outage | Informational | Supporting | H2 "Nodes, RPC Providers and Failover" |
| chain halt / finality loss / reorg response | Informational | Supporting | H2 "When the Chain Itself Stops", diagram, FAQ 7 |
| blockchain tabletop exercise / DR drill | Informational | Supporting | H2 "Testing the Plan", FAQ 8 |
| blockchain business continuity plan / BCDR for crypto | Commercial | Long tail | Standards table (23 NYCRR 200.17), FAQ 8 |
| Hyperledger Fabric disaster recovery | Informational | Long tail | Fabric paragraph in the nodes H2 |
| disaster recovery vs incident response | Informational | Long tail | FAQ 9 (routes incident response to the support page) |

## Questions answered on the page

What is blockchain disaster recovery planning? · If the blockchain is replicated, why do we need DR? · What RTO and RPO should a blockchain system have? · What happens if a multisig signer loses their key? · How do we back up MPC or HSM keys? · Should every contract have a pause? · What should we do if the chain halts or loses finality? · How often should we test? · Is DR the same as incident response? · Can you plan for a system another team built?

## Must NOT target (owned elsewhere)

| Keyword | Owner |
|---|---|
| blockchain maintenance and support; post-launch support; smart contract monitoring; smart contract incident response | `/services/blockchain-post-launch-support` |
| blockchain advisory and security services | `/services/blockchain-advisory-security` (pillar) |
| crypto wallet key management | `/process/crypto-wallet-key-management` |
| multisig vs MPC / hardware wallet | `/comparison/multisig-vs-hardware-vs-mpc-wallet` |
| blockchain monitoring setup / alerting | `/howto/how-to-set-up-blockchain-monitoring` |
| DeFi protocol security | `/process/defi-protocol-security` |
| cross-chain bridge architecture / bridge security | `/process/cross-chain-bridge-architecture` |
| upgradeable vs immutable smart contracts; smart contract upgrade patterns | `/comparison/upgradeable-vs-immutable-smart-contracts` (and legacy `/services/smart-contract-upgrade-patterns`) |
| social recovery wallet (end-user wallet recovery) | legacy `/services/social-recovery-wallet` |
| Hyperledger Fabric setup | `/howto/how-to-set-up-hyperledger-fabric` |
| blockchain development cost / ongoing costs | `/cost/blockchain-development-cost` (linked, figures copied as starting points) |

The title and H1 lead with "blockchain disaster recovery planning"; "incident response" appears only to route readers to the support page.
