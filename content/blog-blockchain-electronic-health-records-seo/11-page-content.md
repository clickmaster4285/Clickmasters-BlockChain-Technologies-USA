# Blockchain for Electronic Health Records: Verifying Patient, Device and Medication Data Across Systems

A patient is discharged from a hospital and seen a week later at an independent cardiology clinic. The clinic receives a discharge summary through its health information exchange, a week of blood-pressure readings from a remote-monitoring service, and a medication list that includes an anticoagulant administered on the ward. Interoperability standards got all three into the clinic's EHR. None of them tells the cardiologist whether the summary is the version the discharging physician signed, whether the readings came from a registered and calibrated device, or which manufacturing lot the anticoagulant came from if that lot is recalled next month.

That is the problem most writing about blockchain electronic health records skips. Moving data between systems is largely solved by HL7 FHIR, interface engines and national exchange frameworks. Proving where a record came from, that it has not changed, and how it connects to the device or product behind it is not. This guide explains an architecture for that verification problem across three kinds of data: clinical documents, medical device data and medication provenance.

It is written for hospital technology leaders, healthcare software companies, device manufacturers, pharmaceutical teams and enterprise architects. Where we describe a standard or regulation, we link the source. Where we describe a design, it is our recommendation, not a requirement of any standard. Our [healthcare data exchange blockchain](/services/healthcare-data-exchange-blockchain) service covers the exchange infrastructure itself (consent registries, record locators and audit anchoring); this article focuses on verifying the records that move through it.

## What "Blockchain Electronic Health Records" Usually Means

Search for blockchain EHR systems or blockchain medical records and you will mostly find research prototypes. They fall into three groups:

1. **Records on the chain.** Early designs wrote clinical data, sometimes encrypted, directly into blocks. Every node then holds a copy of every patient's data forever, which conflicts with data minimization, storage limits and the ability to correct or dispose of records.
2. **An index and permissions on the chain.** MedRec and its successors keep records in existing systems and put pointers, hashes and viewing permissions on the ledger. A 2022 commentary in the *International Journal of Environmental Research and Public Health* describes MedRec storing "data ownership and viewership permissions" rather than raw records ([Han, Zhang and Vermund](https://pmc.ncbi.nlm.nih.gov/articles/PMC9739765/)).
3. **Encrypted FHIR resources off-chain, commitments on-chain.** Recent work stores encrypted FHIR resources in conventional or distributed storage and keeps only cryptographic commitments and time-limited permissions on a ledger ([arXiv 2511.17464](https://arxiv.org/abs/2511.17464)).

The useful lesson from that research is that the ledger works best as a layer of evidence beside the EHR, not as the EHR. In production, the electronic health record stays in Epic, Oracle Health, MEDITECH or whatever system the organization already runs. The ledger records verifiable facts about records that cross organizational boundaries: who produced a record, what it contained when it was shared, which device or product it refers to, and who accessed it.

## Why Interoperability Still Breaks Between Organizations

### Different systems keep different versions of the same patient

A hospital EHR, a reference laboratory's information system, a retail pharmacy, a device vendor's cloud and a payer each hold part of a patient's record, in their own data models, on their own schedules. FHIR gives them a common format for exchanging resources. It does not make them agree on which version of a document is current, or record what each party actually sent and received.

### Patient matching is a probabilistic problem

There is no national patient identifier in the US. Each organization matches incoming records to its own patients using demographics and local identifiers. The FHIR specification describes a Master Patient Index as "a service used to manage patient identification in a context where multiple patient databases exist," and defines a `$match` operation for it ([HL7 FHIR Patient $match](https://hl7.org/fhir/R4/patient-operation-match.html)). Matching stays the job of the MPI. A ledger should never contain a shared patient identifier that links one person's activity across every organization on the network; it should reference records by organization-scoped, non-identifying keys.

### Trust is the part technology does not settle by itself

When a record arrives from another organization, the receiver has to trust the sender's systems and processes. Today that trust rests on contracts, network participation agreements and point-to-point audit logs that each party keeps privately. When two organizations disagree about what was sent, each produces its own log. A shared ledger gives them a common, tamper-evident record of those events, which is where it adds something new.

| | Traditional health data exchange | Blockchain-supported exchange |
|---|---|---|
| Data ownership and control | Each organization stores and controls its own records | Unchanged: records stay with each organization; the ledger holds shared evidence about them |
| Trust between organizations | Contracts, participation agreements, each party's own logs | The same agreements, plus a ledger every member can verify independently |
| Auditability | Separate logs per organization; disputes compare logs | One tamper-evident sequence of exchange, provenance and access events |
| Interoperability | FHIR APIs, HL7 v2 interfaces, HIE and TEFCA networks | Unchanged: FHIR and existing networks still move the data |
| Governance | HIE or network operator sets rules | Members must also govern the ledger: who runs nodes, who joins, how rules change |
| Operational complexity | Interfaces, MPI, network membership | All of that, plus ledger nodes, keys, smart contracts and a verification service |

The table shows the honest trade: a ledger adds a shared verification layer and an extra system to operate. It is worth it when several independent organizations need to rely on each other's records and none of them should be the single keeper of the evidence.

## The Reference Architecture: Records Off-Chain, Proofs On-Chain

The architecture has five parts. Only one of them is a blockchain.

- **Systems of record:** EHRs, laboratory and pharmacy systems, device platforms and FHIR servers. They keep the clinical data.
- **Integration gateway:** the interface engine or FHIR facade that already moves data between organizations. It is extended to compute fingerprints, attach provenance and write ledger events.
- **Off-chain evidence store:** encrypted copies of exactly what was shared, where policy requires keeping them, with retention and deletion controls.
- **Permissioned ledger:** a network run by the participating organizations that records fingerprints, provenance events and access events, under rules enforced by smart contracts (chaincode).
- **Verification service:** an API any member uses to check a record it received against the ledger.

### What a ledger entry holds

A ledger entry should let a member verify a record without revealing what the record says. A practical entry holds:

- an organization-scoped record key (not a medical record number or a shared patient ID);
- the record type (for example, a FHIR resource type and profile);
- a keyed fingerprint of the canonical record content (explained below);
- the version, and the key of the version it replaces, if any;
- the producing organization and the signing system or device;
- a timestamp and the event type (created, shared, amended, accessed, revoked).

### What goes on-chain and what stays off-chain

| | On-chain (permissioned ledger) | Off-chain (EHR, FHIR server, evidence store) |
|---|---|---|
| Suitable data | Keyed fingerprints, record keys, version links, organization and device identifiers, event types, timestamps | Clinical documents, observations, images, demographics, medication details, consent forms |
| Privacy implications | Visible to every member that can read the channel; cannot be removed in practice, so must contain no PHI | Protected by each organization's existing access controls and HIPAA safeguards |
| Storage | Small, fixed-size entries; every node keeps a copy | Large and growing; stored once, with backups |
| Verification | Proves a record existed in a given form at a given time, and who registered it | Holds the content that is verified against the ledger |
| Access control | Network membership, channel and collection policies, chaincode rules | Role-based access, SMART on FHIR scopes, consent and minimum-necessary rules |
| Limitations | Cannot prove content is clinically correct; cannot fix bad data entered at source | Can be altered without detection if no independent fingerprint exists |

The comparison makes one point clear: a ledger proves integrity and sequence, not truth. If a wrong blood-pressure value is recorded and fingerprinted, the ledger will faithfully prove that the wrong value was recorded.

### How the standards and the ledger divide the work

| Component | Responsibility | What it does not do |
|---|---|---|
| HL7 FHIR (and HL7 v2 where still used) | Defines resources, APIs and formats for exchanging clinical data, including Provenance and AuditEvent resources | Does not give independent parties a shared, tamper-evident record of what was exchanged |
| EHRs and healthcare databases | Store, display and govern the clinical record; remain the legal record | Do not expose evidence another organization can verify without trusting them |
| API gateway and integration middleware | Translate, route and secure messages; compute fingerprints and write ledger events | Do not store long-term evidence |
| Permissioned blockchain | Records fingerprints, provenance and access events under rules all members can verify | Does not store clinical data, replace FHIR or perform patient matching |
| Off-chain storage and verification service | Keeps encrypted evidence copies; answers "does this record match the ledger?" | Does not decide clinical relevance or access rights on its own |

## Verifying a Clinical Document Across Organizations

Take the discharge summary from the opening example. Here is how it moves through the architecture.

1. **The hospital finalizes the summary.** The EHR exposes it as a FHIR `DocumentReference` with the document attached.
2. **The gateway canonicalizes and fingerprints it.** JSON can be serialized in many ways that mean the same thing, so the gateway first produces a canonical byte form (stable key order, no insignificant whitespace), then computes a keyed SHA-256 fingerprint of those bytes.
3. **The gateway records provenance.** It creates a FHIR `Provenance` resource naming the summary as the target, the physician and the hospital as agents, and attaches a digital signature. In FHIR R4, `Provenance.signature` is "a digital signature on the target Reference(s)" and "the signer should match a Provenance.agent" ([HL7 FHIR Provenance](https://hl7.org/fhir/R4/provenance-definitions.html)).
4. **The ledger entry is written.** The hospital's node submits the record key, version, fingerprint and signer identity to chaincode, which checks that the submitting organization is allowed to register that record type.
5. **The clinic receives the summary** through its usual FHIR or HIE connection, recomputes the fingerprint over the same canonical form, and asks the verification service whether it matches the latest version on the ledger.
6. **An amendment creates a new version, not an edit.** Under HIPAA, patients can request amendments to their records ([45 CFR 164.526](https://www.law.cornell.edu/cfr/text/45/164.526)). When the hospital amends the summary, it registers a new version that points to the old one, so a receiver holding the earlier version can see that it has been superseded.

Two details trip up teams here. First, FHIR R4's own `Attachment.hash` is defined as "the calculated hash of the data using SHA-1" ([HL7 FHIR data types](https://hl7.org/fhir/R4/datatypes-definitions.html)). That is useful for detecting accidental corruption, but NIST has retired SHA-1 and set December 31, 2030 as the date to stop using it, citing collision attacks ([NIST](https://www.nist.gov/news-events/news/2022/12/nist-retires-sha-1-cryptographic-algorithm)). Compute a SHA-2 or SHA-3 fingerprint for the ledger and keep the FHIR field for what it was designed for. Second, verify the canonical form, not the transport payload: if the receiver's system re-serializes the document before verification, a correct record will fail the check.

## Medical Device Data: From Device Identity to Trusted Observations

Device data enters the EHR as FHIR `Observation` resources, often through a vendor gateway or remote-monitoring platform. To trust it, a receiver needs three things: the device's identity, proof the data came from that device, and evidence the device was in a known state.

### Device identity

US medical devices carry a Unique Device Identifier made of a fixed device identifier (DI) and variable production identifiers (PI) such as lot, serial number and expiry ([21 CFR 830.3](https://www.law.cornell.edu/cfr/text/21/830.3); [FDA UDI basics](https://www.fda.gov/medical-devices/unique-device-identification-system-udi-system/udi-basics)). FHIR represents this in `Device.udiCarrier`, where the device identifier is "a mandatory, fixed portion of a UDI that identifies the labeler and the specific version or model of a device" ([HL7 FHIR Device](https://hl7.org/fhir/R4/device-definitions.html)). Register each device on the ledger by an organization-scoped device key linked to its DI and PI, held off-chain, so observations can reference a device the network recognizes.

### Authenticated submission

Most bedside and home devices do not sign data themselves. The practical signing point is the gateway or monitoring platform that receives device output. Our recommendation: the gateway signs a batch of observations, records a FHIR `Provenance` with the device as an agent, and registers a fingerprint of the batch on the ledger. Batching keeps ledger volume manageable for high-frequency data; verifying one reading then means checking it against its batch.

### Calibration, maintenance and lifecycle

FHIR's `DeviceMetric.calibration` describes "the calibrations that have been performed or that are required to be performed" ([HL7 FHIR DeviceMetric](https://hl7.org/fhir/R4/devicemetric-definitions.html)). FDA's quality system rules require manufacturers to record the UDI in complaint and servicing records ([21 CFR 820.35](https://www.law.cornell.edu/cfr/text/21/820.35)). Recording calibration and service events on the same ledger lets a hospital, the manufacturer and an independent service provider agree on a device's history: when it was serviced, by whom, and whether readings were taken while a calibration was overdue. That does not make a reading clinically valid; it gives the clinician the context to judge it.

Device makers building this from the manufacturing side should read our guide to [validating medical device traceability data](/blogs/medical-device-traceability-data-validation) first, and our [blockchain for medical device manufacturers](/services/blockchain-medical-device-manufacturer) service covers UDI and recall tracing on a shared ledger. Device cybersecurity is a separate regulatory track: FDA's premarket cybersecurity guidance includes recommendations for "cyber devices" under section 524B of the FD&C Act ([FDA cybersecurity](https://www.fda.gov/medical-devices/digital-health-center-excellence/cybersecurity)).

## Medication Provenance: Connecting DSCSA Data to the Patient Record

Pharmaceutical supply chain data and patient records are usually separate worlds. The Drug Supply Chain Security Act gives each package a product identifier: a standardized graphic containing "the standardized numerical identifier, lot number, and expiration date of the product," where the standardized numerical identifier combines the National Drug Code with a unique serial number ([21 U.S.C. 360eee](https://www.law.cornell.edu/uscode/text/21/360eee)). That data moves between manufacturers, wholesale distributors and dispensers. It does not, by default, reach the EHR.

The link point is administration and dispensing. FHIR's `Medication.batch.lotNumber` holds "the assigned lot number of a batch of the specified product" ([HL7 FHIR Medication](https://hl7.org/fhir/R4/medication-definitions.html)). When a nurse scans a package at the bedside, the hospital can record the lot (and, where captured, the serial number) on the administration record. A ledger that holds provenance events for that product, written by the trading partners that handled it, then lets the hospital answer two questions:

- **Was this package's chain of custody verified before it reached us?** The hospital checks the product identifier against provenance events recorded by its suppliers.
- **Which of our patients received a recalled lot?** The hospital searches its own administration records by lot. The ledger confirms which packages from that lot it received; patient-level data never leaves the hospital.

Supply chain partners do not need, and should not get, access to patient records for this. Channel or collection policies restrict which members see which events. Our [pharmaceutical blockchain development](/services/blockchain-development-pharmaceutical) service covers DSCSA tracing between trading partners, and our guide to [running a pharmaceutical traceability drill](/blogs/pharmaceutical-traceability-drill) shows how to test whether the records hold up during a recall.

## Identity, Authorization and Consent

Verification does not grant access. Who may see a record is still decided by each organization's access controls, consent rules and the minimum-necessary standard. Three layers have to line up:

- **Organizational identity on the ledger.** In a permissioned network such as Hyperledger Fabric, each member organization has its own certificate authority and identities; only registered identities can submit or read transactions.
- **User and application authorization at the FHIR layer.** SMART on FHIR scopes and the EHR's role-based access decide what a clinician or app can retrieve.
- **Patient consent.** Where consent governs sharing, it should be checked before release and the decision logged. Our guide to [patient consent management on blockchain](/blogs/patient-consent-management-blockchain) explains how a shared consent registry maps to FHIR `Consent`, and our [break-glass access guide](/blogs/break-glass-access-healthcare-data-exchange) covers emergency overrides and their audit trail.

## Permissioned Network Design and Governance

A healthcare verification ledger should be permissioned: members are known organizations under a participation agreement, not anonymous nodes. Public chains can still be used to anchor periodic summaries of a permissioned ledger, but not to hold healthcare event data.

Hyperledger Fabric is a common choice because of its private data collections. Private data is shared only among authorized members, while a hash is kept on the channel ledger, and Fabric lets members purge private data, "leaving behind a hash of the data on the blockchain to serve as immutable evidence" ([Hyperledger Fabric private data](https://hyperledger-fabric.readthedocs.io/en/release-2.5/private-data/private-data.html)). That purge capability matters for retention and deletion requirements.

Governance needs decisions before launch: who runs nodes, how organizations join and leave, who can change chaincode, how keys are rotated and revoked, and how disputes are resolved. Our guide to [Hyperledger Fabric governance](/blogs/permissioned-blockchain-governance-hyperledger-fabric) covers those mechanics in detail.

## Security, Privacy and HIPAA Considerations

A ledger can support HIPAA technical safeguards. The Security Rule's integrity standard includes an addressable specification to "implement electronic mechanisms to corroborate that electronic protected health information has not been altered or destroyed in an unauthorized manner" ([45 CFR 164.312(c)](https://www.law.cornell.edu/cfr/text/45/164.312)), and independent fingerprints are one such mechanism. That does not make a system HIPAA compliant. Compliance depends on the whole architecture, risk analysis, policies, business associate agreements, workforce training and the other safeguards in the rule.

Design around these risks:

- **Fingerprints can leak information.** A plain hash of a small or predictable value (a date of birth, a test result code) can be reversed by trying every possible input. Use keyed fingerprints (an HMAC with a network-managed secret) or salted commitments, and never put identifiers or clinical values on the ledger, even hashed.
- **Immutability conflicts with deletion.** Records must be correctable and, under retention policies, disposable. Keep personal data off-chain, use purgeable private data where events need to be shared, and design so that deleting the off-chain record leaves only a meaningless fingerprint behind.
- **Keys are the real perimeter.** Signing keys for gateways and organizations belong in hardware security modules or managed key services, with rotation and revocation procedures that the network has tested.
- **Metadata is still sensitive.** The pattern of events (which organizations exchanged records, how often) can reveal care relationships. Limit who can read which channels and collections.
- **Threat modeling and testing.** Model insider misuse, a compromised gateway, a malicious member and replayed or forged events. Test chaincode, gateway signing and verification failure paths, not only the happy path.
- **Incident response.** Decide in advance how a compromised key or member is removed, how affected entries are marked, and how breach notification obligations are met.

## Implementation Roadmap

1. **Discovery and stakeholder mapping.** Identify the organizations, record flows and disputes the ledger should resolve. If no one currently disagrees about what was sent or received, a ledger may not be needed.
2. **Data inventory.** For each flow, list the FHIR resources or HL7 messages, the systems of record, identifiers and retention rules.
3. **Architecture and governance.** Choose the network model, channel and collection design, ledger entry schema, fingerprinting method and key management. Draft the participation agreement alongside the technical design.
4. **Integration.** Extend existing gateways and interface engines rather than building a parallel exchange path.
5. **Pilot one flow.** Start with a single high-value flow, such as discharge summaries between a hospital and its referral clinics, or device observations from one monitoring program.
6. **Security testing and validation.** Test canonicalization, signature checks, verification failures, key rotation and purge, plus a penetration test of gateways and nodes.
7. **Monitoring and operations.** Track verification failures, gateway signing errors, node health and governance actions.
8. **Scale.** Add flows and members once the pilot's verification results are trusted by the people who rely on them.

## When Not to Use Blockchain for Health Records

A ledger is the wrong tool when one organization controls all the systems involved, when an existing HIE or TEFCA participant already provides the audit evidence members need, or when the goal is simply to move data faster. In those cases, FHIR APIs, a well-run interface engine and signed audit logs will do the job with less to operate. The [healthcare data exchange blockchain](/services/healthcare-data-exchange-blockchain) page covers how a ledger fits alongside HIEs and TEFCA, and our [blockchain development for healthcare](/industries/blockchain-development-healthcare) overview covers the wider range of use cases.

## Frequently Asked Questions

### Can electronic health records be stored on a blockchain?

They can be, but they generally should not be. The more recent blockchain health records designs described earlier in this guide keep the records themselves off-chain. Every node would keep a permanent copy of every patient's data, which conflicts with minimum-necessary access, record correction and disposal. Production designs keep records in EHRs and put only keyed fingerprints and events on a permissioned ledger.

### How does blockchain improve healthcare data interoperability?

It does not replace FHIR, HL7 or exchange networks; those still move the data. It adds a shared, tamper-evident record of what was exchanged, by whom and in which version, so organizations can verify records they receive without relying only on the sender's own logs.

### Does blockchain make an EHR system HIPAA compliant?

No. Ledger fingerprints can support the Security Rule's integrity safeguard, but compliance depends on the full set of administrative, physical and technical safeguards, risk analysis, policies and business associate agreements.

### How can medical device data be verified with blockchain?

Register each device by its UDI, have the receiving gateway sign batches of observations and record FHIR Provenance with the device as an agent, and write a fingerprint of each batch and each calibration or service event to the ledger. Receivers then check readings against those entries.

### How does pharmaceutical traceability connect to patient records?

Through the lot (and, where captured, serial number) recorded when a drug is administered or dispensed. The hospital matches that to provenance events from its suppliers on the ledger, and searches its own records by lot during a recall. Patient data stays in the hospital's systems.

### What is the difference between FHIR Provenance and a blockchain audit trail?

FHIR Provenance is a resource that describes who created or changed a record and can carry a digital signature. It is stored by whoever holds the record. A blockchain audit trail stores fingerprints of those records and events on a ledger every member can verify, so no single organization controls the evidence.

## Where ClickMasters Fits

We design and build verification layers for healthcare networks: permissioned ledgers and chaincode, FHIR gateway extensions for fingerprinting and Provenance, device and medication provenance flows, key management, and the governance documents members sign. We start from the records you already exchange and the disputes you need to settle, and we tell you when a ledger is not the right answer. We do not claim any design makes a system HIPAA compliant; we build it so your compliance team can assess it.

## Related Guides and Services

- [Healthcare data exchange blockchain development](/services/healthcare-data-exchange-blockchain) for consent registries, record locators, audit anchoring and FHIR gateways.
- [UDI and recall tracing for device manufacturers](/services/blockchain-medical-device-manufacturer) for device identity and service history on a shared ledger.
- [DSCSA tracing and GMP records](/services/blockchain-development-pharmaceutical) for pharmaceutical provenance between trading partners.
- [Patient consent management on blockchain](/blogs/patient-consent-management-blockchain) for shared consent registries mapped to FHIR Consent.
- [Validating medical device traceability data](/blogs/medical-device-traceability-data-validation) for cleaning UDI and component data before it reaches a ledger.
- [Hyperledger Fabric governance](/blogs/permissioned-blockchain-governance-hyperledger-fabric) for membership, configuration and chaincode upgrade decisions.

## Plan a Healthcare Record Verification Pilot

Tell us which organizations exchange records with you, which records cause disputes or rework, and which systems hold them. On a free strategy call we will map one pilot flow, the ledger entries it needs, the FHIR and gateway changes, and the governance questions to settle first.

## Sources

- HL7 FHIR R4: [Provenance](https://hl7.org/fhir/R4/provenance-definitions.html), [Data types (Attachment)](https://hl7.org/fhir/R4/datatypes-definitions.html), [Device](https://hl7.org/fhir/R4/device-definitions.html), [DeviceMetric](https://hl7.org/fhir/R4/devicemetric-definitions.html), [Medication](https://hl7.org/fhir/R4/medication-definitions.html), [Patient $match](https://hl7.org/fhir/R4/patient-operation-match.html).
- HHS / eCFR: [45 CFR 164.312, technical safeguards](https://www.law.cornell.edu/cfr/text/45/164.312); [45 CFR 164.526, amendment of PHI](https://www.law.cornell.edu/cfr/text/45/164.526).
- FDA: [UDI basics](https://www.fda.gov/medical-devices/unique-device-identification-system-udi-system/udi-basics); [21 CFR 830.3](https://www.law.cornell.edu/cfr/text/21/830.3); [21 CFR 820.35](https://www.law.cornell.edu/cfr/text/21/820.35); [Medical device cybersecurity](https://www.fda.gov/medical-devices/digital-health-center-excellence/cybersecurity).
- Drug Supply Chain Security Act definitions: [21 U.S.C. 360eee](https://www.law.cornell.edu/uscode/text/21/360eee).
- NIST: [NIST Retires SHA-1 Cryptographic Algorithm](https://www.nist.gov/news-events/news/2022/12/nist-retires-sha-1-cryptographic-algorithm) (December 2022).
- Hyperledger Fabric: [Private data](https://hyperledger-fabric.readthedocs.io/en/release-2.5/private-data/private-data.html).
- Han, Zhang and Vermund: [Blockchain Technology for Electronic Health Records](https://pmc.ncbi.nlm.nih.gov/articles/PMC9739765/) (IJERPH, 2022).
- [A Patient-Centric Blockchain Framework for Secure Electronic Health Record Management](https://arxiv.org/abs/2511.17464) (arXiv, 2025).
