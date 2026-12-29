# Permissioned Blockchain Disaster Recovery: Restoring Fabric and Besu Networks Without Losing Ledger Trust

A three-member trade finance consortium loses a cloud region on a Tuesday morning. One member's two peers, one of its two ordering nodes, its certificate authority and the PostgreSQL database behind its web application were all running there. The other two members are unaffected, and their peers keep committing blocks. The ledger is intact on four other nodes. Yet the member that lost the region cannot submit or verify a single transaction, its application database is now an hour behind the chain, and nobody is certain whether the CA's signing key was backed up anywhere outside that region.

That is what a disaster looks like on a permissioned network. The shared ledger usually survives, because other organizations hold copies of it. What fails is everything around it that is unique to one member: identities, keys, private data, state databases, off-chain records, configuration and the people who know how to put them back. This guide explains permissioned blockchain disaster recovery for enterprise networks built on Hyperledger Fabric and Hyperledger Besu: what to back up, how to rebuild nodes without forking the ledger, how to recover or revoke compromised identities, and how a consortium coordinates a recovery that no single member controls.

It is written for CTOs, infrastructure architects and consortium operators who run production networks. Where we quote Fabric, Besu, AWS, Microsoft or NIST documentation, we link it. Where we describe a design, it is our recommendation. Recovery times depend on ledger size, infrastructure and preparation; this article does not promise any. Our [blockchain disaster recovery planning](/services/blockchain-disaster-recovery-planning) service builds and tests these plans, including for public-chain products with keys, contracts and RPC providers, which this guide does not repeat.

## Why Permissioned Blockchain Recovery Is Not Ordinary Infrastructure Recovery

Most disaster recovery practice assumes one organization owns the system and its data. A restored database becomes the truth because the owner says so. A permissioned blockchain breaks that assumption in four ways.

1. **Truth is agreed, not owned.** A block is valid because the ordering service or validator set produced it and the network's policies accept it. A member cannot restore its ledger to an earlier point and declare it correct. The other members' copies, and the consensus rules, decide.
2. **Replication copies the ledger, not the member.** Other organizations hold the same blocks, but not your private keys, your certificate authority, your private data that they are not entitled to see, or your application database.
3. **Identity is part of the data.** A Fabric peer or a Besu validator is a cryptographic identity recorded in channel configuration or the validator set. Replacing a server is easy; replacing the identity it signed with is a governed change that other members may have to approve.
4. **Some failures are unsafe to automate.** Restarting a node from a backup while the original is still running can put two processes on the network with the same identity. Fast failover that is safe for a web server can be harmful for a validator or an ordering node.

Microsoft's reliability guidance separates the terms this way: high availability is "the state in which a specific workload can maintain its necessary level of uptime on a day-to-day basis," while disaster recovery "is about planning how to deal with uncommon risks and the catastrophic outages that can result" ([Microsoft Learn](https://learn.microsoft.com/en-us/azure/reliability/concept-business-continuity-high-availability-disaster-recovery)). AWS adds a warning that matters for ledgers: continuous replication "may not protect against disaster events such as data corruption or malicious attack" ([AWS](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html)). A blockchain replicates committed transactions perfectly, including an unauthorized one signed with a stolen administrator key.

## Failure Scenarios a Recovery Plan Must Cover

List failures by what they take away, not by what caused them. A ransomware attack, a deleted Kubernetes namespace and a regional outage can all end with the same missing component, and the recovery is the same.

| Failure | What is lost | Shared ledger affected? | First question |
|---|---|---|---|
| One peer or non-validating node fails | Endorsement or query capacity | No | Do the remaining nodes still satisfy endorsement policies? |
| Ordering nodes or validators fail | Ability to produce new blocks | Network-wide if consensus is lost | Is a Raft majority, or more than two-thirds of BFT or QBFT validators, still running? |
| Cloud region or data center fails | Everything one member ran there | Only if that site held consensus | Which components had no copy outside the region? |
| State database or off-chain store lost or corrupted | Queryable state, application records | No (rebuildable or reconcilable) | Can it be rebuilt from blocks, or must it be restored and reconciled? |
| Network partition | Contact between members | Possibly stalls consensus | Which side still holds a consensus majority? |
| Credentials, certificates or keys compromised | Trust in a node or administrator identity | Possibly, through unauthorized transactions | What could that identity sign, and when was it last trusted? |
| Smart contract or configuration deployment error | Correct business logic or policy | Yes, committed transactions persist | Can a corrected version be approved and committed under the channel's rules? |
| A consortium member fails or leaves | That member's nodes, endorsements and data | Depends on policies | Do endorsement and governance policies still work without them? |

The last column is the useful one. Most incidents on a permissioned network become recoverable once someone confirms that consensus is intact, and most of the bad ones start when it is not checked.

## High Availability Versus Disaster Recovery on a Permissioned Network

High availability keeps the network working through routine failures without anyone doing anything. Disaster recovery restores service after a failure that high availability could not absorb, or that it copied. Both are needed, and they are designed differently.

| | High availability | Disaster recovery |
|---|---|---|
| Purpose | Keep transactions flowing through component failures | Restore service and trusted state after a major loss |
| Failures addressed | Single node, disk, zone or host failure | Region loss, data corruption, destroyed environments, compromised identities, deployment errors |
| Infrastructure | Several peers per organization, an ordering service or validator set sized for tolerated failures, nodes spread across zones, clients that are not pinned to one node | Off-site backups of unique data, reproducible infrastructure, a second region or standby site, documented and tested runbooks |
| Recovery characteristics | Automatic, usually without data loss for committed blocks | Planned and partly manual, with defined recovery targets and verification before reopening |
| Cost and complexity | Ongoing cost of extra nodes in every member's environment | Cost of standby capacity, backup storage and regular drills; complexity in coordination |
| Limitations | Replicates corruption and unauthorized transactions; cannot replace lost keys or a destroyed CA | Slower; needs people, approvals and practice; untested plans often fail |

Oracle's resilience guidance for its Fabric-based platform is a useful high-availability baseline: "Deploy at least two peers per organization," "Use the default three-node Raft ordering service," "configure at least two anchor peers per organization," and "Configure client applications to never latch to specific peers" ([Oracle](https://docs.oracle.com/en/cloud/paas/blockchain-cloud/usingoci/best-practices-resilience.html)). It also warns against strict endorsement policies that require every organization unless each has redundant peers, because one member's outage then blocks every transaction.

## Disaster Recovery Architecture for a Consortium Network

The example below is illustrative, not a client network. Three organizations run a Fabric 2.5 channel. Each runs two peers in two availability zones of its own cloud account, a Fabric CA backed by PostgreSQL, CouchDB state databases and an application that writes to its own database. The Raft ordering service has five nodes: two at Org A, two at Org B and one at Org C.

### Spread consensus so no single member or site holds the majority

Fabric's documentation is direct about the Raft limit: if active nodes fall "below a majority of the nodes in the cluster, quorum will be lost and the ordering service will stop processing blocks on the channel" ([Fabric Raft configuration](https://hyperledger-fabric.readthedocs.io/en/release-2.5/raft_configuration.html)). With five nodes, "you can lose two nodes (leaving three remaining nodes)" ([Fabric ordering service](https://hyperledger-fabric.readthedocs.io/en/latest/orderer/ordering_service.html)). In the example, Org A losing its region removes one or two ordering nodes, and three remain. If Org A had run three of the five, one member's outage would stop the whole channel.

Byzantine fault-tolerant consensus has a stricter bound. Fabric's BFT ordering service, new in v3.0, "withstands failures of up to (and not including) a third of the nodes" ([Fabric ordering service](https://hyperledger-fabric.readthedocs.io/en/latest/orderer/ordering_service.html)). Besu's QBFT "requires four validators to be Byzantine fault tolerant," and its documentation advises: "Configure your network to ensure you never lose more than 1/3 of your validators" ([Besu QBFT](https://besu.hyperledger.org/private-networks/how-to/configure/consensus/qbft)). Place validators so that no single organization, cloud provider or region holds a third of them if you can.

### Map every dependency, not just the nodes

A transaction in the example depends on more than peers and orderers: client certificates issued by the member's CA, a connection profile that lists endpoints, the chaincode package installed on endorsing peers, DNS records, TLS certificates, secrets in a vault, and the application database that records what the user did. Draw that dependency map before the outage, and mark each item with where its only authoritative copy lives. Anything that exists in one region only is a recovery gap.

### Infrastructure as code and reproducible deployment

Rebuilding a node by hand during an outage is slow and error-prone. Keep node definitions, Kubernetes manifests or Helm values, network policies, monitoring configuration and version pins in source control, and deploy them through the same pipeline in normal operation. Besu's documentation makes the same point about the genesis file: "We recommend storing the genesis file under source control" ([Besu backup and restore](https://besu.hyperledger.org/private-networks/how-to/backup)). Do not keep private keys in that repository. Infrastructure code should reference keys in an HSM or secrets manager, never contain them.

### Orchestrate recovery, but gate the dangerous steps

Automate what is safe to repeat: provisioning hosts, deploying containers, restoring databases into empty volumes, rejoining channels and running health checks. Put a human approval in front of anything that changes identity or consensus: activating a node that will sign with a restored key, changing the consenter set, voting a validator in or out, or submitting a channel configuration update. Those steps are the ones that create forks, duplicate signers or governance disputes when they run at the wrong moment.

## What to Back Up: Ledger, Identities and Everything Else

The ledger is the item you are least likely to lose, because other members hold it. Fabric's upgrade guide says that "it is not strictly required to backup the ledger data of a peer or an ordering node (assuming the node is part of a larger group of nodes in an ordering service)" ([Fabric upgrading components](https://hyperledger-fabric.readthedocs.io/en/release-2.5/upgrading_your_components.html)). A backup of the ledger still shortens recovery for a large chain, but the items below are the ones that cannot be fetched from anyone else.

| Item | Where it lives | Can another member supply it? | Backup approach |
|---|---|---|---|
| Blocks (peer and orderer ledgers) | `/var/hyperledger/production/` for peers and `/var/hyperledger/production/orderer` for ordering nodes; Besu `--data-path` | Yes, through block replication or sync | Optional; volume backups or snapshots to speed rebuilds |
| World state (CouchDB or LevelDB) | Peer state database | Rebuildable from blocks | Optional; if backed up separately, keep the CouchDB backup older than the peer backup |
| Private data | Peer private data store | Only from other members of the same collection | Back up if your organization is the only member holding it |
| Node and admin keys, MSP and TLS material | Node filesystem, HSM or secrets manager | No | Encrypted, access-controlled, stored off-site; HSM-backed where possible |
| Certificate authority keys and database | Fabric CA server and its SQLite, PostgreSQL or MySQL database | No | Database backups plus protected CA key material |
| Channel configuration and chaincode definitions | On the ledger | Yes (readable from any channel member) | Export after every change for audit and comparison |
| Chaincode packages and container images | Your build system and registry | Sometimes | Keep the exact package and image digest for every deployed version |
| Besu genesis file, node key and permissioning files | Source control, data directory, configuration | Genesis yes; key no | Genesis in source control; key kept separately and protected |
| Application databases and off-chain documents | Your own systems | No | Normal database backups, plus the ledger references needed for reconciliation |
| Runbooks, contacts and approvals | Documents and tools | No | Stored where they remain reachable when your primary site is down |

Two details cause trouble in practice. Fabric's guide says that "if you backup peer ledger data and CouchDB data separately, ensure that the CouchDB backup is always older than the peer backup" ([Fabric upgrading components](https://hyperledger-fabric.readthedocs.io/en/release-2.5/upgrading_your_components.html)), so the peer can replay blocks forward into state. And Besu keeps the node key in its data directory by default, so a plain data-directory backup carries a validator identity. Treat that backup as key material, or exclude the key and protect it separately.

## Ledger Snapshots Are Not Backups

Fabric's ledger snapshots let a new peer join a channel without replaying every block. The documentation describes their contents as "the public state, hashes of private state, transaction IDs, and the collection config history," and states the limits plainly: private data and "peer configuration information, such as MSPs, are not included in a snapshot," and a peer that joins from one cannot query "blocks (or transactions within blocks) that were committed before the ledger height of the snapshot" ([Fabric ledger snapshots](https://hyperledger-fabric.readthedocs.io/en/release-2.5/peer_ledger_snapshot.html)). A peer that joined from a snapshot also cannot use `reset`, `rollback` or `rebuild-dbs`. Keep at least one peer per organization with full block history, and use snapshots to add capacity quickly, not as the backup of record.

## Recovering Nodes Without Forking the Ledger

### Choosing a recovery approach

| Approach | How it works | Use when | Trade-offs |
|---|---|---|---|
| Node replacement and synchronization | Deploy a new node with the member's identity, join the channel or network, and let it fetch blocks from the ordering service or peers | One or a few nodes are lost and consensus is intact | Simplest and safest; sync time grows with ledger size; snapshots shorten it at the cost of history |
| Restore from backup | Restore node volumes, then let the node catch up from the network | Ledger is large, or a database must be recovered to a known point | Faster for big ledgers; backups carry keys and must be protected; must never run alongside the original node |
| Multi-region failover | A prepared standby site takes over the member's nodes and applications | A region or data center is lost | Fastest for one member; standby capacity costs money; the old site must be fenced before standby nodes sign |
| Full network recovery | Members restore ordering nodes or validators from consistent backups and restart consensus together | Consensus is lost across the network, or a majority of nodes is destroyed | Highest risk; requires agreement on the restore point across organizations; last resort |

### Rebuilding a Fabric peer

A lost peer is the most common case and the least dangerous. Deploy the replacement with the organization's MSP and TLS material (re-enrolled certificates are usually cleaner than restored ones, see the identity section), join it to each channel, install the chaincode packages the organization uses, and let it pull blocks. Private data reconciliation then fetches collection data from other authorized peers, and Fabric notes this "will begin after the peer joins the channel, and may take some time" ([Fabric ledger snapshots](https://hyperledger-fabric.readthedocs.io/en/release-2.5/peer_ledger_snapshot.html)). The chaincode definition already lives on the channel; only the package has to be installed again, so keep the exact package for every deployed version.

If the peer's state database is corrupted but its blocks are sound, `peer node rebuild-dbs` "drops the databases for all the channels and rebuilds them upon peer restart." The peer must be offline when it runs, as it must be for `rollback`, `reset` and `unjoin` ([Fabric peer node commands](https://hyperledger-fabric.readthedocs.io/en/release-2.5/commands/peernode.html)).

### Recovering an ordering node

If quorum is intact, a lost ordering node is recovered by restoring or redeploying it and letting it replicate blocks from the other consenters. When an added node "finishes replicating the blocks, its status should change from 'onboarding' to 'active'" ([Fabric Raft configuration](https://hyperledger-fabric.readthedocs.io/en/release-2.5/raft_configuration.html)). If the node is gone for good, remove it from the consenter set and add a replacement, one change at a time: Fabric supports membership changes "as long as only one node is added or removed at a time," and says you should never add, remove or rotate a consenter "unless all consenters are online and healthy" ([Fabric Raft configuration](https://hyperledger-fabric.readthedocs.io/en/release-2.5/raft_configuration.html)). In practice, that means recovering quorum first and changing membership second.

## Consensus Loss and Duplicate Identities

### When quorum is lost

If too many ordering nodes or validators are down, no new blocks are produced, and that is a network-wide incident. Bring back the original nodes if at all possible, because they already hold their identities and their place in the consenter set or validator set. Besu's documentation notes that when more than a third of validators stop, "the network stops creating new blocks and stalls," and that "the quickest method to resume block production is to restart all validators" ([Besu QBFT](https://besu.hyperledger.org/private-networks/how-to/configure/consensus/qbft)).

Restoring consensus nodes from backups is the last resort, and it has to be coordinated. If peers committed blocks that none of the restored ordering nodes hold, the ordering service can produce a different block at the same height, and the network then has two histories. Before restarting from backups, members should agree on the highest block every party has, compare block hashes at that height, and restore only to a point that all honest copies share. For Besu networks that cannot vote because validators are offline, the documentation describes a transition mechanism: "Use transitions only when voting isn't possible," it "requires coordinating a rolling update of all the nodes," and it leaves "the validator overrides permanently in your genesis configuration" ([Besu validators without voting](https://besu.hyperledger.org/private-networks/how-to/configure/consensus/add-validators-without-voting)).

### Never run two copies of one identity

A standby node restored from a backup holds the same keys as the original. If both run, the network sees one identity behaving twice. For a Besu validator, whose "node addresses are validator addresses" ([Besu QBFT](https://besu.hyperledger.org/private-networks/how-to/configure/consensus/qbft)), two processes can send conflicting consensus messages under one vote. Before a standby node starts, fence the original: confirm it is powered off, its volumes detached or its network access removed. If you cannot confirm that, treat the original as possibly running and wait, or recover with a new identity through a governed change instead. On public Ethereum the same mistake can also cost stake; [moving an Ethereum validator without double signing](/blogs/ethereum-validator-disaster-recovery) covers that case.

## Ledger Integrity and Off-Chain Data Recovery

### Verify the ledger before reopening

A recovered node is ready when its ledger matches the network, not when its process starts. Compare block height and the hash of the latest block with at least one other member's node, for every channel. On Fabric, compare channel configuration blocks as well, because a node restored from an old backup may hold an outdated view of policies or membership until it catches up. On Besu, compare the latest block hash and the validator list returned by `qbft_getValidatorsByBlockNumber`.

### Reconcile on-chain and off-chain records

Application databases are where most permissioned-network recovery actually goes wrong. If the application database is restored to an earlier point than the ledger, the chain holds transactions the application no longer knows about. If it is restored to a later point, the application may show records whose transactions were never committed.

Design for reconciliation before the incident:

1. Store the ledger transaction ID and block number with every application record that results from a transaction.
2. Keep a checkpoint of the last block the application processed, so events can be replayed from that block after a restore.
3. After recovery, list application records with no committed transaction (mark them failed or resubmit through the normal workflow, never by writing directly to state) and committed transactions with no application record (rebuild those records from the ledger events).
4. For off-chain documents referenced by a hash on the ledger, recompute the hash of each restored document and compare it with the on-chain value. A mismatch means the restored document is not the one the network agreed on.

### Avoiding unauthorized restoration

A restore can itself be an attack. Someone with access to backups could restore an altered state database, an old chaincode package or a revoked certificate. Sign or hash backup sets, restrict who can start a restore, log every restore, and confirm after recovery that each node's installed chaincode package IDs and channel configuration match what the channel says they should be.

## Identity, Key and Certificate Recovery

Keys on a permissioned network are not passwords. Each one is bound to an identity that the network has been told to trust for specific actions: endorsing, ordering, validating, or administering a channel. You cannot simply generate a new key and carry on. The new key has no standing until the network's configuration recognizes it, and the old one keeps its standing until the network revokes it.

### Fabric identities, CAs and revocation

A Fabric organization's identities chain to the root and intermediate CAs listed in its MSP definition in each channel's configuration. If a node's certificate is lost but not compromised, re-enrolling the node with the organization's CA gives it a new certificate that the channel already trusts. If the CA itself is lost, its database and signing key are the only way to keep issuing certificates under the same root. The Fabric CA guide notes that "the default database is SQLite," and supports PostgreSQL and MySQL for clustered deployments ([Fabric CA user's guide](https://hyperledger-fabric-ca.readthedocs.io/en/latest/users-guide.html)). Back up both, and keep the CA root key offline where possible, issuing day-to-day certificates from an intermediate CA.

Revocation is where Fabric differs most from ordinary systems. The MSP documentation states that "MSP identities never expire; they can only be revoked by adding them to the appropriate CRLs," and that "there is currently no support for enforcing revocation of TLS certificates" ([Fabric MSP](https://hyperledger-fabric.readthedocs.io/en/release-2.5/msp.html)). Revoking a compromised signing identity therefore means generating a CRL with the CA and then updating the organization's MSP definition in every channel configuration. A compromised ordering node's TLS certificate cannot be blocked by a CRL, so the node has to be removed from the consenter set, or its certificate rotated through a channel configuration update.

### Besu validator and node keys

A Besu validator's key is its address in the validator set. If the key is lost, the validator cannot sign; if it is stolen, someone else can. In both cases the recovery is the same: existing validators vote to remove the old address and add a new one with `qbft_proposeValidatorVote`, which takes effect "when more than 50% of the existing validators have published a matching proposal" ([Besu QBFT](https://besu.hyperledger.org/private-networks/how-to/configure/consensus/qbft)). Keeping validator keys in an HSM through a security module plugin, as Besu supports, reduces the chance of theft and avoids keys being carried around in data-directory backups.

## Compromised Administrators and Recovery Privileges

### Compromised administrator accounts

An administrator identity can sign channel configuration updates, approve chaincode definitions or, on Besu, vote on validators. If one is compromised, assume everything it could sign may have been signed. Review the configuration and chaincode lifecycle transactions it submitted since it was last known to be safe, and revoke it before anything else.

The hard case is an organization whose only admin identities are compromised. It cannot safely sign its own MSP update, because the attacker can sign too. Plan for this in governance: keep recovery admin identities that are never used for daily operations, store them offline under separate control, and agree in the consortium's rules how other members can remove or replace a member's definition. Fabric's default channel policy for the Application group is "MAJORITY," meaning "a majority of existing org admins" must sign changes ([Fabric channel update tutorial](https://hyperledger-fabric.readthedocs.io/en/release-2.5/channel_update_tutorial.html)), which gives the consortium that path. Our guide to [Hyperledger Fabric governance](/blogs/permissioned-blockchain-governance-hyperledger-fabric) covers how those policies are designed.

### Separate operational and recovery privileges

The people and systems that run nodes every day should not be the ones that can restore keys, issue CA certificates or sign membership changes. Split those roles, require two people for recovery actions, and log them. A [security review of the network's design](/services/blockchain-advisory-security) is the right time to check that split, because it is very hard to add during an incident.

## Business Continuity Planning: Targets, Priorities and Ownership

### Recovery targets for each component

AWS defines the recovery time objective as "the maximum acceptable delay between the interruption of service and restoration of service" and the recovery point objective as "the maximum acceptable amount of time since the last data recovery point" ([AWS business continuity](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/business-continuity-plan-bcp.html)). NIST's contingency planning guide uses the same terms alongside maximum tolerable downtime ([NIST glossary: RTO](https://csrc.nist.gov/glossary/term/recovery_time_objective), [RPO](https://csrc.nist.gov/glossary/term/recovery_point_objective), [MTD](https://csrc.nist.gov/glossary/term/maximum_tolerable_downtime)). On a permissioned network they apply per component, and two more measures matter.

| Metric | What it means on a permissioned network | Example of how to set it |
|---|---|---|
| Recovery time objective (RTO) | How long a member, or the whole network, can be unable to submit or verify transactions | Set from the business process: a payment settlement network may tolerate far less downtime than a document registry |
| Recovery point objective (RPO) | How much data can be lost. For committed blocks it is effectively zero while another member holds them; for private data, application databases and CA records it is the backup interval | Set separately for off-chain databases, private data held only by you, and CA databases |
| Recovery validation time | The time needed to prove the recovered system is correct before reopening: heights, hashes, configuration and reconciliation | Measure it in drills; it is often longer than the restore itself |
| Service restoration priority | The order in which components come back | Example: consensus, then identity services, then endorsing peers, then applications, then reporting |
| Ledger integrity verification | Evidence that the recovered ledger matches the network and the off-chain data matches the ledger | Block hash comparison with another member, configuration comparison, reconciliation report |

These are examples of how to set targets, not recommended values. Set each one from a business impact analysis of the process the network supports.

### Participant responsibilities in a consortium

A consortium recovery plan has two layers. Each member owns the recovery of its own nodes, keys, CA and applications. The consortium owns everything that needs more than one member: changes to the consenter or validator set, channel configuration updates, restoring consensus from backups, and the decision to reopen the network after a shared incident. Write down which member coordinates a network-wide incident, how they are reached, how quickly members must respond to signature requests, and what happens if a member does not respond. Our article on [consortium governance for banks](/blogs/blockchain-consortium-governance-for-banks) covers the agreements behind these roles.

### Communication, escalation and runbooks

Runbooks should be written for the failure, not the component: "Org A lost its region" rather than "restart peer." Each one names the decision maker, the checks to run before each step, the approvals required, the commands or pipeline jobs to use, and the verification that ends it. Keep contact lists and runbooks outside the infrastructure they describe. Incident handling itself, from detection to post-incident review, belongs to the team that runs the network day to day; NIST's [SP 800-61 Rev. 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final) (April 2025) is a good reference for that process.

## Testing and Validating the Recovery Plan

AWS's guidance is blunt: "Your backup strategy must include testing your backups" ([AWS](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html)). Microsoft adds that "production drills are the only way to verify that your plan meets RTO and RPO targets in real conditions" ([Microsoft Learn](https://learn.microsoft.com/en-us/azure/well-architected/reliability/disaster-recovery)). Production drills on a shared network need the other members' agreement. Most exercises can run on a staging network built from the same infrastructure code.

| Exercise | What it proves | Passes when |
|---|---|---|
| Backup restoration test | Backups are complete and usable | A node restored into an empty environment joins, catches up and matches the network's latest block hash |
| Node replacement | Identities, packages and pipelines can rebuild a node | A new peer endorses and a new ordering node becomes active, with no manual fixes |
| Regional outage simulation | One member can lose a region without stopping the network | Consensus continues, endorsement policies are still satisfied, and the member recovers from its second region |
| Failover test | Fencing and standby activation are safe | The original node is confirmed stopped before the standby signs; no duplicate identity appears |
| Ledger consistency verification | Recovered nodes and databases agree with the network | Heights, hashes and configuration match; the reconciliation report is clean or every difference is explained |
| Credential compromise exercise | Revocation and replacement work under governance | A test admin identity is revoked, a CRL is distributed through a channel update, and the identity can no longer sign |
| Consortium tabletop | Members can make shared decisions quickly | Signature requests for a consenter or validator change are collected within the agreed time |
| Post-incident review | Lessons reach the plan | Runbooks, targets and infrastructure code are updated, with owners and dates |

Record the time each step takes. Those measurements, not estimates, are what your recovery targets should be checked against.

## Operations After Recovery

### Monitoring and health checks

Fabric's operations service provides a `/healthz` endpoint for peers and ordering nodes and exposes metrics through Prometheus or StatsD ([Fabric operations service](https://hyperledger-fabric.readthedocs.io/en/release-2.5/operations_service.html)). After a recovery, watch block height against other members, endorsement failures, Raft leadership (Fabric's Raft documentation notes that if no node reports itself as leader, "you have lost quorum"), private data reconciliation progress, certificate expiry dates and transaction latency. On Besu, watch block production, peer count, the validator list and round changes, which signal validators failing to agree.

### Security reassessment and drift detection

After any incident involving credentials or unknown causes, reassess before declaring recovery complete. Confirm that revoked identities are in CRLs on every channel, that no unexpected configuration or chaincode lifecycle transactions were committed, and that recovered hosts were built from clean images. Compare every node's running configuration and versions against infrastructure code to catch drift introduced during the emergency. Besu warns that "accidentally using an earlier version of Besu might risk corrupting your database," and offers a `--version-compatibility-protection` option for that reason ([Besu backup and restore](https://besu.hyperledger.org/private-networks/how-to/backup)); version pins in code prevent the same mistake on every platform.

### Continuous resilience improvement

Recovery plans age with every upgrade, new member and new channel. Review the dependency map and backup inventory whenever the network changes, and repeat the most important drills on a schedule. The ongoing work of monitoring, patching, upgrades and incident handling sits with [post-launch support for the network](/services/blockchain-post-launch-support); the recovery plan should be updated as part of that work, not separately from it.

## Common Mistakes in Permissioned Network Recovery

- **Treating replication as backup.** Other members hold the blocks, not your keys, CA, private data or application database.
- **Backing up live nodes inconsistently.** Copying a running peer's ledger and state database at different moments, or restoring CouchDB newer than the ledger, produces state that does not match the blocks.
- **Restoring keys onto a second host while the first may be running.** Fence first, then activate.
- **Changing consensus membership during instability.** Recover quorum first, then add or remove one consenter or validator at a time.
- **Using snapshots as the only copy.** Snapshot-joined peers lack history and private data, and cannot run rebuild or rollback commands.
- **Leaving recovery to the member with the outage.** Membership changes and network-wide restores need the consortium's signatures, so the process must be agreed in advance.
- **Skipping reconciliation.** A node that is back in sync while the application database is an hour behind is not recovered.

## Frequently Asked Questions

### What is permissioned blockchain disaster recovery?

It is the plan and the tested procedures for restoring an enterprise network, such as a Hyperledger Fabric or Besu network, after a major failure: lost nodes or regions, corrupted databases, compromised identities or deployment errors. It covers each member's unique data and identities, the consortium's shared decisions, and verification that the recovered ledger and off-chain records are consistent.

### If every member has a copy of the ledger, why do we need backups?

Because the ledger is only part of what you run. Your private keys, certificate authority, private data collections that only you hold, state databases and application records exist only in your environment. Replication also copies mistakes and unauthorized transactions, so it does not protect against corruption or compromised administrators.

### How do you recover a failed Hyperledger Fabric peer?

Deploy a replacement with the organization's identity, join it to the channels, install the chaincode packages and let it pull blocks from the ordering service. Private data is then reconciled from other authorized peers. If only the state database is damaged, `peer node rebuild-dbs` rebuilds it from the blocks while the peer is offline.

### What happens if a Raft ordering service loses quorum?

The ordering service stops producing blocks on the affected channel until a majority of consenters is running again. Restart the original ordering nodes if possible. Do not add or remove consenters until all are online and healthy, and restore from backups only as a coordinated last resort agreed by the members.

### Can we regenerate a lost private key for a node or validator?

You can generate a new key, but the network will not trust it until its configuration is changed. On Fabric, the node is re-enrolled with the organization's CA, which works if the CA survives. On Besu, the new validator address has to be voted in by existing validators and the old one voted out. If the old key may have been stolen, revoke it first.

### What RTO and RPO should a blockchain network have?

There is no standard value. Set them per component from a business impact analysis. Committed blocks usually have an effective RPO of zero while other members hold them, but application databases, private data and CA records depend on your backup interval. Include the time needed to verify the recovered state in your RTO, and measure it in drills.

### How often should a consortium test its recovery plan?

Test after every significant change to the network, such as new members, new channels or platform upgrades, and on a regular schedule agreed by the members. Restore and node-replacement tests can run on a staging network; tabletop exercises for shared decisions should include every member.

## Where ClickMasters Fits

We design and test recovery plans for permissioned and public blockchain systems: dependency maps, backup inventories, identity and key recovery procedures, consortium runbooks and drill programs. Our [disaster recovery planning service](/services/blockchain-disaster-recovery-planning) builds the plan; the advisory and security group reviews the architecture, key management and governance it depends on; and [ongoing maintenance and support](/services/blockchain-post-launch-support) keeps it current after launch. We also work on networks another team built, starting with an inventory of what exists and where its only copies live.

## Related Guides and Services

- [Blockchain disaster recovery planning](/services/blockchain-disaster-recovery-planning) for recovery targets, signer and key recovery, and drills across permissioned and public chains.
- [Blockchain advisory and security services](/services/blockchain-advisory-security) for architecture reviews, key management and incident response planning.
- [Blockchain maintenance and support](/services/blockchain-post-launch-support) for monitoring, upgrades and incident handling after launch.
- [Hyperledger Fabric network setup](/services/hyperledger-fabric-network-setup) for building the network that this plan protects.
- [Hyperledger Fabric endorsement policy design](/blogs/hyperledger-fabric-endorsement-policy-design) for policies that keep working when a member is offline.
- [Ethereum validator disaster recovery](/blogs/ethereum-validator-disaster-recovery) for public-chain validator failover and slashing protection.
- [How to set up blockchain monitoring](/howto/how-to-set-up-blockchain-monitoring) for the alerts that detect failures early.

## Plan Your Network's Recovery With Us

If your network has never been restored from scratch, you do not yet know whether it can be. We can map its dependencies, find the components that exist in only one place, and run a recovery drill with your consortium members on a staging network. [Talk to us about a recovery plan](/contact).

## Sources

- Hyperledger Fabric: [Raft configuration](https://hyperledger-fabric.readthedocs.io/en/release-2.5/raft_configuration.html), [ordering service](https://hyperledger-fabric.readthedocs.io/en/latest/orderer/ordering_service.html), [ledger snapshots](https://hyperledger-fabric.readthedocs.io/en/release-2.5/peer_ledger_snapshot.html), [peer node commands](https://hyperledger-fabric.readthedocs.io/en/release-2.5/commands/peernode.html), [upgrading components](https://hyperledger-fabric.readthedocs.io/en/release-2.5/upgrading_your_components.html), [private data](https://hyperledger-fabric.readthedocs.io/en/release-2.5/private-data-arch.html), [MSP](https://hyperledger-fabric.readthedocs.io/en/release-2.5/msp.html), [operations service](https://hyperledger-fabric.readthedocs.io/en/release-2.5/operations_service.html), [channel update tutorial](https://hyperledger-fabric.readthedocs.io/en/release-2.5/channel_update_tutorial.html), [Fabric CA user's guide](https://hyperledger-fabric-ca.readthedocs.io/en/latest/users-guide.html)
- Hyperledger Besu: [backup and restore](https://besu.hyperledger.org/private-networks/how-to/backup), [QBFT](https://besu.hyperledger.org/private-networks/how-to/configure/consensus/qbft), [validators without voting](https://besu.hyperledger.org/private-networks/how-to/configure/consensus/add-validators-without-voting)
- Oracle: [Best practices for resilience](https://docs.oracle.com/en/cloud/paas/blockchain-cloud/usingoci/best-practices-resilience.html)
- AWS: [Disaster recovery options in the cloud](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html), [Business continuity plan](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/business-continuity-plan-bcp.html)
- Microsoft: [Business continuity, high availability and disaster recovery](https://learn.microsoft.com/en-us/azure/reliability/concept-business-continuity-high-availability-disaster-recovery), [Disaster recovery strategies](https://learn.microsoft.com/en-us/azure/well-architected/reliability/disaster-recovery)
- NIST: [SP 800-34 Rev. 1](https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final), [SP 800-61 Rev. 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final)
