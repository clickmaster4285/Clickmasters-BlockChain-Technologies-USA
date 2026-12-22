<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research in 01–07; fact-check in 06)
Page type: service page (medical device depth page in the healthcare and supply chain clusters). /industries/blockchain-development-healthcare is the healthcare hub and already links here as the page for "medical device and manufacturing quality records"; /services/blockchain-development-pharmaceutical owns DSCSA and drug tracing; /industries/blockchain-development-supply-chain owns cross-industry traceability; /services/healthcare-data-exchange-blockchain owns patient data exchange. All four packages list "medical device blockchain / UDI" as owned by this URL.
SEO title: Blockchain for Medical Device Manufacturers | ClickMasters
Meta description: Blockchain for medical device manufacturers: UDI and lot records shared with partners, recall and complaint tracing, supplier provenance and SBOM records.
URL: /services/blockchain-medical-device-manufacturer
Breadcrumb: Home › Services › Blockchain for Medical Device Manufacturers
Primary keyword: blockchain for medical device manufacturers (secondary: medical device blockchain, UDI blockchain, medical device traceability blockchain, medical device recall traceability, medical device supplier traceability, component provenance for medical devices, SBOM records for cyber devices, QMSR records integrity)
Not targeted (owned elsewhere): "blockchain development for healthcare" / "healthcare blockchain" / clinical trial records (/industries/blockchain-development-healthcare), "pharmaceutical blockchain" / DSCSA / EPCIS drug tracing (/services/blockchain-development-pharmaceutical), "supply chain blockchain" / FSMA 204 / UFLPA (/industries/blockchain-development-supply-chain), healthcare data exchange / FHIR / TEFCA (/services/healthcare-data-exchange-blockchain), "enterprise blockchain cost" (/cost/enterprise-blockchain-cost), "Hyperledger Fabric network setup" (/services/hyperledger-fabric-network-setup), medical device regulatory consulting (not offered).
Company claims: approved "since 2022", "1,000+ projects", US focus, one project lead, client owns code/keys/data/accounts, independent audit of a frozen commit before launch (smart contract code only), four ways to work, written scope and estimate after a first call. No device clients, manufacturers or hospitals claimed; named programs are public examples with no relationship. Price: labelled starting points copied from /cost/enterprise-blockchain-cost. Not regulatory, legal or medical advice; ClickMasters is an engineering firm. External facts are dated and sourced (file 06).
-->

# Blockchain for Medical Device Manufacturers: UDI and Recall Tracing

**Blockchain for medical device manufacturers is a shared, tamper-evident record of the device facts that several companies must agree on: which lots and serial numbers were released, which component lots went into them, where they shipped, which software version and SBOM they carry, and which complaints and corrections touch them. Each company keeps its own quality system; the ledger holds fingerprints and events, not patient data. We build these systems for US device makers, contract manufacturers and their partners. Nothing on this page is regulatory or legal advice.**

**[Book a Free Strategy Call](/contact)** · [See the US rules a device record has to follow](#us-rules-a-device-record-has-to-follow)

- Building blockchain systems since 2022
- 1,000+ projects delivered
- You own the code, the keys and the quality data

> - **Who this is for:** quality, regulatory, supply chain, IT and product security leads at device manufacturers, contract manufacturers, component suppliers and distributors.
> - **The short version:** the FDA requires a unique device identifier (UDI) on device labels and a GUDID entry for each model, but not blockchain. Since 2 February 2026 the Quality Management System Regulation (QMSR) requires the UDI in complaint, servicing and device records. A ledger helps when those records cross company lines and someone later needs to prove what was released, shipped or patched.
> - **What this page is not:** drug tracing under DSCSA (see our [pharmaceutical blockchain](/services/blockchain-development-pharmaceutical) page; DSCSA covers prescription drugs, not devices), patient data exchange, or regulatory submissions.

---

## What a Ledger Does for a Device Manufacturer

Your quality management system, ERP and manufacturing execution system already hold the records. The trouble starts at the edges: a contract manufacturer's batch record, a supplier's certificate of conformance, a distributor's shipment list, a field service report, a firmware release. Each sits in someone else's system, and during a complaint investigation, recall or audit you need to show that the copy in front of you is the one that was signed.

A permissioned ledger shared by those companies gives each record a fingerprint and a time when it was written, signed by the company that wrote it. It answers three questions quickly:

| Question | What the ledger holds | What stays in your systems |
|---|---|---|
| Is this the record that was released? | Hash of the device history record, release decision and certificate, with the signer and time | The records themselves, in your QMS |
| Which finished lots used this component lot? | Links between supplier lot, receiving inspection and finished device lots | Bills of material, inspection data, supplier files |
| Where did these units go, and what software do they run? | Shipment and transfer events by lot or serial, software version and SBOM hash per release | Customer accounts, prices, service records |

It is not a replacement for your QMS, your GUDID submissions or your recall procedures. It is a shared index of proof across companies that do not share a database.

## US Rules a Device Record Has to Follow

Checked 9 December 2026 against the statute, eCFR text (via Cornell LII) and FDA pages. Your regulatory team confirms how each applies to your devices:

| Rule | What it requires | What it means for the system |
|---|---|---|
| UDI rule, [21 CFR Part 830](https://www.law.cornell.edu/cfr/text/21/830.3) and Part 801 | A UDI on labels and packages, issued under the system of an FDA-accredited issuing agency (GS1, HIBCC or ICCBBA). The UDI has a fixed device identifier (DI) and a variable production identifier (PI): lot, serial number, expiry or manufacture date | Store DI and PI as separate fields; never key records by a free-text UDI string |
| GUDID, [21 CFR 830.310](https://www.law.cornell.edu/cfr/text/21/830.310) | Labelers submit device information for each version or model, including the DI and which PI types appear on the label. [GUDID does not include the PI](https://www.fda.gov/medical-devices/unique-device-identification-system-udi-system/udi-basics) | Lot and serial history is yours to keep; the public AccessGUDID data identifies the model only |
| QMSR, [21 CFR Part 820](https://www.fda.gov/medical-devices/postmarket-requirements-devices/quality-management-system-regulation-qmsr), effective 2 February 2026 | Incorporates ISO 13485:2016 by reference. [Section 820.35](https://www.law.cornell.edu/cfr/text/21/820.35) requires any UDI or UPC in complaint and servicing records, and the UDI for each device or batch in other records | UDI captured in every complaint, service and release record, and linked between them |
| Reports of corrections and removals, [21 CFR 806.10](https://www.law.cornell.edu/cfr/text/21/806.10) | A written report to FDA within 10 working days of starting a correction or removal made to reduce a risk to health; the report includes the UDI or other identifier and lot or serial numbers | Affected lots and serials found in hours, not rebuilt from spreadsheets |
| Medical device reporting, [21 CFR 803.50](https://www.law.cornell.edu/cfr/text/21/803.50) and [803.53](https://www.law.cornell.edu/cfr/text/21/803.53) | Manufacturers report reportable events within 30 calendar days of becoming aware, and within 5 work days when remedial action is needed to prevent an unreasonable risk of substantial harm | Complaint intake timestamped and traceable to the decision |
| Device tracking, [21 CFR Part 821](https://www.law.cornell.edu/cfr/text/21/821.1) | For devices FDA orders tracked (certain implants and life-supporting devices), trace from the manufacturer through distribution to the patient | Patient-level tracking stays in a protected system; the ledger can hold only fingerprints of distribution events |
| Cyber devices, [FD&C Act section 524B](https://www.law.cornell.edu/uscode/text/21/360n-2), in force since late March 2023 | Premarket submissions include a plan to monitor and address postmarket vulnerabilities, processes for reasonable assurance of cybersecurity, and a software bill of materials (SBOM) | Each released software version tied to its SBOM and build, with patch history |
| Electronic records, [21 CFR 11.10](https://www.law.cornell.edu/cfr/text/21/11.10) | Validated systems, accurate copies, access limits, and secure time-stamped audit trails in which changes do not obscure earlier entries | The ledger is one control inside a validated system, not a substitute for validation |
| DSCSA, [21 U.S.C. 360eee](https://www.law.cornell.edu/uscode/text/21/360eee) | Applies to "product", defined as a prescription drug in finished dosage form | Not a device rule. Device-only products are outside it; drug-device combinations need their own analysis |

Two points are often misunderstood. DSCSA is a drug law, so it does not belong in a device manufacturer's requirements list. And the FDA does not issue recalls on a manufacturer's ledger: a [recall is an action taken by the firm](https://www.fda.gov/safety/industry-guidance-recalls/recalls-background-and-definitions), on its own initiative, at FDA's request or under an FDA order, and the firm reports it.

## UDI, GUDID and Where a Ledger Fits

The UDI splits into two parts that live in different places:

- **The device identifier (DI)** names the labeler and the model or version. It goes to the GUDID and is public through AccessGUDID, which the FDA runs with the National Library of Medicine.
- **The production identifier (PI)** names the lot, serial number, expiry or manufacture date of one unit or batch. It is printed on the label in plain text and barcode form, but it is not in the GUDID. Your records hold it.

That second part is where companies disagree. A hospital scans a UDI from a box; your distributor shipped that lot; your contract manufacturer built it from a component lot that a supplier later flagged. Each of those facts is in a different system. A shared ledger records, for each DI and PI, the events the partners agree to share: released, shipped, received, returned, corrected. Each event is signed by the company that recorded it and carries a hash of the underlying document.

Design rules we follow:

- **DI and PI are separate fields**, parsed with the issuing agency's published format, not as one string.
- **Event keys are salted hashes.** A competitor reading the ledger should not learn your lot volumes or customers from the keys.
- **One record, written once.** A correction is a new record linked to the old one, so the history stays readable.
- **GUDID stays the source for device attributes.** The ledger refers to the DI; it does not copy GUDID data that can change through your own updates.

### A record anchor that never overwrites

The core contract is small. This sketch lets authorized companies anchor a fingerprint of a record, link a corrected record to the one it replaces, and lets anyone with the file check whether it matches and is still current. It stores no UDI text, names or patient data:

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import {AccessControl} from "@openzeppelin/contracts/access/AccessControl.sol";

/// @notice Illustrative sketch, not tested or audited.
/// Anchors fingerprints of device quality records shared between partners.
/// No UDI text, names, prices or patient data are stored on-chain.
contract DeviceRecordAnchor is AccessControl {
    bytes32 public constant RECORDER_ROLE = keccak256("RECORDER_ROLE");

    struct Anchor {
        bytes32 docHash;      // SHA-256 of the record file kept in your QMS
        address recorder;     // signing key of the organization that anchored it
        uint64 anchoredAt;
        bytes32 supersededBy; // zero unless a later record replaces this one
    }

    // key = hash of (shared salt, device identifier, production identifier,
    // record type, version), computed off-chain so the key reveals nothing.
    mapping(bytes32 => Anchor) public anchors;

    event Anchored(bytes32 indexed key, bytes32 docHash, address indexed recorder);
    event Superseded(bytes32 indexed oldKey, bytes32 indexed newKey, bytes32 reasonHash);

    error AlreadyAnchored(bytes32 key);
    error NotAnchored(bytes32 key);
    error AlreadySuperseded(bytes32 key);
    error NotOriginalRecorder(bytes32 key);

    constructor(address admin) {
        _grantRole(DEFAULT_ADMIN_ROLE, admin);
    }

    /// Records are written once. A correction is a new record, never an overwrite.
    function anchor(bytes32 key, bytes32 docHash) external onlyRole(RECORDER_ROLE) {
        _write(key, docHash);
    }

    /// Links a corrected record to the one it replaces; both stay readable.
    function supersede(bytes32 oldKey, bytes32 newKey, bytes32 newDocHash, bytes32 reasonHash)
        external
        onlyRole(RECORDER_ROLE)
    {
        Anchor storage old = anchors[oldKey];
        if (old.anchoredAt == 0) revert NotAnchored(oldKey);
        if (old.recorder != msg.sender) revert NotOriginalRecorder(oldKey);
        if (old.supersededBy != bytes32(0)) revert AlreadySuperseded(oldKey);
        _write(newKey, newDocHash);
        old.supersededBy = newKey;
        emit Superseded(oldKey, newKey, reasonHash);
    }

    /// Does this file match what was anchored, and is it still the current version?
    function verify(bytes32 key, bytes32 docHash) external view returns (bool matches, bool current) {
        Anchor memory a = anchors[key];
        matches = a.anchoredAt != 0 && a.docHash == docHash;
        current = matches && a.supersededBy == bytes32(0);
    }

    function _write(bytes32 key, bytes32 docHash) private {
        if (anchors[key].anchoredAt != 0) revert AlreadyAnchored(key);
        anchors[key] = Anchor(docHash, msg.sender, uint64(block.timestamp), bytes32(0));
        emit Anchored(key, docHash, msg.sender);
    }
}
```

The sketch compiles with solc 0.8.28 and OpenZeppelin Contracts 5.4.0 with no errors or warnings. It is illustrative, not tested or audited. A production version adds signer key rotation per company (only the original recorder key can supersede here), governance for adding and removing members, and the off-chain service that hashes files and checks them during audits.

## Recall and Complaint Traceability

Most of the time in a field action goes into answering one question: which units are affected, and where are they? A shared record shortens the path:

1. **Complaint received.** The complaint record carries the UDI the customer or field rep reported, as 820.35 requires, with the time received.
2. **Investigation and reporting decision.** Your team decides whether the event is reportable under Part 803 and records the decision against the complaint.
3. **Scope.** From the complaint's DI and PI, the system follows links back to component lots and forward to every finished lot that used them.
4. **Locate.** Shipment and transfer events show which distributors and accounts received the affected lots or serials, including partners whose systems you do not run.
5. **Act and report.** The correction or removal starts, and the Part 806 report lists the UDI or identifiers and the lots or serials, drawn from the same data.
6. **Close.** Notices, returns and field corrections are recorded against each lot until the action is complete, so the record shows what was done and when.

The ledger does not decide anything in that list. It makes the facts behind each step available to every company that holds them, and shows that nobody changed them after the fact.

## Supplier and Component Provenance

Purchasing controls are part of ISO 13485, and the QMSR now brings that standard into US law. For outsourced processes and critical components the useful records are:

- **Certificates of conformance and test reports**, hashed when the supplier issues them, so a later edited PDF does not match.
- **Component lot to finished lot links**, recorded at receiving and at the build step, so a supplier notice becomes a list of your affected lots.
- **Contract manufacturer release records**, signed by the contract manufacturer and countersigned by your release decision.
- **Supplier changes**, such as a new site or material, recorded with the date your change control approved them.

The supplier's documents stay with the supplier and with you. What both companies share is proof that the document each holds is the same one.

## Software, SBOM and Cybersecurity Records for Cyber Devices

A cyber device under section 524B includes sponsor-validated software, can connect to the internet, and has characteristics that could be vulnerable to cybersecurity threats. Its premarket submission includes an SBOM covering commercial, open-source and off-the-shelf components, and a plan to monitor and address postmarket vulnerabilities. FDA's current premarket cybersecurity guidance was revised in [February 2026](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cybersecurity-medical-devices-quality-management-system-considerations-and-content-premarket), superseding the June 2025 version.

The records that matter after launch:

| Record | What we anchor | Why it helps |
|---|---|---|
| Release build | Hash of each signed software build, with version and date | Proves which binary a device should be running |
| SBOM | Hash of the SBOM file for that release | Shows the SBOM you hold is the one issued with the build |
| Vulnerability assessment | Hash of each assessment when a component vulnerability is published | Shows when you knew and what you decided |
| Patch release | Link from the old release to the new one, with the reason | Shows the patch history for each version |
| Field update status | Counts or hashes of update reports by lot or serial range | Shows how much of the installed base has the fix, without device-level data on the ledger |

Code signing, secure update delivery and vulnerability monitoring remain your product security program. The ledger is a shared, time-stamped log of what that program produced.

## Electronic Records, Part 11 and the QMSR

A ledger is often sold as taking care of Part 11 on its own. It cannot. Part 11 is a set of controls over a whole system: validation, accurate copies, record protection for the retention period, access limits, audit trails, and controls over system documentation. A ledger helps with one of them, an audit trail that cannot be silently edited, and only if the rest of the system around it is validated.

What we build so the ledger fits inside your computerized system validation:

- **A specification** of what is anchored, who signs, and what a verification failure means.
- **Validation evidence** for the anchoring service and the verification tools, in the format your quality team uses.
- **Readable copies.** An auditor sees the record, its fingerprint check and its history in plain language, not a block explorer.
- **Signing keys tied to people and roles**, with removal when someone leaves, recorded in your access procedures.

## What Goes On-Chain and What Stays Off-Chain

| Data | On the ledger | Off the ledger |
|---|---|---|
| Device identifier | Referenced inside a salted key | GUDID and your product master |
| Lot, serial, expiry | Inside a salted key | QMS, ERP and labeling systems |
| Release, shipment, complaint and correction events | Event type, signer, time, document hash | The documents themselves |
| Software builds and SBOMs | Hashes and version links | Build system and SBOM repository |
| Customer accounts and prices | Nothing | ERP |
| Patient identity and device implant records | Nothing | Tracking and clinical systems under your privacy controls |

HIPAA applies to covered entities (health plans, clearinghouses and providers that transmit health information electronically) and to their [business associates](https://www.law.cornell.edu/cfr/text/45/160.103). A manufacturer that handles protected health information for a hospital, such as implant registration data, may be a business associate for that work. That is one more reason patient data never goes on the ledger; your privacy counsel decides how the rules apply.

## Selling in the EU: MDR UDI and EUDAMED

Device makers that sell in the EU work under the Medical Devices Regulation (EU) 2017/745, which has its own UDI system. Under Regulation (EU) 2024/1860, the European Commission declared the first four EUDAMED modules functional in November 2025, and [their use became mandatory on 28 May 2026](https://health.ec.europa.eu/medical-devices-eudamed/overview_en): actor registration, UDI and device registration, notified bodies and certificates, and market surveillance. The vigilance module was still in development when we checked on 9 December 2026.

For a shared ledger this means one device record may have to line up with both GUDID and EUDAMED. We keep both registrations as the source for device attributes and use the ledger only for the lot, shipment and quality events the partners share.

## When Blockchain Is Not the Right Fit

- **One company writes and reads every record.** Your QMS audit trail already does the job.
- **The problem is data quality.** Missing UDI capture at receiving or inconsistent lot formats need fixes in the process and integrations, not a ledger. Our guide to [validating medical device traceability data](/blogs/medical-device-traceability-data-validation) covers what to check before anything is anchored.
- **Partners will not run a node or sign their own records.** A ledger written by one company is just a slower database. See [blockchain vs a traditional database](/comparison/blockchain-vs-traditional-database).
- **The plan puts patient, customer or price data on-chain.** Fingerprints only, or no ledger.
- **You need a GUDID or EUDAMED submission tool.** Use the registration routes the regulators provide; a ledger does not submit anything for you.

## Mistakes We Correct

These come up in device traceability builds:

- **Code that cannot compile.** Contracts that use access modifiers they never define, with no license or compiler version line.
- **Records that can be overwritten.** A contract that replaces a device record whenever a new one uses the same key is the opposite of an audit trail.
- **A regulator role on the ledger.** Some designs give an "FDA authorized" account the power to mark recalls. The FDA does not operate on a manufacturer's ledger; the firm carries out a recall, whether it starts the recall itself or FDA requests or orders it.
- **One string for the whole UDI.** Keying records by a text UDI mixes the device identifier and production identifier and breaks on format differences between issuing agencies.
- **A drug law in a device project.** Device requirements lists that name DSCSA, which covers prescription drugs, not devices.
- **"The blockchain takes care of Part 11."** Validation, access control and copies still have to be designed and proven.
- **Names and certificate links in plain text on a shared chain.** Anything readable by every member is readable by your competitors in the network.

## Who Does What

| Task | Us | You and your advisers |
|---|---|---|
| Ledger network, contracts, anchoring service, integrations with QMS, ERP and MES | We build them | You approve the specification |
| Which records are shared, with whom, and for how long | We implement what is decided | Quality, regulatory and legal decide |
| Validation of the system for its intended use | We produce the technical evidence | Your quality team owns the validation |
| UDI assignment, GUDID and EUDAMED submissions | We connect to your data | Your regulatory team |
| Complaint, MDR and recall decisions | We build the tools and records | Your quality and regulatory teams decide |
| Cybersecurity program, SBOM content, patches | We anchor and link the records | Your product security team |

## How We Build It

You talk to one project lead from discovery to launch and after. We work in four ways:

- **Full build:** the shared ledger, anchoring service, integrations and verification tools, built with your quality and IT teams.
- **Team extension:** our engineers join your team for the parts you choose, such as QMS integration or the partner onboarding service.
- **Architecture only:** a design your team or vendor builds, with data model, key management and what goes on-chain.
- **Takeover or rescue:** we review a traceability pilot that stalled or a ledger that holds data it should not, and fix or replace it. Inherited code starts with a [blockchain technical due diligence](/tools/blockchain-technical-due-diligence) review.

How an engagement runs:

1. **Discovery:** which records cross company lines, which partners would sign their own, which systems hold them today, and what a recall or audit currently costs you in time.
2. **Specification:** each shared record type, its owner, its key format and retention, written down with your quality and regulatory leads.
3. **Network and contracts:** a permissioned network such as [Hyperledger Fabric](/services/hyperledger-fabric-network-setup) or a private EVM chain, or anchoring to a public chain when partners will not run nodes.
4. **Integration:** connectors to your QMS, ERP, MES and build systems, and partner onboarding with their own signing keys.
5. **Validation and testing:** a mock recall from a supplier notice to a list of affected units, record corrections, key loss and partner exit. Smart contract code is independently audited on a frozen commit before launch; see our [smart contract audit process](/process/smart-contract-audit-process).
6. **After launch:** new partners, record types and software releases go through the same change control; see [blockchain maintenance and support](/services/blockchain-post-launch-support).

You own the code, the keys, the data and every account throughout.

## Cost

Fees depend on scope and are set out in a written scope and estimate after a first call. For planning, these starting points come from our [enterprise blockchain cost guide](/cost/enterprise-blockchain-cost); they are not quotes.

| Scope | Starting point | Indicative timeline |
|---|---|---|
| Use case assessment (standalone) | Starting from $15,000 ($15,000–$30,000) | 2–4 weeks |
| Focused pilot, one process with limited participants, including audit | Starting from $100,000 ($100,000–$200,000) | 12–18 weeks |
| Consortium network, multiple organizations, including audit | Starting from $430,000 ($430,000–$840,000+) | 36–52 weeks |
| SAP integration add-on | Starting from $40,000 (+$40,000–$100,000) | Scoped with the pilot |

What moves the cost: how many partners sign records, how many systems connect (QMS, ERP, MES, build systems), whether the system is in your validation scope, and who runs the nodes. Regulatory and legal fees are separate.

## Related

- [Blockchain development for healthcare](/industries/blockchain-development-healthcare), the hub for consent, access audit trails and clinical trial records.
- [Pharmaceutical blockchain](/services/blockchain-development-pharmaceutical) for DSCSA tracing, product verification and GMP records.
- [Blockchain development for supply chain](/industries/blockchain-development-supply-chain) for product traceability across industries.
- [Healthcare data exchange blockchain](/services/healthcare-data-exchange-blockchain) for consent and audit records alongside FHIR exchange.
- [Enterprise blockchain solutions](/services/enterprise-blockchain-solutions) for permissioned networks outside life sciences.
- [Hyperledger Fabric network setup](/services/hyperledger-fabric-network-setup) for the network layer.
- [Validating device traceability data before blockchain integration](/blogs/medical-device-traceability-data-validation) for UDI, supplier lot, genealogy and distribution checks.
- [Verifying device data in electronic health records](/blogs/blockchain-electronic-health-records) for UDI-linked device identity, signed observations and calibration history across hospitals and service providers.

## FAQ

### How is blockchain used by medical device manufacturers?

As a shared, tamper-evident record between a manufacturer and its contract manufacturers, suppliers, distributors and service partners. It holds fingerprints of release records, component lot links, shipment events, software builds and SBOMs, and complaint and correction events. Each company keeps its records in its own quality system.

### Does the FDA require blockchain for UDI?

No. The FDA requires a UDI on device labels and packages, issued under an FDA-accredited issuing agency's system, and a GUDID entry for each device version or model. It does not require any particular technology for the records behind them. A ledger is an option for sharing lot-level records between companies.

### Does DSCSA apply to medical devices?

No. DSCSA applies to "product", which the statute defines as a prescription drug in finished dosage form. Device-only products are outside it, though combination products and kits that include a drug need their own analysis. Device traceability comes from the UDI rule, the QMSR, and Part 821 tracking orders for certain devices.

### What is the difference between the device identifier and the production identifier?

The device identifier is the fixed part of the UDI that names the labeler and the model or version; it is submitted to the GUDID. The production identifier is the variable part: lot or batch, serial number, expiry date or manufacture date. It appears on the label but is not in the GUDID, so manufacturers keep it in their own records.

### Can a blockchain help with a medical device recall?

It can shorten the time to find affected units when the records sit with several companies. Linked component lots, finished lots and shipment events give the list of lots, serials and accounts that the Part 806 report and customer notices need. The recall decisions and the report stay with your quality and regulatory teams.

### Does a blockchain make our records Part 11 or QMSR ready?

Not on its own. Part 11 needs validated systems, accurate copies, record protection, access limits, audit trails and documentation controls. A ledger supplies a strong audit trail for the facts anchored on it. The rest has to be designed, validated and owned by your quality team, and the FDA does not certify software.

### How does a ledger relate to the SBOM for a cyber device?

Section 524B requires an SBOM in the premarket submission for a cyber device and a plan to address postmarket vulnerabilities. A ledger can anchor each release build with its SBOM and record each vulnerability assessment and patch, so you can show which software and components each version carried and when you acted.

### Does HIPAA apply to a device traceability ledger?

Only where protected health information is involved. HIPAA covers health plans, clearinghouses, certain providers and their business associates. A device maker handling patient data for a hospital may be a business associate for that work. We keep patient data off the ledger entirely, and your privacy counsel decides how the rules apply.

### Which blockchain should a device manufacturer use?

Usually a permissioned network such as Hyperledger Fabric or a private EVM chain, run by the partners who sign records, so membership and data visibility are controlled. If partners will not run nodes, anchoring hashes to a public chain gives a time stamp without sharing any data. The choice follows who must trust the record.

### Is this regulatory or legal advice?

No. ClickMasters is an engineering firm. We build the systems that carry the decisions your quality, regulatory and legal teams make, and we point to the rules we build against. How those rules apply to your devices is for them to decide.

## Plan Your Device Traceability Build

Tell us which records cross company lines today, who your contract manufacturers, suppliers and distributors are, which systems hold your UDI and lot data, and what your last recall or audit took. A solution architect will show you what a shared record would prove, what to keep off it, and where a pilot should start.

**[Book a Free Strategy Call](/contact)**
