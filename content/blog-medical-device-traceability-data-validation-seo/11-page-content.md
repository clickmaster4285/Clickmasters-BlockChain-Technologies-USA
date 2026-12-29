# Medical Device Traceability: UDI Data Validation Guide

A quality engineer pulls a lot number from a supplier's nonconformance notice and asks a simple question: which finished devices used it, and where did they ship? The answer depends on five systems. The supplier portal spells the lot one way, receiving entered it another way, the manufacturing execution system linked it to a work order, the label printer encoded the finished lot inside a barcode, and the ERP recorded the shipment. If those records disagree, putting them on a shared ledger will not fix them. It will make the disagreement permanent and easier for every partner to see.

This guide covers the work that comes before any blockchain integration: checking that UDI data, supplier records, component genealogy and distribution records are correct and consistent. It is written for device manufacturers, quality and regulatory teams, and the engineers who design traceability systems.

**Scope:** the rules here are those of the US FDA. The EU has its own system, covered in a short note below, and other countries differ. We checked the regulatory references against 21 CFR and FDA pages in December 2026. This is engineering guidance, not regulatory or legal advice, and your quality and regulatory teams decide how the rules apply to your devices. For recalls and quality records as a whole, see [blockchain for medical device manufacturers](/services/blockchain-medical-device-manufacturer).

> **Medical device traceability data validation** means checking that UDI, supplier lot, component genealogy and distribution records are correct and agree with each other, before anyone relies on them for a recall or anchors them on a blockchain. A ledger can show that a record has not changed. It cannot show that the record was right.
>
> **Traceability** is the ability to follow a device from its component lots to the customers who received it. The **unique device identifier (UDI)** is the code on the label that identifies the model and, where the label carries them, the lot, serial number and dates. Errors in either can put wrong information into a recall, a complaint record or an FDA report.
>
> ### The checks, in order
>
> 1. **Map the systems.** Name the system of record for each stage.
> 2. **Split the UDI.** Store the device identifier and each production identifier in its own field, then [check digits, dates and characters](#test-a-udi-with-a-short-script).
> 3. **Reconcile suppliers.** Match supplier lots to receipts, certificates and inspection status.
> 4. **Trace both ways.** Query from component to device and from device to component, and compare.
> 5. **Balance distribution.** Shipped quantities must not exceed released quantities.
> 6. **Quarantine failures.** Correct them at the source, with the original value kept.
> 7. **Anchor last.** Only records that pass an approved gate reach the ledger.

## Why Source Data Validation Comes First

A ledger records what it is given. Once a record is anchored, usually as a hash with a signer and a time, the ledger can prove that the record has not changed since. It cannot prove that the lot number was typed correctly or that the serial number on the label belongs to the device in the box.

That has three consequences for a device traceability project:

- **Errors become harder to correct.** An anchored record is never overwritten. A wrong one needs a second, linked correction that every partner sees.
- **Errors spread to partners.** A wrong lot relationship that once stayed inside your MES now drives a partner's decisions.
- **Recalls depend on the weakest record.** If one link in the genealogy is missing, the trace either stops or widens to cover far more units than necessary.

## Regulatory Context: What Is Binding and What Is Practice

Several US rules shape device traceability records. The first table covers rules that apply to device makers in general, subject to their own exceptions. They are binding where they apply, but none of them requires a blockchain, and none of them prescribes the validation rules in this guide. Those rules are engineering practice that your quality system has to define and approve.

| Rule | What it covers for traceability data |
|---|---|
| [21 CFR 801.20](https://www.ecfr.gov/current/title-21/section-801.20) | Every device label and device package must bear a UDI, unless an exception or alternative applies. |
| [21 CFR 830.3](https://www.ecfr.gov/current/title-21/section-830.3) and [830.20](https://www.ecfr.gov/current/title-21/section-830.20) | The UDI has a mandatory, fixed device identifier (DI) and a conditional, variable production identifier (PI). It must be issued under a system run by FDA or an FDA-accredited issuing agency and use the character set the rule specifies. |
| [21 CFR 801.18](https://www.ecfr.gov/current/title-21/section-801.18) | A date printed on a device label for the user must appear as year, month and day, for example 2028-11-30, with limited exceptions. |
| [21 CFR 801.40](https://www.ecfr.gov/current/title-21/section-801.40) | The UDI must appear in plain text and in machine-readable form. If the label includes a lot, serial number, manufacturing date or expiration date, the UDI must carry it in the production identifier. |
| [21 CFR 830.50](https://www.ecfr.gov/current/title-21/section-830.50) | A new version or model, or a new device package, needs a new DI. |
| [GUDID](https://www.fda.gov/medical-devices/unique-device-identification-system-udi-system/global-unique-device-identification-database-gudid) (21 CFR 830 Subpart E) | Labelers submit DI records to the Global Unique Device Identification Database. GUDID holds the DI and flags for which PI elements appear on the label, not the PI values. |
| [QMSR](https://www.fda.gov/medical-devices/postmarket-requirements-devices/quality-management-system-regulation-qmsr), 21 CFR Part 820 | In effect since 2 February 2026. It incorporates ISO 13485:2016 by reference. [820.10](https://www.ecfr.gov/current/title-21/section-820.10) links the standard's identification clause to UDI assignment under Part 830 and its traceability clause to Part 821 where that applies. [820.35](https://www.ecfr.gov/current/title-21/section-820.35) requires the UDI to be recorded for each device or batch and lists UDI among the contents of complaint and servicing records. |
| [21 CFR Part 806](https://www.ecfr.gov/current/title-21/section-806.10) | Reports of corrections and removals include the UDI or other device identification with lot or serial numbers, and every consignee with the dates and quantities shipped to each. |
| [21 CFR 820.45](https://www.ecfr.gov/current/title-21/section-820.45) | Labeling and packaging must be examined for accuracy before release or storage, where applicable. That includes the correct UDI or UPC and the expiration date. |
| [21 CFR Part 11](https://www.ecfr.gov/current/title-21/section-11.10) | Electronic records in closed systems need controls including system validation, accurate copies, record protection for the retention period and secure, time-stamped audit trails. |

Two further rules apply only to certain devices:

| Rule | When it applies |
|---|---|
| [21 CFR 820.10(d)](https://www.ecfr.gov/current/title-21/section-820.10) | Covers devices that support or sustain life, where a failure in proper use can reasonably be expected to cause a significant injury. Their manufacturers must also comply with ISO 13485 clause 7.5.9.2, Traceability for Implantable Devices, even if the device is not an implant. |
| [21 CFR Part 821](https://www.ecfr.gov/current/title-21/section-821.1) | Device tracking applies only to devices that meet the statutory criteria and are subject to an FDA tracking order. |

Two cautions. First, the QMSR replaced the former Quality System regulation. Older articles that cite sections such as 820.65 (traceability), 820.160 (distribution) or 820.184 (device history record) describe a structure that is no longer in Part 820; the equivalent expectations now come mainly through ISO 13485 as incorporated, plus the FDA-specific provisions in Part 820. Second, ISO 13485 is a copyrighted standard. Read the clauses on purchasing, identification and traceability in your licensed copy rather than relying on summaries.

**If you also sell in the EU**, the Medical Devices Regulation has its own UDI system and database, EUDAMED. [Four EUDAMED modules have been mandatory since 28 May 2026](https://health.ec.europa.eu/medical-devices-eudamed/overview_en), including UDI and device registration. The Commission's [December 2026 timeline](https://health.ec.europa.eu/latest-updates/updated-eudamed-timeline-december-2026-2026-12-08_en) plans mandatory use of the vigilance module for the second quarter of 2028. One product may therefore need matching records in both GUDID and EUDAMED, so compare the two as part of your checks. Other countries have their own rules, and meeting the requirements in one market does not show that you meet them in another.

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

A structural problem to check first in device traceability data is treating the UDI as one string. Under [21 CFR 830.3](https://www.ecfr.gov/current/title-21/section-830.3) it has two parts with different behavior:

- **The device identifier (DI)** is mandatory and fixed. It identifies the labeler and the specific version or model. It is the key for the device's GUDID record.
- **The production identifier (PI)** is conditional and variable. When it is included on the label, it identifies one or more of the lot or batch, serial number, expiration date, manufacturing date, or, for HCT/Ps regulated as devices, a distinct identification code.

FDA has accredited three issuing agencies: GS1, HIBCC and ICCBBA. Each has its own approved UDI format, and FDA publishes a [document describing those formats](https://www.fda.gov/media/96648/download). The same information is therefore encoded differently depending on the agency. In GS1 formats, for example, each element is introduced by an application identifier and the expiration date inside the barcode uses a six-digit year-month-day form. HIBCC data structures begin with a plus sign. ICCBBA's ISBT 128 is used for blood, cell and tissue products. Parse each UDI with the rules for its issuing agency, and store the DI and each PI element in separate typed fields.

Which PI elements a device carries is set by its label, so validation must be conditional. A device whose label carries lot and expiry but no serial should not fail a "serial missing" check. A device whose GUDID record flags serial number control should. Compare each record's PI elements with the PI flags for its DI. The AccessGUDID device lookup returns them as `lotBatch`, `serialNumber`, `manufacturingDate` and `expirationDate`.

Errors to test for:

- **DI and PI stored in one text field.** Lookups, matching and anchoring break when the same device appears with PI elements in a different order or with and without parentheses.
- **Whitespace and case in lot numbers.** "L2611-07", "L2611-07 " and "l2611-07" become three lots. Decide whether lots are case-sensitive for each issuing format, trim consistently, and never alter the original value without keeping it.
- **PI parsed incorrectly.** Variable-length elements without the correct separator run into the next element, so a lot absorbs the expiry date. Look for lots that end in six digits matching a plausible date.
- **Invalid or inconsistent dates.** An expiration date earlier than the manufacturing date, a date that does not exist, or a human-readable date that differs from the encoded date. In GS1 dates, day "00" has meant the last day of the month. For regulated healthcare products, the [GS1 General Specifications](https://ref.gs1.org/standards/genspecs/) have not allowed it since 1 January 2025, so a "00" on older stock needs a documented decision. That rule is for GS1 dates only. HIBCC, for example, supports several date layouts, including month and year alone.
- **Package DI confused with base unit DI.** A shipment recorded at case level under a package DI, matched against complaints recorded at unit level under the base DI. GUDID records package DIs with a quantity per package, so use them to translate between levels.
- **Wrong model or version.** A DI that resolves to a different version or model than the work order built. Under 21 CFR 830.50 a new version or model needs a new DI, so a DI shared across versions is a data or labeling issue to raise with regulatory.
- **Characters outside the permitted set.** 21 CFR 830.20 limits UDIs to the invariant character set of ISO/IEC 646. Copied text sometimes introduces typographic dashes or non-breaking spaces.

Validate the DI against your own product master and, where useful, against your GUDID record or AccessGUDID. The PI values exist only in your own systems and on the label, so they have to be validated against your manufacturing and labeling records.

## Test a UDI With a Short Script

### Read an example UDI

This UDI is an illustration, not a real product. Its device identifier uses the 952 prefix that [GS1 reserves for demonstrations and examples](https://www.gs1.org/standards/id-keys/company-prefix).

```text
(01)09521234543213(17)281130(10)L2611-07(21)SN000482
```

| Part | Value | Meaning |
|---|---|---|
| (01) | 09521234543213 | Device identifier |
| (17) | 281130 | Expiration date, 2028-11-30 |
| (10) | L2611-07 | Lot |
| (21) | SN000482 | Serial number |

### Work out the check digit

The last digit of the device identifier is calculated from the 13 before it. Multiply those digits by 3 and 1 in turn, starting with 3, and add the results:

0 + 9 + 15 + 2 + 3 + 2 + 9 + 4 + 15 + 4 + 9 + 2 + 3 = 77

The next multiple of ten is 80, and 80 − 77 = 3. The identifier ends in 3, so it passes. If it ended in 8, the record should go back to its source. This method is for GS1 only; HIBCC and ICCBBA use their own.

### Run the checks in code

Several of these checks need no other system, so they can run the moment a UDI is captured. This JavaScript module parses a GS1-format UDI, verifies the check digit with [GS1's published method](https://www.gs1.org/services/how-calculate-check-digit-manually) and tests the dates, lot and serial.

```javascript
// Parse and check a GS1-format UDI. Covers AIs 01, 11, 17, 10 and 21 only.
const FIXED = { "01": 14, "11": 6, "17": 6 };        // fixed-length elements
const NAMES = { "01": "di", "11": "made", "17": "expires", "10": "lot", "21": "serial" };
const GS = "\x1d";                                   // FNC1 separator as scanners send it
const CHARS = /^[!"%&'()*+,\-./0-9:;<=>?A-Z_a-z]{1,20}$/;  // no spaces, no # $ @ or dashes from Word

export function checkDigitOk(gtin) {
  if (!/^\d{14}$/.test(gtin)) return false;
  const sum = [...gtin.slice(0, 13)].reduce((s, d, i) => s + d * (i % 2 ? 1 : 3), 0);
  return (10 - (sum % 10)) % 10 === Number(gtin[13]);
}

function readDate(v) {                               // YYMMDD, real calendar days only
  const [y, m, d] = [2000 + +v.slice(0, 2), +v.slice(2, 4), +v.slice(4)];
  const last = new Date(Date.UTC(y, m, 0)).getUTCDate();
  if (!/^\d{6}$/.test(v) || m < 1 || m > 12 || d < 1 || d > last) return null;
  return `${y}-${v.slice(2, 4)}-${v.slice(4)}`;
}

export function parseUdi(raw) {
  const out = { raw }, errors = [];
  // Only the printed form "(01)..." is rewritten: a scanned lot may contain brackets.
  let s = raw.startsWith("(") ? raw.replace(/\((\d\d)\)/g, `${GS}$1`) : raw;
  while (s) {
    if (s[0] === GS) { s = s.slice(1); continue; }
    const ai = s.slice(0, 2), name = NAMES[ai];
    if (!name) { errors.push(`unknown element at "${s.slice(0, 6)}"`); break; }
    s = s.slice(2);
    const stop = s.indexOf(GS);
    const end = FIXED[ai] ?? (stop < 0 ? s.length : stop);
    if (name in out) errors.push(`duplicate ${name}`);
    out[name] = s.slice(0, end);
    s = s.slice(end);
  }
  if (!checkDigitOk(out.di ?? "")) errors.push("DI missing or check digit wrong");
  for (const k of ["made", "expires"])
    if (out[k] !== undefined && !(out[k] = readDate(out[k]))) errors.push(`${k}: impossible date`);
  if (out.made && out.expires && out.expires < out.made) errors.push("expires before made");
  for (const k of ["lot", "serial"]) {
    const v = out[k];
    if (v === undefined) continue;
    if (!CHARS.test(v)) errors.push(`${k}: length, space or character`);
    if (/.(11|17)\d{6}$/.test(v) && readDate(v.slice(-6)))
      errors.push(`${k}: may contain a date, check for a lost separator`);
  }
  return { ...out, errors };
}
```

We ran it on 29 December 2026 with Node.js, and sent the same strings to the public [AccessGUDID](https://accessgudid.nlm.nih.gov/) UDI parser, run by the US National Library of Medicine with the FDA. The first string is the example in the FDA's format document. The others use the demonstration identifier above, once with a deliberately wrong last digit.

| UDI tested | Our script | AccessGUDID parser |
|---|---|---|
| `(01)51022222233336(11)141231(17)150707(10)A213B1(21)1234` | Passed | Parsed, same values |
| `(01)09521234543213(17)281130(10)L2611-07(21)SN000482` | Passed | Parsed, same values |
| `(01)09521234543218(17)271130(10)L2611-07` | Flagged: check digit wrong | Parsed, no error |
| `(01)09521234543213(11)280101(17)271130(10)L2611-07` | Flagged: expires before made | Parsed, no error |
| `(01)09521234543213(10)L2611-0717271130` | Flagged: lot may contain a date | Parsed, lot read as `L2611-0717271130` |
| `(01)09521234543213(17)270230(10)L2611-07` | Flagged: February 30 | Rejected |
| `(01)09521234543213(17)271100(10)L2611-07` | Flagged: day 00 | Rejected |
| `(01)09521234543213(17)271130(10)L2611–07` (typographic dash) | Flagged: character | Rejected |
| The second string with a space added at the end | Flagged: space | Rejected |

Three faulty strings came back from the public parser without an error. That is not a defect: its job is to split a UDI into fields. A successful parse is therefore not proof of good data.

The script has limits too:

- It covers five GS1 elements. HIBCC and ICCBBA formats need their own parsers.
- It assumes every year is 20xx.
- It expects the data only. Some scanners add a prefix such as `]d2`, which you need to remove first.
- A printed lot that itself contains text like `(10)` is ambiguous. Use the scanned form for those.
- The lost-separator check is a hint for a reviewer. A genuine lot number can end in digits that look like a date.
- It cannot tell whether a well-formed lot is the right lot. Only your receiving, manufacturing and labeling records can.

Treat it as a starting point, and validate your own version under your quality system before using it on quality records.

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

Keep two concepts separate. **General distribution traceability** is the ability to say which lots or serials went to which consignees. You need it to complete a Part 806 report, and the QMSR brings in the traceability clauses of ISO 13485. How detailed the records must be depends on the device. **Device tracking under 21 CFR Part 821** is narrower and stricter. It applies only to devices that meet the statutory criteria and are the subject of an FDA tracking order, and it can extend to patient-level information. Patient information belongs in your tracking systems under your privacy controls. It should never be anchored on a ledger shared with partners.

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

Validation will find failures. A workable process for handling them has these parts:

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
- Every PI element that the label and the GUDID flags call for is present, and no DI and serial number pair appears twice.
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

Keep identifiable data off the ledger. A common pattern anchors salted hashes and event metadata while the documents and identifiers stay in the QMS, ERP and MES. Our [medical device blockchain traceability](/services/blockchain-medical-device-manufacturer) page sets out what usually goes on-chain and what stays off it, and covers Part 11, EU MDR UDI and EUDAMED, and when a ledger is not the right fit.

## Worked Example: Tracing a Supplier Lot Before Anchoring

The following example is hypothetical. The company, device, identifiers and quantities are fictional and are used only to show the method.

A manufacturer of a single-use surgical device, model SX-40, sells it in a 10-unit box. The base unit has DI-UNIT-A and the box has DI-BOX-A, both fictional. The label carries lot and expiration date; the device is not serialized.

1. **Supplier notice.** A tubing supplier reports that its lot T-88213 may have a dimensional defect. The manufacturer wants a trace before deciding any action.
2. **Receiving reconciliation.** Receiving shows two receipts referencing T-88213. One was entered as "T-88213" and one as "T88213". The certificate of conformance for both shows "T-88213". The second entry is quarantined, the receiving owner confirms it is the same supplier lot from the documents, and a controlled mapping event links internal lots R-301 and R-302 to T-88213 with the evidence.
3. **Quantity check.** The supplier shipped 4,000 units across the two receipts; 4,000 were accepted. Consumption, scrap and remaining stock for R-301 and R-302 add to 3,960. The 40-unit gap goes to manual review and is traced to an unrecorded scrap transaction, which is added as a correction event with approval.
4. **Backward check.** For each finished lot that the MES links to R-301 or R-302, a backward query returns the tubing lot. One finished lot, F-2611-07, lists R-302 in the forward query but no tubing lot in the backward query. Investigation finds a rework record that replaced the tubing without recording the new lot. Stock issue records show that the replacement also came from R-302. The genealogy is corrected through a supersession event.
5. **Forward trace.** The corrected forward query returns finished lots F-2611-05, F-2611-06 and F-2611-07.
6. **UDI validation.** The three lots are checked against labeling records. Lot F-2611-06 has an encoded expiry that differs from the human-readable expiry on the printed label sample. Labeling confirms a template defect, and the label records are corrected and noted for the quality team. No data is changed in place.
7. **Distribution reconciliation.** Shipments are recorded at box level under DI-BOX-A. Using the quantity per package, they convert to unit counts by lot. Shipped units for each lot are less than or equal to released units, and every consignee resolves to a current address.
8. **Gate.** All records for the trace now pass the matrix or carry an approved exception decision. The exception decisions are recorded with the rule set version.
9. **Anchoring.** Only now are the approved events, including the corrections and supersessions, anchored as hashes with event types and signers. The supplier notice, the trace result and the consignee list stay in the QMS. Whether any correction or removal is needed, and whether it must be reported under Part 806, is a decision for the quality and regulatory teams, not the ledger.

The ledger added nothing to the correctness of this trace. It added a shared, tamper-evident record of what the trace found and how each error was corrected.

## Common Validation Mistakes

- **Cleaning data in the integration layer.** Fixing lot formats in the middleware that feeds the ledger leaves the systems of record wrong and the two out of step.
- **One rule set for every product.** Serialized implants, lot-controlled disposables and software devices need different completeness and uniqueness rules.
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

### How do I validate lot genealogy?

Run backward queries from finished lots or serials to their components and forward queries from component lots to finished devices and shipments, then compare the two. Check that consumption follows acceptance, that quantities balance, and that rework, splits, merges and alternate parts are recorded as relationships.

### Is device tracking under Part 821 the same as distribution traceability?

No. Distribution traceability means knowing which lots or serials went to which consignees, which any manufacturer needs in order to report a correction or removal under Part 806. Device tracking under 21 CFR Part 821 applies only to devices that meet the statutory criteria and are subject to an FDA tracking order, and can extend to patient-level information that belongs in controlled systems, not on a shared ledger.

### What data should never be anchored on a shared ledger?

Patient identity and implant records, other personal data, prices, customer terms and confidential documents. Anchor salted hashes and event metadata, and keep the records themselves in your QMS, ERP, MES and tracking systems under your access and privacy controls.

## Where ClickMasters Fits

Our team builds traceability integrations for regulated supply chains, including the validation layer that sits between systems of record and a shared ledger: parsers for issuing agency formats, rule engines with versioned rule sets, exception queues with named reviewers, and anchoring services that only accept approved records. Your quality and regulatory teams define and approve the rules; we implement and test them and produce the technical evidence your validation needs. You own the code, the keys and the data.

## Related Guides and Services

- [Pharmaceutical blockchain development](/services/blockchain-development-pharmaceutical) covers DSCSA, which applies to prescription drugs rather than devices.
- [How to run a pharmaceutical traceability drill](/blogs/pharmaceutical-traceability-drill) shows how to test recall readiness across trading partners.
- [Pharmaceutical serialization and blockchain](/blogs/pharmaceutical-serialization-blockchain) covers unit-level identifiers for medicines.
- [Blockchain development for supply chain](/industries/blockchain-development-supply-chain) covers traceability across industries.
- [Blockchain development for healthcare](/industries/blockchain-development-healthcare) is the hub for healthcare records and consent.
- [Blockchain QA and testing strategy](/services/blockchain-qa-testing-strategy) covers how ledger integrations and contracts are tested before launch.

## Plan Device Traceability That Starts With Clean Data

Tell us which systems hold your UDI, supplier, genealogy and distribution records, and where your last trace or mock recall slowed down. In a free strategy call, a solution architect will help you work out what to validate first and whether a shared ledger would add anything once the data is right. **[See how we build device traceability systems](/services/blockchain-medical-device-manufacturer)**

## Sources

- FDA: [UDI Basics](https://www.fda.gov/medical-devices/unique-device-identification-system-udi-system/udi-basics), [Global Unique Device Identification Database (GUDID)](https://www.fda.gov/medical-devices/unique-device-identification-system-udi-system/global-unique-device-identification-database-gudid), [UDI Formats by FDA-Accredited Issuing Agency](https://www.fda.gov/media/96648/download), [Contact an FDA-Accredited Issuing Agency](https://www.fda.gov/medical-devices/unique-device-identification-system-udi-system/contact-fda-accredited-issuing-agency) and [Quality Management System Regulation (QMSR)](https://www.fda.gov/medical-devices/postmarket-requirements-devices/quality-management-system-regulation-qmsr).
- 21 CFR (eCFR): [801.18](https://www.ecfr.gov/current/title-21/section-801.18), [801.40](https://www.ecfr.gov/current/title-21/section-801.40), [801.20](https://www.ecfr.gov/current/title-21/section-801.20), [820.10](https://www.ecfr.gov/current/title-21/section-820.10), [820.35](https://www.ecfr.gov/current/title-21/section-820.35), [820.45](https://www.ecfr.gov/current/title-21/section-820.45), [830.3](https://www.ecfr.gov/current/title-21/section-830.3), [830.20](https://www.ecfr.gov/current/title-21/section-830.20), [830.50](https://www.ecfr.gov/current/title-21/section-830.50), [806.10](https://www.ecfr.gov/current/title-21/section-806.10), [821.1](https://www.ecfr.gov/current/title-21/section-821.1), [821.25](https://www.ecfr.gov/current/title-21/section-821.25) and [11.10](https://www.ecfr.gov/current/title-21/section-11.10).
- GS1: [General Specifications](https://ref.gs1.org/standards/genspecs/), [Company prefix list](https://www.gs1.org/standards/id-keys/company-prefix) and [How to calculate a check digit manually](https://www.gs1.org/services/how-calculate-check-digit-manually). National Library of Medicine: [AccessGUDID](https://accessgudid.nlm.nih.gov/).
- European Commission: [EUDAMED overview](https://health.ec.europa.eu/medical-devices-eudamed/overview_en) and [updated EUDAMED timeline, December 2026](https://health.ec.europa.eu/latest-updates/updated-eudamed-timeline-december-2026-2026-12-08_en).
