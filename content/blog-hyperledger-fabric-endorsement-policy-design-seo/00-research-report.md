# Research report: Hyperledger Fabric endorsement policy design

Blog: `/blogs/hyperledger-fabric-endorsement-policy-design` (18 Dec 2026)
Supports: `/services/hyperledger-fabric-network-setup` (primary), `/services/smart-contract-development`, `/services/enterprise-blockchain-governance`.
The brief gave `/service/...` URLs. They 301 to `/services/...` since 17 Dec, so every link uses `/services/`.

## 1. Keyword research

No keyword tool was available. Ubersuggest needs claude.ai connector authorization, and there was no GSC export for this topic. **Search volume, difficulty and CPC: not available.** Nothing below is an invented metric; the choices come from SERP evidence.

| Role | Keyword | Evidence |
|---|---|---|
| **Primary** | Hyperledger Fabric endorsement policy | Exact-match SERP is official docs (several versions), Oracle/AWS vendor docs, books, papers. The docs page title is "Endorsement policies"; queries use singular and plural |
| Secondary | Hyperledger Fabric endorsement policies | Plural variant; the H1 uses it |
| Secondary | chaincode endorsement policy | Docs and lifecycle pages; the H2 and table use "chaincode-level" |
| Secondary | collection-level endorsement policy | Ranks docs + AWS/Oracle; covered in H3 and comparison table |
| Secondary | key-level / state-based endorsement | Ranks docs, gitbook tutorial, sample repos; H3 |
| Secondary | Hyperledger Fabric transaction validation / transaction flow | txflow docs; H2 "How … Transaction Endorsement Works" |
| Secondary | Hyperledger Fabric chaincode lifecycle | approveformyorg / LifecycleEndorsement section |
| Secondary | Hyperledger Fabric multi-organization network | H1 + scenarios |
| Long-tail (FAQ + H2s) | how do endorsement policies work in Hyperledger Fabric; how to configure endorsement policies; difference between chaincode and collection-level endorsement; how do multiple organizations approve transactions; ENDORSEMENT_POLICY_FAILURE | Each answered in a heading or FAQ |

**Search intent:** informational and technical: architects and developers learning or debugging. Commercial investigation is secondary (teams planning a consortium network who need design help), so the CTA is a design review of the approval matrix.

**Semantic entities used:** endorsing peer, proposal response, read-write set, world state, ordering service, validation, MVCC, MSP, Node OUs, peer/member/client/admin roles, signature policy, ImplicitMeta, `MAJORITY Endorsement`, LifecycleEndorsement, chaincode definition, sequence, private data collection, distribution policy, transient data, `blockToLive`, `PurgePrivateData`, state-based endorsement, `SetStateValidationParameter`, Fabric Gateway, discovery, endorsement plan.

## 2. SERP and competitor findings

Searches run 18 Dec 2026: "Hyperledger Fabric endorsement policy", "…key-level state-based endorsement policy example chaincode", "how to design endorsement policies … multi-organization consortium", "…collection-level endorsement policy private data", "ENDORSEMENT_POLICY_FAILURE hyperledger fabric", "how do multiple organizations approve transactions in Hyperledger Fabric", "…endorsement policy best practices blog".

What ranks:
- **Official Fabric docs:** often old versions (release-1.4, 2.0, 2.2, the last marked unsupported) outranking `latest`. Syntax-first, no business workflows.
- **Vendor docs (Oracle Blockchain Platform, AWS Managed Blockchain):** platform-specific, and partly outdated. Oracle's says the default lets "any peer" endorse, which is the 1.x behaviour; the current default is `MAJORITY Endorsement`. The Oracle OCI page in results now returns 404. The AWS blog body could not be read by the fetcher.
- **Tutorial (nishanthkp GitBook, key-level policies):** conceptual, Node shim only, says the policy is set "at instantiation", which is pre-2.0 wording. No collection-level policies, no testing, no membership changes.
- **Books (Packt, O'Reilly), academic papers (MDPI, arXiv performance and failure studies), forum threads, sample repos.**
- The IBM performance article in results now redirects to an unrelated hub page.

Gaps no ranking page fills (all addressed in the post):
1. Endorsement vs authentication vs authorization, and "endorsement ≠ business approval".
2. Framing the policy as a collusion threshold.
3. A per-transaction approval matrix (submitter, endorsers, level, collusion, outage behaviour).
4. Worked business workflows across all three policy levels (logistics handover, bilateral settlement, healthcare references).
5. Membership change effects: MAJORITY threshold rises (N/2+1); explicit policies exclude newcomers; departed orgs make AND policies unsatisfiable.
6. `member` vs `peer` role security implication.
7. The first write of a key always falls back to the chaincode/collection policy (design consequence).
8. Negative testing with the Gateway's `WithEndorsingOrganizations`, with a compiled example.
9. A troubleshooting table keyed by validation code and lifecycle symptoms.

## 3. Existing site audit (overlap check)

- `/services/hyperledger-fabric-network-setup` (legacy services.ts entry): infra, crypto-config, CA, Kubernetes, channel and lifecycle commands. No endorsement policy design. Its commit comment "requires endorsement policy threshold of approvals" conflates LifecycleEndorsement with the endorsement policy; noted for the owner, not changed.
- `/services/enterprise-blockchain-governance` (legacy): governance structures, documents, admission and exit. Its exit step "node removed from endorsement policies" is where the blog's membership-change section helps.
- `/services/smart-contract-development` (content page): one paragraph on Go chaincode and endorsement policies. Now links to the blog.
- `/process/enterprise-blockchain-governance`: consortium decision-making, upgrades, legal entity. The blog avoids those and links there.
- `/blogs/blockchain-consortium-governance-for-banks`: bank operating models. Linked from Scenario B; no overlap in technical policy design.
- `/howto/how-to-set-up-hyperledger-fabric`, `/comparison/hyperledger-fabric-vs-ethereum`, `/hire/hire-hyperledger-fabric-developer`, `/technologies/hyperledger-development`: none cover endorsement policy design.
- No existing URL contains "endorsement"; grep of content/, data/ and pages.mjs found only passing mentions.

## 4. Internal links

Outbound from the blog: the three services (2 contextual links each plus the services rail), `/blogs/blockchain-consortium-governance-for-banks`, `/blogs/patient-consent-management-blockchain`, `/howto/how-to-set-up-hyperledger-fabric`, `/comparison/hyperledger-fabric-vs-ethereum`, `/process/enterprise-blockchain-governance`, `/blogs/enterprise-blockchain-integration`, `/hire/hire-hyperledger-fabric-developer`, `/contact`.

Inbound added:
- `/services/hyperledger-fabric-network-setup`: new `relatedGuides` entry (data/services.ts).
- `/services/enterprise-blockchain-governance`: second `relatedGuides` entry.
- `/services/smart-contract-development`: "endorsement policies" in the Go chaincode paragraph now links to the blog.
