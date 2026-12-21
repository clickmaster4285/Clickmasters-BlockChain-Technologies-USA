# Fact Check and Evidence

All Fabric facts were checked against the raw documentation sources (readthedocs `_sources/*.txt`, latest) on 21 Dec 2026.

| Claim in article | Source | Status |
|---|---|---|
| Policies "evaluate the collection of signatures attached to transactions and proposals and validate if the signatures fulfill the governance" | policies/policies.md | Verified |
| Defaults: Readers "ANY Readers", Writers "ANY Writers", Admins "MAJORITY Admins", LifecycleEndorsement and Endorsement "MAJORITY Endorsement" | policies/policies.md (configtx.yaml Application section) | Verified |
| Channel/Application changes need a majority of application org admins; org-specific parameters need "only an admin of the organization itself"; Channel/Orderer needs a majority of ordering org admins; Channel needs majorities of both | config_update.md, "More about these parameters" | Verified |
| Config update is "a three step operation"; pass-it-along vs send-to-all signature collection; send-to-all is "the recommended workflow for users which are developing Fabric management applications"; pull and check after submission is a best practice | config_update.md | Verified |
| Versioning "prevents config changes from being repeated or replayed (for instance, reverting to a channel config with old CRLs would represent a security risk)" | channel_update_tutorial.rst | Verified |
| Fabric CA roles: "a role of admin, peer, client, orderer, or member must be associated with the user" | membership/membership.md | Verified |
| Local vs channel MSP scope | membership/membership.md | Verified |
| ABAC: ECert "may contain one or more attribute name and value" | Fabric CA users guide | Verified |
| After revocation "the appropriate MSPs in Hyperledger Fabric must also be updated. This includes both local MSPs of the peers as well as MSPs in the appropriate channel configuration blocks" | Fabric CA users guide, Generating a CRL | Verified |
| Chaincode approval "acts as a vote"; commit needs approvals meeting LifecycleEndorsement (majority by default); sequence increments | chaincode_lifecycle.md | Verified |
| Raft quorum: "in a cluster with five nodes, three must be available" | orderer/ordering_service.md | Verified |
| BFT new in v3.0; withstands fewer than a third malicious/faulty; quote "if up to (but not including) a third of the orderer nodes are controlled by a malicious party, the system can still accept new transactions" | orderer/ordering_service.md | Verified |
| Raft: add as follower then consenter; remove by deleting endpoint and certs; "only one node" at a time; not "unless all consenters are online and healthy" | raft_configuration.md | Verified |
| Capability: "the peer will crash"; orderer does not validate capability level exists; legacy system channel must be removed before v3.x | capabilities_concept.md | Verified |
| Operations service exposes /healthz and Prometheus /metrics | operations_service.rst | Verified |
| Removal does not take back blocks already held; endorsement policies naming a removed org fail | Inference from Fabric's data model and policy evaluation | Stated as consequence, not quoted |

No case studies, statistics or performance claims are used. No consortium is named.
