<!--
PAGE METADATA (for implementation, not visible copy)
SEO title: Enterprise Blockchain Integration: ERP, CRM & Legacy | ClickMasters
Meta description: How enterprise blockchain integration works: connecting ERP, CRM and legacy systems through APIs, middleware and events, with sync and reconciliation.
URL: /blogs/enterprise-blockchain-integration
Primary keyword: enterprise blockchain integration
Research and audit: md/ENTERPRISE_BLOCKCHAIN_INTEGRATION_BLOG_SEO_AUDIT.md (repo root)
-->

# Enterprise Blockchain Integration With ERP, CRM and Legacy Systems

Enterprise blockchain integration connects a distributed ledger to the systems a company already runs (its ERP, CRM, finance, supply chain and document systems) so that selected business events are recorded on a shared ledger and ledger events flow back into everyday workflows. In most projects nothing is replaced. The ERP stays the system of record for the company's own operations; the ledger becomes a shared record that several independent organizations can check without trusting one another's databases.

The engineering lives between the two: APIs, middleware, message queues, signing services, event listeners and reconciliation jobs. That layer decides whether the project works. This guide explains how it is built, where it fails, and when a conventional integration is the better answer.

It is written for CTOs, enterprise architects, ERP and CRM owners and operations leads. Examples are illustrative, not descriptions of specific client projects, and vendor features should be confirmed against each vendor's current documentation.

---

## What Enterprise Blockchain Integration Means

A blockchain integration has three parts that are easy to blur:

- **The existing enterprise systems,** which keep their own data, users and business rules.
- **The integration layer,** which validates events, maps data, signs and submits transactions, listens for ledger events and keeps both sides consistent.
- **The ledger and its smart contracts** (called chaincode on Hyperledger Fabric), which enforce the rules every participant has agreed and store the shared record.

Integrating with an existing network, such as an industry consortium you are joining or a public chain, is mostly the first two parts. Building a new platform adds network design, node operations, consortium governance and custom contract development. The two are often sold under the same name; they are different projects with different budgets.

### Blockchain versus a shared database

A shared database run by one company is faster, cheaper and easier to change. A ledger earns its cost when **several organizations need the same record and none of them should control it alone**: each participant keeps a copy, changes follow agreed rules, and history can't be quietly rewritten by one party. If one trusted operator is acceptable to everyone, a database with an API, audit logging and access control is usually the better design. Our guide on [whether your business needs blockchain](/blogs/does-my-business-need-blockchain) works through that decision in detail.

---

## When Integration Is Worth It, and When It Isn't

The problems that justify a ledger are coordination problems between organizations:

- Partners keep separate records of the same orders, shipments or invoices, and **reconciling them is manual**.
- **Disputes about what happened when** take days because each side trusts only its own logs.
- Supply chain **visibility stops at the company boundary**.
- Regulators or customers want **evidence of a sequence of events** that no single party could have edited.

Equally clear are the limits. A ledger records what it is told: if an ERP sends a wrong quantity, the wrong quantity becomes a permanent, shared, signed record. It does not clean legacy data, make a process faster on its own, or make confidential data private by default.

| Situation | Better fit |
|---|---|
| One company, internal systems only | Conventional integration (iPaaS, ESB, APIs) and a database |
| Several companies, one trusted operator acceptable to all | Shared platform or database with APIs and audit logs |
| Several companies, no single party trusted to own the record | Permissioned or consortium ledger, integrated with each party's systems |
| Records that the public or many unknown parties must verify | Public blockchain, usually with only proofs or references on-chain |

---

## Which Enterprise Systems Can Connect to a Ledger

Almost any system with an API, event mechanism or database can take part. What differs is how it connects:

| System | Typical integration point | Example of what flows |
|---|---|---|
| ERP (SAP S/4HANA, Oracle, Microsoft Dynamics 365) | Business events, OData or REST APIs, IDocs on older SAP systems | Purchase order approved, goods issued, invoice posted |
| CRM (Salesforce, Dynamics 365) | Salesforce Platform Events and Change Data Capture; Dataverse webhooks | Contract signed, customer verification completed |
| Supply chain, warehouse and inventory | APIs, EDI messages, scanner and IoT feeds | Shipment dispatched, custody transferred, temperature excursion |
| Finance, payments and procurement | Payment APIs, bank files, procurement events | Payment instructed and confirmed, invoice matched |
| Identity and access management | SSO and directory services, certificate authorities | Which employee or service may sign which transaction |
| Document management | Document APIs, storage events | Document version hash recorded, approval captured |
| Legacy databases | Change-data-capture or scheduled extraction | Record changes that no API exposes |
| BI and reporting | Indexed ledger data in a query store | Dashboards, audit evidence, exception reports |

### Native connectors, vendor APIs and custom integration

It helps to be precise about what already exists:

- **Native connectors** are vendor-built and supported; for example, Oracle documents blockchain adapters for some of its banking products. They are rare and product-specific.
- **Vendor APIs and event services** are the usual route: SAP Integration Suite and SAP's event mesh services, Salesforce Platform Events, and Dynamics 365 business events all let an integration layer react to business events without touching the application's database.
- **Ledger middleware** such as Hyperledger FireFly provides APIs, event streams and identity handling on top of Fabric and EVM networks, so you don't build all of that from scratch.
- **Custom integration services** fill the gaps: mapping, validation and business rules specific to your process.

Most enterprise projects combine vendor APIs, middleware and some custom code. No integration partner, including us, has prebuilt connectors for every ERP and every network.

---

## How Enterprise Blockchain Integration Architecture Works

A production integration has more layers than the diagram in a sales deck. Each has a distinct job:

| Layer | Responsibility |
|---|---|
| 1. Enterprise applications | Originate business events; remain the system of record for internal data |
| 2. API gateway or integration platform | Authenticates callers, applies rate limits and routes requests |
| 3. Middleware and business logic | Validates events, maps ERP fields to the ledger data model, applies business rules |
| 4. Event processing and message queues | Buffers work, retries failures, guarantees each event is processed, parks poison messages in a dead-letter queue |
| 5. Blockchain client, SDK and signing service | Builds, signs and submits transactions; manages identities and keys |
| 6. Smart contracts or chaincode | Enforce the agreed rules and validate every transaction |
| 7. Ledger network | Orders, validates and replicates transactions across participants |
| 8. Off-chain storage | Holds documents and confidential data that only their hash or reference points to |
| 9. Monitoring, logging and reconciliation | Tracks every event to its final state and reports mismatches |

The basic flow for one business event:

1. An **enterprise application** emits an event, such as "purchase order approved".
2. The **API or middleware layer** receives it and authenticates the source.
3. **Business validation** checks it against the rules and the data model.
4. The **signing service** submits a ledger transaction.
5. The **network** orders, validates and confirms it.
6. An **event listener** sees the confirmed result.
7. The **enterprise system** is updated, and the workflow moves on.

This is asynchronous. Between steps 4 and 6 there may be seconds or many minutes, and the transaction can still fail. Systems designed as if the ledger were a synchronous database call are the most common source of integration bugs. The diagram is a reference model; real deployments add environments, high availability, partner gateways and security controls around it. Broader design questions (network choice, keys, upgrades) are covered in our [blockchain architecture design](/process/blockchain-architecture-design) process.

---

## APIs, Middleware and Event-Driven Integration

Enterprise applications and ledgers speak different languages. ERPs work with documents, users and approval states; ledgers work with signed transactions, identities, nonces and blocks. Middleware translates between them and takes on the work neither side should do:

- **Authentication and authorization:** which system or person may trigger which ledger action.
- **Validation and data mapping:** converting an ERP record into the agreed on-chain format, and rejecting events that break the rules before they cost a transaction.
- **Transaction submission:** signing with the right identity, managing nonces or endorsements, and tracking each submission.
- **Retry policies and error handling:** backing off on network errors, stopping on business errors, and escalating anything that keeps failing.
- **Logging and monitoring:** a trace from the original ERP document to the ledger transaction and back.

### Why not connect the database straight to the chain?

Reading an ERP's tables and writing straight to a ledger skips the application's business rules, couples the ledger to an internal schema that will change, and spreads signing keys into places that shouldn't hold them. Use the application's APIs or events where they exist; where they don't, change-data-capture into a queue keeps the legacy database read-only and the logic in one service.

### Events, queues and the outbox pattern

Webhooks and event subscriptions push changes as they happen; message queues such as Kafka, RabbitMQ or your existing enterprise service bus make sure nothing is lost when a downstream system is down. A useful safeguard is the **transactional outbox**: the business system writes the event to an outbox table in the same database transaction as the business change, and a separate worker publishes it. The event can't be lost if the publish fails, and it can't exist without the business change.

Where a contract needs outside data, such as a price or a delivery confirmation from a third party, an oracle design is needed; see our [blockchain oracle integration](/process/blockchain-oracle-integration) process.

---

## Keeping ERP and Ledger Records in Sync

Nothing keeps an ERP and a ledger consistent automatically. The integration has to track every event through a sequence of states:

| State | Meaning | What the ERP should show |
|---|---|---|
| Submitted | The transaction was sent to the network | "Pending on ledger", with an internal correlation ID |
| Included | It appears in a block | Still pending on networks where blocks can be replaced |
| Valid and confirmed | The network accepted it, per its rules | Confirmed for low-risk workflows |
| Final | It can no longer be reversed under the network's finality model | Final; downstream steps such as payment may proceed |
| Failed or rejected | Not recorded, or recorded as invalid | Exception, with a reason and an owner |

What "final" means depends on the network:

- **Hyperledger Fabric** has no forks once blocks are committed, but a transaction in a committed block can still be **marked invalid**, for example after an endorsement-policy failure or a read-write conflict. The client must check the transaction's validation status, not just its presence in a block.
- **Besu with QBFT,** a common permissioned Ethereum setup, gives immediate finality once a block is added.
- **Public Ethereum** finalizes blocks after two epochs, about 13 minutes under normal conditions. Earlier blocks can occasionally be reorganized.
- **Layer 2 rollups** confirm quickly on the rollup, but full assurance arrives only after the rollup's data is settled on Ethereum.

### Identifiers, ordering and duplicates

Every business event gets a **correlation ID** (for example, the ERP document number plus version) that travels into the transaction and its events, alongside the ledger's own transaction hash or ID. Contracts or chaincode reject a second submission with the same business ID, so a retry can't record the same purchase order twice. Listeners store the last processed block and treat every event as possibly duplicated or out of order, applying it only if it moves the record forward.

### Worked example: a purchase order

*Illustrative example, not a client project.* A buyer approves a purchase order in its ERP. The integration layer validates the supplier, amounts and terms, submits a "PO issued" transaction to a consortium ledger shared with the supplier, waits for a valid, final result and marks the ERP document "shared with supplier". Then things go wrong, one at a time:

- **The API call from the ERP fails.** The event is still in the outbox, so the worker retries it. Nothing is lost and nothing is duplicated.
- **The transaction is rejected,** because the supplier isn't an active network member. This is a business error: no automatic retry. The ERP document moves to an exception queue for the procurement team.
- **The network or RPC endpoint is unavailable.** The queue holds the event and retries with backoff; after a threshold, operations is alerted. The ERP keeps showing "pending", not "shared".
- **The listener misses the confirmation event.** On restart it resumes from its last processed block, and a status query by correlation ID catches anything it skipped.
- **The ledger succeeds but the ERP update fails.** The ledger is now ahead of the ERP. The update is retried idempotently, and the reconciliation job flags any document whose ledger state and ERP state disagree after a set time.

### Reconciliation

A scheduled reconciliation job compares ledger state with ERP records (counts, amounts, statuses and correlation IDs) and produces an exception report someone owns. It is the safety net for everything above, and the report doubles as audit evidence. Our guides on [testing blockchain indexers](/blogs/blockchain-indexer-testing) and [crypto payment reconciliation](/blogs/crypto-payment-reconciliation) cover the same problem from the data side.

---

## What Data Should and Shouldn't Go On-Chain

Put on-chain only what participants need to verify together: event types, references, states, signatures and hashes of documents. Keep the documents, personal data and commercially sensitive fields off-chain in access-controlled storage.

- **Ledger data is hard or impossible to delete.** That conflicts with retention limits and with data-protection rights such as erasure under the GDPR. Design deletion before the first write.
- **A hash isn't automatically private.** Hashes of guessable data, such as an ID number or a short price list, can be reversed by trying candidates. Add a random salt kept off-chain, and treat hashed personal data as personal data; European data protection regulators' 2025 guidance on blockchains takes the same cautious view.
- **Permissioned doesn't mean private between members.** On Fabric, channels limit which organizations see a ledger, and private data collections share confidential fields only with authorized members while putting a hash on the shared ledger. Since Fabric v2.5, private data can also be purged.
- **On public chains,** assume every byte is visible to everyone forever.

---

## Enterprise Blockchain Integration Use Cases

| Use case | Business problem | Systems involved | Ledger's role | Stays off-chain | Key limitation |
|---|---|---|---|---|---|
| Supply chain traceability and provenance | No shared view of custody across companies | ERP, WMS, logistics, IoT | Custody events from each party, in order | Commercial terms, detailed sensor data | Only as accurate as the events each party submits |
| Purchase order and procurement coordination | Buyer and supplier records drift apart | Buyer ERP, supplier ERP or portal | Agreed PO states and amendments | Pricing detail, internal approvals | Both sides must integrate, or use a portal |
| Invoice and payment reconciliation | Manual matching of invoices, receipts and payments | ERP, AP/AR, payment systems | Shared invoice and payment status | Bank details, full invoices | Payments still settle on bank rails |
| Multi-party document verification | Disputes over which version was approved | Document management, e-signature | Document hashes, signers, timestamps | The documents themselves | Proves integrity, not that the content is true |
| Asset lifecycle tracking | Fragmented maintenance and ownership history | Asset management, ERP | Lifecycle events and transfers | Technical records, personal data | Needs agreed data standards across parties |
| Trade finance workflows | Paper-heavy, slow multi-bank processes | Bank platforms, corporate ERP | Document and instruction states | Credit decisions, KYC files | Requires banks and corporates on the same network |
| Regulatory evidence and audit trails | Proving a sequence of events after the fact | Compliance and case systems | Time-ordered evidence anchored on a ledger | The evidence content | Regulators must accept the evidence format |
| Intercompany transactions | Subsidiaries disagree at period end | Group ERP instances | Agreed intercompany entries | Ledgers, cost detail | One group-owned database may be enough |

The last row is a reminder that a use case that sounds suitable may not need a ledger at all. More examples by sector are in [how blockchain is transforming industries](/blogs/how-blockchain-is-transforming-industries).

---

## Choosing the Integration Architecture

| Criterion | Public network | Permissioned network | Consortium | Private (single owner) | Hybrid |
|---|---|---|---|---|---|
| Who participates | Anyone | Approved members | Member organizations under shared governance | One organization | Permissioned core with public anchoring |
| Transparency | Fully public | Members only | Members, with channel or data-level limits | Internal | Proofs public, data private |
| Confidentiality | Low unless only hashes go on-chain | Configurable | Configurable | High | High for data, public for proofs |
| Governance | Protocol and community | Network operator | Consortium agreement and committees | Internal IT | Both |
| Infrastructure | Use existing nodes or providers | Run by operator or members | Each member runs nodes | Company-run | Both |
| Operational load | Key and fee management | Moderate | High: onboarding, upgrades, disputes | Moderate, but little benefit over a database | Highest |

Choose an existing public network when outsiders must verify records; a permissioned framework such as Fabric or Besu when participants are known and data must stay among them; a consortium when no single member should run the network; and a conventional database or integration platform when one trusted owner is acceptable. Network choice follows the business requirements, not the other way round. The [Ethereum vs Hyperledger Fabric comparison](/comparison/ethereum-vs-hyperledger-fabric-enterprise) goes deeper on the two most common enterprise options, and [enterprise blockchain governance](/process/enterprise-blockchain-governance) covers the agreements a consortium needs.

Connecting a private network to a public chain, or to another network, is an interoperability project of its own, usually done by anchoring hashes or through dedicated interoperability tooling such as Hyperledger Cacti. Each link adds trust assumptions to review.

---

## Security, Identity and Governance

Immutability protects the ledger's history. It does nothing for the API that submits to it, the key that signs, or the ERP that feeds it. Controls belong at every layer:

- **APIs:** strong authentication (OAuth 2.0 client credentials or mutual TLS), authorization per operation, rate limits and input validation.
- **Identities and keys:** separate service identities per system; signing keys in an HSM or managed key service, never in application config. On Fabric, X.509 identities come from each organization's certificate authority, so certificate issuance, renewal and revocation are part of operations.
- **Smart contract permissions:** role checks on every state-changing function, and access control that matches the consortium agreement.
- **Infrastructure:** secured RPC or peer endpoints, secrets management, patching, and network membership controls.
- **Audit and response:** logs that link users, ERP documents and transactions; alerting on unusual activity; an incident runbook agreed between participants.

| Party | Responsible for |
|---|---|
| Each enterprise application | Correct source data and user access |
| Middleware owner | Validation, mapping, keys, retries and reconciliation |
| Network operator or consortium | Membership, node security, upgrades, governance |
| Contract developers | Contract logic and permissions, tested and reviewed |
| Infrastructure providers | Availability and security of hosted nodes and services |

---

## A Phased Implementation Plan

1. **Business feasibility.** Name the problem, the participating organizations and the measurable outcome. Compare a ledger with conventional integration.
2. **Existing-system assessment.** Map the ERP, CRM, database and API landscape, current workflows, data owners, data quality, and security and privacy constraints.
3. **Architecture selection.** Choose the network model, the on-chain and off-chain split, identities and permissions, and document every transaction and event flow.
4. **Integration development.** Build API connections, middleware, data mapping, contracts or chaincode where needed, event processing, and authentication.
5. **Testing.** Exercise failed transactions, duplicates, retries, missed events, network outages, reconciliation, security controls and expected load.
6. **Pilot.** One workflow, a few participants, real data, close monitoring and agreed success criteria. Our [enterprise blockchain proof of concept guide](/blogs/enterprise-blockchain-proof-of-concept) covers this stage.
7. **Production and operations.** Controlled rollout, monitoring, reconciliation reviews, upgrades and incident response.

The integration is never "done" once contracts are deployed: ERP upgrades, partner changes and network upgrades all touch it. For the business-case side of the same journey (ROI baselines and assessment), see [how to integrate blockchain into an existing business](/howto/how-to-integrate-blockchain-existing-business).

---

## Common Enterprise Blockchain Integration Mistakes

| Mistake | How to avoid it |
|---|---|
| Replacing systems that work, or using a ledger where a database is enough | Decide feasibility first; keep the ERP as the system of record |
| Putting too much data on-chain | Store hashes and references; keep documents and personal data off-chain |
| Treating submission as finality | Track states; release downstream actions only at the right state |
| No retries, idempotency or duplicate handling | Outbox, correlation IDs, idempotent contracts and listeners |
| No reconciliation | Scheduled comparison with owned exception reports |
| Weak API and key security | Per-system identities, HSM-held keys, least-privilege access |
| Choosing the network before the requirements | Write participants, privacy and trust needs first |
| Ignoring governance between organizations | Agree membership, upgrades and dispute handling before launch |
| Assuming contracts replace business validation | Validate in middleware as well as on-chain |
| Ignoring legacy data quality | Clean and map data before it becomes permanent |
| Stopping monitoring after go-live | Treat the integration as a running service with an owner |

---

## Measuring Integration Success

Measure against a baseline taken **before** the project, using the same definitions afterwards:

- Reconciliation time and manual intervention frequency
- Data mismatch rate between partners
- Workflow completion time, end to end
- Integration failure rate and event-processing latency
- Transaction confirmation time
- Availability of the integration services
- Partner onboarding time
- Effort to produce audit or verification evidence
- Ongoing maintenance effort

Without a baseline, there is no way to tell whether the ledger helped. Expect some measures, such as maintenance effort, to rise: that cost belongs in the business case.

---

## How ClickMasters Can Help

We help organizations decide whether a ledger is justified, then design and build the integration around the systems they already run: architecture, system-compatibility review, integration requirements and a realistic, phased plan. Our [enterprise blockchain solutions](/services/enterprise-blockchain-solutions) cover permissioned and consortium networks and their ERP, CRM and legacy integrations. When the standard options don't fit, our [blockchain development services](/services/blockchain-development-services) cover custom contracts, middleware and application logic, and [blockchain development by business type](/services/blockchain-development-for-businesses) explains how the approach differs for enterprises, banks and smaller firms. Answers to common questions are collected in our [enterprise blockchain FAQ](/faqs/enterprise-blockchain-faq).

---

## Frequently Asked Questions

### Can blockchain integrate with an existing ERP system?
Yes. The ERP stays in place and an integration layer connects its APIs or business events to the ledger. Selected events, such as an approved order or a posted invoice, become ledger transactions, and ledger events update the ERP in return.

### Can blockchain connect to SAP or Oracle?
Yes, through their integration interfaces rather than a direct database link: business events, OData or REST APIs and integration platforms on SAP, and APIs or product-specific adapters on Oracle. Check which interfaces your exact product and version support.

### How does a blockchain communicate with traditional databases?
Through middleware. Changes are captured from the database's application APIs or with change-data-capture, placed on a queue, validated and submitted as transactions. Ledger events are written back by listeners, and reconciliation compares the two.

### Do businesses need to replace their existing software to use blockchain?
No. In most integrations the existing systems remain the system of record for internal operations, and the ledger is added as a shared record between organizations.

### What is blockchain middleware?
Software between business applications and the ledger. It handles authentication, validation, data mapping, signing, transaction submission, retries, event processing and logging. Frameworks such as Hyperledger FireFly provide part of it ready-made.

### What is the role of APIs in blockchain integration?
APIs are the contract between systems. Enterprise applications call the integration layer's APIs, partners without nodes submit and read data through them, and the integration layer reaches the ledger through node APIs or SDKs.

### Can private blockchain networks connect with public blockchains?
Yes, usually by anchoring hashes of private records on a public chain, or through interoperability tooling between networks. Each connection adds trust and security assumptions that need review.

### Should enterprise data be stored on-chain?
Usually only references, states, signatures and salted hashes. Documents, personal data and confidential business data belong off-chain in access-controlled storage.

### How are blockchain transactions synchronized with ERP records?
With correlation IDs that link each ERP document to its ledger transaction, a state machine that tracks each transaction to finality, idempotent retries, event listeners that resume after failures, and scheduled reconciliation.

### How long does enterprise blockchain integration take?
It depends on the number of systems and participants, data quality, the network model and governance. A focused pilot on one workflow is typically measured in months; production with several organizations takes longer, mainly because of onboarding and governance rather than code.

### What affects blockchain integration costs?
The number and age of systems to connect, available APIs, data cleanup, the network model and who operates it, security and key management, testing depth, partner onboarding, and ongoing operations and support.

### When should a business avoid blockchain integration?
When one organization controls the process, when a trusted operator is acceptable to all parties, when the data must be deleted on request and can't be kept off-chain, or when partners won't participate. A database and conventional integration are simpler in those cases.

---

## Related Guides and Services

- [Does your business need blockchain?](/blogs/does-my-business-need-blockchain): the feasibility decision before any integration.
- [Enterprise blockchain proof of concept](/blogs/enterprise-blockchain-proof-of-concept): how to scope and judge a pilot.
- [Automating insurance claims with smart contracts](/blogs/blockchain-insurance-claims-automation): policy, claims and payment systems around one shared record.
- [Telecom roaming settlement on a shared ledger](/blogs/blockchain-telecom-roaming-settlement): billing, clearing house and finance systems around one agreed record.
- [Blockchain consortium governance for banks](/blogs/blockchain-consortium-governance-for-banks): governance in a regulated consortium.
- [Public vs private blockchain for enterprise](/comparison/public-vs-private-blockchain): network trade-offs in more depth.
- [Hyperledger Fabric network setup](/services/hyperledger-fabric-network-setup): standing up the permissioned network itself.
- [Enterprise blockchain vendor evaluation](/resources/enterprise-blockchain-vendor-evaluation): questions to ask any integration partner.

---

## Plan Your Blockchain Integration

Tell us which systems you run, who the other participants are and what you need them to agree on. In a free 30-minute call we'll look at system compatibility, the integration requirements and whether a ledger is justified at all, and you'll leave with a realistic next step.

**[Book a Free Strategy Call](/contact)**

---

## Sources

- Hyperledger Fabric documentation: [transaction flow and validation](https://hyperledger-fabric.readthedocs.io/en/latest/txflow.html), [private data](https://hyperledger-fabric.readthedocs.io/en/latest/private-data/private-data.html) and the [private data purge RFC](https://hyperledger.github.io/fabric-rfcs/text/0000-private_data_purge.html)
- Besu documentation: [QBFT consensus](https://besu.hyperledger.org/private-networks/how-to/configure/consensus/qbft)
- Ethereum.org: [proof-of-stake finality](https://ethereum.org/en/developers/docs/consensus-mechanisms/pos/)
- LF Decentralized Trust: [Hyperledger FireFly](https://www.lfdecentralizedtrust.org/projects/firefly) and [Hyperledger Cacti](https://www.lfdecentralizedtrust.org/projects/cacti)
- SAP: [SAP Integration Suite](https://www.sap.com/products/technology-platform/integration-suite.html)
- Salesforce: [Platform Events Developer Guide](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-intro.html)
- Microsoft: [Dynamics 365 business events](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/business-events/home-page)
- Oracle: [Oracle Banking Trade Finance blockchain adapter](https://docs.oracle.com/en/industries/financial-services/banking-trade-finance-service/14.7.6.0.0/tfabi/2-oracle-banking-trade-finance-blockchain-adapter1.html)
- European Data Protection Board: [Guidelines 02/2025 on processing of personal data through blockchain technologies](https://www.edpb.europa.eu/our-work-tools/documents/public-consultations/2025/guidelines-022025-processing-personal-data_en)
