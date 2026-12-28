<!--
PAGE METADATA (for implementation — not visible copy)
Page type: blog post (/blogs/pharmaceutical-serialization-blockchain). Research in 00-research-report.md; facts and sources in 06-fact-check-and-evidence.md; tested code in code/.
SEO title: Pharmaceutical Serialization on Blockchain | ClickMasters
Meta description: How pharmaceutical serialization and traceability data fit a blockchain: GS1 identifiers, aggregation, EPCIS events, anchoring, corrections and privacy.
Primary keyword: pharmaceutical serialization and traceability. Secondary: pharmaceutical serialization blockchain, blockchain in pharmaceutical supply chain, drug traceability blockchain, serialization aggregation, DSCSA EPCIS data, SGTIN, GS1 DataMatrix pharmaceutical, pharmaceutical track and trace system.
Not targeted (owned elsewhere): "pharmaceutical blockchain", "DSCSA blockchain", "EPCIS blockchain", DSCSA dates, VRS, GMP data integrity (/services/blockchain-development-pharmaceutical); "pharmaceutical mock recall" (/blogs/pharmaceutical-traceability-drill); "DSCSA blockchain case study" (/case-studies/case-study-supply-chain-blockchain-pharma); "food safety blockchain" / FSMA 204 (/services/blockchain-development-food-safety); "enterprise blockchain solutions" (/services/enterprise-blockchain-solutions).
Company claims: approved only. The architecture and code are a proposed design, not a deployed ClickMasters system. No client names, no case results. Not legal or regulatory advice.
-->

# Pharmaceutical Serialization and Traceability on Blockchain: Data Model and Verification

Pharmaceutical serialization gives every package of a prescription drug its own identity. Traceability is the record of where that package went and who held it. A blockchain is neither of those things. At most it is a shared, tamper-evident record that the companies handling a package can use to check each other's records.

Many articles about blockchain in the pharmaceutical supply chain skip the part that decides whether such a system works: the data. This guide starts there. It covers what serialization puts on a package, how cases and pallets are linked to the packages inside them, and the events partners record as a package moves. Then it proposes an architecture that anchors those events on a permissioned ledger without sharing them. It ends with a worked verification of one package's history, using code we wrote and tested for this article.

It is written for pharmaceutical manufacturers, distributors, supply-chain and IT leads, and enterprise blockchain teams evaluating traceability infrastructure in the US. If you want the business case, DSCSA dates, product verification and GMP records, start with our [pharmaceutical blockchain development](/services/blockchain-development-pharmaceutical) page; this article is the data and engineering layer underneath it. Nothing here is legal or regulatory advice. Regulatory statements are sourced to FDA, the statute and GS1; everything described as "proposed" is a design option, not a requirement.

## Serialization, Traceability and a Ledger Are Three Different Layers

Most confusion comes from treating these as one thing. They are not, and only the first two are required by law.

| Layer | What it is | Required under DSCSA? | Who runs it today |
|---|---|---|---|
| **Serialization** | A product identifier on each package and homogeneous case: the National Drug Code with a unique serial number, lot and expiry, in human-readable and machine-readable form | Yes, for manufacturers and repackagers | Packaging lines and site serialization systems |
| **Traceability data exchange** | Transaction information and transaction statements exchanged "in a secure, interoperable, electronic manner", including the product identifier at the package level; package-level verification; responses to tracing requests | Yes, for manufacturers, repackagers, wholesale distributors and dispensers (small dispensers are [exempt until 27 November 2027](https://www.fda.gov/drugs/drug-supply-chain-security-act-dscsa/exemptions-under-drug-supply-chain-security-act)) | Enterprise serialization platforms and EPCIS repositories; partner-to-partner exchange |
| **Shared ledger** | A tamper-evident record of who sent which data, when, that partners can check without trusting one company's database | **No.** The law is technology-neutral | Optional; this article describes one design |

The Drug Supply Chain Security Act defines the standardized numerical identifier as the National Drug Code "combined with a unique alphanumeric serial number of up to 20 characters", and the product identifier as a standardized graphic carrying that identifier, the lot number and the expiration date ([21 U.S.C. 360eee](https://www.law.cornell.edu/uscode/text/21/360eee)). Section 582(g)(1) requires transaction information and statements to be exchanged electronically and interoperably, and package-level verification that "may include the use of aggregation and inference as necessary" ([21 U.S.C. 360eee-1](https://www.law.cornell.edu/uscode/text/21/360eee-1)).

Neither text mentions blockchain. FDA's DSCSA pilot program report lists blockchain among technologies pilots used and notes that one team concluded blockchain "may not be the best solution" for its use case; FDA's pilot page says selection is not "an endorsement of a particular technology" ([FDA pilot program](https://www.fda.gov/drugs/drug-supply-chain-security-act-dscsa/dscsa-pilot-project-program)). The Partnership for DSCSA Governance's Foundational Blueprint assumes a distributed data architecture and says conformance "is not a legal or regulatory requirement" ([PDG](https://dscsagovernance.org/blueprint/)). A ledger has to earn its place by solving a problem the required layers leave open.

## What Serialization Puts on Each Package

FDA's product identifier guidance calls for a two-dimensional DataMatrix barcode on packages and accepts the industry practice of encoding the NDC inside a GS1 Global Trade Item Number (GTIN): FDA "views this practice as satisfying the requirement for a machine-readable NDC" ([FDA Q&A guidance, June 2021](https://www.fda.gov/media/116304/download)). The barcode carries four GS1 application identifiers (AIs):

| AI | Field | Format (GS1) | Notes |
|---|---|---|---|
| (01) | GTIN | 14 digits with a check digit | Fixed length; no separator needed |
| (17) | Expiration date | YYMMDD | Fixed length |
| (10) | Lot | Up to 20 characters | Variable length; ends with a group separator unless last |
| (21) | Serial number | Up to 20 characters | Variable length; the statutory limit is also 20 |

In the US, the GTIN carries the NDC. GS1 US explains that the "GS1 Prefix" for this purpose is 03, and a pharmaceutical company's GS1 Company Prefix is its FDA labeler code with 03 in front. GS1 US's own example turns NDC 1234567890 into GTIN 00312345678906 ([GS1 US DSCSA guideline, Release 1.3](https://www.gs1us.org/industries-and-insights/by-industry/healthcare/standards-in-use/pharmaceutical/dscsa-implementation-guidelines)). The ten NDC digits sit between the 03 and the check digit. The hyphen pattern of the NDC (4-4-2, 5-3-2 or 5-4-1) cannot be recovered from the digits alone, so keep the formatted NDC in product master data rather than deriving it.

A scanned barcode from our test data reads as one element string; the group separator ends the variable-length lot so the serial can follow:

```text
]d2 01 00312345678906 17 280531 10 A123B <GS> 21 7Q2LX9K4T8
   GTIN 00312345678906  (NDC 1234567890)
   Expiry 2028-05-31, lot A123B, serial 7Q2LX9K4T8
```

Systems exchanging events rarely pass the barcode string around. They use one of two identifier forms built from the GTIN and serial:

- **SGTIN EPC URI**, used in EPCIS events. The company prefix comes first, then the indicator digit and item reference, then the serial. The company prefix length comes from GS1 data, not from the GTIN, so a parser has to be told it.
- **GS1 Digital Link**, a web URI for the same identity ([GS1 Digital Link URI syntax](https://ref.gs1.org/standards/digital-link/uri-syntax/)).

For the test package:

```text
SGTIN EPC URI:     urn:epc:id:sgtin:0312345.067890.7Q2LX9K4T8
GS1 Digital Link:  https://id.gs1.org/01/00312345678906/21/7Q2LX9K4T8
```

Our parser rejects a GTIN with a wrong check digit, a serial over 20 characters or outside the GS1 character set, and an impossible expiry month. Those checks belong at the point of capture: a ledger records a wrong serial just as faithfully as a right one.

## Aggregation: Cases, Pallets and Inference

Packages are packed into cases and cases onto pallets. Aggregation records the parent-child relationship: this case (identified by an SSCC or a case-level SGTIN) contains these packages. FDA's enhanced drug distribution security guidance describes aggregation as "building a relationship between unique identifiers assigned to packaging containers" and inference as "examining or using information for a higher level of packaging to infer information about the lower level(s)" ([FDA guidance, January 2024](https://www.fda.gov/media/171666/download)).

Three points matter for any traceability design:

1. **Aggregation is permitted, not mandated.** The statute says package-level verification "may include" aggregation and inference. FDA "supports the use of data aggregation" and says the seller and buyer should agree how they share it. Do not design as if every partner will send it.
2. **Inference only holds while the container is intact.** FDA's guidance limits inference to pallets or cases received with aggregated data "if the integrity of the unit is intact". A broken seal means the packages inside must be read.
3. **Aggregation errors spread.** A package packed into the wrong case, or a case reworked without an aggregation update, breaks every inferred custody record downstream. Section IV.D of the same guidance covers handling aggregation errors and discrepancies.

## The Event Lifecycle of a Serialized Package

The industry exchanges serialization and transaction data as GS1 EPCIS events. FDA's interoperability guidance recommends EPCIS for transaction information and statements ([FDA guidance, September 2023](https://www.fda.gov/media/171796/download)), and GS1 US's DSCSA guideline maps each step to an event type. GS1 US Release 1.3 is built on EPCIS and Core Business Vocabulary version 1.2; EPCIS 2.0, ratified in June 2022, adds a JSON-LD binding and a REST interface ([GS1 EPCIS](https://ref.gs1.org/standards/epcis/)). Agree the version with each partner before you build.

| Step | EPCIS event (GS1 US DSCSA guideline) | Recorded by | What it establishes |
|---|---|---|---|
| Commissioning | ObjectEvent, action ADD, bizStep commissioning, with lot and expiry | Manufacturer or repackager | The serial exists |
| Packing | AggregationEvent, action ADD, bizStep packing | Manufacturer, or anyone repacking | The package is inside a case |
| Shipping | ObjectEvent, action OBSERVE, bizStep shipping, with source and destination owning parties | Seller | The top-level container left for a named buyer |
| Receiving | ObjectEvent, action OBSERVE, bizStep receiving | Buyer | The buyer took it in |
| Unpacking | AggregationEvent, action DELETE | Whoever opens the case | The package is no longer inside it |
| Decommissioning, dispensing, destroying | ObjectEvent; decommissioning uses action DELETE and disposition inactive | Holder | The serial leaves the supply chain |

GS1 US's guideline is explicit that "Shipping events only reference the outermost (i.e., top-level) products", and that shipping, packing and commissioning events, "together with master data and Transaction Statement data, comprise the DSCSA Transaction Information and Transaction Statement". Product and party master data and the transaction statement travel in the EPCIS document header, not in each event.

An illustrative commissioning event in EPCIS 2.0 JSON form looks like this (field names abbreviated; production messages follow the version and profile agreed with partners):

```json
{
  "type": "ObjectEvent",
  "eventTime": "2026-12-01T08:00:00Z",
  "eventTimeZoneOffset": "+00:00",
  "epcList": ["urn:epc:id:sgtin:0312345.067890.7Q2LX9K4T8"],
  "action": "ADD",
  "bizStep": "commissioning",
  "disposition": "active",
  "ilmd": { "cbvmda:lotNumber": "A123B", "cbvmda:itemExpirationDate": "2028-05-31" }
}
```

## Why Disconnected Records Break Down

The baseline DSCSA architecture is distributed: each company keeps its own repository and sends EPCIS documents to the next partner. That design works, and the PDG Blueprint is built on it. The gaps appear when partners disagree or when a question crosses several companies:

- **Disputes about what was sent.** A distributor says a shipment arrived without serialized data; the manufacturer says it sent the file. Each company's database is under its own control, so neither record settles it.
- **Multi-party questions.** A tracing request for one package needs records from every company that held it. Each answers from its own system, on its own schedule, in its own format.
- **Corrections.** A wrong shipping event is corrected in the sender's repository; the receiver may still hold the original.
- **Verification history.** Whether a returned package was verified before resale is a fact that both the distributor and the manufacturer may later need to show.

A shared ledger can help with the first and last of these and make the others easier. It cannot fix data that was wrong when it was captured, and it does not replace the EPCIS exchange.

## Reference Architecture: Anchor Events, Do Not Share Them

The design below is a **proposed architecture** for illustration, not a description of a deployed ClickMasters system. Its rule is simple: **events stay with the companies that recorded them; the ledger holds only signed fingerprints.**

1. **Capture stays where it is.** Packaging lines and site serialization systems commission serials and record aggregation; the enterprise serialization platform or EPCIS repository holds events, master data and transaction data.
2. **EPCIS exchange continues unchanged.** Partners keep sending EPCIS documents to each other as their agreements require.
3. **A ledger adapter at each company** computes a fingerprint for each event, adds a random salt, builds a Merkle tree over a batch of events and signs the root with the company's key.
4. **The ledger stores anchors only:** organisation, batch root, time and signature. No serial numbers, lots, prices, customers, locations or patient data.
5. **A verifier**, run by any authorised partner, collects the events and proofs it needs from the partners involved and checks each against an anchored root.

### What goes on the ledger and what stays off it

| Data | On the ledger | Off the ledger |
|---|---|---|
| Event content (serials, lots, times, locations) | No: a salted fingerprint inside a batch root | Each partner's EPCIS repository |
| Transaction information and statements | No: covered by the fingerprints of the events and document | EPCIS documents and headers |
| Who recorded a batch and when | Yes: member identity, time and signature | — |
| Which member may record which event type | Yes: a network rule enforced by chaincode or the verifier | — |
| Prices, customers, volumes | Never | ERP and order systems |
| Patient data | Never | Pharmacy systems, under HIPAA and state law |

### Why not a public blockchain

Serialized events are commercially sensitive even without prices. Shipment timing and volume between named companies reveal customer relationships and sales. Publishing them, or publishing unsalted hashes of them, invites analysis: serial numbers and GTINs follow patterns, so an unsalted hash of a predictable event can be matched by guessing. Patient information has no place on any shared ledger. A permissioned network run by its members, such as Hyperledger Fabric, limits who can read anchors at all. With salting and Merkle batching, members cannot read the events behind another company's anchors until that company reveals them. They can still see who anchored and how often, so batch on a fixed schedule if that pattern is sensitive. If outsiders such as auditors need to check a record without joining, a batch root can additionally be anchored to a public chain, which reveals nothing but the root. Our [Hyperledger development](/technologies/hyperledger-development) and [Hyperledger Fabric vs Ethereum](/comparison/hyperledger-fabric-vs-ethereum) pages cover the platform choice; network design, identity and consortium governance are covered on our [enterprise blockchain solutions](/services/enterprise-blockchain-solutions) page.

### Fingerprints: use the GS1 event hash

Every partner must compute the same fingerprint for the same event, whether it arrived as XML or JSON. GS1's Core Business Vocabulary 2.0 defines an EPCIS Event Hash ID for exactly this: "a unique fingerprint of any given EPCIS event based on its intrinsic values", independent of data binding ([GS1 CBV](https://ref.gs1.org/standards/cbv/)). A reference implementation is public, labelled by its author as prototypical demo software ([epcis-event-hash-generator](https://github.com/RalphTro/epcis-event-hash-generator)). CBV adds two warnings. First, a hash alone "does not guarantee absolute proof of authenticity", so combine it with a digital signature, as this design does. Second, error declaration events "should NOT calculate an EPCIS Event Hash ID", so the network needs its own fingerprinting rule for them. Our test code uses a simpler deterministic hash to keep the example self-contained; a production network should adopt the GS1 algorithm.

## Verifying One Package's History: A Worked Example

We implemented the design above as a small reference model in JavaScript, using only Node.js built-in modules, and tested it with 18 cases. The scenario uses GS1 US's example GTIN and a fictional serial: a manufacturer commissions package `7Q2LX9K4T8`, packs it into a case, and ships the case to a distributor; the distributor receives the case, unpacks it and ships the single package to a pharmacy, which receives and dispenses it. Each company anchors its own events as one signed batch.

The verifier's job, for one package (a simplified excerpt of the tested module):

```javascript
// For each event a partner supplies: is it anchored, unchanged, and recorded by a party allowed to record it?
for (const r of records) {
  const anchor = ledger.find(r.root);
  if (!anchor) problems.push(`${r.event.eventID}: root not anchored`);
  else if (!verifyProof(leafHash(r.event, r.salt), r.proof, r.root))
    problems.push(`${r.event.eventID}: does not match anchored fingerprint`);
  else if (!mayRecord(anchor.orgId, r.event.bizStep))
    problems.push(`${r.event.eventID}: ${anchor.orgId} may not record ${r.event.bizStep}`);
  else accepted.push(r.event);
}
// Then: drop events retired by an error declaration, sort by event time, and walk custody,
// following the package into and out of its case (aggregation inference).
```

For the clean history, the verifier rebuilds this custody chain with no problems:

```text
commissioning:mfr
packing:mfr (in urn:epc:id:sscc:0312345.0000000001)
shipping:mfr (in case)  ->  receiving:dist (in case)
unpacking:dist  ->  shipping:dist  ->  receiving:pharm  ->  dispensing:pharm
holder: pharm
```

The other tests show what the design catches and what it does not:

| Scenario | Result |
|---|---|
| A partner edits an event in its own repository after anchoring it | Flagged: the event no longer matches the anchored fingerprint |
| A non-member, or a member signing with the wrong key, tries to anchor | Rejected by the ledger |
| A distributor records a commissioning event | Flagged: in this example network, only manufacturers may commission |
| The same serial is commissioned twice (a cloned serial in the data) | Flagged |
| A pharmacy records receipt but no matching shipment exists | Flagged as a missing hand-off |
| A dispensed serial appears in a later shipment | Flagged |
| A partner proves one event to another without revealing the rest of its batch | Works: a Merkle proof reveals sibling hashes only |
| Someone guesses an event's content and hashes it | Does not match: the salt is held off-chain with the event |
| A wrong shipment is corrected by an error declaration and a corrective event | The corrected history verifies; the original wrong event stays anchored |

What it cannot catch: a counterfeit package carrying a copied DataMatrix of a genuine serial looks, on paper, like the genuine package until the two copies meet the same system (then the history shows an impossible second appearance). A ledger proves that records were not changed after they were written. It does not prove that a physical package is genuine, and it does not make a wrong record right.

## Corrections, Recalls and Disputed Records

**Corrections.** EPCIS 1.2 and 2.0 define error declarations. The error declaration reuses the eventID of the event it declares wrong, adds a declaration time, an optional reason and optional `correctiveEventIDs`, and "the prior event is not modified in any way, and subsequent queries will return both" ([GS1 EPCIS](https://ref.gs1.org/standards/epcis/)). That fits an append-only ledger well: the original anchor stays, the declaration and the corrective events are anchored as new records, and the verifier applies them. Nothing is deleted, so an auditor can see what was believed and when it changed.

**Recalls.** A recall usually starts from an NDC and lot. Commissioning events carry the lot, so each manufacturer can list the serials in the lot; shipping events then show which partners received them, through the cases they were packed in. The ledger adds a record of which partners have answered a recall or tracing request and when. The request, the response and the customer list stay in each company's systems. Our [pharmaceutical traceability drill](/blogs/pharmaceutical-traceability-drill) guide shows how to test that process before a real recall.

**Disputes.** When two partners disagree about what was sent, each produces the event and its proof. If both match the anchors, the disagreement is about the physical goods, not the data. If one does not match, the record was changed after it was anchored.

## Integration With Serialization Platforms and Trading Partners

A ledger adapter is a small service beside existing systems, not a replacement for them:

- **Source.** It subscribes to the enterprise serialization platform or EPCIS repository, through an EPCIS query or capture interface, a message queue or a scheduled export. It never sits on the packaging line.
- **Batching.** It batches events per shipment or per time window, salts and hashes them, signs the root and submits the anchor.
- **Proof store.** It keeps each event's salt and Merkle proof alongside the event, for as long as the records are kept. DSCSA requires transaction records to be kept for at least six years.
- **Verification requests.** It answers a partner's request for an event and proof, subject to the network's access rules.
- **Small partners.** Many dispensers will never run a node. A distributor or service provider can anchor on a dispenser's behalf, with the dispenser's own signing key held in a managed wallet.

The product verification network (the Verification Router Service) and the EPCIS exchange connections partners already use stay in place. A ledger can record that a verification happened and what it answered; it does not route requests.

## Smart Contract Responsibilities and Limits

In a permissioned network, chaincode or smart contracts should do little, and do it strictly:

- **Admit members and their keys**, and revoke them, under rules the consortium agrees.
- **Accept anchors** only from members, with a valid signature, and refuse a root that has already been anchored. On Fabric, the endorsement policy decides which organisations must approve each anchor; see our guide to [Fabric endorsement policy design](/blogs/hyperledger-fabric-endorsement-policy-design).
- **Hold the network's role rules** (who may commission, ship, receive or dispense) so every verifier applies the same rules.
- **Record verification and request logs** where partners want a shared audit trail.

Contracts should not hold event data, make compliance decisions, or decide whether a product is suspect or illegitimate. Under DSCSA those determinations, the quarantine and the notification to FDA are made by the trading partners, and our pharmaceutical service page covers how a shared case record can support them.

## Governance, Security and Operations

- **Who runs nodes and who pays.** FDA's pilot report records one team re-framing its blockchain design because of node operating costs as volume grows. Settle node operators, cost sharing and the exit rules before building.
- **Keys.** Each member's signing key identifies its records. Keep keys in hardware security modules or a managed custody service, with rotation and revocation procedures.
- **Identity.** PDG's Blueprint uses decentralized identity and verifiable credentials for trading-partner authentication. A ledger network should reuse the same credentialing approach rather than invent a second one.
- **Scale.** Anchoring one root per batch keeps ledger volume proportional to batches, not to packages.
- **Validation.** Any component touching regulated records is a computerized system to validate under your quality system.

The same event-and-anchor model applies outside pharmaceuticals. Food companies use Critical Tracking Events and Key Data Elements under FSMA 204; our [food safety blockchain development](/services/blockchain-development-food-safety) page covers that variant, and our [medical device traceability](/blogs/medical-device-traceability-data-validation) guide covers UDI data.

## What Blockchain Does Not Do

- It does not make a company DSCSA-compliant. Compliance comes from serialization, data exchange, verification, tracing responses and procedures.
- It does not replace serialization, EPCIS exchange or the verification router.
- It does not eliminate counterfeit drugs. It makes changes to records after the fact detectable and some impossible histories visible.
- It does not fix bad capture. A wrong serial, a missed aggregation or a skipped shipping event is recorded as it was captured.

## Design Checklist

- Serialization: GTIN check digits, serial and lot character sets and expiry validated at capture
- Identifiers: SGTIN EPC URIs with known company prefix lengths; formatted NDC kept in master data
- Aggregation: agreed with each partner; inference only for intact containers; rework updates aggregation
- EPCIS: version and profile agreed with each partner; error declarations supported
- Ledger: anchors only; salted fingerprints using the GS1 event hash; signed batch roots
- Roles: which member may record which event type, enforced in one place
- Privacy: no prices, customers or patient data on the ledger; permissioned access
- Operations: node operators, costs, key custody, record retention of at least six years, validation

## Frequently Asked Questions

### What is pharmaceutical serialization?

It gives each saleable package and homogeneous case a unique product identifier. Under DSCSA that is the National Drug Code with a serial number of up to 20 characters, plus the lot and expiration date. It is printed in readable text and, on packages, in a 2D DataMatrix barcode.

### What is the difference between serialization and traceability?

Serialization gives each package an identity. Traceability is the record of events and transactions that follow that identity through the supply chain, which DSCSA requires trading partners to exchange electronically at the package level.

### Does DSCSA require blockchain?

No. The law is technology-neutral, FDA does not endorse any technology, and the PDG Blueprint assumes a distributed data architecture without blockchain. A ledger is an optional addition to required serialization and data exchange.

### What should go on a blockchain in a pharmaceutical supply chain?

Signed, salted fingerprints of events and documents, member identities and network rules. Serial numbers, lots, prices, customers and patient data should stay in each company's own systems.

### How does aggregation affect traceability?

Aggregation links packages to the case or pallet they are packed in, so a shipment can name only the outer container. Partners can infer the packages inside while the container is intact; any aggregation error breaks the inferred history of every package inside.

## Related Guides and Services

- [Pharmaceutical blockchain development](/services/blockchain-development-pharmaceutical): DSCSA dates, product verification, investigations, GMP and cold chain records.
- [Enterprise blockchain solutions](/services/enterprise-blockchain-solutions): permissioned networks, identity, consortium governance and ERP integration.
- [Food safety blockchain development](/services/blockchain-development-food-safety): FSMA 204 traceability records on the same event model.
- [Pharmaceutical traceability drill](/blogs/pharmaceutical-traceability-drill): testing recall readiness across partners.
- [Illustrative DSCSA case study](/case-studies/case-study-supply-chain-blockchain-pharma): a lot-tracing ledger scenario on Hyperledger Fabric.

## Where ClickMasters Fits

We have been building blockchain systems since 2022 and have delivered more than 1,000 projects. For pharmaceutical traceability we design and build the parts this guide covers: identifier validation, EPCIS integration with your serialization platform, ledger adapters, permissioned networks, verification services and the governance around them. You own the code, the keys and the accounts, and we recommend an independent review of the system before it carries production data.

## Plan Your Pharmaceutical Traceability Architecture

Tell us which serialization platform and EPCIS version you use, which partners you exchange data with, and which question your current records cannot answer. An architect will tell you whether a shared ledger helps, and if it does, what it should and should not hold.

**[Book a Free Strategy Call](/contact)**

## Sources

- Statute: [21 U.S.C. 360eee (definitions)](https://www.law.cornell.edu/uscode/text/21/360eee); [21 U.S.C. 360eee-1 (requirements)](https://www.law.cornell.edu/uscode/text/21/360eee-1).
- FDA: [Product Identifiers Under the DSCSA, Questions and Answers (June 2021)](https://www.fda.gov/media/116304/download); [Enhanced Drug Distribution Security at the Package Level (January 2024)](https://www.fda.gov/media/171666/download); [DSCSA Pilot Project Program](https://www.fda.gov/drugs/drug-supply-chain-security-act-dscsa/dscsa-pilot-project-program) and [final report (May 2023)](https://www.fda.gov/media/168307/download).
- GS1: [GS1 US DSCSA implementation guidelines (Release 1.3)](https://www.gs1us.org/industries-and-insights/by-industry/healthcare/standards-in-use/pharmaceutical/dscsa-implementation-guidelines); [EPCIS standard](https://ref.gs1.org/standards/epcis/); [Core Business Vocabulary](https://ref.gs1.org/standards/cbv/); [Digital Link URI syntax](https://ref.gs1.org/standards/digital-link/uri-syntax/); [GS1 syntax dictionary](https://github.com/gs1/gs1-syntax-dictionary); [EPCIS event hash generator (reference implementation)](https://github.com/RalphTro/epcis-event-hash-generator).
- PDG: [Foundational Blueprint](https://dscsagovernance.org/blueprint/).
