# Blockchain-Based Food Traceability System: Farm-to-Retail Provenance Architecture

A retailer sells a bagged salad kit with a "grown with regenerative practices" panel on the front. Two questions can land on the same bag in the same week. A sustainability auditor asks which farms the greens came from and whether those farms met the program's rules on the day of harvest. A food safety team, responding to an outbreak investigation, asks which lots went into the bag, where else those lots went, and which stores still have product on the shelf.

Both questions are answered by the same records: which lots came from where, what happened to them, and who handled them next. And both fail at the same point. The greens were cooled at one facility, cut and blended with greens from other farms at another, packed into kits with ingredients from other suppliers, and shipped through a distribution center. Each step created new lots from old ones. If those links were not recorded, neither the claim nor the recall can be traced.

This guide explains how to design a blockchain-based food traceability system that keeps provenance intact through those steps, with a shared ledger where it helps and ordinary systems where it doesn't. It is written for food manufacturers, growers and packers, distributors and retailers, agritech teams, regenerative agriculture programs and the technology leaders who have to choose a design. It covers:

- provenance as a graph of lots, and how batches, products and places are identified;
- capturing events at farms, processing plants, warehouses and stores with barcodes, QR codes and sensors;
- how lots are transformed and commingled, and which claims survive each chain-of-custody model;
- inspections, certifications and claims as signed records;
- permissioned access, data ownership and controlled data sharing;
- smart contracts as validation rules, and why an immutable record is not the same as an accurate one;
- a worked example tracing one salad kit lot from field to shelf and running a targeted recall;
- integration with ERP, warehouse and logistics systems, off-chain storage, reporting and governance.

The regulatory detail for FDA's Food Traceability Rule is on our [food safety blockchain development](/services/blockchain-development-food-safety) page; practice and soil carbon evidence is on [blockchain for regenerative agriculture](/services/blockchain-regenerative-agriculture); licensing and selling datasets is on [blockchain data marketplace development](/services/blockchain-data-marketplace-platform). This article is about the architecture that connects them.

## Provenance Is a Graph of Lots, Not a Chain of Scans

Most traceability demos show a single item moving along a line: farm, truck, warehouse, store, each with a scan. Real food does not move that way. Harvests are split across shipments, lots from several farms are blended into one production run, one run is packed into many cases, and cases are combined onto pallets with other products.

The record that matters is therefore a graph. Each node is a lot (a quantity of product with an identifier), and each edge is an event that created, moved, split, combined or transformed lots. Provenance tracking means two queries over that graph:

- **Backward (trace back):** starting from a finished product lot, which input lots, farms and facilities contributed to it?
- **Forward (trace forward):** starting from a suspect input lot, which finished lots contain it, and where did they go?

Food traceability rules have long been framed as "one step back, one step forward": each business knows who supplied it and whom it supplied. That is enough to rebuild the graph, slowly, by contacting each business in turn. A provenance system's job is to make the graph available without those calls, to the parties entitled to see each part of it.

## Who Records What Along the Supply Chain

Each participant creates part of the graph. The design question is who is the authority for each kind of record, because that party should be the one that signs it.

| Participant | Creates | Authoritative for |
|---|---|---|
| Grower | Harvest lots; field and practice records | Origin, field, harvest date, practices applied |
| Packer or cooler | Packed lots, often with a new lot code | Initial packing, cooling, the lot code used downstream |
| Processor or manufacturer | New lots from input lots | Which inputs went into which outputs, in what quantities |
| Distributor and 3PL | Shipments, receipts, pallet builds | Custody, quantities shipped and received, temperatures in transit |
| Retailer | Receipts, store transfers, sales by lot where captured | Where product ended up, what remains in stock |
| Certifier, auditor, lab | Certificates, audit results, test results | Whether a farm or facility met a standard, and when |

No one participant can produce the whole graph, and none should be able to edit another's part of it. That is where a shared ledger can add value: not as a database for everything, but as a common record of who asserted what, and when.

## Identifying Products, Batches and Places

Provenance is only as good as the identifiers that join records across companies. Free-text product names and locations typed differently by each partner are the most common reason lots cannot be linked. The identifiers most food supply chains already use:

- **Product and lot.** A GS1 Global Trade Item Number (GTIN) for the product, plus a batch or lot number. Together they identify a lot of a specific product.
- **Location.** A Global Location Number (GLN), or another stable identifier, for each farm, facility and store.
- **Logistic unit.** A Serial Shipping Container Code (SSCC) on pallets and cases, so a pallet build or split can be recorded as an event rather than lost.
- **Regulatory lot code.** For foods on FDA's [Food Traceability List](https://www.fda.gov/food/food-safety-modernization-act-fsma/food-traceability-list), a traceability lot code is assigned only at initial packing of a raw agricultural commodity, at first land-based receiving from a fishing vessel, and at transformation. A distributor that only ships and receives keeps the code it was given ([21 CFR 1.1320](https://www.law.cornell.edu/cfr/text/21/1.1320)).

Barcodes and QR codes carry these identifiers on the physical product. The ledger never replaces them; it records events that reference them.

## Capturing Events at Farms, Plants, Warehouses and Stores

GS1's EPCIS standard is the common language for supply chain events. EPCIS 2.0, ratified in 2022, defines five event types ([GS1 EPCIS JSON schema](https://ref.gs1.org/standards/epcis/2.0.1/epcis-json-schema.json)), and they map cleanly onto a food provenance graph:

| EPCIS event | What it records in food | Example |
|---|---|---|
| ObjectEvent | Something observed or done to a lot | Harvest, receipt, inspection, temperature check |
| AggregationEvent | Items packed into or taken out of a container | Cases built onto a pallet; a pallet broken down |
| TransformationEvent | Input lots consumed, output lots produced | Lettuce lots cut and blended into salad kit lots |
| TransactionEvent | A business transaction linked to lots | Purchase order or invoice referencing shipped lots |
| AssociationEvent | A device or component associated with an object | A temperature logger attached to a pallet |

How events get captured depends on the site:

- **Farms** usually record harvest and practice data through farm management software, a mobile app or a spreadsheet upload. Connectivity is unreliable, so capture should work offline and sync later.
- **Packing and processing plants** capture events from production systems: a lot is opened on a line, inputs are scanned, outputs are labeled. Transformation is the event most often missing, because it is buried in production records.
- **Warehouses and distribution centers** capture receipts, pallet builds and shipments from the warehouse management system and handheld scanners.
- **Sensors** such as temperature loggers and GPS trackers produce continuous readings. These belong off-chain; the event record links the device to the lot and stores a fingerprint of the readings for the relevant period. Our guide to [food cold chain temperature excursions](/blogs/food-cold-chain-temperature-excursions) covers how temperature data is tied to lots and acted on.
- **Stores** usually record receipts by case or pallet. Sales by lot are rare; plan recall scope around what stores can actually record.

## Transformation and Commingling: Where Provenance Breaks

Transformation is where one-step-back, one-step-forward records most often lose the thread. A fresh-cut plant blends lettuce from several growers into many bags. If input lots are not recorded per production run, a recall has to cover everything made that day, and any origin claim on the bag cannot be supported.

FDA's rule makes the link explicit for covered foods: for each new lot produced by transformation, the records include the traceability lot code of each food used, the quantity used from each lot, and the new traceability lot code assigned ([21 CFR 1.1350](https://www.law.cornell.edu/cfr/text/21/1.1350)). Those links are exactly the edges a provenance graph needs.

Claims are harder than safety. A recall asks whether a lot might contain a suspect input; any contribution counts. A claim such as "regenerative", "single origin" or "organic" asks whether the product has a characteristic, and that depends on how much mixing the claim's rules allow.

### Chain-of-custody models: which claims survive mixing

ISO 22095:2020, the international standard on chain of custody terminology, defines five models for keeping track of a specified characteristic through a supply chain: identity preserved, segregated, controlled blending, mass balance, and book and claim ([ISO 22095:2020](https://www.iso.org/standard/72532.html); summarized in [this explainer](https://www.repax.io/blog/iso-22095-chain-of-custody-explained)). The first two do not allow material with and without the characteristic to be mixed; the others allow mixing under rules. In provenance terms:

| Model | Mixing with other material | What the claim can say | What the record must hold |
|---|---|---|---|
| Identity preserved | None; product stays linked to a single source | "From this farm" | Unbroken lot links back to one origin |
| Segregated | Only with other material that has the characteristic | "From enrolled farms" | Links to inputs, all of which carry a valid credential |
| Controlled blending | Mixed in a known, fixed proportion | "Contains X% from enrolled farms" | Input quantities per run and the resulting share |
| Mass balance | Mixed; claimed volumes balanced over a period | A claim on a quantity of output, not each unit | Input and output volumes per site and period, never over-claimed |
| Book and claim | Physical flow and claim are separate | Support for a quantity produced elsewhere | Certificates issued, transferred and retired once |

The program behind the claim decides which model applies, not the software. The system's job is to record which model each claim relies on and to enforce its arithmetic: a segregated claim fails if any input lacks a valid credential; a mass balance claim fails if claimed output exceeds eligible input for the period. Without that, a "regenerative" label on a blended product is an assertion with nothing behind it.

## Recording Inspections, Certifications and Claims

Lots carry more than movements. A provenance record also links:

- **Credentials** issued by certifiers and programs: scheme and version, scope (fields, crops, facilities), valid-from and expiry dates, suspensions.
- **Inspections and audits** by the buyer, a third party or a regulator, with outcome and corrective actions.
- **Lab results** for pathogens, residues or soil tests, with method and sampling plan.
- **Claims** made on the product, each pointing to the credentials and records that support it and the chain-of-custody model used.

Each record is signed by the party with authority to issue it. A certifier's credential is signed by the certifier, not uploaded by the farm. The link between a claim and the credential checks validity on the harvest or shipment date, so a farm whose certificate lapsed cannot keep supplying claimed product unnoticed. The [regenerative agriculture](/services/blockchain-regenerative-agriculture) service page sets out the records a regenerative scheme needs, including how scheme versions and outcome measurements are stored.

## Permissioned Access and Agricultural Data Ownership

Supply chain partners will share lot links; they will not share prices, volumes, customer lists or recipes with competitors on the same network. Farmers are also wary of handing operational data to buyers and platforms. The Ag Data Transparent principles, built on the Privacy and Security Principles for Farm Data that the American Farm Bureau Federation helped establish in 2014, state that "farmers should own information originating from their farming operations" ([Ag Data Transparent](https://www.agdatatransparent.com/principles)).

That shapes the access model:

- **Permissioned network.** Only known organizations run nodes and write events, each under its own identity. A permissioned ledger such as Hyperledger Fabric suits this; see [Hyperledger development](/technologies/hyperledger-development).
- **Need-to-know visibility.** Each event is visible to the parties on that lot's path, not the whole network. Fabric's private data collections keep data among a subset of organizations while a hash goes on the shared ledger ([Hyperledger Fabric docs](https://hyperledger-fabric.readthedocs.io/en/latest/private-data/private-data.html)).
- **Fingerprints, not contents.** The shared record holds hashes of documents and data, plus who signed them. The contents stay with their owner and are released to auditors or regulators on request.
- **Consent for secondary use.** Farm data shared for traceability is not automatically available for other uses. If aggregated yield, practice or soil data is to be licensed to researchers, insurers or input suppliers, that is a separate grant from the farmer, with terms, expiry and revocation. A [blockchain data marketplace](/services/blockchain-data-marketplace-platform) can record those licences and, where needed, let buyers run computations on data without receiving it.

## Smart Contracts: Validation Rules, Not Truth Machines

Smart contracts, chaincode in Fabric's terms, are useful in a provenance network for enforcing rules that every participant agrees to:

- **Who may write which event.** Only the processor that ran a transformation can record it; only the certifier can issue or suspend a credential.
- **Structural checks.** A shipment references lots the shipper received or produced; a receipt references a shipment; transformation output quantities are plausible against inputs.
- **Claim arithmetic.** A segregated claim requires every input lot to carry a valid credential; a mass balance account cannot go negative.
- **Corrections without deletion.** A mistaken event is corrected by a new, signed correction event that references the original, so the history shows both.
- **Holds and recalls.** A recall or hold flag on a lot propagates forward through the graph to every downstream lot.

What smart contracts cannot do is check the physical world. They validate that records are consistent with each other and with the rules, not that the records are true.

## Immutability Is Not Accuracy

This is the most important design point, and the one most often blurred. A blockchain preserves what was submitted, signed by whoever submitted it. It does not know whether a farm's harvest record lists the right field, whether a processor recorded every input lot, or whether a warehouse relabeled cases with its own codes. A wrong lot code is preserved as faithfully as a correct one.

| What a ledger can guarantee | What it cannot guarantee |
|---|---|
| A record has not been altered since it was written | The record was accurate when written |
| Who signed each record, and when | That the signer observed what they recorded |
| Records are consistent with agreed rules | That nothing was left unrecorded |
| Corrections are visible alongside originals | That a missing event will be noticed |

Accuracy has to be built around the ledger, with controls at the points where data enters:

- **Capture at the source.** Scan-based capture on lines and docks, rather than retyping, reduces transcription errors.
- **Confirmation by the next party.** A shipment is confirmed by the receiver; a quantity mismatch is flagged rather than overwritten.
- **Plausibility checks.** Volume against enrolled acreage, yields against inputs, temperatures against expected ranges, timing against travel distances.
- **Independent verification.** Audits, lab tests and sampling, recorded as signed events by the party who performed them.
- **Accountability.** Because each record is signed, a later discrepancy points to who made the assertion.

The honest promise of a ledger is narrower than "trust": it makes records hard to change quietly after the fact, and it makes clear who is responsible for each one.

## Worked Example: Tracing One Salad Kit Lot from Field to Shelf

An illustrative example, not a client project. A processor makes salad kits from romaine grown by three farms, one of which is enrolled in a regenerative program. Leafy greens, including fresh-cut, are on FDA's Food Traceability List.

1. **Harvest.** Each farm records a harvest event for each field and date. Farm A's record links to its program credential, valid on the harvest date.
2. **Cooling and initial packing.** The packer cools and packs each farm's romaine and assigns a traceability lot code per farm and day. The ledger records the packing event, signed by the packer, with the lot code and its source location.
3. **Shipment to the processor.** The packer records shipments by lot; the processor confirms receipt and quantity. A temperature logger is associated with the pallet; its readings stay off-chain, with a fingerprint on the shipment record.
4. **Transformation.** On line 2, the processor cuts and blends romaine from Farm A and Farm B into kit lot K-1, and romaine from Farm C into kit lot K-2. The transformation events list input lot codes and quantities for each output lot.
5. **Claim check.** The kit's regenerative claim follows the segregated model. K-1 contains Farm B's romaine, which has no credential, so the claim fails for K-1. K-2 is not claimed either. Had the processor run Farm A's romaine separately, that lot could have carried the claim.
6. **Distribution.** Cases of K-1 and K-2 are built onto pallets (aggregation events) and shipped to two distribution centers, then to stores. Each receipt is confirmed.
7. **Retail.** Stores record receipts by case. The retailer's system can now answer, for any kit lot, which stores received it.

### Running a targeted recall on the graph

Weeks later, a test on Farm B's packed lot comes back positive. A trace forward from that lot finds one transformation: K-1. K-1 went to one distribution center and twelve stores. K-2, made from Farm C's romaine on the same line, is not linked to Farm B's lot.

Whether K-2 is also in scope is a food safety decision, not a software one: shared equipment, line cleaning between runs and the investigators' view all matter. The graph gives the decision-makers the facts in minutes rather than days. Without transformation records per run, the only defensible scope would be everything made on that line that day.

The speed claim is not new. In Walmart's blockchain food traceability pilot, described to Congress in 2018, its food safety lead said tracing sliced mangoes from store to farm took 7 days by traditional methods and 2.2 seconds on a blockchain platform ([House Science Committee testimony, February 2018](https://docs.house.gov/meetings/SY/SY21/20180214/106862/HHRG-115-SY21-Wstate-YiannasF-20180214.pdf)). The speed came from having the links already recorded, digitally, by each party; the ledger was the place they were shared.

## Traditional Versus Blockchain-Supported Traceability

| Aspect | Traditional records (ERP, spreadsheets, email) | Shared data platform run by one company | Blockchain-supported network |
|---|---|---|---|
| Where records live | In each company's own systems | In the platform operator's database | Each member's node holds the shared record; contents stay with owners |
| Who can change history | Each company, in its own records | The operator | No single party; corrections are new signed events |
| Tracing speed | Days, one call per step | Fast, for suppliers on the platform | Fast, for partners on the network |
| Proof of what a partner sent | The partner's word or a document | Operator's logs | Signed by sender, confirmed by receiver |
| Data accuracy | Depends on capture discipline | Depends on capture discipline | Depends on capture discipline |
| Governance | Contracts between pairs of companies | Operator's terms | Network rules agreed by members |
| Best fit | Short chains, one dominant buyer | A retailer collecting from its own suppliers | Many parties who won't trust one operator with the record |

A shared ledger is not always the right answer. If one buyer collects all the records from its own suppliers, a conventional platform does the job with less coordination. The ledger earns its place when several companies, some of them competitors, need a common record none of them controls. Earlier food blockchain networks and what happened to them are covered on our [blockchain development for supply chain](/industries/blockchain-development-supply-chain) page.

## Integration with ERP, Inventory, Logistics and Enterprise Systems

Most of the data already exists in systems the participants run. The provenance layer should read from them, not replace them:

- **ERP and production systems** provide lot master data, production orders and the input-to-output links for transformation.
- **Warehouse management systems** provide receipts, picks, pallet builds and shipments by lot and logistic unit.
- **Transport and logistics systems** provide carrier, route and timing, and sensor data from loggers.
- **EDI** already carries shipment details between trading partners; the advance ship notice can carry lot codes.
- **EPCIS repositories** exchange events in a standard format; building on EPCIS keeps the data portable if the network or the vendor changes.
- **Farm management software** provides field, practice and harvest data, under the farmer's control.

An integration layer turns these into signed events, checks them against the network's rules and writes them to the ledger, with the full records staying where they are. Our guide to [enterprise blockchain integration](/blogs/enterprise-blockchain-integration) covers patterns for connecting ERP and warehouse systems to a ledger without disrupting them.

## Off-Chain Storage for Documents, Sensor Readings and Large Datasets

The ledger holds small, structured facts: identifiers, links, signatures, timestamps and fingerprints. Everything else stays off-chain:

| Data | Where it lives | On the ledger |
|---|---|---|
| Certificates, audit reports, lab results | Issuer's or owner's document store | Fingerprint, issuer, validity dates |
| Sensor readings | Logger platform or data lake | Device-to-lot association, fingerprint of readings for the period, alert events |
| Photos and field evidence | Farm or program storage | Fingerprint and capture metadata |
| Production records, recipes, yields | Processor's systems | Transformation links and quantities |
| Commercial terms | Each company's ERP | Nothing |

A fingerprint lets anyone with the document prove it is the one that was recorded, without the document being on the shared ledger. Storage has to be durable for as long as the records must be kept; a fingerprint of a document that no longer exists proves nothing.

## Regenerative Evidence in the Same Record

Regenerative claims are a special case of the claims above, with two extra difficulties. "Regenerative" has no single legal definition in the US, so the claim means whatever the scheme behind it says. And outcome evidence such as soil carbon changes is measured over years, not lots.

The provenance graph handles this by keeping practice and outcome evidence at the farm and field level, linked to harvest lots through credentials valid on the harvest date, and carrying the claim forward through the chain-of-custody model the scheme allows. Practice evidence, measurement methods and carbon accounting belong in the program's evidence system, described on our [regenerative agriculture](/services/blockchain-regenerative-agriculture) page. The food provenance record only needs to know whether the farm's credential was valid for that harvest and which claim the product may carry.

## Reporting, Auditability and Long-Term Governance

A provenance network serves several readers, each with its own report:

- **Food safety teams and regulators:** trace-back and trace-forward by lot, with the records a regulator asks for. For covered foods, FDA's rule requires an electronic sortable spreadsheet within 24 hours of a request in some circumstances; Congress has directed FDA not to enforce the rule before 20 July 2028 ([FDA rule page](https://www.fda.gov/food/food-safety-modernization-act-fsma/fsma-final-rule-requirements-additional-traceability-records-certain-foods)).
- **Certifiers and auditors:** claims by period, with supporting credentials and mass balance accounts.
- **Buyers and consumers:** origin and claim information, released at the level each audience should see.

The network also needs rules that outlast the project team: who runs nodes, who pays, how members join and leave and what happens to their data, how event formats change, and how disputes over records are resolved. These are set before the build, not after the first dispute; see our [permissioned blockchain governance](/blogs/permissioned-blockchain-governance-hyperledger-fabric) guide.

## Implementation Considerations

- **Start with one product and a few partners.** One product category, two or three suppliers and one or two customers, with transformation included.
- **Map events before choosing a platform.** List every place lots are created, split, combined and transformed, and who records each.
- **Agree identifiers early.** GTIN and lot, GLN, SSCC and lot code rules across all partners.
- **Design for the weakest participant.** Small farms and suppliers need a web form or spreadsheet upload, not a node.
- **Build the accuracy controls.** Receiver confirmation, plausibility checks and audit events, with a process for exceptions.
- **Test a mock recall and a claim audit.** Measure how long trace-back and trace-forward take, and whether claimed volumes reconcile.
- **Plan for change.** Rules, schemes and partners will change; keep data portable through standards.

## Frequently Asked Questions

### What is a blockchain-based food traceability system?

It is a traceability system in which growers, processors, distributors, retailers and auditors record lots and events on a shared ledger that none of them controls alone, so that a product's origin, handling and claims can be traced back and forward. In practice it links lots through every event that created, moved, split, combined or transformed them; the ledger makes those links shareable and tamper-evident, while the full records stay in each company's systems.

### How does blockchain improve food traceability?

It gives several companies a shared record of who asserted what, and when, that no single company can change. Each party signs its own events, receivers confirm shipments, and corrections are added rather than overwritten. The speed of tracing comes from having the links recorded digitally; the ledger makes them shareable and tamper-evident.

### Can blockchain guarantee that food data is accurate?

No. A blockchain preserves the records submitted to it, but it cannot check the physical world. Accuracy depends on capture at the source, confirmation by the next party, plausibility checks and independent audits and tests.

### What is farm-to-fork traceability?

Traceability across the whole chain, from the field where food was grown to the point of sale or consumption. It requires every participant to record lots and events, including transformation, so that any finished product can be traced back to its farms and any farm lot traced forward to its products.

### How do mass balance and segregated claims differ?

A segregated claim requires every input in the product to have the claimed characteristic, such as coming from enrolled farms. A mass balance claim allows mixing and applies to a quantity of output balanced against eligible input over a period, not to each unit. The program behind the claim decides which model applies.

### Who owns the data in an agricultural traceability system?

That is set by the network's agreements. Widely used farm data principles say farmers should own information originating from their farming operations. Good designs keep each party's records in its own systems, share fingerprints and lot links, and require separate consent for any other use of farm data.

## Where ClickMasters Fits

We design and build food provenance systems around the controls in this guide: event models based on EPCIS, identifier rules agreed across partners, integration with ERP, warehouse and farm systems, permissioned ledgers with need-to-know visibility, claim rules for each chain-of-custody model, and accuracy controls at capture. We test them with mock recalls and claim audits before go-live. We don't claim that a ledger makes food safe or claims true; we build records that make tracing faster and responsibility clear.

## Related Guides and Services

- [Food safety blockchain for FSMA 204 records](/services/blockchain-development-food-safety) for the Food Traceability Rule, lot codes and the 24-hour spreadsheet.
- [Regenerative agriculture evidence systems](/services/blockchain-regenerative-agriculture) for practice verification and soil carbon MRV.
- [Agricultural and supply chain data marketplaces](/services/blockchain-data-marketplace-platform) for licensing and sharing farm and supply chain data.
- [Blockchain development for agriculture](/industries/blockchain-development-agriculture) for farm, trade and insurance use cases.
- [Food cold chain temperature excursions](/blogs/food-cold-chain-temperature-excursions) for linking temperature data to lots.
- [Coffee traceability: illustrative case study](/case-studies/case-study-supply-chain-transparency-coffee) for an origin-to-roaster example.

## Plan Your Traceability Architecture

Tell us which products, partners and claims you need to trace, and which systems hold the data today. On a free strategy call we will map your lot events, identify where transformation records are missing, and outline whether a shared ledger, a conventional platform or a combination fits your network.

## Sources

- U.S. Food and Drug Administration: [FSMA Final Rule on Requirements for Additional Traceability Records for Certain Foods](https://www.fda.gov/food/food-safety-modernization-act-fsma/fsma-final-rule-requirements-additional-traceability-records-certain-foods) and [Food Traceability List](https://www.fda.gov/food/food-safety-modernization-act-fsma/food-traceability-list).
- 21 CFR [1.1320](https://www.law.cornell.edu/cfr/text/21/1.1320) and [1.1350](https://www.law.cornell.edu/cfr/text/21/1.1350) (Legal Information Institute).
- GS1: [EPCIS 2.0.1 JSON schema](https://ref.gs1.org/standards/epcis/2.0.1/epcis-json-schema.json) and [EPCIS standard](https://ref.gs1.org/standards/epcis).
- ISO: [ISO 22095:2020 Chain of custody — General terminology and models](https://www.iso.org/standard/72532.html).
- Repax: [ISO 22095 and the chain of custody models explained](https://www.repax.io/blog/iso-22095-chain-of-custody-explained) (July 2026), a secondary summary of the five models.
- Ag Data Transparent: [Core Principles](https://www.agdatatransparent.com/principles).
- Hyperledger Fabric: [Private data](https://hyperledger-fabric.readthedocs.io/en/latest/private-data/private-data.html).
- Frank Yiannas: [Testimony to the House Committee on Science, Space and Technology](https://docs.house.gov/meetings/SY/SY21/20180214/106862/HHRG-115-SY21-Wstate-YiannasF-20180214.pdf) (February 2018).
