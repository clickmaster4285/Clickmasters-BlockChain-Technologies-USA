# 09 — On-Page SEO, Internal Links and Schema

**Date:** 3 December 2026.

## 1. Metadata

| Element | Before | After | Check |
|---|---|---|---|
| Title | Blockchain Development for Energy \| Clickmasters (generated) | Same text, now pinned in `config/title-overrides-2026.ts` | 48 chars (~400px), unique in the file, keyword first |
| Meta description | 157-char truncation of a 199-char excerpt led by "since 2022" | Blockchain development for energy: REC and carbon credit platforms, hourly certificates and peer-to-peer trading, built around registry, FERC and state rules. | 158 chars, unique, no unverifiable numbers, equals `excerpt` and `pages.mjs` meta |
| H1 | Blockchain Development for Energy (template short form) | Blockchain Development for Energy: RECs, Carbon Credits, P2P Trading | 68 chars, primary keyword first |
| URL | /industries/blockchain-development-energy | Unchanged | — |
| Canonical | Self | Self (template) | Verified on local render |
| Robots | index, follow | Unchanged | — |
| Breadcrumb | Home › Industries › title | Home › Industries › Energy | `navLabel: "Energy"` |
| OG image | `/assets/energy-industry.svg` | `/images/blockchain-development-energy/og-blockchain-development-energy.webp` (1200×630) | WebP is supported by major platforms |

## 2. Heading tree (published)

```
H1 Blockchain Development for Energy: RECs, Carbon Credits, P2P Trading
H2 What Blockchain Development for Energy Covers
H2 How US Energy Attribute Markets Work Today
H2 Where Energy Blockchain Projects Stand, and What Stopped
H2 Three Failure Modes in Energy Blockchain Projects
  H3 1. A second registry that nobody recognizes
  H3 2. Data the ledger cannot verify
  H3 3. A market the law does not allow
H2 Use Cases for Energy Companies and Buyers
  H3 × 8 (REC trading; carbon credits; P2P; hourly certificates; DER aggregation; hydrogen; disclosure; PPA settlement)
H2 How a Tokenized Certificate Moves, Step by Step
H2 Reference Architecture: What Goes On-Chain and What Stays Off-Chain
  H3 Why the registry stays authoritative · H3 Why customer data stays off-chain
H2 24/7 Matching and Granular Certificates
H2 Choosing a Platform for an Energy Project
H2 US Regulatory and Compliance Requirements
  H3 × 5 (FERC; state law and P2P; registries and claims; carbon integrity, derivatives and Article 6; disclosure and tax)
H2 The METER Delivery Method
H2 Cost and Timeline Ranges
H2 When Blockchain Is Not the Right Fit
H2 Clickmasters Compared With a Typical Energy Blockchain Vendor
H2 Related Services for Energy Companies
H2 Frequently Asked Questions (12 × H3)
H2 Discuss Your Energy Blockchain Project
```

## 3. Snippet targets

| Target | Format | Location |
|---|---|---|
| "What is blockchain development for energy" | 56-word definition | At-a-glance card / featuredAnswer |
| "How does blockchain prevent double counting" | 4-sentence answer | FAQ |
| "Is peer-to-peer energy trading legal in the US" | Direct answer with numbers | FAQ |
| "US REC tracking systems" | Table | Registry table |
| "tokenized REC process" | Numbered list (7 steps) | Flow section |

## 4. Image alt text

All eight images have descriptive alt text (file `10-images.md`). The primary keyword appears only in the hero and OG alt. Section images are mapped to H2 prefixes in `scripts/content-pages/pages.mjs`.

## 5. Internal links (all HTTP 200 on the live site, 3 Dec 2026; all in the sitemap list)

| # | Section | Destination | Anchor | Rationale |
|---|---|---|---|---|
| 1 | Failure mode 2 | /process/blockchain-oracle-integration | oracle integration process | How meter/registry data reaches a ledger |
| 2 | REC use case | /comparison/erc20-vs-erc721-vs-erc1155 | ERC-20 vs ERC-721 vs ERC-1155 comparison | Token standard choice |
| 3 | Carbon use case | /services/commodity-tokenization | commodity tokenization service | Carbon/REC token mechanics owner |
| 4 | Architecture | /comparison/blockchain-oracle-comparison | blockchain oracle comparison | Data feeds |
| 5 | Platform table | /services/hyperledger-fabric-network-setup | Hyperledger Fabric network setup | Permissioned option |
| 6 | Platform table | /comparison/public-vs-private-vs-consortium-blockchain | public vs private vs consortium blockchain | Decision support |
| 7 | Method | /process/smart-contract-audit-process | smart contract audit process | Review stage |
| 8 | Cost | /cost/enterprise-blockchain-cost | enterprise blockchain cost guide | Cost detail |
| 9 | Cost | /cost/asset-tokenization-cost | asset tokenization cost guide | Cost detail |
| 10 | Comparison | /case-studies/case-study-carbon-credit-tokenization | illustrative carbon credit tokenization case study | Discloses the label |
| 11 | Related | /services/blockchain-development-energy | Blockchain for energy service | Service page (distinct anchor) |
| 12 | Related | /services/blockchain-energy-solutions | Blockchain development for energy companies | Service page |
| 13 | Related | /services/commodity-tokenization | Commodity tokenization | Repeat in related list |
| 14 | Related | /services/asset-tokenization-platform | Asset tokenization platform | Issuance |
| 15 | Related | /services/enterprise-blockchain-solutions | Enterprise blockchain solutions | Consortium networks |
| 16 | Related | /process/enterprise-blockchain-governance | Enterprise blockchain governance | Consortium rules |
| 17 | Related | /industries/blockchain-development-agriculture | Blockchain development for agriculture | Soil carbon sibling |
| 18 | Related | /locations/blockchain-development-houston | Blockchain development in Houston | Local energy hub |
| + | Hero, CTA | /contact | Book a Free Strategy Call / Request an energy market assessment | Conversion |

17 unique contextual destinations plus /contact. 26 external citations to primary or official sources where available (25 return 200; ferc.gov returns 403 to automated clients and was confirmed through the search tool).

## 6. Inbound links to add (not done; other pages are out of scope)

| Source page | Anchor | Placement |
|---|---|---|
| /services/blockchain-development-energy | blockchain development for energy: registries, hourly matching and US rules | Intro or FAQ on P2P regulation |
| /services/blockchain-energy-solutions | energy industry guide | Below the FERC FAQ |
| /services/commodity-tokenization | REC and carbon registry rules for energy companies | REC token section |
| /locations/blockchain-development-houston | blockchain development for energy | Energy section |
| /case-studies/case-study-carbon-credit-tokenization | energy and carbon blockchain guide | Related list |
| /industries | Energy card (already present) | — |

## 7. Schema

**Emitted by the template (local render):** Service, FAQPage (12 Questions), BreadcrumbList ×2 (route-level and component-level; the duplicate is a known template issue reported by the other industry packages), Organization, WebSite, ImageObject.

**Recommended @graph** (only if the template is changed; do not add ratings, prices or reviews):

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://clickmastersblockchaintechnologies.com/industries/blockchain-development-energy#webpage",
      "url": "https://clickmastersblockchaintechnologies.com/industries/blockchain-development-energy",
      "name": "Blockchain Development for Energy | Clickmasters",
      "description": "Blockchain development for energy: REC and carbon credit platforms, hourly certificates and peer-to-peer trading, built around registry, FERC and state rules.",
      "inLanguage": "en-US",
      "isPartOf": { "@id": "https://clickmastersblockchaintechnologies.com/#website" },
      "primaryImageOfPage": "https://clickmastersblockchaintechnologies.com/images/blockchain-development-energy/og-blockchain-development-energy.webp",
      "breadcrumb": { "@id": "https://clickmastersblockchaintechnologies.com/industries/blockchain-development-energy#breadcrumb" },
      "dateModified": "2026-12-03"
    },
    {
      "@type": "Service",
      "name": "Blockchain development for energy",
      "serviceType": "Blockchain software development for renewable energy certificates, carbon credits and energy trading",
      "provider": { "@id": "https://clickmastersblockchaintechnologies.com/#organization" },
      "areaServed": { "@type": "Country", "name": "United States" },
      "audience": { "@type": "BusinessAudience", "audienceType": "Energy generators, utilities, certificate traders, DER aggregators and corporate buyers" }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://clickmastersblockchaintechnologies.com/industries/blockchain-development-energy#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://clickmastersblockchaintechnologies.com/" },
        { "@type": "ListItem", "position": 2, "name": "Industries", "item": "https://clickmastersblockchaintechnologies.com/industries" },
        { "@type": "ListItem", "position": 3, "name": "Energy", "item": "https://clickmastersblockchaintechnologies.com/industries/blockchain-development-energy" }
      ]
    }
  ]
}
```

FAQPage is already emitted; Google shows FAQ rich results mainly for government and health sites, so treat it as structured context, not a guaranteed result. Valid schema does not guarantee enhanced results.

## 8. Pre-publish checks

- [x] Title ≤60 chars, unique; meta 140–160 chars and equal to excerpt
- [x] One H1; no skipped levels; no empty H2
- [x] All internal links 200; no invented URLs
- [x] Images with alt text, width/height set by the layout
- [x] Not-legal-advice line in regulatory section and CTA
- [ ] Company confirms [CONFIRM] items (file 10 §5)
- [ ] Remove duplicate BreadcrumbList (template)
