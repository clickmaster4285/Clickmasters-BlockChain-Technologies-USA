# 08 — Recommended Page Draft

Metadata and body are identical to `11-page-content.md` (the build source). Edit 11, then copy here.

- **SEO title:** Healthcare Data Exchange Blockchain Systems | Clickmasters
- **Meta description:** Healthcare data exchange blockchain systems beside FHIR and TEFCA: consent registries, record locators and access audit trails, with PHI kept off-chain.
- **URL:** /service/healthcare-data-exchange-blockchain
- **[CONFIRM] items:** none in the page. Owner confirmations are listed in file 10 §3.

---

<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research in 01–07; fact-check in 06)
Page type: service depth page under the healthcare industry page (no nav item; nav "Healthcare" points to /industries/blockchain-development-healthcare, which links here with the exact anchor)
SEO title: Healthcare Data Exchange Blockchain Systems | Clickmasters
Meta description: Healthcare data exchange blockchain systems beside FHIR and TEFCA: consent registries, record locators and access audit trails, with PHI kept off-chain.
URL: /service/healthcare-data-exchange-blockchain
Breadcrumb: Home › Services › Healthcare Data Exchange Blockchain
Primary keyword: healthcare data exchange blockchain (secondary: blockchain health information exchange, blockchain for health data sharing, blockchain consent registry / patient consent management on blockchain, healthcare audit trail blockchain, blockchain record locator, TEFCA and blockchain, PHI on blockchain, information blocking and blockchain networks)
Not targeted (owned elsewhere): "blockchain development for healthcare" / "healthcare blockchain" / "blockchain in healthcare use cases" / healthcare blockchain cost (/industries/blockchain-development-healthcare), "clinical trial blockchain" (/case-studies/case-study-clinical-trial-blockchain), "DSCSA blockchain" / drug supply chain (/industries/blockchain-development-supply-chain), "pharmaceutical blockchain" (/service/blockchain-development-pharmaceutical), "medical device blockchain" (/service/blockchain-medical-device-manufacturer), "Hyperledger Fabric network setup" (/service/hyperledger-fabric-network-setup), "enterprise blockchain governance" / consortium governance (/process/enterprise-blockchain-governance), "on-chain vs off-chain storage" (/comparison/on-chain-vs-off-chain-storage), "enterprise blockchain cost" (/cost/enterprise-blockchain-cost), "Hyperledger Fabric vs Ethereum" (/comparison/hyperledger-fabric-vs-ethereum), insurance claims blockchain (/industries/blockchain-development-insurance).
No [CONFIRM] items are in this file. Company claims: approved "since 2014", "1,000+ projects", US focus, one project lead, client owns code/keys/accounts, independent audit of a frozen commit before launch, four ways to work; Trail of Bits, Certora, Cooley LLP and AWS partnerships (real, /partners). Not used: client names, prices, timelines, BAAs signed by us, "HIPAA-compliant" as a product property, 24/7, uptime, awards, NDA, fixed price. Not legal advice. External facts are dated and sourced (file 06).
-->

# Healthcare Data Exchange Blockchain: Consent, Record Locators and Audit Trails

**A healthcare data exchange blockchain is a shared, permissioned ledger that sits beside the networks that already move health records, such as TEFCA, HIEs and FHIR APIs, and records the facts several organizations must agree on: which consents are in force, which member holds records for a patient, and whether an access log has been altered. The records themselves never go on it. We design and build these consent registries, record locators and audit-anchoring services for health systems, HIEs, payers and digital health companies in the US, and we tell you when your existing exchange already does the job.**

**[Book a Free Strategy Call](/contact)** · [See what changed in 2025 and 2026](#what-changed-in-2025-and-2026)

- Building blockchain systems since 2014
- 1,000+ projects delivered
- You own the code, keys and vendor accounts

> - **Who this is for:** HIEs, health system networks, payers preparing for 2027 API deadlines, and digital health companies that share data across organizations they do not control and need one answer on consent, record location or access history.
> - **The short version:** exchange records over FHIR, TEFCA or your HIE as you do today. Put only pseudonymous identifiers, consent states, keyed fingerprints and access-event digests on the ledger, and only when several independent parties need to rely on them.
> - **What we are not:** we are software engineers, not a covered entity, an HIE, a QHIN or a law firm. We do not describe any system as compliant; your privacy officer and counsel decide that. Nothing on this page is legal advice.

---

## What a Ledger Adds to Health Data Exchange, and What It Does Not

Health data exchange in the US runs on standards that work without a blockchain. TEFCA, Carequality-style networks, state and regional HIEs and FHIR APIs already move records between organizations. A ledger does not replace any of them. It can help with a narrower set of jobs: facts that several organizations need to share and trust when no single member should hold the master copy.

| Exchange job | Handled today by | What a ledger can add |
|---|---|---|
| Moving records between organizations | TEFCA QHINs, HIEs, FHIR APIs, Direct messaging | Nothing. Keep the exchange you have |
| Mapping one EHR's data to another's | FHIR R4, US Core, USCDI, interface engines | Nothing. A ledger does not translate data |
| Matching a patient across organizations | Master patient indexes, HIE matching services | Nothing. Fix matching before anything else |
| Knowing which consents are in force across members | Each organization's own consent records, often on paper or in separate systems | A shared consent registry every member checks before releasing data |
| Knowing which member holds records for a patient | HIE record locator services, QHIN queries | A record locator no single member controls |
| Proving an access history is complete and unaltered | Each member's audit logs | Anchored fingerprints of each batch of access events |
| Proving a document existed in a given form at a given time | Signatures, timestamps, trusted third parties | A fingerprint recorded with a time and signer |

The rule of thumb: if one trusted operator already runs the service and members accept its records, a database with a signed audit log is cheaper and simpler. A ledger earns its cost when several organizations that compete or do not trust one operator need the same answer, and each wants to verify it without asking the others.

## Where the Ledger Sits Beside TEFCA, FHIR APIs and CMS Payer APIs

### TEFCA

TEFCA, the federal framework for nationwide exchange, went live on 12 December 2023 with five Qualified Health Information Networks (QHINs). ASTP/ONC now lists 11, including eHealth Exchange, Epic Nexus, CommonWell, Surescripts and, since 28 November 2025, Oracle Health Information Network, and reports that 464 million documents had been exchanged by the end of 2025 ([ASTP/ONC](https://healthit.gov/resources/data-liquidity-affordability-and-access-the-history-growth-of-tefca/)). HHS said in June 2026 that more than 1 billion health records had been exchanged ([HHS](https://www.hhs.gov/press-room/onc-strengthens-tefca-one-billion-health-records-exchanged.html)). TEFCA defines six exchange purposes: treatment, payment, health care operations, public health, government benefits determination and individual access services. Since January 2025 the rules for QHIN qualification, designation and termination are federal regulation, in 45 CFR Part 172 ([HTI-2 final rule](https://www.govinfo.gov/content/pkg/FR-2024-12-16/html/2024-29163.htm)).

TEFCA neither uses nor requires blockchain. An earlier version of this page said some QHINs were "exploring blockchain-based consent registers"; we found no public evidence of that and removed it. A ledger can sit beside TEFCA, for example to hold consent decisions that members of a regional network apply before answering a QHIN query, but it should never duplicate QHIN exchange.

### FHIR APIs and the data standards

Certified EHRs expose FHIR R4 APIs, and from 1 January 2026 certified health IT must support USCDI version 3 under ASTP/ONC's HTI-1 rule. FHIR R5 was published in March 2023, and FHIR R6 was in ballot during 2026 ([HL7 FHIR history](https://hl7.org/fhir/history.html)); US production systems still run R4. Three FHIR resources matter most for a ledger design: Consent (the patient's decision and its scope), Provenance (who created or changed a record) and AuditEvent (who accessed what). We map ledger entries to these resources so members can read them with the FHIR tooling they already have.

### CMS payer APIs and the CMS Interoperability Framework

CMS's Interoperability and Prior Authorization final rule (CMS-0057-F) requires impacted payers, including Medicare Advantage organizations, state Medicaid and CHIP programs and issuers on the federal exchanges, to send prior authorization decisions within 72 hours for expedited and 7 days for standard requests from 1 January 2026, and to run FHIR-based Provider Access, Payer-to-Payer and Prior Authorization APIs primarily from 1 January 2027 ([CMS](https://www.cms.gov/priorities/burden-reduction/overview/interoperability/policies-regulations/cms-interoperability-prior-authorization-final-rule-cms-0057-f)). The Payer-to-Payer API runs on patient opt-in, and the Provider Access API lets patients opt out, so payers need a reliable record of each patient's choice.

The voluntary CMS Interoperability Framework, announced with an industry pledge on 30 July 2025, sets criteria for "CMS Aligned Networks". They include a record locator service, consent and access-policy enforcement, a stated purpose for each query, and an accounting of network transactions with audit logs, and its FHIR API criteria have been in effect since 4 July 2026 ([CMS](https://www.cms.gov/initiatives/health-technology-ecosystem/overview/interoperability-framework)). Those are the same three jobs a ledger can do. For a network operated by one company, a conventional service will meet them. For a group of independent networks or payers that need one shared consent and audit record, a permissioned ledger is a reasonable design option.

## Three Patterns: Consent Registry, Record Locator and Audit Anchoring

### Consent registry

Each member records a patient's consent decision as an entry: a network-specific pseudonymous patient identifier, a scope code (for example, substance use disorder records under 42 CFR Part 2), a purpose code aligned with TEFCA's exchange purposes, a status, an expiry and a version. The signed consent form stays with the organization that collected it; the ledger holds only a keyed fingerprint of it. Before releasing records, a member's FHIR server or gateway checks the current entry. A revocation recorded by one member takes effect for every member at the next check, and the history of versions stays visible to auditors.

### Record locator

The registry lists which members hold records for a pseudonymous identifier, with a pointer to the holder's FHIR endpoint and no clinical content. A requesting member asks the holders directly over FHIR or through its QHIN, and each holder applies its own access rules. The locator only answers "who has something", which is itself sensitive: an entry showing that a behavioral health clinic or a substance use disorder program holds records reveals a diagnosis. Locator entries for sensitive record types therefore need consent before they are written, or a coarser category that does not name the facility type.

### Audit anchoring

Each member's systems keep full access logs as they do today. Every few minutes, a job computes a Merkle root, a single fingerprint of the latest batch of access events, and writes it to the ledger with the member's identity and a time. Later, a member, an HIE, a patient advocate or an investigator can check that the log they are shown produces the same root, which makes deletion or alteration detectable. This supports the HIPAA Security Rule's audit control and integrity standards ([45 CFR 164.312](https://www.law.cornell.edu/cfr/text/45/164.312)) without putting the log itself on a ledger. Estonia has fingerprinted its national health record updates and access logs with Guardtime's KSI since 2016, a long-running example of this pattern.

### A consent registry contract, written to fail safely

The previous version of this page showed a consent contract that stored the patient's wallet address, the requesting provider's address and a free-text purpose in public storage, built each consent ID from those three values so a second grant silently overwrote the first, had no function to revoke consent, and emitted an event it never declared, so it would not compile. A safer sketch for a permissioned EVM network:

```solidity
// Sketch for a permissioned EVM network. No PHI, no patient wallet.
// Only member organizations write; every node can read, so nothing here
// may identify a patient to someone without access to members' systems.
import {AccessControl} from "@openzeppelin/contracts/access/AccessControl.sol";

contract ConsentRegistry is AccessControl {
    bytes32 public constant MEMBER_ROLE = keccak256("MEMBER_ROLE");
    enum Status { None, Permit, Deny, Revoked }

    struct Entry {
        Status status;
        uint32 version;
        uint64 expiresAt;   // 0 = no expiry
        bytes32 formHash;   // keyed fingerprint of the signed form, held off-chain
        address recordedBy; // member organization
    }

    // key = keccak256(networkPatientId, scopeCode, purposeCode), where
    // networkPatientId is a keyed pseudonym that cannot be guessed from PHI
    mapping(bytes32 => Entry) private entries;

    event ConsentRecorded(bytes32 indexed key, Status status, uint32 version, bytes32 formHash);

    constructor(address admin) { _grantRole(DEFAULT_ADMIN_ROLE, admin); }

    function record(bytes32 key, Status status, uint64 expiresAt, bytes32 formHash)
        external onlyRole(MEMBER_ROLE)
    {
        require(status != Status.None, "status");
        Entry storage e = entries[key];
        e.version += 1;               // every change is a new version, never an overwrite
        e.status = status;
        e.expiresAt = expiresAt;
        e.formHash = formHash;
        e.recordedBy = msg.sender;
        emit ConsentRecorded(key, status, e.version, formHash);
    }

    function current(bytes32 key) external view returns (Status, uint32) {
        Entry storage e = entries[key];
        if (e.expiresAt != 0 && block.timestamp >= e.expiresAt) return (Status.None, e.version);
        return (e.status, e.version);
    }
}
```

`private` stops other contracts reading the mapping; it does not hide anything from node operators, who can read all contract storage. That is why the key is a keyed pseudonym and the form is only a fingerprint. On Hyperledger Fabric the same logic is chaincode, and the membership roles come from the network's certificate authority instead of `AccessControl`.

## What Never Goes On-Chain

A ledger is copied to every node and cannot be edited, so anything written to it is held by every member for as long as the network exists.

| Never on the ledger | Why | Use instead |
|---|---|---|
| PHI: names, dates of birth, medical record numbers, diagnoses, documents | Every node operator would hold PHI; it could not be disposed of when retention ends or removed after a mistaken disclosure | The record holder's own systems, reached over FHIR |
| Encrypted PHI | HHS guidance treats a cloud provider that stores only encrypted ePHI, even without the key, as a business associate ([HHS](https://www.hhs.gov/hipaa/for-professionals/faq/2076/if-a-csp-stores-only-encrypted-ephi-and-does-not-have-a-decryption-key-is-it-a-hipaa-business-associate/index.html)); the same reasoning would reach node operators | Off-chain encrypted stores under business associate agreements |
| Plain hashes of small values (date of birth plus MRN, SSN) | Can be reversed by hashing every possible value | Keyed hashes (HMAC) whose key never leaves the record holder |
| One patient identifier reused across networks | Lets anyone who sees two ledgers link a patient's activity | A network-specific pseudonym per patient |
| Facility type, provider specialty or free-text purpose next to a patient key | Reveals sensitive care, such as a Part 2 program or reproductive health services | Coarse scope codes, consent before writing |
| Consumer health data outside HIPAA | State laws such as Washington's give a right to deletion that reaches backups | Off-chain stores with a deletion workflow |

Two platform changes matter here. Hyperledger Fabric 2.5, released in March 2023, added `PurgePrivateData`, which deletes private data from peers while "leaving behind a hash of the data on the blockchain to serve as immutable evidence" ([Fabric docs](https://hyperledger-fabric.readthedocs.io/en/release-2.5/private-data/private-data.html)). And Hyperledger Besu deprecated its Tessera-based private transactions in version 24.12.0 and removed them in 25.6.0 in 2025 ([LF Decentralized Trust](https://www.lfdecentralizedtrust.org/blog/sunsetting-tessera-and-simplifying-hyperledger-besu)), so older designs that relied on Besu privacy groups for confidential health data need to move that data off-chain.

HIPAA's right to amend does not conflict with this design. A covered entity makes an accepted amendment by identifying the affected records and appending the amendment or linking to it ([45 CFR 164.526](https://www.law.cornell.edu/cfr/text/45/164.526)). When the ledger holds only pointers and fingerprints, the record holder updates its record and the ledger records a new version.

## What Changed in 2025 and 2026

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
| 26 Jun 2026 | HHS reports more than 1 billion records exchanged through TEFCA | Document exchange is solved at scale; the gap is shared consent and audit |
| Jul 2026 | The Security Rule final action date moves to July 2027 on HHS's regulatory agenda | The current Security Rule still applies |
| 4 Jul 2026 | CMS Interoperability Framework FHIR API criteria in effect | Aligned networks must meet record locator, consent and audit criteria |
| 26 Aug 2026 | FDA extends DSCSA exemptions for small dispensers to 27 November 2027 ([FDA](https://www.fda.gov/drugs/drug-supply-chain-security-act-dscsa/exemptions-under-drug-supply-chain-security-act)) | Drug tracing timelines continue to move; DSCSA does not require blockchain |
| Oct 2026 | HTI-5 final rule removes 14 of 60 certification criteria and leaves the information blocking rules unchanged ([ASTP/ONC](https://www.healthit.gov/hti5)) | Certification shifts toward FHIR APIs |
| 19 Nov 2026 | HHS finalizes a Privacy Rule change: individuals must get access to their records within 15 calendar days, with one 30-day extension, with compliance due in July 2027 ([HHS final rule](https://public-inspection.federalregister.gov/2026-23429.pdf)) | Records must be produced from source systems quickly; the record locator helps find them |
| 1 Jan 2027 | CMS-0057-F Provider Access, Payer-to-Payer and Prior Authorization APIs due | Payers need an auditable record of patient opt-in and opt-out choices |

## US Rules That Shape the Design

This summary is current to 8 December 2026. It is not legal advice. Every engagement maps the rules that apply with your privacy officer and counsel.

### HIPAA

The Security Rule requires audit controls, integrity protections, person or entity authentication and transmission security, with encryption an addressable specification today ([45 CFR 164.312](https://www.law.cornell.edu/cfr/text/45/164.312)). A ledger can support the audit and integrity controls; it does not replace the risk analysis, access management and contingency planning the rule requires. The January 2025 proposal would make encryption and multi-factor authentication mandatory, but it is still a proposal, now projected for July 2027 ([Holland & Knight, July 2026](https://www.hklaw.com/en/insights/publications/2026/07/hipaa-security-rule-amendments-now-projected-for-july-2027)).

Any party that creates, receives, maintains or transmits PHI for a covered entity is a business associate and needs a business associate agreement. Designing the ledger so that no node holds PHI keeps node operators out of that position for the ledger itself. It does not change the position of anyone who handles PHI off-chain, including integration engineers with access to production systems, so ask every vendor, including us, whether its people will touch PHI.

### Information blocking

Under the 21st Century Cures Act rules in 45 CFR Part 171, providers, certified health IT developers and health information networks or exchanges must not interfere with access, exchange or use of electronic health information except as an exception allows. A health information network is defined by function: an entity that "determines, controls, or has the discretion to administer any requirement, policy, or agreement" for exchange among more than two unaffiliated entities for treatment, payment or operations ([45 CFR 171.102](https://www.law.cornell.edu/cfr/text/45/171.102)). A consortium that runs a shared consent registry can meet that definition. Developers and networks face civil money penalties of up to $1 million per violation since 1 September 2023. We found no public OIG penalty as of December 2026, but ASTP/ONC began enforcement against certified developers in February 2026. Consent logic must therefore deny only what law or a patient's choice requires, and log why.

### Substance use disorder records and state laws

The 2024 Part 2 rule aligned much of Part 2 with HIPAA but kept separate consent and redisclosure limits for substance use disorder records; compliance has been required since 16 February 2026. Washington's My Health My Data Act, in force since 31 March 2024, requires consent to collect and share consumer health data outside HIPAA and gives consumers a right to deletion "including archived or backup systems", with a delay of up to six months to restore an archive ([RCW 19.373.040](https://app.leg.wa.gov/RCW/default.aspx?cite=19.373.040)). The first class action under it was filed against Amazon in February 2025. New York's Health Information Privacy Act passed the legislature in January 2025 and was vetoed on 19 December 2025. Health apps outside HIPAA also fall under the FTC's Health Breach Notification Rule as amended from 29 July 2024 ([FTC](https://www.ftc.gov/news-events/news/press-releases/2024/04/ftc-finalizes-changes-health-breach-notification-rule)). For any of these data, an immutable store is a legal risk, which is why the ledger holds pointers and fingerprints only.

## What Healthcare Blockchain Deployments Show

Healthcare has more blockchain pilots than production networks. The ones that lasted are administrative and multi-party, and none of them puts patient records on a ledger.

| Network | What it does | Status (December 2026) |
|---|---|---|
| Synaptic Health Alliance | Provider directory data shared between payers and data suppliers; pilot from 2018 | Described as moved to production in February 2022 ([Managed Healthcare Executive](https://www.managedhealthcareexecutive.com/view/synaptic-health-alliance-from-blockchain-pilot-to-real-world-savings)); we found no public update since |
| MediLedger (Chronicled) | Contract and chargeback records between drug manufacturers, wholesalers and purchasing groups | Operating according to the vendor. Its DSCSA product verification service was [acquired by NABP](https://nabp.pharmacy/news/news-releases/nabp-acquires-patient-safety-tool-from-chronicled-inc/) in June 2023 |
| Avaneer Health | Payer and provider network, launched with a $50 million seed round in January 2022 and described then as built on blockchain and FHIR | Its [Coverage Direct launch](https://prnewswire.com/news-releases/avaneer-health-announces-the-launch-of-its-coverage-direct-solution-302152146.html) in May 2024 describes a "FHIR native", peer-to-peer network and does not mention blockchain |
| Estonia e-health with Guardtime KSI | Fingerprints of about 1 million patient records and their access logs since 2016 | Records stay in conventional databases; the ledger proves integrity |
| Change Healthcare Intelligent Healthcare Network | Claims status events on Hyperledger Fabric, announced in January 2018 | No public update since 2019; Change Healthcare is part of Optum |
| MIT MedRec | Ethereum prototype for record access permissions, 2016 | Research prototype |

A 2024 review of distributed ledgers for EHR interoperability found that "many blockchain-based frameworks are still in the prototype stage, requiring further testing and real-world validation" ([Healthcare, October 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11477175/)). Two lessons follow. Networks last when they remove a cost members already pay, such as chargeback disputes or directory errors. And patient-held records and general-purpose data sharing on a ledger have not reached production in the US, because FHIR and TEFCA solved document exchange without one.

Drug supply chain tracing is a separate case. DSCSA's enhanced requirements took effect on 27 November 2023, FDA's exemptions ran to 2025 for manufacturers, wholesalers and large dispensers, and small dispensers are now exempt until 27 November 2027. DSCSA requires interoperable electronic tracing, which FDA's standards guidance recommends doing with GS1 EPCIS, not blockchain. We cover it on our page on [blockchain development for supply chain](/industries/blockchain-development-supply-chain).

## When a Ledger Is the Wrong Tool

- Your members already exchange records through an HIE or a QHIN, and that operator's consent and audit records are trusted. A ledger would duplicate it.
- One organization runs the service and the others accept its reports. A database with a signed, append-only audit log is enough.
- The plan puts PHI, encrypted PHI or consumer health data on-chain. We will not build that.
- The real problem is patient matching, data quality or EHR mapping. A ledger records errors faithfully; fix the data first.
- No member will pay for nodes, support and onboarding after the pilot. Several healthcare consortia stalled for this reason.
- The goal is a patient data marketplace or a health data token without a clear legal basis for selling or sharing the data.

## Designing a Health Data Exchange Ledger: The Decisions

1. **The job.** Consent registry, record locator, audit anchoring, or a combination. Each has a different read and write pattern and different privacy risks.
2. **Members and operators.** Who runs nodes, who pays, how a member joins and leaves, and what it takes with it. These terms go into a network rulebook before any code; see our [enterprise blockchain governance process](/process/enterprise-blockchain-governance).
3. **Platform.** Hyperledger Fabric for known members with channels and purgeable private data; a permissioned EVM network for teams that want Solidity tooling; public-chain anchoring only for fingerprints that anyone must be able to verify. See [Hyperledger Fabric vs Ethereum](/comparison/hyperledger-fabric-vs-ethereum).
4. **Identifiers.** A network-specific pseudonymous patient identifier derived with a key held by the matching service, never a medical record number or a reused ID.
5. **Consent vocabulary.** Scope codes and purpose codes that map to FHIR Consent and TEFCA's exchange purposes, including Part 2 and state-law categories.
6. **Information blocking review.** Every rule that withholds data is matched to an exception or a patient's choice, and every denial is logged with its reason.
7. **Keys.** Member signing keys in hardware security modules or cloud key services, with rotation and revocation; see [key management](/process/crypto-wallet-key-management).
8. **Integration.** FHIR R4 gateways in front of each member's systems, with the consent check before every release and the audit anchoring job after.
9. **Retention and exit.** What happens to locator entries and consent history when a member leaves or a retention period ends, given that the ledger cannot be edited.
10. **Testing data.** Synthetic patients only in development and test environments, so builders do not need PHI to do their work.

## How We Build It

Clickmasters has built blockchain systems since 2014 and has delivered 1,000+ projects. One project lead runs your engagement from discovery to launch. Choose one of four ways to work:

- **Full build:** we design, build, test and launch the consent, locator or audit service and its FHIR integrations.
- **Team extension:** our engineers join your interoperability or platform team.
- **Architecture only:** we design the network, the on-chain and off-chain split and the governance terms, and your team or vendor builds it.
- **Takeover or rescue:** we review a stalled pilot or an existing healthcare ledger, starting with a [technical due diligence review](/tools/blockchain-technical-due-diligence).

The steps:

1. **Data boundary:** a written map of which data is PHI or consumer health data, which systems hold it, and the few non-identifying facts members will share.
2. **Fit check:** a ledger compared with your HIE, a QHIN connection or a single-operator database, with a written recommendation not to build if a ledger does not pay off.
3. **Architecture and rulebook:** platform, identifiers, consent vocabulary, node ownership, cost sharing and member exit, reviewed with your privacy officer and counsel. Where you want outside counsel involved, we work with law firms such as [Cooley LLP](/partners/partners-blockchain-legal-counsel); your own healthcare counsel decides the HIPAA and state-law questions.
4. **Build and integrate:** contracts or chaincode, FHIR gateways, the matching service connection, and audit anchoring, on infrastructure such as [AWS](/partners/partners-aws-blockchain), tested with synthetic data.
5. **Review and launch:** independent audit of a frozen commit through firms such as [Trail of Bits](/partners/partners-trail-of-bits) or [Certora](/partners/partners-certora), a privacy review of every field written on-chain, and a mock access request and revocation before go-live; see our [smart contract audit process](/process/smart-contract-audit-process).
6. **After launch:** monitoring, member onboarding and rule changes through the network's governance; see [blockchain maintenance and support](/service/blockchain-post-launch-support).

You own the code, the contracts, the keys and the vendor accounts throughout. For budget ranges, see the [enterprise blockchain cost guide](/cost/enterprise-blockchain-cost).

## Related

- [Blockchain development for healthcare](/industries/blockchain-development-healthcare) for every healthcare use case, platform choice and cost.
- [Enterprise blockchain solutions](/service/enterprise-blockchain-solutions) for shared ledgers between organizations in any industry.
- [Hyperledger Fabric network setup](/service/hyperledger-fabric-network-setup) if your members choose Fabric.
- [On-chain vs off-chain storage](/comparison/on-chain-vs-off-chain-storage) for deciding what belongs on a ledger.
- [Clinical trial data on blockchain](/case-studies/case-study-clinical-trial-blockchain), an illustrative case study of fingerprinting trial records.
- [Enterprise blockchain vendor evaluation](/resources/enterprise-blockchain-vendor-evaluation) for questions to ask any vendor, including us.
- [Blockchain consulting](/service/blockchain-consulting) for a fit assessment before any build.

## FAQ

### What is a healthcare data exchange blockchain?

A permissioned ledger shared by organizations that exchange health data, used to record facts they must agree on: consent decisions, which member holds records for a patient, and fingerprints of access logs. The records themselves stay in each organization's systems and move over FHIR APIs, an HIE or TEFCA. The ledger holds pseudonymous identifiers, codes and fingerprints, never PHI.

### Does TEFCA use or require blockchain?

No. TEFCA exchange runs between Qualified Health Information Networks under the Common Agreement and 45 CFR Part 172, with no blockchain involved. A ledger can complement it, for example by holding consent decisions that members of a regional network apply before answering queries, but it should not duplicate QHIN exchange.

### Can patient data be stored on a blockchain?

It should not be. A ledger is copied to every node and cannot be edited, so PHI written to it could not be disposed of or removed after a mistaken disclosure, and every node operator would hold PHI. Encrypted PHI and plain hashes of small values are not safe either. Store records in the holder's systems and put only keyed pseudonyms, codes and fingerprints on the ledger.

### Is a blockchain HIPAA compliant?

No technology is compliant on its own, and HHS does not certify products. HIPAA applies to covered entities and business associates and how they handle PHI. A ledger design can support Security Rule controls such as audit and integrity when PHI stays off it, as part of your risk analysis and policies. We map those controls with your privacy officer and do not describe a system as compliant.

### Do node operators need business associate agreements?

Anyone who creates, receives, maintains or transmits PHI for a covered entity needs one, and HHS treats a cloud provider holding only encrypted ePHI as a business associate even without the key. If no PHI, encrypted or not, is written to the ledger, node operators do not hold PHI through the ledger. Anyone who handles PHI off-chain still needs an agreement. Your counsel should confirm this for each member.

### How does a blockchain consent registry work with FHIR?

Each member records consent decisions as ledger entries keyed by a pseudonymous patient identifier, with scope, purpose, status, expiry and version. The signed form stays off-chain as a FHIR Consent resource or document, and only its fingerprint is recorded. A member's FHIR server or gateway checks the current entry before releasing data, so a revocation recorded by one member applies to all.

### Can a blockchain network be accused of information blocking?

Yes, if it meets the definition of a health information network: an entity that controls the policies or agreements for exchange among more than two unaffiliated organizations for treatment, payment or operations. Its consent logic must withhold data only where law, a patient's choice or an information blocking exception allows, and it should log the reason for each denial. Developers and networks face penalties of up to $1 million per violation.

### How does an immutable ledger handle deletion requests?

By never holding the data that must be deleted. Washington's My Health My Data Act gives consumers a right to delete consumer health data, including from archives and backups. If the ledger holds only keyed fingerprints and pseudonyms, deleting the record and the key held off-chain leaves on-chain entries that point to nothing and reveal nothing. Fabric 2.5 can also purge private data from peers.

### Which platform suits a health data exchange ledger?

Hyperledger Fabric suits a network of known members that wants channels and purgeable private data. A permissioned EVM network suits teams that want Solidity tooling, but Besu removed its private transactions in 2025, so confidential data must stay off-chain. Public chains suit only fingerprints that anyone must verify. Often the right answer is no ledger at all.

### Is anyone running healthcare blockchain in production?

A few administrative networks: Synaptic Health Alliance for provider directories, MediLedger for pharmaceutical contracts and chargebacks, and Estonia's use of Guardtime KSI to fingerprint health records and logs. No large US network exchanges patient records on a blockchain; clinical exchange runs on FHIR, HIEs and TEFCA. Most published health information exchange designs on blockchain are still prototypes.

## Plan Your Health Data Exchange Ledger

Tell us which organizations need to share consent, record location or access history, and what exchange you run today. A solution architect will map where a ledger helps, where your existing exchange already does the job, and what to build first.

**[Book a Free Strategy Call](/contact)**
