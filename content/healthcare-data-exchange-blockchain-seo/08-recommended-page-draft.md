# 08 — Recommended Page Draft (v2, 12 December 2026)

Metadata and body are identical to `11-page-content.md` (the build source). Edit 11, then copy here.

- **SEO title:** Healthcare Data Exchange Blockchain Solutions | Clickmasters (560px)
- **Meta description (154):** Healthcare data exchange blockchain development: consent registries, record locators and tamper-evident audit logs beside FHIR and TEFCA. No PHI on-chain.
- **H1:** Healthcare Data Exchange Blockchain Development
- **URL:** /services/healthcare-data-exchange-blockchain (unchanged)
- **[CONFIRM] items:** none in the page. Owner confirmations are listed in file 10 §4.

---

<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research in 01–07; fact-check in 06). Rebuilt 12 December 2026 (v2) after named-competitor review and keyword mapping.
Page type: service depth page under the healthcare industry page (no nav item; nav "Healthcare" points to /industries/blockchain-development-healthcare, which links here with the exact anchor)
SEO title: Healthcare Data Exchange Blockchain Solutions | Clickmasters (560px; "Development | Clickmasters" is 595px and truncates)
Meta description: Healthcare data exchange blockchain development: consent registries, record locators and tamper-evident audit logs beside FHIR and TEFCA. No PHI on-chain.
URL: /services/healthcare-data-exchange-blockchain (unchanged)
Breadcrumb: Home › Services › Healthcare Data Exchange Blockchain
Primary keyword: healthcare data exchange blockchain (development). Secondary: blockchain healthcare data exchange, blockchain healthcare interoperability, FHIR blockchain integration, blockchain healthcare consent management / patient consent management blockchain, healthcare consent registry, blockchain record locator, blockchain healthcare audit trail, tamper-evident healthcare audit logs, healthcare data integrity blockchain, blockchain EHR integration.
Not targeted (owned elsewhere): "blockchain development for healthcare" / "healthcare blockchain development company" / "healthcare blockchain solutions" (broad) / healthcare blockchain cost / "is blockchain HIPAA compliant" / "can PHI be stored on a blockchain" (/industries/blockchain-development-healthcare); clinical trials (/case-studies/case-study-clinical-trial-blockchain); DSCSA (/industries/blockchain-development-supply-chain); pharma (/services/blockchain-development-pharmaceutical); medical devices (/services/blockchain-medical-device-manufacturer); Fabric setup (/services/hyperledger-fabric-network-setup); consortium governance (/process/enterprise-blockchain-governance); on-chain vs off-chain storage in general (/comparison/on-chain-vs-off-chain-storage); enterprise blockchain cost (/cost/enterprise-blockchain-cost).
Company claims: approved "since 2022", "1,000+ projects", one project lead, client owns code/keys/accounts, four ways to work; Trail of Bits, Certora, Cooley LLP and AWS partnerships (real, /partners). No healthcare client, deployment or outcome is claimed. Not used: client names, prices, timelines, BAAs signed by us, "HIPAA-compliant" as a product property, 24/7, uptime, awards, NDA, fixed price. Not legal advice. External facts are dated and sourced (file 06). The Solidity sketch compiles on solc 0.8.28 with OpenZeppelin Contracts 5.4.0 (12 Dec 2026); it has not been audited or unit-tested.
-->

# Healthcare Data Exchange Blockchain Development

**We develop healthcare data exchange blockchain systems: shared consent registries, record locator services and tamper-evident audit trails that run beside the FHIR APIs, HIEs and TEFCA connections you already use. The ledger records the few facts several organizations must agree on, such as which consents are in force and which member holds records for a patient. Clinical records never go on it; they stay in each organization's systems and move over FHIR as they do today.**

We build for health information exchanges, hospital and health system networks, payers preparing for the 2027 CMS API deadlines, digital health platforms and interoperability vendors, in the US. A shared ledger is useful when independent organizations need one answer on consent, record location or access history and no single member should hold the master copy. When your HIE or a single trusted operator already provides that answer, we will tell you so before you spend money on a network.

**[Book a Free Strategy Call](/contact)** · [See how a request flows](#how-a-healthcare-data-exchange-blockchain-works)

- Building blockchain systems since 2022
- 1,000+ projects delivered
- You own the code, keys and vendor accounts

> - **What you can bring to the first call:** the organizations that need to share consent, record location or audit history; the exchange you run today (HIE, QHIN, direct FHIR or point-to-point interfaces); and the decision you are trying to make. A solution architect will tell you where a ledger helps, where it does not, and what a first phase would include.
> - **The short version:** exchange records over FHIR, TEFCA or your HIE as you do now. Put only network-specific pseudonyms, consent states, locator references, keyed fingerprints and audit anchors on the ledger, and only when several independent parties must rely on them.
> - **What we are not:** we are software engineers, not a covered entity, an HIE, a QHIN, an interface engine vendor or a law firm. We do not describe any system as compliant; your privacy officer and counsel decide that. Nothing on this page is legal advice.

---

## Healthcare Data Exchange Problems We Help Solve

Health data exchange in the US already runs on standards that work without a blockchain. TEFCA, HIEs, Carequality-style networks and FHIR APIs move records between organizations every day. The problems we are asked to solve sit around that exchange, where several organizations must share a fact that none of them controls.

| Problem | Who feels it | What we build | Does it need a ledger? |
|---|---|---|---|
| A patient revokes consent at one organization, and others keep releasing data | HIEs, behavioral health networks, research networks | A shared consent registry every member checks before release | Only if no single trusted operator can hold the consent record for everyone |
| Nobody can say which members hold records for a patient without asking all of them | Regional networks, payer groups, care coordination platforms | A record locator that lists holders and FHIR endpoints, without clinical content | Only if members will not let one operator run the index |
| An access log might have been edited after an incident | Privacy officers, compliance teams, investigators | Audit anchoring: fingerprints of each batch of access events, recorded where no member can change them | Often useful even for a single organization that wants outside verification |
| Payers must track patient opt-in and opt-out choices for the new CMS APIs | Medicare Advantage, Medicaid and exchange plans | An auditable record of each patient's choice per API and purpose | Rarely; a payer's own database usually suffices unless several plans share the record |
| Members dispute who changed a shared record, and when | Multi-party networks of any kind | Versioned entries signed by each member's key | Yes, when members do not trust one administrator |

### Three failure modes in health data exchange ledger projects

1. **Putting PHI, or something that reveals it, on the ledger.** A ledger is copied to every node and cannot be edited. Patient names, encrypted records, plain hashes of a date of birth and medical record number, or a facility type next to a patient key all leave PHI with every node operator, permanently. HHS treats a cloud provider that stores only encrypted ePHI as a business associate even without the key ([HHS](https://www.hhs.gov/hipaa/for-professionals/faq/2076/if-a-csp-stores-only-encrypted-ephi-and-does-not-have-a-decryption-key-is-it-a-hipaa-business-associate/index.html)), and the same reasoning would reach every node.
2. **A network nobody pays to run.** Nodes, onboarding, key management and rule changes cost money every year, and pilots launched without an agreed cost-sharing model tend to stop when the pilot budget ends.
3. **Building a ledger to fix a matching or mapping problem.** A ledger does not move, translate or match records. If records do not line up, it records the same errors faithfully; the fix is an interface engine, FHIR mapping or a better master patient index.

## How Blockchain Works Alongside FHIR, HIEs and TEFCA

Each layer of US health data exchange does a different job. A permissioned ledger adds one narrow layer; it replaces none of the others.

| Layer | What it does | Where a ledger interacts |
|---|---|---|
| FHIR R4 APIs | Standard REST APIs that expose and accept clinical and administrative data from EHRs, payers and apps | The gateway in front of the FHIR server checks the ledger before release; ledger entries map to FHIR Consent, Provenance and AuditEvent resources |
| Health information exchanges | Regional or state networks that route queries, run record locators and master patient indexes, and hold participation agreements | An HIE can host nodes and use the ledger for consent or audit facts that its members want to verify independently |
| TEFCA and QHINs | The federal framework for nationwide exchange between Qualified Health Information Networks under the Common Agreement | None directly. QHIN exchange runs without a ledger; members can apply ledger-held consent before answering a QHIN query |
| Integration infrastructure | Interface engines and integration platforms that translate HL7 v2, C-CDA, X12 and FHIR between systems | Unchanged; the ledger does not translate data. Integration platforms can call the ledger like any other service |
| Permissioned ledger | A shared, append-only record of consent states, locator references, keyed fingerprints and audit anchors, replicated across member nodes | Holds facts, never records; every write is signed by a known member |

### TEFCA and QHINs

TEFCA went live on 12 December 2023 with five Qualified Health Information Networks (QHINs). ASTP/ONC now lists 11, including eHealth Exchange, Epic Nexus, CommonWell, Surescripts and, since 28 November 2025, Oracle Health Information Network, and reports that 464 million documents had been exchanged by the end of 2025 ([ASTP/ONC](https://healthit.gov/resources/data-liquidity-affordability-and-access-the-history-growth-of-tefca/)). HHS said in June 2026 that more than 1 billion health records had been exchanged ([HHS](https://www.hhs.gov/press-room/onc-strengthens-tefca-one-billion-health-records-exchanged.html)). TEFCA defines six exchange purposes: treatment, payment, health care operations, public health, government benefits determination and individual access services. Since January 2025 the rules for QHIN qualification, designation and termination are federal regulation in 45 CFR Part 172 ([HTI-2 final rule](https://www.govinfo.gov/content/pkg/FR-2024-12-16/html/2024-29163.htm)).

TEFCA neither uses nor requires blockchain, and a ledger network is not a QHIN. A ledger can sit beside TEFCA, for example to hold consent decisions that members of a regional network apply before answering a QHIN query, but it should never duplicate QHIN exchange.

### FHIR APIs and US Core

Certified EHRs expose FHIR R4 APIs, and from 1 January 2026 certified health IT must support USCDI version 3 under ASTP/ONC's HTI-1 rule. FHIR R5 was published in March 2023 and FHIR R6 was in ballot during 2026 ([HL7 FHIR history](https://hl7.org/fhir/history.html)); US production systems still run R4. Three FHIR resources matter most for a ledger design: Consent (the patient's decision and its scope), Provenance (who created or changed a record) and AuditEvent (who accessed what). We map ledger entries to these resources so members can read them with the FHIR tooling they already have, which is what FHIR blockchain integration should mean in practice.

### CMS payer APIs and the CMS Interoperability Framework

CMS's Interoperability and Prior Authorization final rule (CMS-0057-F) requires impacted payers, including Medicare Advantage organizations, state Medicaid and CHIP programs and issuers on the federal exchanges, to send prior authorization decisions within 72 hours for expedited and 7 days for standard requests from 1 January 2026, and to run FHIR-based Provider Access, Payer-to-Payer and Prior Authorization APIs primarily from 1 January 2027 ([CMS](https://www.cms.gov/priorities/burden-reduction/overview/interoperability/policies-regulations/cms-interoperability-prior-authorization-final-rule-cms-0057-f)). The Payer-to-Payer API runs on patient opt-in and the Provider Access API lets patients opt out, so payers need a reliable record of each patient's choice.

The voluntary CMS Interoperability Framework, announced with an industry pledge on 30 July 2025, sets criteria for "CMS Aligned Networks". They include a record locator service, consent and access-policy enforcement, a stated purpose for each query, and an accounting of network transactions with audit logs; its FHIR API criteria have been in effect since 4 July 2026 ([CMS](https://www.cms.gov/initiatives/health-technology-ecosystem/overview/interoperability-framework)). Those are the same three jobs a ledger can do. For a network operated by one company, a conventional service will meet them. For a group of independent networks or payers that need one shared consent and audit record, a permissioned ledger is a reasonable design option.

## Healthcare Blockchain Solutions We Develop

Each solution below is a component we design and build. Most projects need one or two of them, not all five.

### Shared consent registries

A consent registry records each patient's consent decision as a versioned entry that every member reads before releasing data. Each entry holds:

- **Patient key:** a network-specific pseudonym derived with a key held by the matching service, never a medical record number, Social Security number or an identifier reused on another network.
- **Scope:** which category of record the decision covers, for example substance use disorder records under 42 CFR Part 2, or a state-law sensitive category.
- **Purpose of use:** a code aligned with TEFCA's exchange purposes, such as treatment or payment.
- **Status, expiry and version:** permit, deny or revoked; an optional end date; and a version number that increases with every change.
- **Form fingerprint:** a keyed hash of the signed consent document.

The ledger records the consent state, not the consent document. The signed form, with the patient's name and signature, stays with the organization that collected it, usually as a FHIR Consent resource or a scanned document in its own systems. The fingerprint lets any member later confirm that the form shown to them is the one the entry refers to.

Before releasing data, a member's FHIR server or gateway reads the current entry for the patient, scope and purpose. A revocation recorded by one member takes effect for every member at the next check, and earlier versions stay visible to auditors. The network rulebook says which members may record which scopes, how a patient revokes consent at any member, and what happens when two members record conflicting decisions. This is what blockchain healthcare consent management looks like when it is built for a regulated network rather than a patient wallet app.

### Record locator services

A record locator answers one question: which members hold records for this patient? Each entry links a network pseudonym to a holding member and a reference to that member's FHIR endpoint, with no clinical content. A requesting member then asks the holders directly over FHIR or through its QHIN, and each holder applies its own access rules and the consent registry before releasing anything.

A locator entry never grants access by itself. It also needs care, because location is sensitive in its own right: an entry showing that a behavioral health clinic or a substance use disorder program holds records for a patient reveals a diagnosis to every node. Locator entries for sensitive record types therefore need consent before they are written, or a coarser category that does not name the facility type. The source organization keeps control throughout: it decides whether to list a patient, and it can withdraw the entry.

### Tamper-evident audit anchoring

Each member keeps its full access logs in its own systems, as it does today, with user names, records touched and reasons. Every few minutes a job groups the latest access events into a batch, computes a Merkle root (one fingerprint that changes if any event in the batch changes) and writes that root to the ledger with the member's identity and a time.

Later, an auditor, an HIE, a patient advocate or an investigator who is shown the log can recompute the root from it and compare. A match shows that the batch has not been altered or had events removed since it was anchored. A mismatch shows that something changed. This supports the HIPAA Security Rule's audit control and integrity standards ([45 CFR 164.312](https://www.law.cornell.edu/cfr/text/45/164.312)) without putting the log itself on a ledger.

What anchoring proves, and what it does not:

- **It proves** that a batch of log entries existed in a given form by a given time, and has not changed since.
- **It does not prove** that the log was complete or accurate when it was written. A system that never logged an access, or logged it wrongly, produces a faithful fingerprint of a wrong log. Logging controls at the source still matter most.
- **It does not prove** that a clinical record is correct. Anchoring a record's fingerprint shows the record has not changed, not that it was right.

### Permissioned network setup and governance

Members, nodes and rules come before code. We design who runs nodes, how members are admitted and removed, who may write which entry types, how keys are issued and revoked, how costs are shared, and what a departing member takes with it. These terms go into a written network rulebook reviewed by each member's privacy officer and counsel. See our [enterprise blockchain governance process](/process/enterprise-blockchain-governance) for how we run that work across organizations.

### FHIR integration and data exchange gateways

The gateway is where the ledger meets clinical systems. In front of each member's FHIR server or integration platform, it derives the network pseudonym, reads the consent entry, applies the member's own access policy, logs the decision and its reason, and feeds the audit anchoring job. Members connect EHRs and payer systems through the integration they already run; the gateway adds the ledger checks without changing how records are mapped or moved. This is the part of blockchain EHR integration that decides whether clinicians and staff notice the ledger at all.

## How a Healthcare Data Exchange Blockchain Works

Here is one request, end to end, on a network that uses all three patterns. Steps 3, 4, 8 and 9 touch the ledger; everything else runs in systems members already operate.

1. **Request.** A clinician's EHR, a payer system or a digital health app asks for a patient's records over FHIR or through its QHIN, with a stated purpose of use.
2. **Identity and pseudonym resolution.** The requester's matching service (an HIE or enterprise master patient index) matches the patient and returns the network pseudonym. Matching happens off-chain; demographics never reach the ledger.
3. **Record discovery.** The gateway looks up the pseudonym in the record locator and gets the list of holding members and their endpoint references.
4. **Consent verification.** Each holder's gateway reads the current consent entry for the pseudonym, scope and purpose, and its version.
5. **Access authorization.** Each holder applies its own policies on top: the requester's identity and role, minimum necessary, state law and any information blocking exception. The ledger informs this decision; it does not make it alone.
6. **FHIR record exchange.** Holders that approve return records directly to the requester over FHIR or the QHIN connection. Records never pass through the ledger.
7. **Audit event recording.** Both sides write the release or denial, with its reason, to their own audit logs as FHIR AuditEvent entries.
8. **Anchoring.** Each member's anchoring job writes the Merkle root of its latest batch of audit events to the ledger.
9. **Integrity verification.** At any later point, an auditor recomputes the root from the log they are given and compares it with the anchored value.

### Three illustrative architectures

These are illustrative designs, not client deployments. They show how the pieces fit for three common situations.

| | Regional consent for sensitive records | Payer opt-in records for CMS APIs | Cross-network access audit |
|---|---|---|---|
| Business problem | Members release substance use disorder records under different, out-of-date consent copies | Several health plans must honor each member's opt-in and opt-out choices for Payer-to-Payer and Provider Access APIs | Investigators cannot verify that access logs from different networks are complete and unaltered |
| Organizations | Health systems, behavioral health providers and a regional HIE | A group of Medicaid managed care and Medicare Advantage plans in one state | Several HIEs or aligned networks |
| Existing infrastructure | EHRs with FHIR R4 APIs; the HIE connects to a QHIN | Claims systems, FHIR payer APIs, member portals | Each network's own audit logging |
| Ledger component | Consent states keyed by network pseudonym, Part 2 scope and purpose | Opt-in and opt-out state per member pseudonym and API | Merkle roots of audit batches, per network and time |
| Off-chain component | Signed consent forms, pseudonym keys at the HIE, all records | Member records, claims, opt-in forms | Full audit logs with user detail |
| Data exchanged | Records over the HIE or FHIR, only after the consent check | Claims and clinical data over FHIR payer APIs | No clinical data; only log extracts shown to the auditor |
| Consent or access process | Release only if the entry permits the purpose; revocation at any member applies to all | API calls check the current choice; changes are versioned | Not applicable; access to logs follows each network's policy |
| Audit mechanism | Releases and denials logged locally and anchored | Each API disclosure logged and anchored | Anchoring is the product |
| People and governance | Privacy officers approve scope codes; rulebook says who may record Part 2 consent | Plans agree on who records choices and how disputes are settled | Networks agree on batch frequency and who may verify |
| Expected technical outcome | Every member applies the same current consent; revocations apply at the next check | One verifiable history of each patient's choice across plans | Any later change to an anchored log batch is detectable |

For the payer case, a fit check often concludes that each plan's own database is enough. A ledger helps only when several plans must rely on one shared record of choices.

## What Belongs On-Chain and What Must Stay Off-Chain

A ledger is copied to every node and cannot be edited, so anything written to it is held by every member for as long as the network exists. In a permissioned network, every node operator can read every entry. Marking a smart contract variable `private` in Solidity stops other contracts reading it; it does not hide it from node operators, who can read all contract storage and every transaction.

| Can go on the ledger | Why it is acceptable |
|---|---|
| Network-specific pseudonyms derived with a keyed hash (HMAC) | Cannot be reversed or linked to another network without a key held off-chain |
| Consent states: scope code, purpose code, status, expiry, version | Coded facts with no clinical content, keyed by pseudonym |
| Record locator references: holding member and endpoint reference | Says who to ask, not what they hold, if sensitive categories are coarsened |
| Keyed fingerprints of consent forms and documents | Prove a document is unchanged without revealing it |
| Audit anchors: Merkle roots with member and time | Reveal nothing about the events they summarize |

| Never on the ledger | Why | Use instead |
|---|---|---|
| PHI: names, dates of birth, medical record numbers, diagnoses, documents | Every node operator would hold PHI; it could not be disposed of when retention ends or removed after a mistaken disclosure | The record holder's own systems, reached over FHIR |
| Encrypted PHI | HHS treats a cloud provider that stores only encrypted ePHI as a business associate even without the key; encryption can also be broken or keys leaked later, and the ciphertext stays forever | Off-chain encrypted stores under business associate agreements |
| Plain hashes of small values (date of birth plus MRN, SSN) | Can be reversed by hashing every possible value | Keyed hashes whose key never leaves the record holder |
| One patient identifier reused across networks | Lets anyone who sees two ledgers link a patient's activity | A network-specific pseudonym per patient |
| Facility type, provider specialty or free-text purpose next to a patient key | Reveals sensitive care, such as a Part 2 program or reproductive health services | Coarse scope codes, consent before writing |
| Signed consent documents | Contain the patient's name and signature | The collecting organization's systems; only a fingerprint on-chain |
| Consumer health data outside HIPAA | State laws such as Washington's give a right to deletion that reaches backups | Off-chain stores with a deletion workflow |

Two platform changes matter. Hyperledger Fabric 2.5, released in March 2023, added `PurgePrivateData`, which deletes private data from peers while "leaving behind a hash of the data on the blockchain to serve as immutable evidence" ([Fabric docs](https://hyperledger-fabric.readthedocs.io/en/release-2.5/private-data/private-data.html)). And Hyperledger Besu deprecated its Tessera-based private transactions in version 24.12.0 and removed them in 25.6.0 in 2025 ([LF Decentralized Trust](https://www.lfdecentralizedtrust.org/blog/sunsetting-tessera-and-simplifying-hyperledger-besu)), so older designs that relied on Besu privacy groups for confidential health data need to move that data off-chain.

HIPAA's right to amend does not conflict with this design. A covered entity makes an accepted amendment by identifying the affected records and appending the amendment or linking to it ([45 CFR 164.526](https://www.law.cornell.edu/cfr/text/45/164.526)). When the ledger holds only pointers and fingerprints, the record holder updates its record and the ledger records a new version. Our [on-chain vs off-chain storage comparison](/comparison/on-chain-vs-off-chain-storage) covers the general trade-offs beyond healthcare.

### A consent registry contract, written to fail safely

An earlier version of this page showed a consent contract that stored the patient's wallet address, the provider's address and a free-text purpose in public storage, built each consent ID from those values so a second grant silently overwrote the first, had no way to revoke consent, and emitted an event it never declared, so it would not compile. Here is a safer sketch for a permissioned EVM network. It compiles on Solidity 0.8.28 with OpenZeppelin Contracts 5.4; it is a teaching example, not audited production code.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {AccessControl} from "@openzeppelin/contracts/access/AccessControl.sol";

// Sketch for a permissioned EVM network. No PHI and no patient wallets.
// Every node operator can read all storage and events, so nothing here
// may identify a patient to anyone without access to members' systems.
contract ConsentRegistry is AccessControl {
    // Granted and revoked only by the network's governance multisig.
    bytes32 public constant MEMBER_ROLE = keccak256("MEMBER_ROLE");

    enum Status { None, Permit, Deny, Revoked }

    struct Entry {
        Status status;
        uint32 version;
        uint64 expiresAt;   // 0 = no expiry
        uint64 recordedAt;
        bytes32 formHash;   // keyed fingerprint of the signed form, held off-chain
        address recordedBy; // the member organization's signing key
    }

    // key = keccak256(abi.encode(networkPatientId, scopeCode, purposeCode)),
    // computed off-chain. networkPatientId is a keyed pseudonym (HMAC) that
    // cannot be derived from demographics and is never reused on another network.
    mapping(bytes32 => Entry) private entries;

    event ConsentRecorded(
        bytes32 indexed key,
        Status status,
        uint32 version,
        uint64 expiresAt,
        bytes32 formHash,
        address indexed recordedBy
    );

    error InvalidStatus();
    error AlreadyExpired();
    error MissingForm();
    error StaleVersion(uint32 current);

    constructor(address governance) {
        _grantRole(DEFAULT_ADMIN_ROLE, governance);
    }

    // Writes a new version. expectedVersion stops two members from
    // overwriting each other's change without seeing it.
    function record(
        bytes32 key,
        Status status,
        uint64 expiresAt,
        bytes32 formHash,
        uint32 expectedVersion
    ) external onlyRole(MEMBER_ROLE) {
        if (status == Status.None) revert InvalidStatus();
        if (expiresAt != 0 && expiresAt <= block.timestamp) revert AlreadyExpired();
        if (status == Status.Permit && formHash == bytes32(0)) revert MissingForm();

        Entry storage e = entries[key];
        if (e.version != expectedVersion) revert StaleVersion(e.version);

        e.status = status;
        e.version = expectedVersion + 1;
        e.expiresAt = expiresAt;
        e.recordedAt = uint64(block.timestamp);
        e.formHash = formHash;
        e.recordedBy = msg.sender;

        emit ConsentRecorded(key, status, e.version, expiresAt, formHash, msg.sender);
    }

    // What a gateway applies before release. An expired entry reads as None,
    // so the default is "no consent on file", never an implied permit.
    function current(bytes32 key)
        external
        view
        returns (Status status, uint32 version, bool expired)
    {
        Entry storage e = entries[key];
        expired = e.expiresAt != 0 && block.timestamp >= e.expiresAt;
        status = expired ? Status.None : e.status;
        version = e.version;
    }
}
```

What the sketch shows, and what it leaves to you:

- **Roles:** only the governance multisig can grant or remove `MEMBER_ROLE`, so admitting a member is a governance decision, not a code change.
- **Versioning:** every change increments the version, and `expectedVersion` rejects a write based on a stale read. Storage keeps only the current entry; the full history lives in the `ConsentRecorded` events, which every node retains.
- **Revocation and expiry:** a member records `Revoked` like any other status. An expired entry reads as `None`, so a gateway treats it as no consent on file.
- **Not covered here:** which members may record which scopes, how conflicting decisions are resolved, and key rotation. Those belong in the rulebook, and some may be enforced in a later version of the contract.
- **Privacy:** `private` does not make the mapping confidential. Every node can read every entry, which is why the key is a keyed pseudonym and the form is only a fingerprint.

On Hyperledger Fabric the same logic is chaincode, and membership comes from the network's certificate authorities instead of `AccessControl`. We write and test contracts and chaincode under our [smart contract development](/services/smart-contract-development) practice.

## Blockchain Platforms for Healthcare Data Exchange

| Option | Suits | Watch for |
|---|---|---|
| Hyperledger Fabric | Known members that want channels, private data collections and purge of private data | Smaller developer pool than EVM; chaincode in Go, Java or JavaScript |
| Permissioned EVM network (for example Besu) | Teams that want Solidity, standard tooling and audit firms familiar with EVM code | No private transactions since Besu 25.6.0; every member sees every entry |
| Public-chain anchoring | Fingerprints that anyone outside the network must be able to verify | Only fingerprints and roots; fees and finality vary by chain |
| No ledger | One trusted operator, or an HIE or QHIN that already provides consent and audit records | Usually the cheapest answer, and often the right one |

The decisions we settle with you before any code:

1. **The job:** consent registry, record locator, audit anchoring, or a combination. Each has a different read and write pattern and different privacy risks.
2. **Members and operators:** who runs nodes, who pays, how a member joins and leaves, and what it takes with it.
3. **Platform:** from the table above. See [Hyperledger Fabric vs Ethereum](/comparison/hyperledger-fabric-vs-ethereum) and our [Hyperledger development](/technologies/hyperledger-development) work.
4. **Identifiers:** a network-specific pseudonym derived with a key held by the matching service.
5. **Consent vocabulary:** scope and purpose codes that map to FHIR Consent and TEFCA's exchange purposes, including Part 2 and state-law categories.
6. **Information blocking review:** every rule that withholds data is matched to an exception or a patient's choice, and every denial is logged with its reason.
7. **Keys:** member signing keys in hardware security modules or cloud key services, with rotation and revocation; see [key management](/process/crypto-wallet-key-management).
8. **Retention and exit:** what happens to locator entries and consent history when a member leaves or a retention period ends, given that the ledger cannot be edited.
9. **Test data:** synthetic patients only in development and test, so builders never need PHI to do their work.

## Healthcare Privacy, Standards and Regulatory Considerations

This summary is current to 12 December 2026. It is not legal advice, and it separates what the law requires from what we recommend as engineering practice. Every engagement maps the rules that apply with your privacy officer and counsel.

### HIPAA

**What the law requires:** the Security Rule requires audit controls, integrity protections, person or entity authentication and transmission security, with encryption an addressable specification today ([45 CFR 164.312](https://www.law.cornell.edu/cfr/text/45/164.312)). Any party that creates, receives, maintains or transmits PHI for a covered entity is a business associate and needs a business associate agreement. The January 2025 proposal would make encryption and multi-factor authentication mandatory, but it is still a proposal, now projected for July 2027 ([Holland & Knight, July 2026](https://www.hklaw.com/en/insights/publications/2026/07/hipaa-security-rule-amendments-now-projected-for-july-2027)).

**What we recommend:** treat ledger nodes, gateways and anchoring jobs as part of your HIPAA risk analysis and asset inventory. A ledger can support the audit and integrity controls; it does not replace risk analysis, access management or contingency planning, and no technology is compliant on its own. Keeping PHI off the ledger keeps node operators from holding PHI through the ledger. It does not change the position of anyone who handles PHI off-chain, including integration engineers with access to production systems, so ask every vendor, including us, whether its people will touch PHI. Whether any party needs a business associate agreement is a question for your counsel.

### Information blocking

Under the 21st Century Cures Act rules in 45 CFR Part 171, providers, certified health IT developers and health information networks or exchanges must not interfere with access, exchange or use of electronic health information except as an exception allows. A health information network is defined by function: an entity that "determines, controls, or has the discretion to administer any requirement, policy, or agreement" for exchange among more than two unaffiliated entities for treatment, payment or operations ([45 CFR 171.102](https://www.law.cornell.edu/cfr/text/45/171.102)). A consortium that runs a shared consent registry can meet that definition. Developers and networks face civil money penalties of up to $1 million per violation since 1 September 2023. We found no public OIG penalty as of December 2026, but ASTP/ONC began enforcement against certified developers in February 2026. Consent logic must therefore deny only what law or a patient's choice requires, and log why.

### Substance use disorder records, state laws and non-HIPAA health data

The 2024 Part 2 rule aligned much of Part 2 with HIPAA but kept separate consent and redisclosure limits for substance use disorder records; compliance has been required since 16 February 2026. Washington's My Health My Data Act, in force since 31 March 2024, requires consent to collect and share consumer health data outside HIPAA and gives consumers a right to deletion "including archived or backup systems", with a delay of up to six months to restore an archive ([RCW 19.373.040](https://app.leg.wa.gov/RCW/default.aspx?cite=19.373.040)). New York's Health Information Privacy Act passed the legislature in January 2025 and was vetoed on 19 December 2025. Health apps outside HIPAA also fall under the FTC's Health Breach Notification Rule as amended from 29 July 2024 ([FTC](https://www.ftc.gov/news-events/news/press-releases/2024/04/ftc-finalizes-changes-health-breach-notification-rule)). For any of these data, an immutable store is a legal risk, which is why the ledger holds pointers and fingerprints only.

### What Changed in 2025 and 2026

| Date | Change | What it means for a ledger design |
|---|---|---|
| 6 Jan 2025 | HHS proposes a major HIPAA Security Rule update, including required encryption, multi-factor authentication and an asset inventory with a map of ePHI flows ([Federal Register](https://www.govinfo.gov/content/pkg/FR-2025-01-06/html/2024-30983.htm)) | Ledger nodes, gateways and anchoring jobs belong in the asset inventory and data-flow map |
| 15 Jan 2025 | HTI-2 takes effect: TEFCA QHIN rules become 45 CFR Part 172 | QHIN status is a federal designation; a ledger network is not a QHIN |
| 18 Jun 2025 | A federal court vacates most of the 2024 reproductive health privacy rule (Purl v. HHS) | Sensitive-service consent still turns on state law; scope codes must allow it |
| 2025 | Hyperledger Besu removes private transactions (version 25.6.0) | Confidential data must live off-chain on Besu networks |
| 30 Jul 2025 | CMS Interoperability Framework and industry pledge announced | Record locator, consent enforcement and audit criteria for aligned networks |
| 4 Aug 2025 | HTI-4 published with CMS's FY2026 payment rule: certification criteria for FHIR-based electronic prior authorization and e-prescribing | Prior authorization status moves to FHIR, which a shared ledger can reference |
| 4 Sep 2025 | ASTP/ONC and OIG enforcement alert on information blocking ([ASTP/ONC](https://healthit.gov/information-blocking/enforcement-alert/)) | Consent logic that withholds data must fit an information blocking exception |
| 28 Nov 2025 | Oracle Health Information Network becomes the 11th QHIN | More exchange runs through TEFCA; ledgers should add facts, not duplicate it |
| 1 Jan 2026 | CMS-0057-F prior authorization timeframes apply; USCDI v3 becomes the certification baseline | Payers need structured status and opt-in records |
| 16 Feb 2026 | Compliance date for the 2024 42 CFR Part 2 rule on substance use disorder records | Part 2 consent scope and redisclosure limits in the consent registry |
| Feb 2026 | ASTP/ONC begins issuing information blocking notices of nonconformity to certified developers | Enforcement is active; networks are actors under the same rules |
| 26 Jun 2026 | HHS reports more than 1 billion records exchanged through TEFCA | Document exchange works at scale; the gap is shared consent and audit |
| Jul 2026 | The Security Rule final action date moves to July 2027 on HHS's regulatory agenda | The current Security Rule still applies |
| 4 Jul 2026 | CMS Interoperability Framework FHIR API criteria in effect | Aligned networks must meet record locator, consent and audit criteria |
| Oct 2026 | HTI-5 final rule removes 14 of 60 certification criteria and leaves the information blocking rules unchanged ([ASTP/ONC](https://www.healthit.gov/hti5)) | Certification shifts toward FHIR APIs |
| 19 Nov 2026 | HHS finalizes a Privacy Rule change: individuals must get access to their records within 15 calendar days, with one 30-day extension, with compliance due in July 2027 ([HHS final rule](https://public-inspection.federalregister.gov/2026-23429.pdf)) | Records must be produced from source systems quickly; a record locator helps find them |
| 1 Jan 2027 | CMS-0057-F Provider Access, Payer-to-Payer and Prior Authorization APIs due | Payers need an auditable record of patient opt-in and opt-out choices |

## What Healthcare Blockchain Deployments Show

Healthcare has more blockchain pilots than production networks. The ones that lasted are administrative and multi-party, and none of them puts patient records on a ledger. Blockchain is not the standard for US patient record exchange; FHIR, HIEs and TEFCA are.

| Network | What it does | Stage | Status (December 2026) |
|---|---|---|---|
| Synaptic Health Alliance | Provider directory data shared between payers and data suppliers | Pilot from 2018, then reported production | Described as moved to production in February 2022 ([Managed Healthcare Executive](https://www.managedhealthcareexecutive.com/view/synaptic-health-alliance-from-blockchain-pilot-to-real-world-savings)); we found no public update since |
| MediLedger (Chronicled) | Contract pricing, eligibility and chargeback records between drug manufacturers, wholesalers and purchasing groups | Production, vendor-reported | Operating according to the vendor. Its DSCSA product verification service was [acquired by NABP](https://nabp.pharmacy/news/news-releases/nabp-acquires-patient-safety-tool-from-chronicled-inc/) in June 2023. Not patient data |
| Estonia e-health with Guardtime KSI | Fingerprints of health record updates and access logs | Production, announced 2016 | Records stay in conventional databases; the ledger proves integrity. We found no public status update since the 2016 announcements |
| Avaneer Health | Payer and provider network, launched with a $50 million seed round in January 2022 and described then as built on blockchain and FHIR | Production network; blockchain role no longer stated | Its current site and its [Coverage Direct launch](https://prnewswire.com/news-releases/avaneer-health-announces-the-launch-of-its-coverage-direct-solution-302152146.html) describe a decentralized, peer-to-peer network and do not mention blockchain |
| Change Healthcare Intelligent Healthcare Network | Claims status events on Hyperledger Fabric, announced in January 2018 | Historical | No public update since 2019; Change Healthcare is part of Optum |
| MIT MedRec | Ethereum prototype for record access permissions, 2016 | Research prototype | Not a production system |

A 2024 review of distributed ledgers for EHR interoperability found that "many blockchain-based frameworks are still in the prototype stage, requiring further testing and real-world validation" ([Healthcare, October 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11477175/)). Two lessons follow. Networks last when they remove a cost members already pay, such as chargeback disputes or directory errors. And patient-held records and general-purpose data sharing on a ledger have not reached production in the US, because FHIR and TEFCA solved document exchange without one.

Drug supply chain tracing is a separate case. DSCSA requires interoperable electronic tracing, which FDA's standards guidance recommends doing with GS1 EPCIS, not blockchain; small dispensers are exempt until 27 November 2027 ([FDA](https://www.fda.gov/drugs/drug-supply-chain-security-act-dscsa/exemptions-under-drug-supply-chain-security-act)). We cover it on our page on [blockchain development for supply chain](/industries/blockchain-development-supply-chain).

## When Blockchain Is Not the Right Solution

We recommend against a ledger in these situations, and we put that recommendation in writing:

- **A conventional database is enough.** One organization runs the service and the others accept its reports. A database with a signed, append-only audit log costs less and is simpler to run.
- **A single trusted operator already exists.** Your members exchange through an HIE or a QHIN whose consent and audit records they trust. A ledger would duplicate it.
- **The real problem is patient matching.** If records do not link to the right patient, a ledger will record the wrong links faithfully. Improve the master patient index first.
- **The real problem is data quality or EHR mapping.** A ledger does not translate or clean data. Fix the FHIR mapping and terminology first.
- **There is no multi-party governance need.** If no group of independent organizations has to agree on a shared fact, a ledger adds cost without adding trust.
- **Nobody will fund the network.** Nodes, onboarding, support and rule changes cost money every year after the pilot. Several healthcare consortia stalled for this reason.
- **The plan puts PHI on-chain.** Including encrypted PHI or consumer health data. We will not build that.
- **The goal is a patient data marketplace or a health data token** without a clear legal basis for selling or sharing the data.

## Our Healthcare Blockchain Development Process

We run every engagement through LEDGER, a six-stage method. Each stage ends with a document your privacy, legal, clinical and engineering teams can review before the next one starts.

| Stage | What we do | What you receive |
|---|---|---|
| **L**ocate the data boundary | Map which data is PHI or consumer health data, which systems hold it, and the few non-identifying facts members would share | Data boundary map |
| **E**valuate fit | Compare a ledger with your HIE, a QHIN connection or a single-operator database | Architecture assessment with a written build or no-build recommendation |
| **D**esign the network and rulebook | Platform, identifiers, consent vocabulary, node ownership, cost sharing and member exit, reviewed with your privacy officer and counsel | Network rulebook and solution architecture |
| **G**ateways and contracts | Build the consent registry, record locator or audit anchoring service, the contracts or chaincode, and the FHIR gateways, tested with synthetic data on infrastructure such as [AWS](/partners/partners-aws-blockchain) | Tested release and integration test report |
| **E**xamine | Coordinate an independent smart contract review of a frozen commit through firms such as [Trail of Bits](/partners/partners-trail-of-bits) or [Certora](/partners/partners-certora), a privacy review of every field written on-chain, and a mock access request and revocation; see our [smart contract audit process](/process/smart-contract-audit-process) | Review findings and fixes, launch runbook |
| **R**un and support | Deployment, monitoring, member onboarding and rule changes through the network's governance; see [blockchain maintenance and support](/services/blockchain-post-launch-support) | Monitoring dashboards and an operations handbook |

Where you want outside counsel involved, we work with law firms such as [Cooley LLP](/partners/partners-blockchain-legal-counsel); your own healthcare counsel decides the HIPAA, Part 2 and state-law questions. One project lead runs your engagement from discovery to launch, and you choose how to work with us:

- **Full build:** we design, build, test and launch the service and its FHIR integrations.
- **Team extension:** our engineers join your interoperability or platform team.
- **Architecture only:** we design the network, the on-chain and off-chain split and the governance terms; your team or vendor builds it.
- **Takeover or rescue:** we review a stalled pilot or an existing healthcare ledger, starting with a [technical due diligence review](/tools/blockchain-technical-due-diligence).

For budget planning, see the [enterprise blockchain cost guide](/cost/enterprise-blockchain-cost). A written scope and estimate follows the first discovery stage.

## Why Choose Clickmasters for Healthcare Data Exchange

Buyers usually compare us with two other kinds of provider: interoperability platforms that move records (interface engines, FHIR API platforms and QHINs), and general blockchain development agencies. We are neither, and the difference matters.

| What you need | Clickmasters | Typical blockchain development agency | Typical interoperability platform |
|---|---|---|---|
| Moving records between systems | We use your existing FHIR, HIE or QHIN exchange | Often proposes moving records onto a chain | Core product |
| Consent shared across independent organizations | Designed as a versioned registry with FHIR Consent mapping | Usually described as "patient-controlled access" without a consent model | Usually per platform, held by the operator |
| PHI on the ledger | Never, including encrypted PHI and guessable hashes | Often stored on-chain or on IPFS "encrypted" | Not applicable |
| FHIR, TEFCA and CMS API rules | Covered in design, with sourced dates | Rarely mentioned | Covered for exchange |
| Compliance language | No compliance claims; your counsel decides | Often claims the system is "HIPAA compliant" | Platform certifications for its own service |
| A recommendation not to build | Written into the fit assessment | Rare | Not applicable |
| Code and keys | You own the code, contracts, keys and vendor accounts | Varies | Platform-owned |
| Healthcare proof | We do not claim healthcare client deployments we cannot show; our healthcare examples on this site are illustrative | Varies; often unnamed or non-healthcare | Named customers |

Clickmasters has built blockchain systems since 2022 across 1,000+ projects. That experience is in blockchain engineering, governance and security reviews generally; for healthcare we show architectures and illustrative case studies, and we say plainly which is which.

## Related Services and Guides

- [Blockchain development for healthcare](/industries/blockchain-development-healthcare) for every healthcare use case, platform choice and cost range.
- [Enterprise blockchain solutions](/services/enterprise-blockchain-solutions) for shared ledgers between organizations in any industry.
- [Hyperledger Fabric network setup](/services/hyperledger-fabric-network-setup) if your members choose Fabric.
- [Clinical trial data on blockchain](/case-studies/case-study-clinical-trial-blockchain), an illustrative case study of fingerprinting trial records.
- [Blockchain for medical device manufacturers](/services/blockchain-medical-device-manufacturer) and [pharmaceutical blockchain development](/services/blockchain-development-pharmaceutical) for the manufacturing side of healthcare.
- [Enterprise blockchain vendor evaluation](/resources/enterprise-blockchain-vendor-evaluation) for questions to ask any vendor, including us.
- [Blockchain consulting](/services/blockchain-consulting) for a fit assessment before any build.

## Frequently Asked Questions

### What is a healthcare data exchange blockchain?

A permissioned ledger shared by organizations that exchange health data, used to record facts they must agree on: consent decisions, which member holds records for a patient, and fingerprints of access logs. The records themselves stay in each organization's systems and move over FHIR APIs, an HIE or TEFCA. The ledger holds pseudonymous identifiers, codes and fingerprints, never PHI.

### Does TEFCA use or require blockchain?

No. TEFCA exchange runs between Qualified Health Information Networks under the Common Agreement and 45 CFR Part 172, with no blockchain involved. A ledger can complement it, for example by holding consent decisions that members of a regional network apply before answering queries, but it should not duplicate QHIN exchange.

### How does a blockchain consent registry work with FHIR?

Each member records consent decisions as ledger entries keyed by a pseudonymous patient identifier, with scope, purpose, status, expiry and version. The signed form stays off-chain as a FHIR Consent resource or document, and only its fingerprint is recorded. A member's FHIR server or gateway checks the current entry before releasing data, so a revocation recorded by one member applies to all.

### Does a record locator give access to patient records?

No. A locator entry only says which member holds records for a pseudonymous patient and where to ask. The requester still has to request the records from the holder over FHIR or a QHIN, and the holder applies its own policies and the consent registry before releasing anything. Because location can reveal sensitive care, entries for sensitive record types need consent before they are written.

### What does blockchain audit anchoring prove?

It proves that a batch of access-log entries existed in a given form by a given time and has not been changed or trimmed since, because the anchored fingerprint would no longer match. It does not prove that the log was complete or accurate when written, and it does not make an incorrect clinical record correct. The full logs stay in each member's systems.

### How is this different from an interface engine, FHIR platform or QHIN?

Those move and translate records between systems, and most health data exchange needs only them. A ledger adds a shared record of consent, record location or audit history that several independent organizations can verify without trusting one operator. If one trusted operator already provides those records, you do not need a ledger.

### Can a blockchain network be accused of information blocking?

Yes, if it meets the definition of a health information network: an entity that controls the policies or agreements for exchange among more than two unaffiliated organizations for treatment, payment or operations. Its consent logic must withhold data only where law, a patient's choice or an information blocking exception allows, and it should log the reason for each denial. Developers and networks face penalties of up to $1 million per violation.

### How does an immutable ledger handle deletion requests?

By never holding the data that must be deleted. Washington's My Health My Data Act gives consumers a right to delete consumer health data, including from archives and backups. If the ledger holds only keyed fingerprints and pseudonyms, deleting the record and the key held off-chain leaves on-chain entries that point to nothing and reveal nothing. Fabric 2.5 can also purge private data from peers.

### Which platform suits a health data exchange ledger?

Hyperledger Fabric suits a network of known members that wants channels and purgeable private data. A permissioned EVM network suits teams that want Solidity tooling, but Besu removed its private transactions in 2025, so confidential data must stay off-chain. Public chains suit only fingerprints that anyone must verify. Often the right answer is no ledger at all.

### Is anyone running healthcare blockchain in production?

A few administrative networks: Synaptic Health Alliance for provider directories and MediLedger for pharmaceutical contracts and chargebacks, plus Estonia's 2016 deployment of Guardtime KSI to fingerprint health records and logs. No large US network exchanges patient records on a blockchain; clinical exchange runs on FHIR, HIEs and TEFCA. Most published blockchain designs for health information exchange are still prototypes.

### What drives the cost of a healthcare data exchange ledger?

The number of members and nodes, how many EHR and payer systems need FHIR gateways, the consent vocabulary and governance work, the security and privacy reviews, and the yearly cost of running nodes and onboarding members. The build is often the smaller part; the network has to be funded for as long as it runs. See the [enterprise blockchain cost guide](/cost/enterprise-blockchain-cost) for planning ranges.

## Plan Your Healthcare Data Exchange Project

Tell us which organizations need to share consent, record location or access history, what exchange you run today, and what decision you need to make. In a 30-minute call a solution architect will map where a ledger helps, where your existing exchange already does the job, and what a first phase would include. You receive a written scope and estimate after discovery, or a written recommendation not to build.

**[Book a Free Strategy Call](/contact)**
