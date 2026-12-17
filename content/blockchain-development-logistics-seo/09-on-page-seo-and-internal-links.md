# 09 — On-Page SEO, Internal Links and Schema

## 1. Metadata

| Field | Value | Notes |
|---|---|---|
| SEO title | Blockchain Development for Logistics \| Clickmasters | 51 chars; unchanged text, now pinned in `config/title-overrides-2026.ts` |
| Meta description | Blockchain development for logistics: electronic bills of lading on DCSA standards, carrier vetting records, freight audit and payment, shipment events. | 152 chars; new override; equals the entry excerpt |
| H1 | Blockchain Development for Logistics: Freight Documents and Payments | 68 chars |
| URL | /industries/blockchain-development-logistics | Unchanged |
| OG image | /images/blockchain-development-logistics/og-blockchain-development-logistics.webp | 1200×630 WebP |
| Breadcrumb | Home › Industries › Logistics | Short label via `navLabel` |

## 2. Heading tree (published)

- H1 Blockchain Development for Logistics: Freight Documents and Payments
  - At a glance (card)
  - H2 What Blockchain Development for Logistics Covers
  - H2 The Logistics Problems a Shared Ledger Can Help With
  - H2 What Happened to Logistics Blockchain Programs
  - H2 Three Failure Modes in Logistics Blockchain Projects (3 H3s)
  - H2 Use Cases for Shippers, Brokers, Carriers and Forwarders (7 H3s: eBLs; eBOL and POD; carrier vetting; invoice audit and payment; detention and demurrage; condition and cold chain; customs)
  - H2 How a Truckload Moves from Tender to Payment
  - H2 Reference Architecture: What Goes On-Chain and What Stays Off-Chain (2 H3s)
  - H2 Standards and Systems Integration
  - H2 Choosing a Platform for a Logistics Project
  - H2 US Regulatory and Compliance Requirements (6 H3s: documents of title; FMCSA; ocean shipping; customs; food transport; payments)
  - H2 The LANES Delivery Method
  - H2 Cost and Timeline Ranges
  - H2 When Blockchain Is Not the Right Fit
  - H2 Clickmasters Compared With a Typical Logistics Blockchain Vendor
  - H2 Related Services for Logistics Teams
  - H2 Frequently Asked Questions (12 × H3)
  - H2 Discuss Your Logistics Blockchain Project

## 3. Snippet and answer-engine targets

| Query | Target block |
|---|---|
| what is blockchain development for logistics | At-a-glance definition (featured answer) |
| is a blockchain bill of lading legally valid | FAQ 4 |
| blockchain double brokering | FAQ 7 |
| smart contract pay carriers on delivery | FAQ 8 |
| detention and demurrage blockchain | FAQ 10 |
| logistics blockchain cost | Cost table; FAQ 1 |
| how a truckload moves tender to payment | 7-step flow |

## 4. Image alt text

All eight images have descriptive alt text in `scripts/content-images/pages/blockchain-development-logistics.mjs`, copied into `scripts/content-pages/pages.mjs`; see `10-images.md`.

## 5. Internal links (all verified HTTP 200 on the live site on 3 Dec 2026 and present in the sitemap list)

| # | Destination | Anchor | Section |
|---|---|---|---|
| 1 | /industries/blockchain-development-supply-chain | blockchain development for supply chain | Covers; related |
| 2 | /industries/blockchain-development-fintech | blockchain development for fintech | Covers; related |
| 3 | /process/blockchain-oracle-integration | blockchain oracle integration | Standards |
| 4 | /services/hyperledger-fabric-network-setup | Hyperledger Fabric network setup | Platform table |
| 5 | /comparison/public-vs-private-blockchain-enterprise | public versus private blockchains for enterprise | Platform |
| 6 | /news/us-stablecoin-legislation | summary of US stablecoin legislation | Regulation |
| 7 | /cost/enterprise-blockchain-cost | enterprise blockchain cost guide | Cost |
| 8 | /cost/smart-contract-development-cost | smart contract development cost guide | Cost |
| 9 | /calculators/supply-chain-blockchain-roi-calculator | supply chain blockchain ROI calculator | Cost |
| 10 | /services/blockchain-development-supply-chain | Supply chain blockchain services | Related |
| 11 | /services/smart-contract-development | Smart contract development | Related |
| 12 | /process/blockchain-architecture-design | Blockchain architecture design | Related |
| 13 | /services/enterprise-blockchain-solutions | Enterprise blockchain solutions | Related |
| 14 | /case-studies/case-study-cross-border-payment-blockchain | Illustrative cross-border payment case study | Related (labelled) |
| 15 | /industries | All industries we serve | Related |
| 16 | /contact | Book a Free Strategy Call; Request a logistics project assessment | Hero, CTA |

## 6. Inbound links to add (other pages; not edited in this task)

| Source page | Anchor | Where |
|---|---|---|
| /industries/blockchain-development-supply-chain | freight documents, carrier vetting and freight payments | "What … Covers" and FAQ (links exist; make anchors descriptive) |
| /industries/blockchain-development-fintech | freight invoice audit and payment | When upgraded |
| /case-studies/case-study-cross-border-payment-blockchain | blockchain development for logistics | Related links |
| /services/blockchain-development-supply-chain | logistics and freight documents | Related services |

## 7. Schema

**Currently emitted on the rendered page (local check, port 3000):** Organization, WebSite, Service, BreadcrumbList ×2, FAQPage (12), ImageObject.

**Recommendation:** keep Service + BreadcrumbList + FAQPage; remove the duplicate route-level BreadcrumbList (template). Outline:

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://clickmastersblockchaintechnologies.com/industries/blockchain-development-logistics#webpage",
      "url": "https://clickmastersblockchaintechnologies.com/industries/blockchain-development-logistics",
      "name": "Blockchain Development for Logistics | Clickmasters",
      "description": "Blockchain development for logistics: electronic bills of lading on DCSA standards, carrier vetting records, freight audit and payment, shipment events.",
      "inLanguage": "en-US",
      "primaryImageOfPage": "https://clickmastersblockchaintechnologies.com/images/blockchain-development-logistics/og-blockchain-development-logistics.webp"
    },
    {
      "@type": "Service",
      "name": "Blockchain development for logistics",
      "serviceType": "Blockchain development",
      "provider": { "@type": "Organization", "name": "ClickMasters Blockchain Technologies", "url": "https://clickmastersblockchaintechnologies.com" },
      "areaServed": { "@type": "Country", "name": "United States" },
      "audience": { "@type": "BusinessAudience", "audienceType": "Shippers, freight brokers, carriers, forwarders, terminals, freight payers and trade finance banks" }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://clickmastersblockchaintechnologies.com/" },
        { "@type": "ListItem", "position": 2, "name": "Industries", "item": "https://clickmastersblockchaintechnologies.com/industries" },
        { "@type": "ListItem", "position": 3, "name": "Logistics", "item": "https://clickmastersblockchaintechnologies.com/industries/blockchain-development-logistics" }
      ]
    }
  ]
}
```

## 8. Pre-publish checks

- [x] Title ≤60; description 152 chars, equals excerpt; H1 ≤70 with keyword
- [x] Definition in the first 150 words; "since 2022" and "1,000+ projects" once each ([CONFIRM])
- [x] Named method (LANES) with outputs; comparison (8 rows), cost table, fit list
- [x] 12 FAQs: pricing, timeline, technical decision first
- [x] CTA, NDA line, three next steps
- [x] 15 internal destinations + /contact, all 200 and in the sitemap
- [x] No forbidden words in copy (two occur only inside a CBP URL path, which cannot change)
- [ ] Anonymized case study with KPIs — not added (no verified logistics project); illustrative case study linked and labelled
- [ ] Inbound links (§6) — not yet added
