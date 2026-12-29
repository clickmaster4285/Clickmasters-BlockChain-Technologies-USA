<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research in 01–07; fact-check in 06)
Page type: service page (pharmaceutical depth page in the supply chain and healthcare clusters). /industries/blockchain-development-supply-chain is the hub for product traceability across industries and summarises DSCSA in one H3, one regulatory H3 and one FAQ; its keyword research (03 ~32) names this URL as the deeper owner of "DSCSA blockchain". /industries/blockchain-development-healthcare is the hub for consent, access, clinical trial data integrity and pharmaceutical chargebacks; its keyword research (03 ~84) assigns GMP / CMC and pharma manufacturing data integrity to this URL. /services/healthcare-data-exchange-blockchain owns clinical data exchange (its 03 ~34 assigns "pharmaceutical blockchain" here).
SEO title: Pharmaceutical Blockchain for DSCSA & GMP | ClickMasters
Meta description: Pharmaceutical blockchain development for DSCSA: package-level tracing, product verification, saleable returns, suspect product records and GMP data.
URL: /services/blockchain-development-pharmaceutical
Breadcrumb: Home › Services › Pharmaceutical Blockchain
Primary keyword: pharmaceutical blockchain (secondary: blockchain for pharmaceutical companies, DSCSA blockchain, blockchain DSCSA verification, EPCIS blockchain, saleable returns verification blockchain, suspect product investigation records, GMP data integrity blockchain, clinical trial supply blockchain, pharmaceutical cold chain records)
Not targeted (owned elsewhere): "blockchain development for supply chain" / "supply chain blockchain" / FSMA 204 / UFLPA (/industries/blockchain-development-supply-chain), "blockchain development for healthcare" / "healthcare blockchain" / clinical trial data integrity / pharmaceutical chargebacks (/industries/blockchain-development-healthcare), healthcare data exchange / TEFCA / FHIR (/services/healthcare-data-exchange-blockchain), "DSCSA blockchain case study" (/case-studies/case-study-supply-chain-blockchain-pharma), "clinical trial blockchain" (/case-studies/case-study-clinical-trial-blockchain), medical device UDI (/services/blockchain-medical-device-manufacturer), food traceability (/services/blockchain-development-food-safety), "enterprise blockchain cost" (/cost/enterprise-blockchain-cost).
Company claims: approved "since 2022", "1,000+ projects", US focus, one project lead, client owns code/keys/accounts, independent audit of a frozen commit before launch, four ways to work; partners Trail of Bits, Certora, AWS, Cooley LLP (real, /partners). Owner to confirm: DSCSA and pharmaceutical engagements as an offered service, EPCIS / serialization-system and VRS integration experience, GMP computerized-system validation support (file 10 §5). Not used: client names, prices beyond the published cost guide, team size, NDA or fixed-price promises. We are engineers, not a regulatory consultancy, a VRS or EPCIS provider, a 3PL or a law firm. Not legal or regulatory advice. External facts are dated and sourced (file 06).
-->

# Pharmaceutical Blockchain Development: DSCSA Tracing and GMP Records

**Pharmaceutical blockchain is a shared, permissioned record that lets manufacturers, repackagers, wholesale distributors and dispensers agree on what happened to a drug package without handing their data to one company's system: who verified a product identifier and what the answer was, how a saleable return was matched to its transaction data, which steps a suspect product investigation took, and whether a batch record has changed since release. We build these records for US pharmaceutical companies and the software firms that serve them, on top of the GS1 EPCIS exchange the Drug Supply Chain Security Act (DSCSA) already expects, and we tell you when that exchange is enough on its own.**

**[Book a Free Strategy Call](/contact)** · [See the DSCSA dates and who they apply to](#dscsa-dates-and-who-they-apply-to)

- Building blockchain systems since 2022
- 1,000+ projects delivered
- You own the code, keys and accounts from the start

> - **Who this is for:** DSCSA, quality and IT leads at drug manufacturers and repackagers, wholesale distributors, pharmacy and health-system dispensers, clinical supply teams, and the software companies that serve them.
> - **The short version:** DSCSA requires secure, interoperable, electronic tracing at the package level. It does not require a blockchain, and FDA recommends the GS1 EPCIS standard for the data. Most trading partners meet the law with EPCIS exchange, serialization systems and verification routing, and no ledger. A ledger earns its cost where several companies must trust the same evidence: verification responses, investigation steps, saleable-return matches and release records.
> - **What we are not:** a regulatory consultancy, a verification router or EPCIS provider, a 3PL or a law firm. Your regulatory affairs team and counsel decide what DSCSA and CGMP require of you; we build software designed to support those requirements and keep the evidence.

---

## What Pharmaceutical Blockchain Covers

These are the pharmaceutical workflows where a shared, tamper-evident record can help, with an honest view of when a ledger is worth it.

| Workflow | What a ledger adds | When it is worth it | Go deeper |
|---|---|---|---|
| Package-level transaction data (DSCSA) | A fingerprint of each EPCIS event and its sender, so partners can show what was sent and when without sharing a database | Partners repeatedly dispute what was sent, or a network wants one audit trail across many repositories | This page, "What DSCSA Requires" and "EPCIS Exchange First" |
| Product verification and saleable returns | A signed record of each verification request and the manufacturer's response | Distributors and manufacturers who must prove a return was verified and linked to its transaction data | This page, "Product Verification, the VRS and Saleable Returns" |
| Suspect and illegitimate product investigations | One timeline of quarantine, investigation steps, determinations and notices, written by each party | Investigations that cross several trading partners and must be reconstructed later | This page, "Suspect and Illegitimate Product Investigations" |
| GMP batch release records | Fingerprints of released batch records and certificates, so a partner can confirm nothing changed after release | Contract manufacturers, marketing authorization holders and distributors sharing release evidence | This page, "GMP Batch Records and Data Integrity" |
| Clinical trial supply | Custody and disposition records across depots, sites and the sponsor | Multi-depot or multi-country trials with recurring reconciliation gaps | This page, "Clinical Trial Supply" |
| Cold chain excursions | Fingerprinted logger files and excursion decisions shared by shipper, 3PL and receiver | Temperature-sensitive products where excursion disputes are frequent | This page, "Cold Chain Records" |
| Contracts and chargebacks | Shared contract and eligibility records between manufacturers, wholesalers and group purchasing organizations | Covered on the healthcare page | [Blockchain development for healthcare](/industries/blockchain-development-healthcare) |

For traceability across other industries (food, consumer goods, forced-labor evidence), start with our [blockchain development for supply chain](/industries/blockchain-development-supply-chain) page, which summarises DSCSA alongside FSMA 204 and UFLPA. Consent, patient data and clinical trial data integrity are on the [healthcare](/industries/blockchain-development-healthcare) page.

## DSCSA Dates and Who They Apply To

DSCSA (Title II of the Drug Quality and Security Act) became law on 27 November 2013 and phased in over ten years ([FDA](https://www.fda.gov/drugs/drug-supply-chain-security-act-dscsa/title-ii-drug-quality-and-security-act)). These are the dates that shape a design today. Not legal advice; check the current FDA position before you rely on a date.

| Date | What happened | Who it applies to |
|---|---|---|
| 27 Nov 2013 | DSCSA enacted | All trading partners |
| 27 Nov 2017 | Manufacturers must put a product identifier on each package and homogeneous case: the National Drug Code with a serial number of up to 20 characters, lot and expiry, in human-readable and machine-readable form ([21 U.S.C. 360eee](https://www.law.cornell.edu/uscode/text/21/360eee), [360eee-1(b)(2)](https://www.law.cornell.edu/uscode/text/21/360eee-1)) | Manufacturers (repackagers followed a year later) |
| 27 Nov 2019 | Wholesale distributors must verify the product identifier of a saleable return before distributing it again ([360eee-1(c)(4)(D)](https://www.law.cornell.edu/uscode/text/21/360eee-1)) | Wholesale distributors |
| 27 Nov 2023 | Enhanced drug distribution security: transaction information exchanged in a secure, interoperable, electronic manner, at the package level, with package-level verification ([360eee-1(g)(1)](https://www.law.cornell.edu/uscode/text/21/360eee-1)) | Manufacturers, repackagers, wholesale distributors, dispensers |
| 27 Nov 2024 | FDA's one-year stabilization period ended ([FDA, 9 Oct 2024](https://www.fda.gov/media/182584/download)) | All |
| 27 May 2025 | FDA exemption ended for eligible manufacturers and repackagers ([FDA, 9 Oct 2024](https://www.fda.gov/media/182584/download)) | Manufacturers, repackagers |
| 27 Aug 2025 | FDA exemption ended for eligible wholesale distributors (same document) | Wholesale distributors |
| 27 Nov 2025 | FDA exemption ended for eligible dispensers with 26 or more full-time pharmacists and pharmacy technicians (same document) | Larger dispensers |
| 6 Aug 2026 | FDA extended the small-dispenser exemption from 27 November 2026 to **27 November 2027**, for dispensers whose owning company had 25 or fewer full-time pharmacists and technicians as of 27 November 2026 ([FDA](https://www.fda.gov/media/194424/download); [exemptions page, current as of 26 Aug 2026](https://www.fda.gov/drugs/drug-supply-chain-security-act-dscsa/exemptions-under-drug-supply-chain-security-act)) | Small dispensers and, where noted, their trading partners |

As of 8 December 2026, the FDA exemptions page lists no general exemption for manufacturers, repackagers, wholesale distributors or larger dispensers; they can request an individual waiver, exception or exemption. FDA has said the small-dispenser extension is not a reason to delay. If you sell to independent pharmacies, your systems still need to handle partners that are not yet sending or receiving package-level data.

## What DSCSA Requires at the Package Level

The law describes records and behaviours, not technology. Section 582(g)(1) of the FD&C Act requires systems and processes that:

1. Exchange transaction information and transaction statements in a secure, interoperable, electronic manner.
2. Include the product identifier at the package level for each package.
3. Verify a product at the package level, including the standardized numerical identifier; aggregation and inference are allowed where needed.
4. Respond promptly with transaction information when FDA or another official asks during a recall or a suspect or illegitimate product investigation.
5. Gather the information needed to trace a product back to the manufacturer on request, protecting confidential information.
6. Accept a saleable return only if the returned package can be linked to its transaction information and statement.

Two other rules drive most designs. A wholesale distributor asked for transaction information during a recall or investigation must provide it within one business day and no later than 48 hours ([360eee-1(c)(1)(C)](https://www.law.cornell.edu/uscode/text/21/360eee-1)). Trading partners keep transaction records for at least six years ([360eee-1(b)(1)(A)(ii), (c)(1)(A)(v)](https://www.law.cornell.edu/uscode/text/21/360eee-1)).

**Third-party logistics providers** are trading partners, but FDA notes they are not subject to the product tracing requirements of section 582 ([FDA, 6 Aug 2026, note 2](https://www.fda.gov/media/194424/download)). They hold licences and file [annual licensure reports](https://www.fda.gov/drugs/drug-supply-chain-security-act-dscsa/annual-licensure-reporting-wholesale-drug-distributors-and-third-party-logistics-providers), and in practice they often run the scanning, aggregation and EPCIS messaging on behalf of the owner. A 3PL's role in a ledger is usually as a writer of custody and condition events, not as the party responsible for tracing.

## EPCIS Exchange First: What a Ledger Adds and What It Doesn't

FDA's final guidance on interoperable exchange (September 2023) "recommends that trading partners use" GS1's Electronic Product Code Information Services (EPCIS) standard for transaction information and statements, and asks trading partners to follow the same standards ([FDA guidance, PDF](https://www.fda.gov/media/171796/download)). GS1 US's DSCSA guideline is built on EPCIS and its Core Business Vocabulary version 1.2. EPCIS 2.0, ratified by GS1 in June 2022, adds JSON and a REST interface ([GS1](https://ref.gs1.org/standards/epcis)); check which version each partner can send before you commit to one. The Partnership for DSCSA Governance, an FDA public-private partnership, publishes a Foundational Blueprint for interoperability covering exchange, verification, tracing and credentialing; its work "does not carry the force of law" ([PDG](https://dscsagovernance.org/)).

So the baseline is EPCIS files moving between each pair of partners and stored in each partner's repository. A ledger does not replace that. It can add:

- **Proof of what was sent.** A fingerprint of each EPCIS document, the sender's signature and the time, so a disputed shipment record can be settled without trusting either party's database.
- **One audit trail across many repositories.** Verification requests, responses and investigation steps recorded once and visible to the partners involved.
- **Shared rules.** Who may write which event, and how corrections are made, enforced by the network rather than by each partner's integration.

It does not fix bad data. A wrong serial number, a missed aggregation or a shipment sent without EPCIS data is recorded just as faithfully as a correct one. FDA's pilot program report (May 2023) describes one team that started on blockchain, found node operation would cost more than expected and re-framed the solution with existing technologies while keeping its key benefits; FDA endorses no technology ([FDA pilot program report](https://www.fda.gov/media/168307/download)). We start every engagement by testing whether EPCIS exchange alone answers the question. The same event model carries food and consumer goods traceability; those designs are on our [blockchain development for supply chain](/industries/blockchain-development-supply-chain) page.

## Product Verification, the VRS and Saleable Returns

Verification means checking that a product identifier on a package matches what the manufacturer assigned: the standardized numerical identifier, or the lot and expiry ([21 U.S.C. 360eee(28)](https://www.law.cornell.edu/uscode/text/21/360eee)). The industry's answer for saleable returns is the Verification Router Service (VRS): a router reads the GTIN in the request and passes the query to the responder for that manufacturer, which answers whether the identifier is valid. The first version was designed for the 2019 saleable-returns requirement. One verification network began on a blockchain: the MediLedger Product Verification System, which NABP acquired from Chronicled on 14 June 2023 for its Pulse product ([NABP](https://nabp.pharmacy/news/news-releases/nabp-acquires-patient-safety-tool-from-chronicled-inc/)).

Where a ledger helps here:

- **A signed verification log.** Each request and response is recorded with the requester, the responder, the identifier checked and the answer, so a distributor can later show it verified a return before resale and a manufacturer can show what it answered.
- **Linking returns to transaction data.** Since 27 November 2023, a saleable return must be linked to its transaction information. A shared record of the original shipment event and the return event makes that link checkable by both parties.

Where it does not: the router, the responders and the lookup speed belong to the VRS providers your partners already use. We integrate with them; we do not build a competing router.

## Suspect and Illegitimate Product Investigations

When a trading partner has reason to believe a product is counterfeit, diverted, stolen or otherwise unfit, it must quarantine the product and investigate in coordination with its trading partners. If the product is found to be illegitimate, the manufacturer, wholesale distributor or dispenser must notify FDA and its immediate trading partners no later than 24 hours after the determination ([360eee-1(b)(4), (c)(4), (d)(4)](https://www.law.cornell.edu/uscode/text/21/360eee-1); [FDA: notify FDA of illegitimate products](https://www.fda.gov/drugs/drug-supply-chain-security-act-dscsa/notify-fda-illegitimate-products)).

An investigation often crosses three or four companies, each with its own case notes. A shared record gives them one timeline:

1. **Flag and quarantine.** The partner holding the product records the product identifiers, the reason for suspicion and the quarantine.
2. **Investigate.** Verification responses, transaction history requests and each partner's findings are added by the party that produced them.
3. **Determine.** The determination (cleared, or illegitimate) is signed by the responsible party, with the time, which starts the 24-hour clock.
4. **Notify and close out.** The notice to FDA and partners, the disposition of the product and the termination of the notification are recorded against the same case.

The case documents and the regulatory filing stay in each company's quality system. The ledger holds fingerprints, statuses and timestamps, so nothing confidential is exposed to partners outside the case.

## GMP Batch Records and Data Integrity

A common assumption is that a blockchain satisfies FDA's data integrity principles on its own. It does not. FDA's data integrity guidance asks that data be "attributable, legible, contemporaneously recorded, original or a true copy, and accurate (ALCOA)" ([FDA guidance, December 2018](https://www.fda.gov/media/119267/download)). A ledger helps with part of that and none of the rest:

| ALCOA attribute | What a ledger contributes | What it cannot do |
|---|---|---|
| Attributable | Each entry is signed by a known key | Prove the person at the keyboard was the key holder; access control and training still do that |
| Contemporaneous | Shows when a record reached the ledger | Show when the activity happened; a late entry gets a correct late timestamp |
| Original or true copy | Shows a document matches the fingerprint recorded at release | Hold the original; it stays in the MES, LIMS or document system |
| Accurate | Shows the record has not changed since it was recorded | Make a wrong result right; a hash of a wrong value is a permanent wrong value |
| Legible, complete | Nothing | These come from the source system and procedures |

Part 11 requires secure, computer-generated, time-stamped audit trails for electronic records, among other controls ([21 CFR 11.10](https://www.law.cornell.edu/cfr/text/21/11.10)), and CGMP requires controls over computer systems so that only authorized people change master production and control records ([21 CFR 211.68](https://www.law.cornell.edu/cfr/text/21/211.68)). Your MES, LIMS and document management systems already carry those audit trails. A ledger is worth adding when the record has to be trusted **outside** your company: a contract manufacturer sharing batch release evidence with the marketing authorization holder, or a manufacturer letting distributors confirm a certificate of analysis is the one released. Any ledger component that touches GMP records is itself a computerized system to be validated under your quality system. Changes to an approved application's manufacturing information are still reported to FDA under [21 CFR 314.70](https://www.law.cornell.edu/cfr/text/21/314.70); a ledger can fingerprint document versions, but your change control decides the reporting category.

## Clinical Trial Supply

Investigational product moves between packagers, depots, sites and the sponsor under its own record rules. The sponsor keeps records of "the receipt, shipment, or other disposition of the investigational drug" ([21 CFR 312.57](https://www.law.cornell.edu/cfr/text/21/312.57)), and each investigator keeps records of the drug's disposition, including dates, quantity and use by subjects ([21 CFR 312.62](https://www.law.cornell.edu/cfr/text/21/312.62)). Whether DSCSA's tracing rules reach a particular investigational supply flow is a question for your regulatory counsel; the statute is written for finished prescription drugs moving between trading partners.

A shared record can help multi-depot trials reconcile shipments, receipts, returns and destruction across the sponsor, the clinical supply vendor and the sites, with kit numbers and quantities fingerprinted rather than published. Blinding matters: the ledger must never show which arm a kit belongs to. Trial data integrity (protocols, analysis plans and case report form changes) is covered on the healthcare page and in our [illustrative clinical trial case study](/case-studies/case-study-clinical-trial-blockchain).

## Cold Chain Records

DSCSA does not set storage conditions. Prescription drugs held by wholesale distributors must be stored at appropriate temperatures under the labeling or the official compendium ([21 CFR 205.50](https://www.law.cornell.edu/cfr/text/21/205.50)), and your own procedures set how excursions are assessed. The usual dispute is between the shipper, the 3PL or carrier and the receiver about what a logger showed and who accepted the product.

A ledger can record the fingerprint of each logger file when it is downloaded, the excursion flag, and the signed disposition decision by the quality unit. The sensor data itself stays in the logger platform. A ledger does not make a sensor accurate or a lane qualified; it makes the record of what was read, and what was decided, hard to change afterwards.

## Reference Architecture: What Goes On-Chain and What Stays Off-Chain

| Record | On the shared ledger | Off-chain, where it already lives |
|---|---|---|
| Transaction information and statements | Fingerprint of each EPCIS document, sender, time | The EPCIS documents, in each partner's repository |
| Verification | Request, responder, identifier checked (or its fingerprint), answer, time | Product master data, in the manufacturer's serialization system |
| Saleable returns | Link between the return event and the original shipment event | Return authorizations, credit memos |
| Investigations | Case status, quarantine, determination, notice times | Case files and FDA filings, in each quality system |
| Batch release | Fingerprints of released batch records and certificates, release decision | Batch records, in MES, LIMS and document systems |
| Trial supply | Kit custody and disposition fingerprints | Randomization and kit lists, in the IRT system |
| Cold chain | Logger file fingerprint, excursion flag, disposition | Sensor data, in the logger platform |

Prices, customer names, patient data and anything that could unblind a trial stay off the ledger. Most pharmaceutical networks suit a permissioned ledger such as Hyperledger Fabric, run by the companies on the network; see [Hyperledger development](/technologies/hyperledger-development) and [Hyperledger Fabric vs Ethereum](/comparison/hyperledger-fabric-vs-ethereum). We self-host Fabric on your own cloud accounts: Amazon Managed Blockchain stopped accepting new customers on 29 October 2026 ([AWS](https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/managed-blockchain-end-of-support.html)), so we do not recommend it for new networks. Anchoring fingerprints to a public chain is an option when outsiders must verify a record without joining the network. Network rules (who runs nodes, who pays, how a member leaves with its data) are set before the build; see [enterprise blockchain governance](/process/enterprise-blockchain-governance).

## How an Engagement Works

We work in four ways: advice and specification only, a design phase followed by a build, team extension inside your product team, or a review and rescue of a system already running. Every engagement has one project lead.

1. **Discovery.** Your trading-partner role (manufacturer, repackager, wholesale distributor, dispenser, 3PL or software vendor), your partners, your serialization, EPCIS and VRS providers, and the problem you want solved. Your regulatory team and counsel review the requirement map; [Cooley LLP](/partners/partners-blockchain-legal-counsel) is one of our partners if you want an introduction.
2. **Fit decision.** A written test of whether EPCIS exchange and your existing systems already answer the question, with a recommendation not to build a ledger if they do.
3. **Design.** Which events and fingerprints go on the ledger, who writes them, key management (see [crypto wallet key management](/process/crypto-wallet-key-management)), network governance and integration with your ERP, serialization and quality systems.
4. **Build, test and validate.** Chaincode or contracts and services, tested against your partners' real EPCIS files, with validation documentation for any component in GMP scope.
5. **Independent audit and pilot.** An independent audit of a frozen commit before launch, for example by [Trail of Bits](/partners/partners-trail-of-bits) or [Certora](/partners/partners-certora), then a pilot with one product family and two or three partners.
6. **Handover and support.** You own the code, keys and accounts from the start; see [blockchain maintenance and support](/services/blockchain-post-launch-support).

## Cost and Timeline

Fees depend on scope and are set out in a written scope and estimate after a first call. For planning, these indicative starting points come from our published [enterprise blockchain cost guide](/cost/enterprise-blockchain-cost); they are not quotes.

| Scope | Starting point | Indicative timeline |
|---|---|---|
| Use case assessment (standalone) | Starting from $15,000 ($15,000–$30,000) | 2–4 weeks |
| Focused pilot, one process with limited participants, including audit | Starting from $100,000 ($100,000–$200,000) | 12–18 weeks |
| Consortium network, multiple organizations, including audit | Starting from $430,000 ($430,000–$840,000+) | 36–52 weeks |
| SAP integration add-on | Starting from $40,000 (+$40,000–$100,000) | Scoped with the pilot |

What moves the cost: the number of trading partners and their EPCIS versions, how many systems must connect (ERP, serialization, VRS, quality, logger platforms), whether any component is in GMP validation scope, and who runs nodes. Regulatory, legal, VRS and EPCIS provider fees are separate.

## When Blockchain Is Not the Right Fit

- **Your partners exchange EPCIS data reliably and nobody disputes it.** The exchange and your repository already meet the requirement.
- **The problem is bad data.** Missing aggregation, wrong serials or late files need fixes at the packaging line and in the integration, not a ledger.
- **You need verification routing.** Use a VRS provider; a ledger only adds a shared log on top.
- **Only one company writes and reads the record.** Your MES, LIMS or document system audit trail does the job.
- **The plan puts prices, customer data or unblinding information on-chain.** Fingerprints only, or no ledger. See [blockchain vs a traditional database](/comparison/blockchain-vs-traditional-database).
- **No member will pay to run nodes after the pilot.** Agree cost sharing and exit rules first, or do not start.

## Related

- [Blockchain development for supply chain](/industries/blockchain-development-supply-chain), the hub for product traceability across industries, with FSMA 204, DSCSA and UFLPA side by side.
- [Blockchain development for healthcare](/industries/blockchain-development-healthcare) for consent, access audit trails, clinical trial data and pharmaceutical chargebacks.
- [Healthcare data exchange blockchain](/services/healthcare-data-exchange-blockchain) for consent and audit records alongside FHIR and TEFCA exchange.
- [Blockchain for medical device manufacturers](/services/blockchain-medical-device-manufacturer) for UDI and device quality records.
- [Medical device traceability guide](/blogs/medical-device-traceability-data-validation) for checking UDI and lot data before a shared ledger.
- [Blockchain for food safety](/services/blockchain-development-food-safety) for FSMA 204 traceability records.
- [Enterprise blockchain solutions](/services/enterprise-blockchain-solutions) for permissioned networks outside life sciences.
- [Smart contract audit process](/process/smart-contract-audit-process) for how contracts and chaincode are reviewed before launch.
- [Connecting medication lots to patient records](/blogs/blockchain-electronic-health-records) for linking DSCSA product identifiers to administration records during a recall.
- [Pharmaceutical serialization and traceability on blockchain](/blogs/pharmaceutical-serialization-blockchain) for the GS1 identifiers, aggregation, EPCIS events and signed anchors behind a package-level traceability ledger.

## FAQ

### Does DSCSA require blockchain?

No. DSCSA requires secure, interoperable, electronic exchange of transaction information at the package level, package-level verification, prompt answers to FDA during recalls and investigations, and linking saleable returns to their transaction data. FDA recommends the GS1 EPCIS standard for the data and endorses no technology. A ledger is one way to keep a shared audit trail on top of that exchange.

### What are the current DSCSA exemption dates?

FDA's exemptions ended on 27 May 2025 for eligible manufacturers and repackagers, 27 August 2025 for wholesale distributors and 27 November 2025 for dispensers with 26 or more full-time pharmacists and technicians. On 6 August 2026 FDA extended the small-dispenser exemption to 27 November 2027 for dispensers with 25 or fewer such employees as of 27 November 2026. Check FDA's exemptions page for changes.

### What does a blockchain add to EPCIS?

Proof of what each partner sent and when, one audit trail across many repositories, and shared rules for who may write which event. The EPCIS documents stay in each partner's repository. A ledger adds nothing if your partners exchange EPCIS data reliably and never dispute it.

### Can blockchain replace the Verification Router Service?

No, and it should not try. The VRS routes a verification request to the right manufacturer's responder using the GTIN. A ledger can keep a signed log of each request and answer, so a distributor can show it verified a saleable return and a manufacturer can show what it replied. The MediLedger verification network, which began on a blockchain, is now run by NABP.

### How does a ledger help with suspect product investigations?

It gives every company in the investigation one timeline: quarantine, verification responses, findings, the signed determination and the notices to FDA and partners, which must go out within 24 hours of an illegitimate-product determination. Case files and filings stay in each company's quality system; the ledger holds fingerprints, statuses and times.

### Do third-party logistics providers have DSCSA tracing obligations?

FDA says 3PLs are trading partners but are not subject to section 582's product tracing requirements. They are licensed and report annually to FDA. In practice many 3PLs scan, aggregate and send EPCIS data for the product owner, so in a ledger design they usually write custody and condition events.

### Does a blockchain make our batch records Part 11 and ALCOA ready?

Not by itself. A ledger can show who signed an entry, when it was recorded and that a document has not changed since release. It cannot show when the activity happened, make a wrong result right or replace the audit trails in your MES, LIMS and document systems. Any ledger component in GMP scope must be validated under your quality system.

### Can blockchain track clinical trial supply?

It can keep shared custody and disposition records for kits across depots, sites and the sponsor, supporting the records 21 CFR 312.57 and 312.62 require. Kit numbers are fingerprinted, and nothing on the ledger may reveal treatment arms. Whether DSCSA tracing applies to a given investigational flow is a question for your counsel.

### Should we use Hyperledger Fabric or a public blockchain?

For most pharmaceutical networks, a permissioned ledger such as Hyperledger Fabric run by the member companies, because transaction data and partner relationships are confidential. Public anchoring of fingerprints suits records outsiders must verify. We self-host Fabric in your cloud accounts; Amazon Managed Blockchain stopped accepting new customers on 29 October 2026.

### How much does a pharmaceutical blockchain project cost?

Our published cost guide gives starting points, not quotes: a use case assessment from $15,000 ($15,000–$30,000, 2–4 weeks), a focused pilot with audit from $100,000 ($100,000–$200,000, 12–18 weeks) and a multi-organization consortium network from $430,000 ($430,000–$840,000+, 36–52 weeks). SAP integration adds $40,000–$100,000. You get a written scope and estimate after a first call.

### Who owns the code, keys and accounts?

You do, from the start. Chaincode, contracts, services, signing keys and cloud accounts are in your name. Before launch, the code gets an independent audit of a frozen commit, and we hand everything over at the end of the engagement.

## Plan Your DSCSA Records Project

Tell us your trading-partner role, who you exchange EPCIS data with, which serialization, VRS and quality systems you run, and the dispute or investigation you want to make easier. A senior engineer will tell you whether a shared ledger adds anything over the exchange you already have, before you commit to a build.

**[Book a Free Strategy Call](/contact)**
