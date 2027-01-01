<!--
PAGE METADATA (for implementation — not visible copy)
Page type: blog post (/blogs/blockchain-digital-product-passport-development). Research in 00-research-report.md; facts in 06-fact-check-and-evidence.md; tested code in code/.
Primary keyword: blockchain digital product passport (and its reversed form, digital product passport blockchain).
Secondary: digital product passport development, digital product passport architecture, digital product passport data model, digital product passport QR code, digital product passport requirements, digital product passport platform, digital product passport software, digital product passport API, blockchain product traceability.
Not targeted (owned elsewhere): retail product authentication and pilots (/industries/blockchain-development-retail); supply chain blockchain development (/industries/blockchain-development-supply-chain); pharmaceutical serialization (/blogs/pharmaceutical-serialization-blockchain); food traceability system (/blogs/food-provenance-tracking-blockchain); decentralized identity (/blogs/how-decentralized-identity-works); enterprise blockchain integration (/blogs/enterprise-blockchain-integration).
Company claims: approved only. No claim that ClickMasters has built a regulated Digital Product Passport. The e-bike battery example is fictional. Not legal advice.
-->

# Blockchain Digital Product Passport Development: Architecture, Traceability and Lifecycle Data

A Digital Product Passport is a structured record that travels with a product: what it is made of, who made it, how to repair it and what has happened to it since. A blockchain can help several companies check that record. It cannot make the record true, and EU law does not ask for one.

> - **Design the data before the ledger.** Identifiers, access rights and a versioned data model are needed in every passport. A blockchain is optional.
> - **A valid signature is not a true statement.** In our test, a recycled content figure of 60% passed every check when the real figure was 16%.
> - **The EU registry already timestamps a hash.** Its proof of registration covers part of what blockchain vendors sell, so ask what a ledger adds.
> - **Cheap anchoring can miss a hidden recall.** One batch fingerprint proves that a version existed. It does not prove that you are seeing the latest one.
> - **Plan for your own disappearance.** Passports must outlive the company that made them, so backups, keys and exit rights are part of the build.

This guide is for manufacturers, software providers and engineering teams planning a passport platform. We built a small reference version with Node.js and Solidity 0.8.28 and ran 17 tests on it. Figures described as ours come from those tests. The code is for teaching and has not been audited. Legal points are linked to their sources and are current to 29 December 2026.

## What a Digital Product Passport Must Contain

**In EU law, a Digital Product Passport is a set of product data reached through a data carrier, such as a QR code, that links to a unique product identifier.** The rules come from the [Ecodesign for Sustainable Products Regulation](https://eur-lex.europa.eu/eli/reg/2024/1781/oj), known as ESPR. The exact fields are set product group by product group.

US companies are affected when their products are sold in the EU. The platform design is also useful without a legal duty, for resale, warranty, repair or supplier evidence.

Most passports hold five kinds of data:

| Data | Examples | Changes after sale? | Usual source |
|---|---|---|---|
| **Identity** | Product, batch, maker and factory identifiers | No | ERP, PLM |
| **Composition** | Materials, substances, recycled content | Only by correction | PLM, supplier declarations |
| **Compliance** | Declarations, certificates, test reports | When renewed or withdrawn | Quality systems, laboratories |
| **Use and care** | Manuals, spare parts, disassembly steps | Sometimes | Product and service teams |
| **Life events** | Repair, transfer, refurbishment, recycling | Yes, by design | Partners outside your company |

The last row is the hard one. It asks you to accept data from companies you do not control, years after the sale.

### Digital product passport requirements and dates

| What | Status on 29 December 2026 |
|---|---|
| **EU registry** | Opened on 20 July 2026, under [Regulation 2026/1778](https://eur-lex.europa.eu/eli/reg_impl/2026/1778/oj/eng) |
| **Technical standards** | Six are [cited in the Official Journal](https://eur-lex.europa.eu/eli/dec_impl/2026/1736/oj). A search of the EU's law database found no citation yet for EN 18239 (access rights) or EN 18246 (authenticity) |
| **Battery passport** | Required [from 18 February 2027](https://eur-lex.europa.eu/eli/reg/2023/1542/oj) for electric vehicle batteries, light transport batteries such as e-bike packs, and industrial batteries above 2 kWh |
| **Passport service provider rules** | Planned for Q2 2027 |
| **Digital instructions for stationary battery storage** | From 13 July 2029, makers may supply instructions electronically and must then mark that they are in the battery passport ([Regulation 2026/2810](https://eur-lex.europa.eu/eli/reg/2026/2810/oj), published 29 December 2026) |
| **Textiles, aluminium, tyres** | Product rules planned for late 2027 |
| **Furniture** | Product rules planned for 2028 |

The planned dates come from the [European Commission's timeline](https://single-market-economy.ec.europa.eu/single-market/digital-product-passport_en), which calls itself indicative. After each ESPR product rule is adopted, companies get at least 18 months to prepare.

ESPR does not cover food, feed or medicines. Those have their own traceability rules, and we cover them separately in our guides to [food provenance architecture](/blogs/food-provenance-tracking-blockchain) and [pharmaceutical serialization data](/blogs/pharmaceutical-serialization-blockchain).

## Does a Digital Product Passport Need a Blockchain?

No. ESPR, the battery rules and the registry regulation do not mention blockchain or distributed ledgers at all. They ask for open standards, controlled access, data integrity and long-term availability. A well-run database with digital signatures can meet those aims.

There is a second reason to be careful. When a passport is registered, the EU registry can issue a proof of registration. That proof includes [a hash of the passport version and a Commission timestamp](https://eur-lex.europa.eu/eli/reg_impl/2026/1778/oj/eng), protected by a qualified electronic seal. For a registered product, "we put a hash on a blockchain so nobody can change it" is therefore a weaker argument than it was.

A ledger still has a job where the registry does not reach:

- **Before registration:** suppliers record material and test evidence that the brand did not create and should not be able to rewrite.
- **Between registrations:** repairers, resellers and recyclers add events, and nobody should be able to drop one quietly.
- **Outside the EU system:** products that need no EU registration, where no neutral registry exists.

| | Conventional platform | Permissioned blockchain | Public blockchain anchor |
|---|---|---|---|
| **Who can rewrite history** | The operator, unless outsiders hold signed copies | Members acting together under the network's rules | Nobody in practice, once final |
| **Who can check it** | Anyone the operator allows | Members, and others through them | Anyone |
| **Main cost** | One operator to trust | Governance, nodes and onboarding | Fees, key handling and public metadata |
| **Works well for** | One brand, few outside writers | Known partners who all write | Independent proof for buyers and resellers |
| **Poor fit when** | Partners will not trust the host | One company runs every node | Hashes or timing would reveal secrets |

**Our recommendation:** start with a conventional platform that signs every version. Add public anchoring if outsiders need proof that does not depend on you. Choose a permissioned network only if several companies will share its running and its rules. In that case, settle the [governance of the permissioned network](/blogs/permissioned-blockchain-governance-hyperledger-fabric) before choosing software.

## Digital Product Passport Architecture

A passport platform is easier to plan as seven parts:

| Part | Its job | Decision to make first |
|---|---|---|
| **Identity service** | Issues product, batch and item identifiers | Which level the law or business case needs |
| **Data carrier and resolver** | Turns a scan into the right page or data | Who owns the web domain, and for how long |
| **Intake and validation** | Collects and checks data from ERP, PLM and suppliers | What blocks publication |
| **Passport store** | Keeps every version and its evidence | Retention period and region |
| **Access gateway** | Shows each reader only what they may see | Reader roles and how each is proven |
| **Integrity layer** | Signs versions, and may anchor them on a ledger | Who needs to check without trusting you |
| **Registry and backup connectors** | Registers passports and sends copies to a third party | Which provider, and how to change it |

Keep the integrity layer separate. If it sits behind a small interface, you can start with signatures, add a ledger later or change ledgers, without reissuing passports or reprinting labels.

Existing reference work is worth reading first. The CIRPASS-2 project's [system architecture report](https://publications.tno.nl/publication/34644256/mVCHsL6i/nieuwenhuijze-2025-D4.1.pdf) recommends storing updates as separate, append-only entries. It says ledgers can support this, but that the principle applies regardless of technology.

## Product Identifiers, QR Codes and Data Carriers

### Model, batch or item

A passport can describe a product model, a production batch or a single item. The choice sets the cost of everything else.

| Level | One passport per | Supports | Cannot show |
|---|---|---|---|
| **Model** | Design | Manuals, material data, declarations | Which factory run a unit came from |
| **Batch** | Production run | Supplier evidence, targeted recalls | The repair history of one unit |
| **Item** | Physical unit | Repair, ownership, state of health | Nothing extra, but every unit needs its own code |

For regulated goods, the product rules decide the level. The registry also expects an item passport to link to its batch and model, where those exist. Store all three as linked records, so shared data is held once and not copied into a million items.

### What to put in the QR code

A QR code should hold an identifier in web address form, and no passport data. GS1's [Digital Link standard](https://ref.gs1.org/standards/digital-link/uri-syntax/) is one established way to do it:

```text
https://id.example.com/01/09506000134352/21/CP48-000731
                       |  |              |  |
                       |  product number |  serial number
                       01 = GTIN         21 = serial
```

The same address can lead to different things. Under GS1's [resolver standard](https://ref.gs1.org/standards/resolver/), a phone can be sent to a default page while software asks for the full list of links.

Three decisions are hard to reverse once labels are printed:

- **The domain.** If it lapses, every label fails, and whoever buys it controls what your customers see. Pay for it, monitor it and name an owner.
- **The carrier.** It has to survive washing, heat and wear for the expected life of the product.
- **What a scan proves.** A printed code can be photographed and copied. It identifies a record, not the object in your hand. For valuable goods, add a secure NFC tag and look for unusual scan patterns. Our page on [blockchain development for retail](/industries/blockchain-development-retail) covers that side of authentication.

## Lifecycle Data Model: Versions and Events

Two kinds of change happen to a passport, and they need different records.

- **An event adds something.** A module was replaced on a given date by a given repairer.
- **A version changes what the passport says.** A supplier corrected a certificate, so recycled content is now 12% and not 16%.

Never overwrite either one. A correction should create a new version that names its reason and points to the one before it. This is the header our reference version signs:

```json
{
  "passportId": "https://id.example.com/01/09506000134352/21/CP48-000731",
  "version": 2,
  "prev": "hash of version 1",
  "root": "combined fingerprint of all fields",
  "issuer": "maker-key-1",
  "reason": "supplier corrected certificate",
  "issuedAt": "2027-06-14T10:20:00Z",
  "replaces": []
}
```

### Events worth modeling

| Event | Written by | What changes | Rule to enforce |
|---|---|---|---|
| **Created** | Manufacturer | First version | All required fields are present |
| **Corrected** | Original author | A new version | A reason is given and the old version is kept |
| **Repaired** | Approved repairer | An event is added | Cannot touch composition or origin |
| **Ownership moved** | Seller and buyer | Current holder reference | No names in the passport |
| **Repurposed** | New responsible company | A new, linked passport | The old passport is closed to edits |
| **Recycled** | Recycler | End status | Evidence of treatment is attached |

For movements between companies, GS1's [EPCIS standard](https://ref.gs1.org/standards/epcis/) already defines what, when, where and why. Reuse it for logistics events and keep your own format for passport versions.

### Use one shared vocabulary

Field names, units and allowed values should come from a published schema with its own version number. The EU registry has a semantic repository for this purpose, and passport data must follow the models published there. Record the schema version in each passport, because the schema will change while your products are still in use.

## On-Chain and Off-Chain Data

Passport data belongs off-chain. A ledger should hold fingerprints and, if needed, the current version number.

| Keep off-chain | May go on-chain | Never on-chain |
|---|---|---|
| Fields, documents, images | Salted fingerprint of a version | Names, addresses, customer IDs |
| Supplier evidence | Root of a batch of fingerprints | Supplier lists, volumes, prices |
| Salts and proofs | Version counter for a passport | Plain serial numbers |
| Access logs | The publisher's address | Unsalted hashes of guessable values |

### Give every field its own fingerprint

If you hash a whole passport as one file, a reader needs the whole file to check it. That fails as soon as some fields are restricted. Instead, fingerprint each field with its own random salt and combine the results in a Merkle tree, which is a tree of hashes:

```js
/** One field becomes one salted fingerprint, so fields can be shown separately. */
export const leaf = (path, value, salt) =>
  sha(LEAF, Buffer.from(salt, "hex"), canonicalize([path, value]));
```

In our test, a public reader got three of six fields and could check all three against the signed version. The response contained neither the restricted values nor their field names.

Two details decide whether this works in production:

- **Salt every field.** We hashed a recycled content figure without a salt and recovered it by guessing. It took 165 attempts out of 1,001 possible values. With a random salt, the same guesses found nothing.
- **Use a standard form of JSON.** The same data with its keys in another order gave a different hash until we applied [RFC 8785](https://www.rfc-editor.org/rfc/rfc8785), a standard way to write JSON. That does not fix units: 3.1 kg and 3,100 g still give different fingerprints, so convert units first.

### Anchor a batch, or track every passport?

This choice gets little attention, and it changes what your ledger can prove.

| | Batch anchor | Version pointer per passport |
|---|---|---|
| **What is written** | One root for many versions | The latest version number and hash |
| **Gas in our test** | 47,940 for 10,000 versions | 71,555 for the first, 37,355 for each update |
| **Extra data per proof** | 14 hashes, or 448 bytes | None |
| **Proves it existed by a date** | Yes | Yes |
| **Proves it is the latest** | **No** | Yes |

We tested the difference with a recall. Version 2 marked a product as recalled, and the server kept serving version 1. The signature was valid and the batch proof was valid, so a reader had no warning. Only the version pointer showed that a newer version existed.

A sensible split is to anchor routine changes in batches, and to use pointers for the products or statuses where a hidden update could hurt someone. If you use pointers on a public chain, derive their keys with a secret, so that nobody can list your serial numbers.

## Provenance and Verification: What a Check Really Proves

Data integrity means a record has not changed. Source authenticity means it came from who it claims. Neither one means the record is true.

| Question | What answers it | What it cannot tell you |
|---|---|---|
| Has this changed since it was signed? | Hash and signature | Whether it was right to begin with |
| Who signed it? | A key linked to a verified company | Whether that person measured anything |
| When did it exist? | Registry proof or ledger timestamp | When the event really happened |
| Is this the latest version? | Registry status or version pointer | Whether an update was never reported |
| Is the claim true? | Audit, laboratory test, mass balance check | Nothing in software settles this alone |

We signed a passport that claimed 60% recycled cobalt when the example's real figure was 16%. Every check passed. We also signed a version dated 2020, and the signature was valid. Only the anchor time showed that the date was false.

So spend money on the evidence as well as the record:

1. **Attach a source to every claim that matters,** such as a certificate, a test report or a meter reading.
2. **Mark how each value was obtained:** measured, calculated, declared by a supplier or estimated.
3. **Test claims against each other.** A supplier cannot sell more certified material than it bought.
4. **Sample and audit.** Record who checked, what they checked and when.
5. **Limit who may write what.** Our example refused a repairer who tried to change recycled content, before anything was signed.

## One Product Passport From Factory to Recycling

This is an illustrative example with fictional companies, not a client project. Norvale makes a 48-volt e-bike battery pack, a type covered by the battery passport rules.

| Step | What happens | Passport result |
|---|---|---|
| **1. Suppliers report** | A cell maker sends composition data and a certificate | Held as evidence, checked against purchase records |
| **2. Pack is built** | The factory system assigns a serial number | Version 1 is created and signed by Norvale |
| **3. Registration** | Norvale registers the passport and sends a backup copy | A registration identifier is returned |
| **4. Certificate corrected** | Recycled cobalt was 12%, not 16% | Version 2, with a reason and a link to version 1 |
| **5. Repair** | An approved shop replaces a cell module | An event signed by the shop is added |
| **6. Second life** | Another company turns the pack into home storage | A new passport, signed by that company, points to the old one |
| **7. Recycling** | The storage unit is taken apart | The passport ends, and evidence is kept under your retention policy |

Step 6 surprises many teams. Under the [battery rules](https://eur-lex.europa.eu/eli/reg/2023/1542/oj), responsibility moves to the company that places the repurposed battery on the market, and that battery needs a new passport linked to the original. A design with one permanent token per product does not fit this well. Model the link between passports from the start.

Step 7 matters too. The law says a battery passport ceases to exist after recycling. An entry on a public blockchain cannot be deleted, which is one more reason to keep only salted fingerprints there.

### Circular economy data people can use

Recyclers and repairers need different facts from shoppers. A recycler wants chemistry, hazards and disassembly steps. A repairer wants part numbers and fault history. A second-life buyer wants state of health. Ask each group what decision they make with the data, and give them that view first.

## Connecting ERP, PLM and Supplier Systems

Little passport data starts in the passport platform. It already sits in other systems, often in conflicting versions.

| System | Provides | Common problem |
|---|---|---|
| **PLM** | Materials, parts, design versions | The design does not match what was built |
| **ERP** | Batches, suppliers, sites, sales | Substitute parts are recorded as free text |
| **MES (factory system)** | Serial numbers, process and test results | No stable link to the ERP batch |
| **Supplier portals** | Declarations and certificates | PDF files, expired dates, different units |
| **Service systems** | Repairs and replacements | Outside partners have no access |

Four integration rules prevent most trouble:

- **Name one owning system for each field.** The passport shows the value but does not become a second place to edit it.
- **Build from what was made, not what was designed.** Take the batch record at production, not today's bill of materials.
- **Publish through a gate.** Missing or expired evidence should stop a passport, with a named person to fix it.
- **Make every message safe to repeat.** Retries must not create a second version.

Our guide to [enterprise blockchain integration](/blogs/enterprise-blockchain-integration) covers queues, retries and reconciliation in detail. If a shared ledger is part of the plan, our [enterprise blockchain solutions](/services/enterprise-blockchain-solutions) team designs the network and its links to ERP systems.

### Registry and API connections

The EU registry accepts passports through a web interface or an API. On submission it reads the passport and checks its structure, its level and, where relevant, the link to the backup. Treat registration as a step that can fail: store the reply, retry safely and show rejected passports to someone who can act.

US companies should start on identity early. To register directly, a company based outside the EU must prove who it is, for example with a qualified electronic seal. Verified status lasts three years at most, so put the renewal in a calendar.

## Interoperability Between Organizations

A passport is useful when a stranger's software can read it. ESPR requires open standards, an interoperable format and no vendor lock-in. In practice that means testing three layers:

- **Technical:** can another system fetch the data? Six EU standards cover identifiers, carriers, exchange protocols, storage, APIs and system interoperability.
- **Meaning:** does "recycled content" mean the same share of the same material to both sides?
- **Organizational:** who may read, who may write and who answers when data is wrong?

Try this before you sign with a platform: export 100 passports with their history, evidence, salts and public keys, then load them into a different system and verify them there. If that fails, you have found the lock-in while you can still negotiate.

Two blockchains do not become interoperable because both hold passports. The shared identifier and data model do that work, so avoid any design where a reader must know which chain you use.

## Privacy, Access Control and Trade Secrets

The [battery rules](https://eur-lex.europa.eu/eli/reg/2023/1542/oj) are a useful model for access, even for other products. They separate three groups:

| Reader | Sees, for example | How to check them |
|---|---|---|
| **Public** | Chemistry, capacity, carbon footprint | No login |
| **People with a legitimate interest** | Detailed composition, disassembly steps, state of health | A verified role, such as repairer or recycler |
| **Authorities** | Compliance test results | Official identity |

Apply these controls:

- **Set access on fields, not pages.** Hiding a field on screen while the API still returns it is a data leak.
- **Keep customers out of the passport.** ESPR bars storing personal data about customers without their explicit consent. Hold ownership in a separate service that the passport can query.
- **Watch the metadata.** Anchoring times and volumes can reveal production levels. Batch on a fixed schedule.
- **Log restricted reads,** and review them.
- **Agree what your provider may do.** ESPR stops passport service providers from selling or reusing passport data beyond the service, unless the company placing the product on the market specifically agrees.

## Verifiable Credentials and Digital Identity

The access table raises a practical question: how does your system know that a visitor is a recycler?

A verifiable credential is a digitally signed statement that one party makes about another. The [W3C data model](https://www.w3.org/TR/vc-data-model-2.0/) reached version 2.0 as a W3C Recommendation in May 2025. Passports have two good uses for it:

- **Proving a role.** A trade body issues a repairer credential. The repairer presents it, and the gateway opens the matching fields.
- **Carrying evidence.** A laboratory issues a test result as a credential, so readers can check the laboratory's signature and not only the brand's.

Check status at the time of use, because a workshop can lose its approval. The W3C [status list](https://www.w3.org/TR/vc-bitstring-status-list/) lets an issuer revoke a credential without being contacted about each check.

You still have to decide which issuers to trust. The credential format does not answer that, and neither does a blockchain. ESPR lets the Commission set procedures for digital credentials, so keep this part replaceable. Our article on [how decentralized identity works](/blogs/how-decentralized-identity-works) explains identifiers, wallets and selective disclosure.

## Governance and Keeping Passports Available

ESPR says a passport must stay available for a set period, including after the company behind it becomes insolvent. That period is at least the product's expected lifetime. The company must also provide a backup copy through an independent service provider.

Plan for these events before launch:

| Event | What you need ready |
|---|---|
| **A signing key is stolen** | A way to revoke it, and anchor times that separate old signatures from new ones |
| **The platform vendor closes** | A tested export and control of your own domain |
| **Your company is sold** | A formal transfer of responsibility. The registry supports transferring passports |
| **The ledger is abandoned** | Proofs stored off-chain, and a plan to anchor again elsewhere |
| **An algorithm weakens** | The algorithm named in each record, and a way to sign again |

Test the backup too. In our test, a copy that held all the data but not the salts could not be verified. A backup needs the fields, evidence, salts, proofs, signatures and public keys.

Shared networks also need rules on joining, leaving, paying and settling disputes. Write them down while everyone still agrees.

## How to Build a Digital Product Passport Platform

1. **Pick one product line** with real demand: a legal date, a resale program or a customer asking for evidence.
2. **List the fields and their sources.** Mark each as available, conflicting or missing. This usually sets the schedule.
3. **Choose the level and the identifier,** then test labels on real products.
4. **Define roles and field access** with legal, product and service teams.
5. **Build the versioned store, signing and access gateway.** Release this without a ledger.
6. **Connect one ERP or PLM source and two real suppliers,** including one with poor data.
7. **Decide on anchoring** by naming who will check it and what they would do if it failed.
8. **Rehearse the bad days:** a wrong certificate, a hidden recall, a lost key and a vendor exit.
9. **Register in the test environment** if the product falls under EU rules, then launch in stages.

Step 7 is where smart contracts, key handling and monitoring come in, and it is work our [blockchain engineering](/services/blockchain-engineering) team does. Keep the contract small. Ours stores fingerprints and version numbers, and nothing else.

If you are still weighing custom work against a ready-made service, our [Digital Product Passport software](/services/digital-product-passport-software) page compares building, integrating and buying. For budget planning, our retail page lists a [product passport pilot](/industries/blockchain-development-retail) with secure tags from $80,000 over 12–24 weeks. Supplier data cleanup, legal advice, labels and registry work vary widely and should be priced separately.

If you plan to host passports for other companies, take legal advice first. You may count as a passport service provider, and the rules for those providers are still being written.

## Choosing a Digital Product Passport Development Partner

Ask for a demonstration, not a slide. These questions separate working systems from good presentations:

- Can you show a correction, with the old version still readable and the reason recorded?
- What does a reader see if your server hides the newest version?
- Which fields does the API return to someone with no login?
- What happens to our labels if we leave you?
- Would you build this without a blockchain, and what would we lose?
- Which parts of the EU rules are final, and which are you guessing?

Be careful with anyone who promises a "compliant" passport for a product group whose rules have not been adopted.

## Common Questions About Blockchain Digital Product Passports

### Is a Digital Product Passport the same as an NFT?

No. A passport is product data with access rules and a legal owner of responsibility. A token can point to one and record who holds it, but it does not provide the data, the access control or the backup.

### Can one platform cover several product categories?

Yes, if the core is shared and the fields are not. Keep identity, versions, signing and access common to all, and load each category's fields from its own versioned schema.

### What happens when passport data turns out to be wrong?

Publish a new version with the right value and a reason, keep the old one, and tell the partners who relied on it. If the product is registered, update the registration as well.

### Do US companies need a Digital Product Passport?

There is no general US requirement like the EU's. A US company is affected when it places a covered product on the EU market, or when an EU customer asks for the data. Ask a lawyer who carries the duty in your sales model, because it may be your importer.

## Related Guides and Services

- [Digital Product Passport software](/services/digital-product-passport-software): custom platforms, integrations and when to buy instead.
- [Enterprise blockchain solutions](/services/enterprise-blockchain-solutions): permissioned networks, identity, governance and ERP connections.
- [Blockchain engineering](/services/blockchain-engineering): contracts, infrastructure and operations across the stack.
- [Blockchain development for supply chain](/industries/blockchain-development-supply-chain): supplier evidence, recalls and origin records.
- [Pharmaceutical serialization on blockchain](/blogs/pharmaceutical-serialization-blockchain): item-level identity in a regulated supply chain.
- [Vehicle maintenance and ownership records](/blogs/blockchain-automotive-vehicle-history-management): signed service history after a car is sold.
- [Enterprise blockchain integration](/blogs/enterprise-blockchain-integration): keeping ERP and ledger records in sync.

## Plan Your Product Passport With Us

ClickMasters has built blockchain systems since 2022 and delivered more than 1,000 projects. For a product passport, we would start with three things: a field-by-field map of where your data lives, a list of who needs to check it, and a plain answer on whether a ledger earns its place. If signatures and a good database are enough, we will tell you.

Bring one product and the systems that describe it. We will help you find the first gap to close.

**[Book a Free Strategy Call](/contact)**

## Sources

- EU law: [Regulation 2024/1781 (ESPR)](https://eur-lex.europa.eu/eli/reg/2024/1781/oj), Articles 1, 9 to 15 and Annex III; [Regulation 2023/1542 (batteries)](https://eur-lex.europa.eu/eli/reg/2023/1542/oj), Articles 77 and 78 and Annex XIII; [Regulation 2026/2810 (digitalisation amendments)](https://eur-lex.europa.eu/eli/reg/2026/2810/oj), Articles 5, 6 and 8; [Implementing Regulation 2026/1778 (registry)](https://eur-lex.europa.eu/eli/reg_impl/2026/1778/oj/eng), Articles 3 to 12; [Implementing Decision 2026/1736 (standards)](https://eur-lex.europa.eu/eli/dec_impl/2026/1736/oj).
- European Commission: [Digital Product Passport overview and timeline](https://single-market-economy.ec.europa.eu/single-market/digital-product-passport_en).
- CIRPASS-2: [DPP system architecture, deliverable D4.1](https://publications.tno.nl/publication/34644256/mVCHsL6i/nieuwenhuijze-2025-D4.1.pdf).
- GS1: [Digital Link URI syntax](https://ref.gs1.org/standards/digital-link/uri-syntax/), [resolver standard](https://ref.gs1.org/standards/resolver/) and [EPCIS](https://ref.gs1.org/standards/epcis/).
- W3C: [Verifiable Credentials Data Model 2.0](https://www.w3.org/TR/vc-data-model-2.0/) and [Bitstring Status List](https://www.w3.org/TR/vc-bitstring-status-list/).
- IETF: [RFC 8785, JSON Canonicalization Scheme](https://www.rfc-editor.org/rfc/rfc8785).
