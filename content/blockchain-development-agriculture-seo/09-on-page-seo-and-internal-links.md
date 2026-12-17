# 09 — On-Page SEO, Internal Links and Schema

## 1. Metadata

| Element | Current (live) | Recommended (applied) |
|---|---|---|
| Title | Blockchain Development for Agriculture \| Clickmasters (53) | Unchanged, now pinned in `config/title-overrides-2026.ts` (unique; grep count 1) |
| Meta description | 145-char truncation leading with "since 2022" | "Blockchain development for agriculture: farm lot traceability, organic and EUDR origin records, grain trade documents and index-based crop insurance." (149) |
| H1 | Blockchain Development for Agriculture (+ 106-char descriptive line) | Blockchain Development for Agriculture: Traceability, Trade, Insurance (70) |
| URL | /industries/blockchain-development-agriculture | Unchanged |
| Canonical | Self | Self (unchanged) |
| Breadcrumb | Home › Industries › long descriptive title | Home › Industries › Agriculture (content-page layout) |
| OG image | SVG card | `og-blockchain-development-agriculture.webp` (1200×630) |
| Indexability | Indexable; in sitemap | Unchanged |

## 2. Heading tree (published)

- H1 Blockchain Development for Agriculture: Traceability, Trade, Insurance
  - H2 What Blockchain Development for Agriculture Covers
  - H2 The Agriculture Problems a Shared Ledger Can Help With
  - H2 What Happened to Agriculture Blockchain Programs
  - H2 Three Failure Modes in Agriculture Blockchain Projects (H3 ×3)
  - H2 Use Cases for Farms, Food Companies, Traders and Insurers (H3 ×8)
  - H2 How a Farm Lot Record Moves from Field to Buyer
  - H2 Reference Architecture: What Goes On-Chain and What Stays Off-Chain (H3 ×2)
  - H2 Data Standards and Field Integration
  - H2 Choosing a Platform for an Agriculture Project
  - H2 US Regulatory and Compliance Requirements (H3 ×6)
  - H2 The FIELD Delivery Method
  - H2 Cost and Timeline Ranges
  - H2 When Blockchain Is Not the Right Fit
  - H2 Clickmasters Compared With a Typical Agriculture Blockchain Vendor
  - H2 Related Services for Agriculture Teams
  - H2 Frequently Asked Questions (H3 ×12)
  - H2 Discuss Your Agriculture Blockchain Project

## 3. Snippet and answer-engine targets

| Target | Block |
|---|---|
| "What is blockchain development for agriculture" | 56-word "What it is" definition in the At-a-glance card (also the data entry's featuredAnswer) |
| "Does FSMA 204 require blockchain" | FAQ 4, first word "No." |
| "How does parametric crop insurance work on blockchain" | FAQ 8 |
| "Can blockchain prove organic" | FAQ 6, first word "No." |
| List snippet: how a lot record moves | Numbered 7-step list |
| Table snippet: on-chain vs off-chain | Architecture table |

## 4. Image alt text

Eight images, alt text in `10-images.md` and `scripts/content-pages/pages.mjs`. All describe the diagram's content; six include "agriculture blockchain"; none contains [CONFIRM] claims or the method acronym.

## 5. Internal links (all verified HTTP 200 on the live site on 3 Dec 2026 and present in the sitemap list)

| # | Destination | Anchor | Section | Rationale |
|---|---|---|---|---|
| 1 | /industries/blockchain-development-supply-chain | blockchain development for supply chain; supply chain page | Covers; lot traceability H3; related | Hand multi-tier intent to its owner |
| 2 | /industries/blockchain-development-logistics | blockchain development for logistics | Covers | Freight intent |
| 3 | /industries/blockchain-development-insurance | blockchain development for insurance | Covers; insurance H3; related | Insurer systems |
| 4 | /services/blockchain-development-food-safety | food and beverage blockchain services | Lot traceability H3; related | FSMA 204 at food brands |
| 5 | /services/blockchain-regenerative-agriculture | regenerative agriculture blockchain service | Certification H3; sustainability H3; related | Certification and soil carbon owner |
| 6 | /services/commodity-tokenization | commodity tokenization service | Trade H3; related | Custody-backed tokens |
| 7 | /process/blockchain-oracle-integration | blockchain oracle integration | Insurance H3 | Data feeds |
| 8 | /case-studies/case-study-carbon-credit-tokenization | illustrative carbon credit tokenization case study | Sustainability H3 | Labelled illustrative |
| 9 | /case-studies/case-study-supply-chain-transparency-coffee | Illustrative coffee traceability case study | Related | Labelled illustrative |
| 10 | /services/hyperledger-fabric-network-setup | Hyperledger Fabric network setup | Platform table | Permissioned option |
| 11 | /comparison/public-vs-private-blockchain-enterprise | public versus private blockchains for enterprise | Platform section | Decision support |
| 12 | /news/us-stablecoin-legislation | summary of US stablecoin legislation | Regulation | GENIUS Act detail |
| 13 | /cost/enterprise-blockchain-cost | enterprise blockchain cost guide | Cost | Line items |
| 14 | /cost/smart-contract-development-cost | smart contract development cost guide | Cost | Line items |
| 15 | /services/smart-contract-development | Smart contract development | Related | Service |
| 16 | /services/blockchain-development-agriculture | Agriculture blockchain services overview | Related | Makes the duplicate's role explicit |
| 17 | /industries | All industries we serve | Related | Hub |
| 18 | /contact | Book a Free Strategy Call; Request an agriculture project assessment | Hero, CTA | Conversion |

## 6. Inbound links to add (other pages; not edited in this task)

| Source page | Anchor | Where |
|---|---|---|
| /industries/blockchain-development-supply-chain | farm-level traceability, certification and crop programs | "What … Covers" paragraph (link exists; anchor could be more descriptive) |
| /industries/blockchain-development-insurance | index-based crop and weather insurance for agriculture | Parametric use case (link exists) |
| /services/blockchain-regenerative-agriculture | blockchain development for agriculture | Intro or related services |
| /services/blockchain-development-food-safety | farm key data elements under FSMA 204 | FSMA section |
| /services/commodity-tokenization | grain trade documents and warehouse receipts | Related services |
| /case-studies/case-study-supply-chain-transparency-coffee | agriculture blockchain development | Related links |

## 7. Schema

**Currently emitted on the rendered page (local check, port 3001):** Organization, WebSite, Service, BreadcrumbList ×2 (route-level and content-page), FAQPage (12 Q&As), ImageObject. FAQPage is emitted by the template; Google limits FAQ rich results to authoritative government and health sites, so it is kept for answer engines, not for rich results.

**Recommendation:** keep Service + BreadcrumbList + FAQPage; remove the duplicate route-level BreadcrumbList in the template (outside this task). No ratings, reviews, prices or credentials are added. Outline:

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://clickmastersblockchaintechnologies.com/industries/blockchain-development-agriculture#webpage",
      "url": "https://clickmastersblockchaintechnologies.com/industries/blockchain-development-agriculture",
      "name": "Blockchain Development for Agriculture | Clickmasters",
      "description": "Blockchain development for agriculture: farm lot traceability, organic and EUDR origin records, grain trade documents and index-based crop insurance.",
      "inLanguage": "en-US",
      "primaryImageOfPage": "https://clickmastersblockchaintechnologies.com/images/blockchain-development-agriculture/og-blockchain-development-agriculture.webp"
    },
    {
      "@type": "Service",
      "name": "Blockchain development for agriculture",
      "serviceType": "Blockchain development",
      "provider": { "@type": "Organization", "name": "ClickMasters Blockchain Technologies", "url": "https://clickmastersblockchaintechnologies.com" },
      "areaServed": { "@type": "Country", "name": "United States" },
      "audience": { "@type": "BusinessAudience", "audienceType": "Growers, cooperatives, food companies, grain merchants, certifiers and agricultural insurers" }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://clickmastersblockchaintechnologies.com/" },
        { "@type": "ListItem", "position": 2, "name": "Industries", "item": "https://clickmastersblockchaintechnologies.com/industries" },
        { "@type": "ListItem", "position": 3, "name": "Agriculture", "item": "https://clickmastersblockchaintechnologies.com/industries/blockchain-development-agriculture" }
      ]
    }
  ]
}
```

Valid structured data does not guarantee enhanced results.

## 8. Pre-publish checks

- [x] Title ≤60 and unique; description 149 chars, equals excerpt
- [x] H1 ≤70 with primary keyword
- [x] Definition in first 150 words
- [x] Forbidden words: 0
- [x] Internal links 200
- [x] Images generated and visually checked
- [ ] Company confirms [CONFIRM] items (file 10 §5)
- [ ] Duplicate service page decision (file 05 §3)
