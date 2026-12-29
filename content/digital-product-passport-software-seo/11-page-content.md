<!--
PAGE METADATA (for implementation — not visible copy)
Page type: service page (/services/digital-product-passport-software). Research in 00-research-report.md; facts in 06-fact-check-and-evidence.md.
Primary keyword: digital product passport software. Secondary: digital product passport software development, digital product passport solutions, digital product passport implementation, digital product passport company, digital product passport cost, DPP software.
Not targeted (owned elsewhere): blockchain digital product passport, architecture, requirements (/blogs/blockchain-digital-product-passport-development); retail product authentication (/industries/blockchain-development-retail); supply chain blockchain (/industries/blockchain-development-supply-chain); enterprise blockchain solutions.
Company claims: approved only ("since 2022", "1,000+ projects", client owns code and keys, independent audit recommended, free strategy call). Cost and stage lengths copied from the retail page. No claim of a delivered regulated passport and no passport clients named.
-->

# Digital Product Passport Software Development: Build, Integrate or Buy

**Digital Product Passport software collects product data, checks it, publishes it behind a QR code or other data carrier, and keeps it available for the life of the product. We build custom passport platforms, and we connect bought ones to the ERP, PLM and supplier systems that hold the data.** Our first job is to tell you which of the two you need.

**[Book a Free Strategy Call](/contact)** · [See what we build](#what-we-build)

- Building blockchain systems since 2022
- 1,000+ projects delivered
- You own the code, the keys and the passport data

> - **Who this is for:** manufacturers, brands, software companies and industry groups that need product records other organizations can check.
> - **The short version:** if a ready-made service fits your product and systems, buy it and spend the budget on your data. Build when your workflow, your partners or your own product make a standard tool a poor fit.
> - **What to expect from us:** a plain answer on whether you need custom software, and whether you need a blockchain. Often one of those answers is no.

---

## Build, Integrate or Buy?

Many sellers of passport software say to buy, and many developers say to build. The better answer depends on five questions about your business.

| Question | Points to buying | Points to integrating | Points to building |
|---|---|---|---|
| Who will use it? | Only your own brand | Your brand plus existing partners | Your customers, or a whole sector |
| How standard is the product? | One regulated category with a clear template | Several categories, mostly standard | Data or events no template covers |
| Where is the data? | A few clean sources | Several ERP, PLM or supplier systems | Machines, field devices or many outside writers |
| Who must trust the record? | Customers who trust your brand | Auditors and trade partners | Competitors, resellers or rival suppliers |
| Is it part of what you sell? | No | Partly | Yes: it is your product |

**Integration is the most common middle path.** A bought service stores and displays the passports. Custom software gathers the data, checks it and handles the exceptions. You avoid rebuilding standard features and still keep control of the difficult part.

Whichever you choose, keep three things in your own hands: the web domain in your QR codes, the signing keys and a complete export you have tested.

## What We Build

Each part can be delivered on its own or as a full platform.

| Part | What it does | What you receive |
|---|---|---|
| **Data readiness review** | Compares required fields with what your systems hold | A field map showing what is ready, conflicting or missing |
| **ERP, PLM and factory connectors** | Move batch, material and serial data into passports | Tested connectors with retries and error reports |
| **Supplier intake** | Collects declarations and certificates, and checks dates and units | A supplier portal or import service |
| **Passport service** | Creates, corrects and versions passports | An API, an admin screen and version history |
| **QR codes and resolver** | Sends each scan to the right page or data | Links on your own domain, with label test results |
| **Access control** | Shows public, partner and authority data separately | Field-level rules and an access log |
| **Verification layer** | Signs passports, and can anchor them on a ledger | A public checking tool and key procedures |
| **Registry and backup links** | Sends passports to the EU registry or a backup provider where needed | Connectors with status tracking |

The design behind these parts, including versions, field fingerprints and tested examples, is in our guide to [blockchain Digital Product Passport development](/blogs/blockchain-digital-product-passport-development).

## Ten Tests to Run Before You Accept Any Passport Software

Use this list with us, with another developer or with a software vendor. Ask to see each one working on your own product data.

| Test | A good result |
|---|---|
| 1. Correct a wrong value | A new version with a reason, and the old one still readable |
| 2. Send the same factory message twice | One passport, not two |
| 3. Upload an expired certificate | Publication stops and a named person is told |
| 4. Call the API with no login | Public fields only, including in error messages |
| 5. Sign in as a repairer | Can add a repair, cannot change the materials |
| 6. Edit the database directly | The checking tool reports a mismatch |
| 7. Hide the newest version | A reader can tell that it is out of date |
| 8. Restore from the backup | Passports still verify, not only display |
| 9. Export everything | Another system can read and verify it |
| 10. Scan a worn or curved label | It still reads on ordinary phones |

Tests 7, 8 and 9 are easy to forget, and they are the expensive ones to discover later. We write tests like these into the scope, so both sides agree on what finished means.

## Do You Need a Blockchain?

Not for the law. The EU rules for product passports do not mention blockchain. A database with signed records is enough when readers are willing to trust the company that runs it.

A ledger is worth considering in three cases:

- **Several independent companies write to the record,** and none should be able to change another's entry.
- **Buyers or resellers need proof that does not depend on you,** for example many years after the sale.
- **Members of an industry group share one system** and want shared control over it.

We can add this layer later if the platform is designed for it. For a shared network between companies, see our [enterprise blockchain solutions](/services/enterprise-blockchain-solutions). For contracts, keys and monitoring, see [blockchain engineering](/services/blockchain-engineering).

## Planning Around the EU Rules

US companies meet these rules when their products are sold in the EU. As of 29 December 2026:

- **Batteries:** passports are required [from 18 February 2027](https://eur-lex.europa.eu/eli/reg/2023/1542/oj) for electric vehicle batteries, light transport batteries and industrial batteries above 2 kWh.
- **Other products:** textiles, aluminium, tyres and furniture come later. The [Commission's timeline](https://single-market-economy.ec.europa.eu/single-market/digital-product-passport_en) is indicative, and companies get at least 18 months after each product rule is adopted.
- **Software companies:** if you host passports for others, you may count as a passport service provider. Rules for those providers are planned for Q2 2027.

If your deadline is the battery date, a custom platform is unlikely to be ready in time from a standing start. Use an established service for the deadline and put development effort into your data connections.

We build software to the requirements your lawyers confirm. We do not certify products, and no software makes a product compliant by itself.

## How a Project Runs

| Stage | What happens | You receive | Typical length |
|---|---|---|---|
| **1. Map** | List products, fields, systems, partners and rules | Field map and list of gaps | 1–3 weeks |
| **2. Decide** | Compare buying, integrating and building; choose ledger or no ledger | A written recommendation with costs | 2–4 weeks |
| **3. Build** | Connectors, passport service, access rules and verification | A tested release on your infrastructure | 6–20 weeks |
| **4. Pilot** | One product line, real suppliers, real labels, the ten tests | Pilot report and operating guide | 4–8 weeks |

You can stop after stage 2 and take the recommendation elsewhere.

The project moves faster if you can offer:

- one product line, not the full catalog;
- a person who can answer data questions in each system;
- two willing suppliers, including one whose data is messy;
- a legal contact who can confirm which rules apply.

## Cost and Timeline

Passport work with secure tags starts from $80,000 for a pilot and typically takes 12–24 weeks. That is the starting point we also publish for [retail product authentication](/industries/blockchain-development-retail). It is not a quote, and an integration around a bought service can be a smaller project.

| Raises the cost | Lowers the cost |
|---|---|
| One passport per item | One passport per model or batch |
| Many supplier formats | One agreed template |
| Several ERP systems | One clean source for each field |
| A shared ledger with several members | Signed records only |
| Secure NFC tags | Printed QR codes |

Budget separately for software subscriptions, labels or tags, legal advice, supplier data cleanup, hosting and an independent audit of any smart contracts.

## When We Are Not the Right Fit

- **You sell a few standard products.** A subscription service will be cheaper and quicker.
- **You need a certificate or legal opinion.** Ask a testing body or a law firm.
- **Nobody can supply the data yet.** Start with your suppliers, because software will only show the gaps.
- **You make food or medicines.** The EU's ecodesign passport rules do not cover them. See [food safety blockchain development](/services/blockchain-development-food-safety) instead.

## Frequently Asked Questions About Digital Product Passport Software

### What is Digital Product Passport software?

It is software that gathers product data, checks it, publishes it through a QR code or similar carrier, and controls who can see each part. It also keeps the history of changes and a backup, so the record can still be used years after the sale.

### Is it better to build or buy Digital Product Passport software?

Buy when you have one brand and a standard product category. Build when the passport is part of what you sell, or when outside partners need to write to it. Many companies should buy the passport service and build only the connections to their own systems.

### How long does a Digital Product Passport project take?

A pilot with secure tags typically takes 12–24 weeks. The quality of product and supplier data affects the schedule more than the passport screens do.

### Can Digital Product Passport software connect to our ERP?

Yes, through the ERP's own API, a message queue or scheduled files. Agree first which system owns each field. Without that decision, the passport and the ERP will drift apart.

### Does Digital Product Passport software need a blockchain?

No. EU rules ask for data integrity, open standards and availability, not a particular technology. A blockchain can help when several independent companies write to the same record or outsiders need proof that does not depend on you.

### Who owns the platform and the data?

You do. You keep the code, the keys and the passport data. We recommend that the domain used in your QR codes is also registered to your company.

## Related Services and Guides

- [Blockchain Digital Product Passport development](/blogs/blockchain-digital-product-passport-development): the full architecture guide, with tested examples.
- [Enterprise blockchain solutions](/services/enterprise-blockchain-solutions): shared networks between companies.
- [Blockchain development for retail](/industries/blockchain-development-retail): secure tags, resale and loyalty.
- [Blockchain development for supply chain](/industries/blockchain-development-supply-chain): supplier evidence and recalls.
- [Enterprise blockchain integration](/blogs/enterprise-blockchain-integration): connecting ERP and older systems.

## Plan Your Passport Software

Tell us which product you would start with, where its data lives and any deadline you face. On a free call we will tell you whether to buy, integrate or build, and what to fix in your data first.

**[Book a Free Strategy Call](/contact)**
