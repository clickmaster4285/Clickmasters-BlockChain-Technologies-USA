# Fact Check and Evidence

Checked 22 December 2026. Fabric facts come from the release-2.5 docs unless marked "latest" (v3.x). Besu URLs redirect from besu.hyperledger.org to docs.besu-eth.org (same paths). Anything not listed here is labelled in the article as our recommendation or reasoning.

| Claim in article | Source text (short) | Source |
|---|---|---|
| HA vs DR definitions | HA "maintain its necessary level of uptime on a day-to-day basis"; DR "uncommon risks and the catastrophic outages" | [Microsoft Learn](https://learn.microsoft.com/en-us/azure/reliability/concept-business-continuity-high-availability-disaster-recovery) |
| Replication may not protect against corruption | "may not protect against disaster events such as data corruption or malicious attack" | [AWS DR options](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html) |
| Backups must be tested | "Your backup strategy must include testing your backups." | Same AWS page |
| RTO and RPO definitions | "maximum acceptable delay between the interruption of service and restoration of service"; "maximum acceptable amount of time since the last data recovery point" | [AWS BCP](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/business-continuity-plan-bcp.html) |
| NIST RTO/RPO/MTD terms | Glossary entries citing SP 800-34 Rev. 1 | [RTO](https://csrc.nist.gov/glossary/term/recovery_time_objective), [RPO](https://csrc.nist.gov/glossary/term/recovery_point_objective), [MTD](https://csrc.nist.gov/glossary/term/maximum_tolerable_downtime) |
| Production drills verify targets | "production drills are the only way to verify that your plan meets RTO and RPO targets in real conditions" | [Microsoft DR strategies](https://learn.microsoft.com/en-us/azure/well-architected/reliability/disaster-recovery) |
| SP 800-61 Rev. 3 is from April 2025 | Final 04/03/2025 | [NIST](https://csrc.nist.gov/pubs/sp/800/61/r3/final) |
| HA baseline (two peers/org, 3-node Raft, two anchor peers, no latching; avoid strict AND endorsement) | Quotes in article | [Oracle resilience](https://docs.oracle.com/en/cloud/paas/blockchain-cloud/usingoci/best-practices-resilience.html) |
| Raft quorum loss stops block processing | "quorum will be lost and the ordering service will stop processing blocks on the channel" | [Fabric Raft](https://hyperledger-fabric.readthedocs.io/en/release-2.5/raft_configuration.html) |
| Five Raft nodes tolerate two failures | "you can lose two nodes (leaving three remaining nodes)" | [Fabric ordering service (latest)](https://hyperledger-fabric.readthedocs.io/en/latest/orderer/ordering_service.html) |
| BFT orderer (v3.0) tolerance | "withstands failures of up to (and not including) a third of the nodes" | Same |
| One membership change at a time; only when all consenters healthy | "as long as only one node is added or removed at a time"; "unless all consenters are online and healthy" | [Fabric Raft](https://hyperledger-fabric.readthedocs.io/en/release-2.5/raft_configuration.html) |
| Onboarding → active | "its status should change from 'onboarding' to 'active'" | Same |
| No leader means quorum lost | "If no nodes have this set, you have lost quorum." (consensus_etcdraft_is_leader) | Same |
| Ledger backup not strictly required in a larger ordering group | Quote in article | [Fabric upgrading components](https://hyperledger-fabric.readthedocs.io/en/release-2.5/upgrading_your_components.html) |
| Default ledger paths | `/var/hyperledger/production/`, `/var/hyperledger/production/orderer` | Same |
| CouchDB backup must be older than peer backup | Quote in article | Same |
| Snapshot contents and limits; no MSPs or private data; no pre-snapshot block queries; no reset/rollback/rebuild-dbs; reconciliation after join | Quotes in article | [Fabric ledger snapshots](https://hyperledger-fabric.readthedocs.io/en/release-2.5/peer_ledger_snapshot.html) |
| `peer node rebuild-dbs` behaviour; peer must be offline for rebuild-dbs, rollback, reset, unjoin | "Drops the databases for all the channels and rebuilds them upon peer restart." | [Fabric peer node commands](https://hyperledger-fabric.readthedocs.io/en/release-2.5/commands/peernode.html) |
| Private data reconciliation from authorized peers | Reconciliation properties in core.yaml | [Fabric private data architecture](https://hyperledger-fabric.readthedocs.io/en/release-2.5/private-data-arch.html) |
| MSP identities revoked only by CRL; TLS revocation not enforced | "MSP identities never expire; they can only be revoked by adding them to the appropriate CRLs"; "no support for enforcing revocation of TLS certificates" | [Fabric MSP](https://hyperledger-fabric.readthedocs.io/en/release-2.5/msp.html) |
| Fabric CA default database SQLite; PostgreSQL/MySQL for clusters | "The default database is SQLite" | [Fabric CA user's guide](https://hyperledger-fabric-ca.readthedocs.io/en/latest/users-guide.html) |
| Application group default MAJORITY policy | "a majority of existing org admins" | [Fabric channel update tutorial](https://hyperledger-fabric.readthedocs.io/en/release-2.5/channel_update_tutorial.html) |
| `/healthz`, Prometheus and StatsD | Quote in article | [Fabric operations service](https://hyperledger-fabric.readthedocs.io/en/release-2.5/operations_service.html) |
| Besu: genesis under source control; `--data-path`; restore steps; downgrade risk; `--version-compatibility-protection` | Quotes in article | [Besu backup](https://besu.hyperledger.org/private-networks/how-to/backup) |
| Besu node key stored in the data directory `key` file by default | "a key file does not exist in the data directory… Besu generates a node private key and writes it to the key file" | [Besu node keys](https://besu.hyperledger.org/public-networks/concepts/node-keys) (fetched via curl) |
| QBFT: 4 validators for BFT; never lose more than 1/3; stall; restart all validators; node address = validator address; HSM plugin; >50% vote | Quotes in article | [Besu QBFT](https://besu.hyperledger.org/private-networks/how-to/configure/consensus/qbft) |
| Transitions only when voting impossible; rolling update; permanent in genesis | Quotes in article | [Besu validators without voting](https://besu.hyperledger.org/private-networks/how-to/configure/consensus/add-validators-without-voting) |

## Our reasoning (labelled in the article as recommendation)

- Fork risk when peers are ahead of restored ordering nodes, and the need to agree on a common height and hash before restoring consensus from backups.
- Fencing before activating restored keys. In QBFT, a duplicate key gives conflicting messages under a single vote.
- The reconciliation procedure (transaction ID and block stored with records, replay checkpoints, document hash checks).
- Separate recovery admin identities and consortium removal paths.
- The example consortium layout (5 Raft nodes split 2/2/1), the restoration priority order, and every table row not quoted above.

## Deliberately not claimed

- No recovery times, uptime figures, sync speeds or costs.
- No IBM claims: the IBM docs body did not render, and the snippet about backing up orderers and peers at the same block height was not verified.
- No client networks or case studies. The example consortium is labelled illustrative.
- No claim that QBFT slashes or penalises duplicate signers.
