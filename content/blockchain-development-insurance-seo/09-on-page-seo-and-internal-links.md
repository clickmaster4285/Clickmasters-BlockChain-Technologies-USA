# 09 — On-Page SEO, Internal Links and Schema

**Date:** 3 December 2026. Applied to the insurance entry in `data/industries.js`, `config/title-overrides-2026.ts`, `config/description-overrides.ts` and the content-page registration in `scripts/content-pages/pages.mjs`.

## 1. Metadata

| Element | Before | After | Check |
|---|---|---|---|
| `<title>` | Blockchain Development for Insurance \| Clickmasters (slug-generated) | Same text, now pinned in `title-overrides-2026.ts` between `-healthcare` and `-media` | 51 chars, unique in the file, ≈ 480 px |
| Meta description | "Blockchain for insurance: parametric policies that pay on verified trigger events, and fraud detection backed by tamper-evident claim records." (143) | "Blockchain development for insurance: parametric products, claims data exchange, subrogation and reinsurance records, mapped to state law, NAIC and OFAC rules." | 159 chars; equals `excerpt` and `meta.description` in `pages.mjs`; no numbers |
| H1 | "Blockchain Development for Insurance — Claims Automation, Parametric Products, and Fraud Reduction" (100 chars, split by template) | "Blockchain Development for Insurance: Parametric, Claims and Fraud" | 66 chars; contains primary keyword |
| URL | /industries/blockchain-development-insurance | Unchanged | Keeps keyword and inbound links |
| Canonical | Self | Self (verified locally) | — |
| Robots | index, follow | Unchanged | — |
| OG image | `/assets/insurance-industry.svg` | `/images/blockchain-development-insurance/og-blockchain-development-insurance.webp` (1200×630) via the content-page layout | SVG → WebP |
| Breadcrumb | Home › Industries › (title) | Home › Industries › Insurance | — |
| Read time | 7 min | 27 min (≈6,300 words incl. FAQs ÷ 230) | — |

## 2. Heading tree (new)

```
H1 Blockchain Development for Insurance: Parametric, Claims and Fraud
  H2 What Blockchain Development for Insurance Covers
  H2 Where Insurance Blockchain Runs Today, and What Closed
  H2 Three Failure Modes in Insurance Blockchain Projects
    H3 1. A network without enough participants
    H3 2. A parametric product that customers do not buy, or that pays the wrong amount
    H3 3. Treating the smart contract as the policy
  H2 Use Cases for Carriers, MGAs, Reinsurers and Brokers
    H3 Parametric insurance smart contracts
    H3 Claims processing automation and claims data exchange
    H3 Subrogation between carriers
    H3 Fraud reduction with a shared duplicate-claim registry
    H3 Reinsurance accounts, bordereaux and settlement
    H3 Proof of insurance and certificates of insurance
    H3 Tokenized insurance-linked securities and reinsurance collateral
  H2 How a Parametric Payout Works, Step by Step
  H2 Reference Architecture: What Goes On-Chain and What Stays Off-Chain
    H3 Why policyholder data stays off the ledger
    H3 Oracles and trigger data
  H2 Choosing a Platform: Permissioned, Public or No Ledger
  H2 US Regulatory and Compliance Requirements
    H3 State insurance regulation, licensing and claims rules
    H3 Parametric products are insurance, not a workaround
    H3 Data security, privacy and AI rules
    H3 Sanctions, AML and payment rails
    H3 Tokenized risk transfer and securities law
    H3 Electronic records and smart contract enforceability
  H2 The COVER Delivery Method            (anchor #the-cover-delivery-method)
  H2 Cost and Timeline Ranges
  H2 When Blockchain Is Not the Right Fit
  H2 Clickmasters Compared With a Typical Blockchain Vendor
  H2 Related Services for Insurance Teams
  H2 Frequently Asked Questions (12 × H3)
  H2 Discuss Your Insurance Blockchain Project
```

13 body H2s, 18 H3s, 6 tables, 5 lists in the data entry (76 blocks).

## 3. Snippet targets

| Query type | Target block |
|---|---|
| "what is blockchain development for insurance" | 56-word definition |
| "how does parametric insurance work on blockchain" | 7-step numbered list |
| "what happened to B3i" | FAQ 12 and deployments table row |
| "can blockchain stop insurance fraud" | FAQ 7 |
| "does parametric insurance need a license" | FAQ 6 |
| "blockchain insurance cost" | cost table + FAQ 1 |
| "permissioned vs public blockchain insurance" | platform table + FAQ 3 |

## 4. Image alt text

Listed in `10-images.md` (8 images). Each alt describes the diagram's content; none repeats the primary keyword verbatim more than once.

## 5. Internal links (all verified HTTP 200 on the live site, 3 Dec 2026)

| # | Destination | Anchor | Section | Rationale |
|---|---|---|---|---|
| 1 | /industries/blockchain-development-agriculture | blockchain development for agriculture | Parametric H3 | Owner of crop programs |
| 2 | /services/blockchain-insurance-claims-processing | insurance claims processing service | Subrogation H3 | Code-level owner |
| 3 | /services/enterprise-blockchain-insurance | enterprise blockchain for insurance | Reinsurance H3 | Architecture depth |
| 4 | /services/asset-tokenization-platform | asset tokenization platform service | ILS H3 | Build components |
| 5 | /process/blockchain-oracle-integration | blockchain oracle integration process | Oracle H3 | Oracle method |
| 6 | /comparison/blockchain-oracle-comparison | oracle provider comparison | Oracle H3 | Provider choice |
| 7 | /comparison/public-vs-private-blockchain-enterprise | public and private blockchains for enterprise | Platform H2 | Decision support |
| 8 | /services/hyperledger-fabric-network-setup | Hyperledger Fabric network setup | Platform H2 | Permissioned option |
| 9 | /process/enterprise-blockchain-governance | enterprise blockchain governance process | Method H2 | Governance |
| 10 | /process/smart-contract-audit-process | smart contract audit process | Method H2 | Review |
| 11 | /cost/enterprise-blockchain-cost | enterprise blockchain cost guide | Cost H2 | Line items |
| 12 | /cost/smart-contract-development-cost | smart contract development cost guide | Cost H2 | Parametric contract cost |
| 13 | /services/blockchain-development-insurance | Blockchain for insurance services | Related | Duplicate-intent page; one link pending the 301 decision |
| 14 | /services/smart-contract-development | Smart contract development | Related | Service |
| 15 | /services/blockchain-consulting | Blockchain consulting | Related | Pre-build |
| 16 | /comparison/on-chain-vs-off-chain-storage | On-chain vs off-chain storage | Related | Architecture |
| 17 | /news/defi-insurance-2025 | DeFi insurance in 2025 | Related | Distinguishes markets |
| 18 | /industries/blockchain-development-finance | Blockchain development for financial services | Related | Sibling industry |
| 19 | /resources/enterprise-blockchain-vendor-evaluation | Enterprise blockchain vendor evaluation | Related | Buyer checklist |
| + | /contact | Book a Free Strategy Call; Request an insurance blockchain assessment | Hero, CTA | Conversion |

19 unique contextual links (above the 8–15 guide, in line with the healthcare package's 15; all are relevant and none are exact-match for another page's primary keyword). External citations: 22 (see file 10 §2 for status codes).

## 6. Inbound links to add on other pages (owners to action)

| Source page | Anchor | Where |
|---|---|---|
| /services/blockchain-development-insurance | blockchain development for insurance | Intro (or 301 the page here) |
| /services/blockchain-insurance-claims-processing | insurance blockchain use cases and regulation | Intro paragraph |
| /services/enterprise-blockchain-insurance | parametric licensing and OFAC screening | Parametric section |
| /industries/blockchain-development-agriculture | parametric insurance on blockchain | Crop insurance mention |
| /news/defi-insurance-2025 | regulated insurance blockchain projects | Closing paragraph |
| /industries/blockchain-development-healthcare | already links here (claims section) | — |

## 7. Schema

**Currently emitted (verified on local render after the change):** Service, FAQPage (12 Q&A), BreadcrumbList ×2 (one from the route, one from the content-page layout, as on the finance and healthcare pages), Organization ×2, WebSite, ImageObject ×2.

**Recommendation:** keep Service + FAQPage + one BreadcrumbList. Remove the duplicate BreadcrumbList in the template (shared issue across content pages; not changed here). Do not add Article/BlogPosting (this is a service landing page), ratings, reviews or prices. FAQ rich results are restricted by Google to authoritative government and health sites, so FAQPage markup is valid but should not be expected to produce rich results.

Recommended `@graph` outline (factual fields only):

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {"@type": "WebPage", "@id": "https://clickmastersblockchaintechnologies.com/industries/blockchain-development-insurance#webpage",
     "url": "https://clickmastersblockchaintechnologies.com/industries/blockchain-development-insurance",
     "name": "Blockchain Development for Insurance | Clickmasters",
     "description": "Blockchain development for insurance: parametric products, claims data exchange, subrogation and reinsurance records, mapped to state law, NAIC and OFAC rules.",
     "breadcrumb": {"@id": "…#breadcrumb"}},
    {"@type": "Service", "name": "Blockchain development for insurance", "serviceType": "Blockchain development",
     "provider": {"@type": "Organization", "name": "ClickMasters Blockchain Technologies"},
     "areaServed": {"@type": "Country", "name": "United States"},
     "audience": {"@type": "BusinessAudience", "audienceType": "Insurers, MGAs, reinsurers and brokers"}},
    {"@type": "BreadcrumbList", "@id": "…#breadcrumb", "itemListElement": [
      {"@type": "ListItem", "position": 1, "name": "Home", "item": "https://clickmastersblockchaintechnologies.com/"},
      {"@type": "ListItem", "position": 2, "name": "Industries", "item": "https://clickmastersblockchaintechnologies.com/industries"},
      {"@type": "ListItem", "position": 3, "name": "Insurance"}]}
  ]
}
```

## 8. Pre-publish checklist

- [x] H1 contains the primary keyword; definition in the first 150 words
- [x] Title ≤ 60 chars, meta 140–160 chars, both unique
- [x] All internal links 200; anchors descriptive
- [x] "Not legal advice" note in the regulatory section and closing line
- [x] Forbidden-word grep: 0 hits
- [x] `[CONFIRM]` markers absent from the published JSON and data entry
- [ ] Company confirms `[CONFIRM]` items (file 10 §5)
- [ ] Inbound links added (§6)
- [ ] Production build and deploy through the normal process
