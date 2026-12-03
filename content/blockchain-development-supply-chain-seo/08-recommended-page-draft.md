# 08 — Recommended Page Draft (publication-ready)

**Page:** https://clickmastersblockchaintechnologies.com/industries/blockchain-development-supply-chain
**Prepared:** 3 December 2026. Research files 01–07 were completed first; this draft follows the strategy in file 07.
**Status:** applied to the supply chain entry (id 2) in `data/industries.js`. This file is generated from that entry, so the two match word for word. Not built, committed or deployed.

## Metadata

| Field | Value | Length |
|---|---|---|
| SEO `<title>` (pinned in `config/title-overrides-2026.ts`) | Blockchain Development for Supply Chain \| Clickmasters | 54 chars |
| Meta description = `excerpt` (also set in `config/description-overrides.ts`) | Blockchain development for supply chain traceability and provenance: shared FSMA 204, DSCSA and UFLPA records across suppliers, plants and brand owners. | 152 chars |
| URL slug | `/industries/blockchain-development-supply-chain`. Keep it: it already holds the primary keyword and has inbound links | — |
| H1 (`hero.title`) | Blockchain Development for Supply Chain Traceability and Provenance | 67 chars |
| Descriptive `title` (data field, OG image alt) | Blockchain Development for Supply Chain — Traceability, Provenance and Multi-Party Coordination for Manufacturers, Pharma and Food | — |
| Hero badge | SUPPLY CHAIN | — |
| Read time | 21 min read (≈3,790 body words incl. tables + ≈925 FAQ words, ÷230) | — |

**Hero description:** We design and build shared traceability ledgers for manufacturers, pharmaceutical companies, food brands and consumer goods makers. Partner data agreements, regulatory records and ERP integration are planned together, and we tell you when a shared database will do the job instead.

**Credibility strip:** Building blockchain systems since 2014 [CONFIRM] · GS1 EPCIS-based event design [CONFIRM] · FSMA 204, DSCSA and UFLPA mapping · Independent review before go-live [CONFIRM]

## `[CONFIRM]` markers

The live entry carries no `[CONFIRM]` markers. These sentences depend on company confirmation (full list in file 10 §5):

- "Clickmasters has built blockchain systems since 2014" (intro paragraph, credibility strip).
- "GS1 EPCIS 2.0 event model agreed before contracts are written" (comparison table, credibility strip).
- "Independent audit where contracts control value or regulated records, before go-live" (TRACE stage E, comparison table).
- "We do not sell a ready-made traceability SaaS" (comparison table).
- "Mutual NDA signed before the call" (CTA).
- TRACE method name, its five stage outputs and week ranges.
- Cost and timeline ranges (taken from the style guide and the live `/cost/enterprise-blockchain-cost` page).

The "1,000+ projects" claim was deliberately left out of this page (see file 06, A2).

---

# Page body

> **Featured answer (AEO definition):** Blockchain development for supply chain is the design and engineering of a shared, tamper-evident ledger that suppliers, manufacturers, distributors and brand owners all write to, so each product's origin, custody changes and compliance records can be checked by every party. It runs beside existing ERP and warehouse systems and stores proofs and events, not full commercial data.

## What Blockchain Development for Supply Chain Covers

This page is for companies that need several independent organizations to agree on the history of a product: manufacturers with multi-tier suppliers, pharmaceutical manufacturers, distributors and dispensers, food processors and brands, and consumer goods companies that sell into regulated or export markets. Tracking inside one company is rarely the hard part. The hard part is proving to a regulator, a customer or a customs officer what happened at facilities you do not own. That is a multi-party coordination problem before it is a technology one.

Shipment tracking, freight documents and carrier compliance are covered on our page on [blockchain development for logistics](/industries/blockchain-development-logistics). Farm records and crop programs sit under [blockchain development for agriculture](/industries/blockchain-development-agriculture), and consumer loyalty and payments under [blockchain development for retail](/industries/blockchain-development-retail). This page covers the multi-party traceability and provenance layer that runs across all three.

Clickmasters has built blockchain systems since 2014. On a supply chain project the main deliverable is less a smart contract than a data agreement: which events each partner records, in which standard format, who can see them, and how the shared record answers a regulator's request on time.

The pressure to prove provenance is commercial as well as regulatory. The OECD and EUIPO estimate that counterfeit and pirated goods made up as much as 2.3% of world trade in 2021, about $467 billion ([OECD, May 2025](https://www.oecd.org/en/about/news/press-releases/2025/05/global-trade-in-fake-goods-reached-USD-467-billion-posing-risks-to-consumer-safety-and-compromising-intellectual-property.html)). US rules now ask for records that cross company boundaries: lot-level food traceability, package-level drug tracing, and evidence that inputs were not made with forced labor. A shared ledger is one way to hold those records. It is not the only way, and the fit section below says when another approach is better.

## Where Supply Chain Blockchain Runs Today, and What Shut Down

The table lists named, public examples. Together they show which network models lasted and which did not. Status was checked on 3 December 2026.

| Network | What it does | Status (December 2026) |
|---|---|---|
| Walmart food traceability on IBM Food Trust | Traces fresh produce from store back to farm on a Hyperledger Fabric network. In 2018 Walmart asked leafy green suppliers to trace to the farm by September 2019 | Walmart reported that a pilot cut the time to trace mangoes from about seven days to 2.2 seconds ([Walmart, 2018](https://corporate.walmart.com/news/2018/09/24/in-wake-of-romaine-e-coli-scare-walmart-deploys-blockchain-to-track-leafy-greens)). IBM still offers Food Trust; the current scope of Walmart's use is not public |
| MediLedger product verification (pharma) | Routes product identifier checks between manufacturers and wholesalers, first built for DSCSA saleable returns | NABP acquired the verification system from Chronicled in June 2023 and runs it within its Pulse DSCSA platform ([NABP](https://nabp.pharmacy/news/news-releases/nabp-acquires-patient-safety-tool-from-chronicled-inc/)) |
| Tracr (diamonds) | Registers rough diamonds at the mine and follows them through cutting and polishing | More than five million rough diamonds registered at source. GIA agreed in May 2026 to take a 30% stake so Tracr can run as an industry platform ([GIA](https://www.gia.edu/gia-news-press/gia-and-tracr)) |
| TradeLens (Maersk and IBM) | Shared shipping events and trade documents among carriers, ports, forwarders and customs authorities | Closure announced on 29 November 2022, with the platform planned to go offline by the end of March 2023, after it failed to reach commercial viability ([Maersk](https://www.maersk.com/news/articles/2022/11/29/maersk-and-ibm-to-discontinue-tradelens)) |

Two patterns stand out. Networks last when one party with a clear reason to pay, such as a large retailer, a trade association or the brand owner, carries the cost and sets the data rules. They struggle when competitors are asked to share data on a platform that one of them controls. For a wider ranked list, see our guide to the [best blockchain use cases for supply chain](/listicles/best-blockchain-use-cases-supply-chain).

## Three Failure Modes in Supply Chain Blockchain Projects

### 1. A network that one competitor owns

TradeLens had more than 300 member organizations, including carriers, terminals and customs authorities, yet Maersk said the full global industry collaboration the platform needed was never achieved. Other carriers had little reason to put their operating data on a platform run by a rival. The software worked; the ownership model did not. New networks need neutral governance from the start, written rules on who pays and who can leave, and data in open standards so the records outlive any single platform.

### 2. Bad data, recorded permanently

A ledger proves that a record has not changed since it was written. It does not prove the record was true. A mislabelled lot, a skipped scan or a sensor placed in the wrong part of a trailer is preserved just as faithfully as good data. The controls belong at the point of capture: signed device readings, validation rules before an event is accepted, periodic physical checks, and correction events that add to the history instead of overwriting it. Our [blockchain oracle integration process](/process/blockchain-oracle-integration) covers how external data is brought on-chain.

### 3. Building to a deadline that moved, for a rule that does not require blockchain

The FDA Food Traceability Rule was due on 20 January 2026. Congress then barred enforcement before 20 July 2028, and DSCSA exemptions have been extended in stages. Teams that rushed a ledger to meet the original dates often found their trading partners were not ready to send data. Neither FSMA 204 nor DSCSA names blockchain as a requirement. Both specify the records. The design should start from the record the regulator will ask for, then decide whether a shared ledger adds anything over the exchange the industry already uses.

## Use Cases for Manufacturers, Pharma, Food and Consumer Goods

Each use case lists the mechanism and what changes for operations. Results depend on how many partners record events and how well they capture data, so we model them in the business case instead of promising them here.

### Food traceability records for FSMA 204

Mechanism: each partner records the Key Data Elements for its Critical Tracking Events (harvesting, cooling, initial packing, first land-based receiving, shipping, receiving and transformation) against a traceability lot code. The ledger holds event fingerprints and lot links, and full records stay in each partner's system. Outcome: the electronic sortable spreadsheet the FDA can request within 24 hours is built from one shared event history instead of emails to suppliers. See [blockchain for food and beverage companies](/service/blockchain-development-food-safety).

### Drug serialization and verification under DSCSA

Mechanism: verification requests for a product identifier (GTIN, serial number, lot and expiry) are routed to the manufacturer, and the ledger records the response and each change of ownership. Transaction information moves between partners as GS1 EPCIS events. Outcome: faster saleable-return checks and suspect-product investigations with one audit trail across partners. Many trading partners meet DSCSA through EPCIS exchange without a ledger, so we test that option first. See [blockchain for pharmaceutical manufacturers](/service/blockchain-development-pharmaceutical).

### Forced-labor and origin evidence for UFLPA

Mechanism: suppliers at each tier attach signed documents, such as purchase orders, production records, invoices and transport papers, to the input lots they ship. The ledger links those lots to finished goods and screens every supplier record against the UFLPA Entity List. Outcome: when CBP detains a shipment, the importer can assemble its tracing package from linked records instead of rebuilding it under deadline. A ledger cannot prove that an upstream statement is true, so supplier audits are still needed.

### Supplier certifications and compliance documents

Mechanism: certifying bodies or suppliers issue certificates, such as organic, food safety or conflict-minerals declarations, as signed verifiable credentials. The ledger stores a fingerprint and a status (valid, expired or revoked). Outcome: procurement checks whether a certificate is genuine and current in one query, and any change to a file after submission is detectable.

### Purchase order and invoice automation

Mechanism: a smart contract holds the agreed conditions for a purchase order, such as delivery confirmation, quality inspection sign-off and quantity match, and marks the invoice approved for payment when every party has recorded its event. Payment can then be released by the buyer's bank or, where both sides agree, from escrow through a regulated payment partner. Outcome: fewer invoice disputes and faster approvals, because buyer and supplier read the same delivery and inspection record. Payment terms stay a commercial decision; the contract enforces them but does not shorten them by itself.

### Cold chain condition records

Mechanism: data loggers sign their readings, a gateway records any temperature excursions and a summary per shipment, and raw readings stay off-chain. Outcome: the shipper, carrier and receiver share one condition record for temperature-sensitive drugs and food, which shortens disputes over spoiled goods. Route planning and shipment tracking are logistics work and sit on the logistics page.

### Product authentication and anti-counterfeiting

Mechanism: each unit gets a serialized identifier on a secure tag or label, and the ledger records manufacture, first sale and custody changes. A scan by a distributor, retailer or consumer checks the serial's status. Outcome: a serial scanned in two places, or sold twice, is flagged. Cheap printed codes can be copied, so the tag technology matters as much as the ledger.

### Digital product passports for EU exports

Mechanism: material, origin, carbon and repair data for each product model or unit is collected from suppliers and published through a passport identifier, with access levels for the public, repairers and authorities. Outcome: US exporters of EV and industrial batteries can prepare for the EU battery passport, and other product groups for the passports that later ESPR rules will require. A ledger is optional here; the requirement is the data.

### Recall scoping

Mechanism: transformation events link every input lot to the output lots it went into, so a query can trace forward from a contaminated ingredient or back from a complaint. Outcome: the recall can be limited to the lots actually affected, and the evidence for that scope is shared with partners and regulators.

For a worked example of the pharmaceutical pattern, read our [illustrative DSCSA traceability scenario](/case-studies/case-study-supply-chain-blockchain-pharma). Its figures are examples, not verified client results.

## Reference Architecture: What Goes On-Chain and What Stays Off-Chain

A supply chain ledger should be small. Partners will not put prices, volumes or supplier lists where competitors can read them, and regulators do not need that data on a ledger. The ledger holds only the facts several parties must agree on.

| Layer | On-chain | Off-chain | Typical components |
|---|---|---|---|
| Product identity | Lot or serial identifiers, hashed where needed | Master data, bills of materials, formulations | GS1 GTIN and serialized GTIN, product registry |
| Events | Event fingerprint, time, recording party, custody change | Full event payloads, quantities, prices | GS1 EPCIS 2.0 repository, event indexer |
| Documents and certificates | Document hash, issuer signature, status | PDFs, audit reports, lab results | Document store, verifiable credentials, status list |
| Partner identity and access | Organization identity, role and permissions | Contracts, contacts, onboarding files | Fabric certificate authority or allow-list contract, partner portal |
| Sensor data | Signed summaries and excursion alerts | Raw readings | Data loggers, IoT gateway, device keys, oracle |
| Integration and reporting | Events emitted for each state change | ERP, WMS and MES records, regulatory reports | APIs, ERP connectors, FDA spreadsheet export |

Three rules shape every design. No personal data goes on an immutable ledger. Commercially sensitive data stays in private channels or off-chain stores, with only a fingerprint shared. And every on-chain record must point to a business document an auditor can open.

## Data Standards and System Integration

Supply chain partners already exchange data, so a ledger has to fit the standards they use. GS1 EPCIS 2.0 is the event standard for what, where, when and why a product moved, with a REST interface and JSON format. GS1 US guidance for DSCSA is built on EPCIS, and GS1 US has published guidance that maps FSMA 204 tracking events to the same model. Building on EPCIS means partners can send the same events they already produce, and the data stays portable if the network changes.

For certificates and supplier attestations, the W3C Verifiable Credentials 2.0 specifications became W3C Recommendations in 2025. They let a certifier sign a credential once and any partner check it without calling the issuer.

- SAP integration: $40,000–$100,000, adding 8–16 weeks.
- Oracle Fusion integration: $35,000–$90,000, adding 6–14 weeks.
- Microsoft Dynamics integration: $30,000–$75,000, adding 6–12 weeks.
- Custom ERP or legacy system: $25,000–$80,000, adding 4–12 weeks.
- Small suppliers: a web portal or file upload, with no node or wallet to run.

The integration ranges come from our [enterprise blockchain cost guide](/cost/enterprise-blockchain-cost). Integration is usually the largest budget risk in a traceability project, so we scope it as its own workstream.

## Choosing a Platform: Permissioned, Public Anchoring or No Ledger

There is no default chain for supply chain work. The choice follows from who the partners are, what must stay private, and whether outsiders such as consumers or customs need to verify records.

| Option | Model | Good fit | Watch-outs |
|---|---|---|---|
| Hyperledger Fabric | Permissioned, with channels and private data collections | Consortia of known partners sharing confidential commercial data | Partners must agree who runs nodes. v2.5 is the long-term support line and 3.x adds BFT ordering |
| Hyperledger Besu (permissioned) | Permissioned Ethereum client | Networks that want Ethereum tooling, tokens for product units, or later public anchoring | Built-in Tessera privacy is being removed, so privacy is designed at the application layer |
| Hedera Consensus Service | Public network with council governance, used for ordered, timestamped messages | Low-cost timestamping of hashed events that outsiders can verify | Message contents are public unless encrypted. Governance sits with the Hedera council |
| Ethereum layer 2 anchoring | Public rollup that settles to Ethereum | Periodic anchoring of fingerprints from a private system; consumer-facing verification | Never post raw data. Check each network's sequencer and upgrade controls |
| Shared database with signed audit log | Central operator, no blockchain | One trusted party runs the system, or an existing industry network already meets the rule | Partners must trust the operator. Usually cheaper and faster to build |

Many networks combine options: confidential events on a permissioned ledger, with fingerprints anchored to a public chain so third parties can check them. Our [public vs private blockchain comparison for enterprises](/comparison/public-vs-private-blockchain-enterprise) sets out the trade-offs, and [Hyperledger Fabric network setup](/service/hyperledger-fabric-network-setup) covers the permissioned build.

## US Regulatory and Compliance Requirements

This summary is current to 3 December 2026. It is not legal advice. Every engagement includes review by your own regulatory counsel and compliance team.

### FSMA 204: the FDA Food Traceability Rule

The [Food Traceability Rule](https://www.fda.gov/food/food-safety-modernization-act-fsma/fsma-final-rule-requirements-additional-traceability-records-certain-foods) applies to foods on the FDA's Food Traceability List, such as leafy greens, fresh-cut fruit, shell eggs, finfish and soft cheeses. Covered firms must keep Key Data Elements for each Critical Tracking Event, maintain a written traceability plan, and give the FDA records within 24 hours of a request, including an electronic sortable spreadsheet when needed during an outbreak or recall. The compliance date was 20 January 2026. The FDA proposed a 30-month extension in August 2025, and the funding law enacted on 12 November 2025 ([Public Law 119-37](https://www.congress.gov/119/plaws/publ37/PLAW-119publ37.htm)) bars the FDA from enforcing the rule before 20 July 2028. The rule specifies the records, not the technology used to keep them.

### DSCSA: drug supply chain security

The Drug Supply Chain Security Act requires interoperable, electronic, package-level tracing of prescription drugs, product verification, and notice to the FDA within 24 hours after a firm determines a product is illegitimate. The enhanced requirements took effect on 27 November 2023 with a one-year stabilization period. FDA exemptions then ended in stages: 27 May 2025 for manufacturers and repackagers, 27 August 2025 for wholesale distributors, and 27 November 2025 for dispensers with 26 or more full-time pharmacists and technicians. Small dispensers are exempt from certain requirements until [27 November 2027](https://www.fda.gov/drugs/drug-supply-chain-security-act-dscsa/exemptions-under-drug-supply-chain-security-act).

### UFLPA and CBP forced-labor enforcement

Since 21 June 2022, the [Uyghur Forced Labor Prevention Act](https://www.cbp.gov/trade/forced-labor/UFLPA) has presumed that goods made wholly or in part in Xinjiang, or by entities on the UFLPA Entity List, are made with forced labor and barred from entry. An importer seeking an exception must show by clear and convincing evidence that no forced labor was involved, and must trace the supply chain and answer CBP requests in full. The Entity List grew sharply in 2026, including 43 additions announced at the end of July, and DHS updated it again on 28 October 2026. Screening has to run against the current list, not a copy taken at onboarding.

### EU rules that reach US exporters

The EU Deforestation Regulation applies to large and medium operators from [30 December 2026](https://green-forum.ec.europa.eu/deforestation-regulation-implementation_en) and to micro and small operators from 30 June 2027. It covers cattle, cocoa, coffee, oil palm, rubber, soya and wood, and requires geolocation of the plots where they were produced. Under the EU Batteries Regulation, a [battery passport](https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/batteries_en) is required from 18 February 2027 for EV, light-transport and industrial batteries above 2 kWh. Passports for other product groups will follow through delegated acts under the Ecodesign for Sustainable Products Regulation.

| Obligation | Source | What it changes in the build |
|---|---|---|
| Key Data Elements per Critical Tracking Event; 24-hour records and sortable spreadsheet | FSMA 204 (21 CFR Part 1, Subpart S) | Event schema per tracking event, lot code links, spreadsheet export |
| Package-level transaction data, verification, 24-hour illegitimate product notice | DSCSA (FD&C Act section 582) | EPCIS exchange, product identifier verification, investigation workflow |
| Tracing to raw materials, entity screening | UFLPA and CBP importer guidance | Multi-tier supplier map, linked documents, Entity List screening on each supplier |
| Plot geolocation and due diligence statements | EU Deforestation Regulation | Geolocation fields per lot, link to the due diligence statement reference |
| Battery passport data | EU Batteries Regulation (2023/1542) | Passport data model, product identifier, access levels by audience |

A system that records these data points does not make a company compliant on its own. Compliance depends on the data partners supply and on the company's own procedures, which is why mapping obligations is the first stage of our method.

## The TRACE Delivery Method

TRACE is the five-stage method we use for multi-party supply chain projects. Each stage ends with a named document, so operations, quality, compliance and procurement teams can review the work before the next stage starts.

- T: Trading partners and rules (weeks 1–3). We map the partners, the products in scope and the rules that apply, with your counsel. Output: Partner and Obligation Register.
- R: Records design and fit (weeks 2–5). We define each event and data element, compare a shared ledger with your existing exchange, and model the cost of the current process. Output: Data Agreement and Fit Assessment, including a written no-go recommendation if a ledger does not pay off.
- A: Architecture and governance (weeks 4–8). Platform choice, the on-chain and off-chain split, node ownership, cost sharing and partner exit rules. Output: Solution Architecture and Network Governance Rulebook.
- C: Connect and build (weeks 8–20 for a typical pilot). Contracts, ERP and warehouse connectors, the supplier portal and device integration. Output: tested release with an Integration Test Report and a Supplier Onboarding Kit.
- E: Evaluate, audit and expand (final 4–6 weeks, then ongoing). Independent contract review where contracts control value or regulated records, penetration testing, and a mock 24-hour regulator request before go-live. Output: Audit Report, Mock Recall Report and Production Runbook.

Governance work follows our [enterprise blockchain governance process](/process/enterprise-blockchain-governance), and contract review follows our [smart contract audit process](/process/smart-contract-audit-process). No review proves code is free of defects, so production networks also get monitoring and an incident runbook.

## Cost and Timeline Ranges

The figures below are starting points, not quotes. Scope, the number of partners and integrations, and the regulatory work set the final price. We give a fixed-scope proposal after discovery.

| Engagement | Starting from | Typical timeline |
|---|---|---|
| Traceability assessment and regulatory mapping | $15,000–$30,000, depending on scope | 2–4 weeks |
| Focused pilot (one product line, a few partners) | $80,000, depending on scope | 12–18 weeks |
| Supply chain traceability pilot with supplier portal and one ERP | $120,000–$200,000, depending on scope | 12–18 weeks after discovery |
| Full traceability deployment | $350,000, depending on scope | 18–40 weeks, depending on processes and partners |
| Consortium network with multi-company governance | $430,000, depending on scope | 36–52 weeks |
| Running costs after launch | $2,000–$5,000 a month for monitoring, plus $3,000–$10,000 a month for node hosting | Ongoing |

- Number of partners that record events, and who operates and pays for nodes
- Integrations: ERP, warehouse, manufacturing execution and labelling systems
- Regulatory scope: FSMA 204, DSCSA, UFLPA, EUDR or battery passport data
- Data capture: scanning, serialization and IoT device work
- Supplier onboarding: number of suppliers, languages and training
- Review depth: contract audit, penetration testing and mock regulator requests

Line-item ranges are in our [enterprise blockchain cost guide](/cost/enterprise-blockchain-cost). Timelines assume completed discovery; skipping specification usually costs more time in development than it saves.

## When Blockchain Is Not the Right Fit

We recommend against a ledger in these situations, and we say so in the Fit Assessment:

- One company controls all the records and its partners accept its reports. A database with an audit log is cheaper and faster.
- Your trading partners already exchange the required data through a network that meets the rule, such as EPCIS exchange for DSCSA. A ledger would duplicate it.
- Partners will not record events or share running costs. A shared ledger with one writer is an expensive database.
- Data capture is unreliable. Fix scanning, labelling and master data first, or the ledger will preserve the errors.
- The goal is consumer marketing only. A signed product page behind a QR code can do that without a network.
- Records must be erasable on request and cannot be kept off-chain.
- Volume and risk are too low to cover integration, onboarding and node costs.

## Clickmasters Compared With a Typical Blockchain Vendor

| Area | Clickmasters | Typical blockchain vendor |
|---|---|---|
| Regulatory mapping | First stage. Output is a Partner and Obligation Register reviewed with your counsel | Sometimes. Often left to the client |
| Fit assessment | Written no-go option, including keeping your existing EPCIS exchange | Rarely. Scope usually starts at the build |
| Data standards | GS1 EPCIS 2.0 event model agreed before contracts are written | Custom schemas are common |
| Supplier onboarding | Portal, file upload or API; small suppliers do not run nodes | Sometimes assumes every partner runs a node |
| Network governance | Rulebook on node ownership, cost sharing, exit and data portability | Often deferred until after the pilot |
| Platform choice | Permissioned, public anchoring or no ledger, chosen against written criteria | Often defaults to the chain the team already knows |
| ERP integration | Scoped and priced as its own workstream | Sometimes underestimated in the first quote |
| Independent review | Independent audit where contracts control value or regulated records, before go-live | Varies |
| Pricing | Published starting ranges and a fixed-scope proposal after discovery | Often hourly, with open-ended scope |
| Where we are not the right choice | We do not sell a ready-made traceability SaaS. If a packaged network already covers your products and partners, it is usually faster to join it | Packaged platforms start faster but give less control over data and governance |

## Related Services for Supply Chain Teams

- [Blockchain consulting](/service/blockchain-consulting): use-case selection, business cases and partner workshops before any build.
- [Enterprise blockchain vendor evaluation](/resources/enterprise-blockchain-vendor-evaluation): questions to ask any traceability vendor, including us.

## Frequently Asked Questions

### Q1. How much does blockchain development for supply chain cost?

A traceability assessment with regulatory mapping costs $15,000–$30,000. A focused pilot starts from $80,000, depending on scope, and a supply chain traceability pilot with a supplier portal and one ERP integration typically runs $120,000–$200,000. Full deployments start from $350,000 and multi-company consortium networks from $430,000. ERP integration adds $25,000–$100,000 depending on the system. See the [enterprise blockchain cost guide](/cost/enterprise-blockchain-cost) for line items.

### Q2. How long does a supply chain blockchain project take?

A focused pilot typically takes 12–18 weeks after a 2–4 week assessment. A full deployment takes 18–40 weeks depending on the number of processes and partners, and a consortium network with shared governance takes 36–52 weeks. The usual source of delay is partner readiness: suppliers need time to map their data and connect, so onboarding is planned in waves.

### Q3. Should we use a permissioned or a public blockchain for traceability?

Use a permissioned ledger such as Hyperledger Fabric when the partners are known companies and the data is commercially sensitive. Use public anchoring, which posts only fingerprints to a public chain, when consumers, customs or other outsiders must verify records without joining the network. Many networks combine the two. If one party is trusted to run the system, a shared database with a signed audit log may be enough.

### Q4. Does FSMA 204 require blockchain?

No. The FDA Food Traceability Rule specifies the records: Key Data Elements for each Critical Tracking Event, a traceability plan, and records to the FDA within 24 hours of a request, including a sortable spreadsheet when needed. It does not require any particular technology. The compliance date was 20 January 2026, but a November 2025 funding law bars the FDA from enforcing the rule before 20 July 2028. A ledger is useful when several partners must contribute to the same lot history.

### Q5. Can blockchain help with DSCSA compliance?

It can, but DSCSA does not require it. The law requires interoperable, electronic, package-level tracing, product verification and 24-hour notice of illegitimate products. Most trading partners exchange this data as GS1 EPCIS events. A ledger adds value for shared verification and investigation records across partners, which is how MediLedger began. FDA exemptions for manufacturers, wholesalers and larger dispensers ended in 2025, and small dispensers are exempt from certain requirements until 27 November 2027.

### Q6. Do all our suppliers need to run blockchain nodes?

No. Most suppliers send data through a web portal, a file upload or an API, and never handle a node, wallet or token. Nodes are usually run by the brand owner and a few large partners, or hosted by the network operator. The governance rulebook sets who runs nodes, who pays, and what happens to a supplier's data if it leaves the network.

### Q7. How does a supply chain blockchain connect to our ERP?

Through an integration layer, not by replacing the ERP. Events from SAP, Oracle, Microsoft Dynamics or warehouse systems are mapped to GS1 EPCIS events and written to the ledger, and ledger events are indexed back into your reporting. Our cost guide prices SAP integration at $40,000–$100,000, adding 8–16 weeks, and Oracle Fusion at $35,000–$90,000, adding 6–14 weeks. The ERP stays your system of record for operations.

### Q8. Can blockchain stop counterfeit products?

It makes counterfeits easier to detect, not impossible to make. Each unit gets a serialized identifier, and the ledger records manufacture, first sale and custody changes, so a serial scanned in two places or sold twice is flagged. Printed codes can be copied, so high-value goods need secure tags such as NFC chips with cryptographic keys. The OECD and EUIPO put counterfeit and pirated goods at up to 2.3% of world trade in 2021.

### Q9. How do you make sure data entered on the blockchain is accurate?

A ledger only proves a record has not changed since it was written, so accuracy is controlled at capture. We use signed readings from data loggers, validation rules before an event is accepted, scanner and label checks, and periodic physical audits. Errors are fixed with correction events that keep the original visible. Our [blockchain oracle integration process](/process/blockchain-oracle-integration) describes how external data is checked before it reaches the ledger.

### Q10. What happened to TradeLens, and what does it mean for new projects?

Maersk and IBM announced on 29 November 2022 that they would close TradeLens, with the platform planned to go offline by the end of March 2023. Maersk said it had not reached commercial viability or the full industry collaboration it needed. The lesson for new networks is to agree neutral governance, cost sharing and exit rules before building, and to keep data in open standards such as EPCIS so it outlives the platform.

### Q11. Can blockchain help with UFLPA forced-labor compliance?

It can help organize the evidence. Under the UFLPA, goods linked to Xinjiang or to listed entities are presumed barred, and importers must show by clear and convincing evidence that no forced labor was involved. A traceability ledger links supplier documents at each tier to finished goods and screens suppliers against the current Entity List. It cannot prove that a supplier's statement is true, so audits and counsel review remain essential.

### Q12. Do you also handle logistics, agriculture and retail projects?

Yes, on separate pages. Shipment tracking, freight documents and carrier compliance are covered under [blockchain development for logistics](/industries/blockchain-development-logistics). Farm records and crop programs are under agriculture, and loyalty and payments under retail. This page covers multi-party traceability and provenance for manufacturers, pharma, food and consumer goods. If you are unsure which applies, [contact our team](/contact) and we will route the request.

## CTA

**Discuss Your Supply Chain Traceability Project**

Book a 30-minute call with a solution architect, with a mutual NDA signed before the call. Then: 1) we map your partners, products and the rules that apply, 2) we run a fit assessment against your existing data exchange, 3) you receive a fixed-scope proposal or a written recommendation not to build.

- Primary button: Book a Free Strategy Call
- Secondary button: Request a Traceability Assessment
