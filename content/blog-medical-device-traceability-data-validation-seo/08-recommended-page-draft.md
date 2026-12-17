# How to Validate Medical Device Traceability Data Before Blockchain Integration

A quality engineer pulls a lot number from a supplier's nonconformance notice and asks a simple question: which finished devices used it, and where did they ship? The answer depends on five systems. The supplier portal spells the lot one way, receiving entered it another way, the manufacturing execution system linked it to a work order, the label printer encoded the finished lot inside a barcode, and the ERP recorded the shipment. If those records disagree, putting them on a shared ledger will not fix them. It will make the disagreement permanent and easier for every partner to see.

This guide covers the work that comes before any blockchain integration in a device traceability project: checking that UDI data, supplier records, component genealogy and distribution records are correct and consistent enough to anchor. It explains how to map the data flow, validate the device identifier and production identifier, reconcile supplier lots, test genealogy in both directions, reconcile distribution, run a validation matrix, handle exceptions, and set a gate that only approved records pass.

It is written for device manufacturers, quality and regulatory teams, supply chain and manufacturing data teams, and the engineers and architects who design traceability systems. Regulatory references were checked against the FDA's UDI, GUDID and Quality Management System Regulation pages and the current text of 21 CFR on 16 December 2026. This article is engineering guidance, not regulatory or legal advice. Your quality and regulatory teams decide how the rules apply to your devices. For how a shared ledger fits into a device maker's quality records and recall work as a whole, see our page on [blockchain for medical device manufacturers](/services/blockchain-medical-device-manufacturer). This article goes deeper into one part: making sure the data is fit to anchor.

## Why Source Data Validation Comes First

A blockchain or other append-only ledger records what it is given. When a record is anchored, usually as a hash with an event type, a signer and a time, the ledger can later prove that the record has not changed since that moment and who submitted it. It cannot prove that the lot number was typed correctly, that the supplier shipped the lot it said it shipped, or that the serial number on the label belongs to the device in the box.

That has three practical consequences for a device traceability project:

- **Errors become harder to correct.** In a well-designed ledger, an anchored record is never overwritten. A wrong record needs a second, linked correction record, and every partner sees both. That is the right behaviour for an audit trail, but it means a poor-quality initial load creates a long tail of corrections.
- **Errors spread to partners.** A shared ledger is useful because contract manufacturers, suppliers and distributors rely on the same records. A wrong lot relationship that stayed inside your MES now drives a partner's decisions.
- **Recalls depend on the weakest record.** A recall or field action needs the affected device identifiers, lots or serials, quantities and consignees. If one link in the genealogy is missing, the trace either stops or widens to cover far more units than necessary.

The order of work is therefore: validate the source records in the systems that own them, quarantine and resolve what fails, and anchor only records that pass an approved gate. The ledger is the last step, not the cleaning step.

## Regulatory Context: What Is Binding and What Is Practice

Several US rules shape device traceability records. They are binding where they apply, but none of them requires a blockchain, and none of them prescribes the validation rules in this guide. Those rules are engineering practice that your quality system has to define and approve.

| Rule | What it covers for traceability data |
|---|---|
| 21 CFR 801.20 | Every device label and device package must bear a UDI, unless an exception or alternative applies. |
| 21 CFR 830.3 and 830.20 | The UDI has a mandatory, fixed device identifier (DI) and a conditional, variable production identifier (PI). It must be issued under a system run by FDA or an FDA-accredited issuing agency and use the character set the rule specifies. |
| 21 CFR 830.50 | A new version or model, or a new device package, needs a new DI. |
| GUDID (21 CFR 830 Subpart E) | Labelers submit DI records to the Global Unique Device Identification Database. GUDID holds the DI and flags for which PI elements appear on the label, not the PI values. |
| QMSR, 21 CFR Part 820 | In effect since 2 February 2026. It incorporates ISO 13485:2016 by reference. 820.10 links the standard's identification clause to UDI assignment under Part 830 and its traceability clause to Part 821 where that applies. 820.35 requires the UDI to be recorded for each device or batch and lists UDI among the contents of complaint and servicing records. |
| 21 CFR Part 806 | Reports of corrections and removals include the UDI or other device identification with lot or serial numbers, and every consignee with the dates and quantities shipped to each. |
| 21 CFR Part 821 | Device tracking applies only to devices that meet the statutory criteria and are subject to an FDA tracking order. |
| 21 CFR Part 11 | Electronic records in closed systems need controls including system validation, accurate copies, record protection for the retention period and secure, time-stamped audit trails. |

Two cautions. First, the QMSR replaced the former Quality System regulation. Older articles that cite sections such as 820.65 (traceability), 820.160 (distribution) or 820.184 (device history record) describe a structure that is no longer in Part 820; the equivalent expectations now come mainly through ISO 13485 as incorporated, plus the FDA-specific provisions in Part 820. Second, ISO 13485 is a copyrighted standard. Read the clauses on purchasing, identification and traceability in your licensed copy rather than relying on summaries.

## Map the Data Flow Before Writing Any Rule

Validation rules only make sense once you know which system owns each record and where it is copied. Start with a map of the lifecycle and name the system of record for each stage. A typical map for a finished device looks like this:

| Stage | Records created | Usual system of record |
|---|---|---|
| 1. Supplier qualification | Approved supplier status, scope, controls | QMS supplier module |
| 2. Purchase order | Part number, revision, quantity, required certificates | ERP |
| 3. Supplier shipment | Supplier lot, quantity, certificate of conformance, ship notice | Supplier portal or EDI |
| 4. Receiving inspection | Received quantity, internal lot, inspection result, accept or reject | ERP or QMS inspection module |
| 5. Component storage | Location, status (quarantine, released, on hold), remaining quantity | WMS or ERP inventory |
| 6. Manufacturing | Work order, components consumed by lot or serial, process records | MES and electronic batch or device history records |
| 7. Final inspection and release | Test results, release decision, finished lot or serial | MES or QMS |
| 8. Labeling | DI, PI values, label artwork version, printed and verified labels | Label management and the product master |
| 9. Distribution | Customer, ship-to, ship date, DI, lot or serial, quantity, packaging level | ERP and WMS |
| 10. Postmarket events | Complaints, servicing, corrections and removals | QMS complaint and CAPA modules |

For each stage, record who creates the data, who can change it, how changes are approved, which identifiers link it to the previous and next stage, and which copies exist elsewhere. The copies matter most: a lot number that lives in the ERP, the MES and a spreadsheet is three chances to disagree.

The map also settles an architecture question early. A traceability ledger does not replace the QMS, ERP, MES, WMS or label system. Those remain the systems of record. The ledger receives selected events from them, after validation, so partners can verify that a record existed in a given form at a given time.

## Validate the UDI Structure: DI and PI as Separate Data

A structural problem to check first in device traceability data is treating the UDI as one string. Under 21 CFR 830.3 it has two parts with different behaviour:

- **The device identifier (DI)** is mandatory and fixed. It identifies the labeler and the specific version or model. It is the key for the device's GUDID record.
- **The production identifier (PI)** is conditional and variable. When it is included on the label, it identifies one or more of the lot or batch, serial number, expiration date, manufacturing date, or, for HCT/Ps regulated as devices, a distinct identification code.

FDA has accredited three issuing agencies: GS1, HIBCC and ICCBBA. Each has its own approved UDI format, and FDA publishes a document describing those formats. The same information is therefore encoded differently depending on the agency. In GS1 formats, for example, each element is introduced by an application identifier and the expiration date inside the barcode uses a six-digit year-month-day form. HIBCC data structures begin with a plus sign. ICCBBA's ISBT 128 is used for blood, cell and tissue products. Parse each UDI with the rules for its issuing agency, and store the DI and each PI element in separate typed fields.

Which PI elements a device carries is set by its label, so validation must be conditional. A device whose label carries lot and expiry but no serial should not fail a "serial missing" check. A device whose GUDID record flags serial number control should. Compare each record's PI elements with the PI flags for its DI.

Errors to test for:

- **DI and PI stored in one text field.** Lookups, matching and anchoring break when the same device appears with PI elements in a different order or with and without parentheses.
- **Whitespace and case in lot numbers.** "L2611-07", "L2611-07 " and "l2611-07" become three lots. Decide whether lots are case-sensitive for each issuing format, trim consistently, and never alter the original value without keeping it.
- **PI parsed incorrectly.** Variable-length elements without the correct separator run into the next element, so a lot absorbs the expiry date. Look for lots that end in six digits matching a plausible date.
- **Missing serial for a serialized device.** Check against the GUDID PI flags and the label specification.
- **Invalid or inconsistent dates.** An expiration date earlier than the manufacturing date, a date that does not exist, or a human-readable date that differs from the encoded date. Some formats allow special day values, such as "00" in a GS1 expiry meaning the end of the month, so test against the format rules rather than a generic date parser.
- **Package DI confused with base unit DI.** A shipment recorded at case level under a package DI, matched against complaints recorded at unit level under the base DI. GUDID records package DIs with a quantity per package, so use them to translate between levels.
- **Wrong model or version.** A DI that resolves to a different version or model than the work order built. Under 21 CFR 830.50 a new version or model needs a new DI, so a DI shared across versions is a data or labeling issue to raise with regulatory.
- **Check digit failures.** GS1 identifiers include a check digit; validate it before anything else.
- **Characters outside the permitted set.** 21 CFR 830.20 limits UDIs to the invariant character set of ISO/IEC 646. Copied text sometimes introduces typographic dashes or non-breaking spaces.

Validate the DI against your own product master and, where useful, against your GUDID record or AccessGUDID. The PI values exist only in your own systems and on the label, so they have to be validated against your manufacturing and labeling records.

## Reconcile Supplier and Component Records

The QMSR incorporates ISO 13485's purchasing requirements, so supplier evaluation, purchasing information and verification of purchased product are already part of your quality system. Traceability data validation sits on top of those controls. It asks whether the records that describe each received lot agree with each other.

For each receipt, reconcile:

- **Supplier identity.** The supplier on the ship notice matches the purchase order and is approved for that part and revision.
- **Part and revision.** The supplier's part number maps to your internal part number through a controlled cross-reference, and the revision received is the revision ordered.
- **Lot and quantity.** The supplier lot on the certificate of conformance matches the ship notice and the physical labels, and the received quantity matches the shipped quantity within your documented tolerance.
- **Certificates and documents.** The certificate belongs to this lot, is the current version and is stored with a reference that will still resolve later.
- **Inspection status.** The lot was accepted, rejected or placed on hold, and only accepted lots are available to manufacturing.

**Identifier mapping is not proof of identity.** A cross-reference table that maps supplier lot "A-4471" to internal lot "R26-0915" records a decision made at receiving. It does not prove that those are the same physical material. Keep the evidence for the mapping (who made it, when, and from which documents) and treat any mapping created later, outside receiving, as an exception that needs review.

**Corrections must not overwrite.** When a supplier corrects a lot number or quantity, record the correction as a new event that references the original, with the reason and approver. If the ERP field is updated in place, the history that explains why two partners hold different values disappears.

## Test Component Genealogy in Both Directions

Genealogy links component lots or serials to the finished devices that consumed them. A complete genealogy answers two questions:

- **Backward:** for a finished lot or serial, which component lots, sub-assemblies and material lots went into it?
- **Forward:** for a component or material lot, which sub-assemblies, finished lots and serials consumed it, and where did those ship?

Both directions should return the same relationships. Build test queries for each, run them on sample lots, and compare the results. A relationship that appears in one direction but not the other usually points to a reporting or data model fault.

Broken relationships to look for:

- **Consumption without a lot.** The MES recorded a component by part number only, so the trace cannot tell which lot was used.
- **Lot consumed before it was released.** The consumption time is earlier than the receiving acceptance time, or the lot was on hold when it was consumed.
- **Quantity consumed exceeds quantity received.** The lot's total consumption across work orders, plus scrap and remaining stock, is greater than what was received.
- **Orphan sub-assemblies.** A sub-assembly serial appears in a finished device record but has no record of its own build.
- **Rework that breaks the chain.** A reworked device receives a replacement component, but the genealogy still lists the removed one, or the removed component is marked as consumed twice.
- **Split and merged lots.** A component lot split into two internal lots, or two lots merged into one container, without a recorded parent-child relationship.
- **Alternate parts.** An approved alternate component used in place of the primary part, recorded under the primary part number.

## Reconcile Distribution Records

Distribution records connect finished devices to consignees. They are the forward end of a recall trace, and 21 CFR 806.10 shows what a correction or removal report needs: device identification with lot or serial numbers, and the consignees with the dates and quantities shipped to each.

Reconcile:

- **Released versus shipped.** Every shipped lot or serial was released, and shipped quantities do not exceed released quantities.
- **Packaging level.** Shipments recorded at case or pallet level can be broken down to the unit DI and lot or serial through recorded packaging relationships.
- **Consignee identity.** Customer and ship-to identifiers resolve to current names and addresses, with history kept when they change.
- **Returns and transfers.** Returned devices, inventory moved between your own sites, and consigned stock are recorded so that quantities still balance.
- **Dates.** Ship dates follow release dates, and lots were not shipped after expiry.

Keep two concepts separate. **General distribution traceability** is the ability, expected of every manufacturer through the QMSR and Part 806, to say which lots or serials went to which consignees. **Device tracking under 21 CFR Part 821** is narrower and stricter. It applies only to devices that meet the statutory criteria and are the subject of an FDA tracking order, and it can extend to patient-level information. Patient information belongs in your tracking systems under your privacy controls. It should never be anchored on a ledger shared with partners.

## Build a Traceability Data Validation Matrix

A validation matrix turns the checks above into rules that can be run, reviewed and reported. Each rule has a category, a precise condition, the source systems it compares, a severity and an action on failure. The matrix below shows the categories most device traceability programs need, with example checks.

| Category | Example checks | Typical failure action |
|---|---|---|
| Identifier integrity | DI and PI parse cleanly for the issuing agency format; check digits pass; characters are in the permitted set; DI exists in the product master | Reject the record and return it to the source system |
| Uniqueness | One serial per serialized device; no duplicate receipts for the same supplier shipment; one active product master entry per DI | Quarantine for manual review |
| Referential integrity | Every consumed component lot exists in receiving; every shipped lot exists in release records; every DI on a shipment exists in the product master | Quarantine until the missing record is found or created through change control |
| Completeness | Required PI elements present according to the label specification and GUDID PI flags; certificate present for each received lot; consignee address present | Quarantine, or reject if the field cannot be completed |
| Chronology | Receipt before acceptance; acceptance before consumption; release before shipment; manufacture date before expiry | Manual review |
| Quantity reconciliation | Received equals accepted plus rejected; consumed plus scrap plus on hand equals accepted; shipped is no more than released | Manual review with an explanation recorded |
| Status consistency | No consumption of held or rejected lots; no shipment of held finished lots; status changes have an approver | Block and escalate to quality |
| Document integrity | Linked certificates and records exist, are the approved version, and match their stored hash | Document version check and supplier or document owner correction |
| Correction history | Every changed value has a correction event with the original value, reason, approver and time | Reject silent changes and reconstruct the history |

These categories and checks are examples. They are not regulatory requirements. Each rule, its tolerance and its failure action must be defined for your actual processes and products, approved through your quality system, and validated before you rely on it. A quantity tolerance that suits bulk resin is wrong for serialized implants.

## Handle Exceptions Without Hiding Them

Validation will find failures. How they are handled decides whether the traceability record stays trustworthy. A workable exception process has these parts:

1. **Quarantine.** Failed records go to an exception queue with the rule that failed, the source system and the time. They are not anchored and not hidden.
2. **Reject.** Records that cannot be correct, such as an unparseable UDI, return to the owning system for correction at the source.
3. **Manual review.** Records that might be correct, such as a quantity outside tolerance with a plausible explanation, go to a named reviewer who records the decision and evidence.
4. **Supplier correction.** Where the supplier's data is wrong, the supplier issues a corrected document. The original is kept and linked to the correction.
5. **Controlled mapping.** New or changed identifier mappings go through change control with an approver, never through direct table edits.
6. **Document version check.** A certificate or record that changed after it was referenced is compared with the referenced version before anything is approved.
7. **Supersession events.** When an already approved record turns out to be wrong, the fix is a new event that supersedes it and references it. The original remains readable.
8. **Audit trail.** Every exception, decision, correction and approval is recorded with user, time and reason, consistent with your Part 11 controls.
9. **Reprocessing.** Once corrected, the record runs through the full rule set again, not only the rule that failed.

One rule should never bend: invalid records are not automatically anchored, even with a warning flag. Anchoring a known-bad record to "keep the timeline complete" creates exactly the permanent, shared error the validation step exists to prevent.

## Set a Pre-Blockchain Validation Gate

A gate is the point where a record is approved for anchoring. Records reach the ledger integration only after passing it. A practical gate checklist:

- The record comes from the approved system of record for its stage.
- DI and each PI element are stored in separate fields and parsed with the issuing agency's format.
- Identifier, uniqueness, referential, completeness, chronology, quantity and status rules have all passed, or a documented manual review approved the exception.
- Linked documents exist, are the approved version, and their hashes are computed from the stored file.
- Any correction is recorded as a new event that references the record it corrects.
- No patient information, personal data, prices or other confidential content is in the anchored payload.
- The event type, signer identity and signing key match the role allowed to submit that event.
- The rule set version used for validation is recorded with the result.

Keep two kinds of validation separate in design and in documentation:

- **Source-data validation** checks that the record is correct and consistent with your other records. It runs in your systems, against your approved rules, before anything is submitted.
- **Blockchain transaction validation** checks that a submitted transaction is well formed and authorized under the network's rules, such as a valid signature, a permitted submitter and a correct contract call. It says nothing about whether the lot number is right.

A traceability design that relies on the second to provide the first has no data quality control at all.

## How Blockchain Fits After Validation

Once records pass the gate, a ledger can add properties that a single company's database cannot easily provide to outside partners:

- **Tamper evidence.** Anchoring a hash of the approved record means any later change to that record can be detected by recomputing the hash.
- **Shared order and time.** Partners agree on which events were recorded and in what order.
- **Signed submissions.** Each partner signs its own events with its own keys, so responsibility for a record is attributable.
- **Append-only corrections.** Corrections and supersessions are visible alongside the original, which is what auditors and partners need.

What a hash cannot do is prove that the original record was true. If receiving entered the wrong supplier lot and the record passed a weak gate, the ledger will prove, accurately and permanently, that the wrong lot was recorded. That is why the validation gate, the exception process and the systems of record matter more to traceability quality than the choice of ledger.

Keep identifiable data off the ledger. A common pattern anchors salted hashes and event metadata while the documents and identifiers stay in the QMS, ERP and MES. Our [medical device blockchain traceability](/services/blockchain-medical-device-manufacturer) page sets out what usually goes on-chain and what stays off it, and covers Part 11, EU MDR UDI and EUDAMED, and when a ledger is not the right fit.

## Worked Example: Tracing a Supplier Lot Before Anchoring

The following example is hypothetical. The company, device, identifiers and quantities are fictional and are used only to show the method.

A manufacturer of a single-use surgical device, model SX-40, sells it in a 10-unit box. The base unit has DI-UNIT-A and the box has DI-BOX-A, both fictional. The label carries lot and expiration date; the device is not serialized.

1. **Supplier notice.** A tubing supplier reports that its lot T-88213 may have a dimensional defect. The manufacturer wants a trace before deciding any action.
2. **Receiving reconciliation.** Receiving shows two receipts referencing T-88213. One was entered as "T-88213" and one as "T88213". The certificate of conformance for both shows "T-88213". The second entry is quarantined, the receiving owner confirms it is the same supplier lot from the documents, and a controlled mapping event links internal lots R-301 and R-302 to T-88213 with the evidence.
3. **Quantity check.** The supplier shipped 4,000 units across the two receipts; 4,000 were accepted. Consumption, scrap and remaining stock for R-301 and R-302 add to 3,960. The 40-unit gap goes to manual review and is traced to an unrecorded scrap transaction, which is added as a correction event with approval.
4. **Backward check.** For each finished lot that the MES links to R-301 or R-302, a backward query returns the tubing lot. One finished lot, F-2611-07, lists R-302 in the forward query but no tubing lot in the backward query. Investigation finds a rework record that replaced the tubing without recording the new lot. The genealogy is corrected through a supersession event.
5. **Forward trace.** The corrected forward query returns finished lots F-2611-05, F-2611-06 and F-2611-07.
6. **UDI validation.** The three lots are checked against labeling records. Lot F-2611-06 has an encoded expiry that differs from the human-readable expiry on the printed label sample. Labeling confirms a template defect, and the label records are corrected and noted for the quality team. No data is changed in place.
7. **Distribution reconciliation.** Shipments are recorded at box level under DI-BOX-A. Using the quantity per package, they convert to unit counts by lot. Shipped units for each lot are less than or equal to released units, and every consignee resolves to a current address.
8. **Gate.** All records for the trace now pass the matrix or carry an approved exception decision. The exception decisions are recorded with the rule set version.
9. **Anchoring.** Only now are the approved events, including the corrections and supersessions, anchored as hashes with event types and signers. The supplier notice, the trace result and the consignee list stay in the QMS. Whether any correction or removal is needed, and whether it must be reported under Part 806, is a decision for the quality and regulatory teams, not the ledger.

The ledger added nothing to the correctness of this trace. It added a shared, tamper-evident record of what the trace found and how each error was corrected.

## Common Validation Mistakes

- **Cleaning data in the integration layer.** Fixing lot formats in the middleware that feeds the ledger leaves the systems of record wrong and the two out of step.
- **One rule set for every product.** Serialized implants, lot-controlled disposables and software devices need different completeness and uniqueness rules.
- **Treating GUDID as the source of production data.** GUDID holds DI records and PI flags, not your lots, serials or dates.
- **Anchoring before the initial data load is reconciled.** Historical records loaded in bulk need the same gate as new ones.
- **No owner for exceptions.** A queue with no named reviewer fills up and becomes a second, unofficial system of record.
- **Rules that were never validated.** Validation rules are software that affects quality records. They need specification, testing and change control like any other part of a validated system.

## Frequently Asked Questions

### What is medical device traceability data validation?

It is the work of checking that the records used to trace devices, such as UDI data, supplier lots, component genealogy and distribution records, are correct, complete and consistent with each other. It runs against rules your quality system defines and approves, in the systems that own the records, before the data is used for recalls, reporting or anchoring on a ledger.

### What is the difference between a device identifier and a production identifier?

Under 21 CFR 830.3, the device identifier is the mandatory, fixed part of a UDI that identifies the labeler and the specific version or model. The production identifier is the conditional, variable part that, when it is on the label, identifies the lot or batch, serial number, expiration date, manufacturing date or, for certain HCT/Ps, a distinct identification code.

### Does the FDA require blockchain for medical device traceability?

No. FDA rules require UDIs on labels and packages, GUDID submissions, records under the QMSR, reports of corrections and removals, and device tracking where FDA has ordered it. They do not require any particular technology, and a blockchain does not replace a quality management system.

### Can blockchain fix bad traceability data?

No. A ledger records what it is given. Anchoring a record makes later changes to it detectable, but cannot show that the original was accurate. Bad data has to be corrected at the source before anchoring.

### Should UDI data be stored as one string?

No. Store the DI and each PI element in separate typed fields, parsed with the rules of the issuing agency that assigned the UDI. A single string breaks matching when elements appear in a different order, in a different format, or with and without separators.

### How do I validate lot genealogy?

Run backward queries from finished lots or serials to their components and forward queries from component lots to finished devices and shipments, then compare the two. Check that consumption follows acceptance, that quantities balance, and that rework, splits, merges and alternate parts are recorded as relationships.

### What should happen when a supplier corrects a lot record?

The supplier issues a corrected document, and you record the correction as a new event that references the original, with the reason, the approver and the time. The original record stays readable. Overwriting the field in place removes the history that explains why records disagreed.

### Is device tracking under Part 821 the same as distribution traceability?

No. Distribution traceability, meaning knowing which lots or serials went to which consignees, applies to manufacturers generally through the QMSR and Part 806. Device tracking under 21 CFR Part 821 applies only to devices that meet the statutory criteria and are subject to an FDA tracking order, and can extend to patient-level information that belongs in controlled systems, not on a shared ledger.

### What data should never be anchored on a shared ledger?

Patient identity and implant records, other personal data, prices, customer terms and confidential documents. Anchor salted hashes and event metadata, and keep the records themselves in your QMS, ERP, MES and tracking systems under your access and privacy controls.

## Where ClickMasters Fits

Our team builds traceability integrations for regulated supply chains, including the validation layer that sits between systems of record and a shared ledger: parsers for issuing agency formats, rule engines with versioned rule sets, exception queues with named reviewers, and anchoring services that only accept approved records. Your quality and regulatory teams define and approve the rules; we implement and test them and produce the technical evidence your validation needs. You own the code, the keys and the data.

Related reading:

- [Pharmaceutical blockchain development](/services/blockchain-development-pharmaceutical) covers DSCSA, which applies to prescription drugs rather than devices.
- [How to run a pharmaceutical traceability drill](/blogs/pharmaceutical-traceability-drill) shows how to test recall readiness across trading partners.
- [Blockchain development for supply chain](/industries/blockchain-development-supply-chain) covers traceability across industries.
- [Blockchain development for healthcare](/industries/blockchain-development-healthcare) is the hub for healthcare records and consent.
- [Blockchain QA and testing strategy](/services/blockchain-qa-testing-strategy) covers how ledger integrations and contracts are tested before launch.

## Plan Device Traceability That Starts With Clean Data

Tell us which systems hold your UDI, supplier, genealogy and distribution records, and where your last trace or mock recall slowed down. In a free strategy call, a solution architect will help you work out what to validate first and whether a shared ledger would add anything once the data is right. **[See how we build device traceability systems](/services/blockchain-medical-device-manufacturer)**

## Sources

- FDA: [UDI Basics](https://www.fda.gov/medical-devices/unique-device-identification-system-udi-system/udi-basics), [Global Unique Device Identification Database (GUDID)](https://www.fda.gov/medical-devices/unique-device-identification-system-udi-system/global-unique-device-identification-database-gudid), [Contact an FDA-Accredited Issuing Agency](https://www.fda.gov/medical-devices/unique-device-identification-system-udi-system/contact-fda-accredited-issuing-agency) and [Quality Management System Regulation (QMSR)](https://www.fda.gov/medical-devices/postmarket-requirements-devices/quality-management-system-regulation-qmsr).
- 21 CFR (Cornell LII): [801.20](https://www.law.cornell.edu/cfr/text/21/801.20), [820.10](https://www.law.cornell.edu/cfr/text/21/820.10), [820.35](https://www.law.cornell.edu/cfr/text/21/820.35), [830.3](https://www.law.cornell.edu/cfr/text/21/830.3), [830.20](https://www.law.cornell.edu/cfr/text/21/830.20), [830.50](https://www.law.cornell.edu/cfr/text/21/830.50), [806.10](https://www.law.cornell.edu/cfr/text/21/806.10), [821.1](https://www.law.cornell.edu/cfr/text/21/821.1), [821.25](https://www.law.cornell.edu/cfr/text/21/821.25) and [11.10](https://www.law.cornell.edu/cfr/text/21/11.10).
