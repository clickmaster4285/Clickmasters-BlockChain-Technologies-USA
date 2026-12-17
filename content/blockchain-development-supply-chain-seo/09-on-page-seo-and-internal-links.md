# 09 — On-Page SEO, Internal Links and Schema

**Date:** 3 December 2026. Checks run against the live site (before) and the local dev server on port 3000 (after, not deployed).

## 1. Metadata

| Element | Before (live) | After (applied) | Check |
|---|---|---|---|
| `<title>` | Blockchain Development for Supply Chain \| Clickmasters (generated) | Same text, now pinned in `config/title-overrides-2026.ts` (alphabetical, after `-media`) | 54 chars, ≈ 480px at Google's title font (estimate), unique in the override file |
| Meta description | Generic override (150 chars), no regulation | "Blockchain development for supply chain traceability and provenance: shared FSMA 204, DSCSA and UFLPA records across suppliers, plants and brand owners." | 152 chars; equals `excerpt`, `config/description-overrides.ts` and `pages.mjs` meta; no numbers that need sourcing |
| H1 | Blockchain Development for Supply Chain | Blockchain Development for Supply Chain Traceability and Provenance | 67 chars; primary keyword first |
| URL | /industries/blockchain-development-supply-chain | Unchanged | Keyword in slug; preserves links |
| Canonical | Self | Self (verified on local render) | — |
| Robots | index, follow | Unchanged | — |
| OG image | `/assets/supply-chain-industry.svg` (SVG, poorly supported by social platforms) | `/images/blockchain-development-supply-chain/og-blockchain-development-supply-chain.webp` (1200×630) via the content-page route | Verified in local HTML |
| Breadcrumb | "Blockchain Development Supply Chain" (slug-derived) | Content page emits "Supply Chain"; the route still also emits the slug-derived list (see §5) | — |

## 2. Heading tree (as applied)

- H1 Blockchain Development for Supply Chain Traceability and Provenance
  - H2 What Blockchain Development for Supply Chain Covers
  - H2 Where Supply Chain Blockchain Runs Today, and What Shut Down
  - H2 Three Failure Modes in Supply Chain Blockchain Projects (H3 × 3)
  - H2 Use Cases for Manufacturers, Pharma, Food and Consumer Goods (H3 × 9)
  - H2 Reference Architecture: What Goes On-Chain and What Stays Off-Chain
  - H2 Data Standards and System Integration
  - H2 Choosing a Platform: Permissioned, Public Anchoring or No Ledger
  - H2 US Regulatory and Compliance Requirements (H3 × 4)
  - H2 The TRACE Delivery Method
  - H2 Cost and Timeline Ranges
  - H2 When Blockchain Is Not the Right Fit
  - H2 Clickmasters Compared With a Typical Blockchain Vendor
  - H2 Related Services for Supply Chain Teams
  - H2 Frequently Asked Questions (H3 × 12)
  - H2 Discuss Your Supply Chain Traceability Project (CTA)

## 3. Keyword placement and snippet targets

| Target | Where | Format |
|---|---|---|
| Definition snippet ("what is blockchain development for supply chain") | First paragraph after the H1 lead | 60-word "X is Y" sentence |
| "Does FSMA 204 require blockchain" | FAQ 4 + FSMA 204 H3 | Direct "No." answer with dates |
| "Does DSCSA require blockchain" | FAQ 5 | Direct answer + exemption dates |
| "Supply chain blockchain cost" | Cost table + FAQ 1 | Table and list |
| "What happened to TradeLens" | FAQ 10 + deployment table | Dated answer |
| "On-chain vs off-chain supply chain data" | Architecture table | Table |

## 4. Images and alt text

Eight original diagrams (hero, six in-section, OG). Files, sizes and alt text are in `10-images.md`. Every `-1920.webp` was opened and checked visually; two timelines and the platform cards were re-laid out once to remove empty space. No image contains unconfirmed company claims or the method acronym.

## 5. Technical notes

- **Two BreadcrumbList nodes** on the local render: one from the route (slug-derived label "Blockchain Development Supply Chain") and one from the content page ("Supply Chain"). The finance page has the same pattern. Owner should keep one (template change; `app/industries/[slug]/page.tsx` was not edited per instructions).
- The content-page route now emits Service, FAQPage (12 Q&A), BreadcrumbList, Organization, WebSite and ImageObject.
- Core Web Vitals and mobile rendering: **not measured**.

## 6. Internal links (15 unique, all HTTP 200 on the live site, 3 Dec 2026)

| # | Destination | Anchor | Section | Rationale |
|---|---|---|---|---|
| 1 | /industries/blockchain-development-logistics | blockchain development for logistics | Covers H2; FAQ 12 | Routes shipment intent (cannibalization control) |
| 2 | /industries/blockchain-development-agriculture | blockchain development for agriculture | Covers H2 | Routes farm intent |
| 3 | /industries/blockchain-development-retail | blockchain development for retail | Covers H2 | Routes consumer retail intent |
| 4 | /listicles/best-blockchain-use-cases-supply-chain | best blockchain use cases for supply chain | Deployments H2 | Informational companion |
| 5 | /process/blockchain-oracle-integration | blockchain oracle integration process | Failure mode 2; FAQ 9 | Data capture depth |
| 6 | /services/blockchain-development-food-safety | blockchain for food and beverage companies | FSMA use case | Sector depth |
| 7 | /services/blockchain-development-pharmaceutical | blockchain for pharmaceutical manufacturers | DSCSA use case | Sector depth |
| 8 | /case-studies/case-study-supply-chain-blockchain-pharma | illustrative DSCSA traceability scenario | Use cases (end) | Worked example, labelled illustrative |
| 9 | /cost/enterprise-blockchain-cost | enterprise blockchain cost guide | Standards H2; Cost H2; FAQ 1 | Pricing source |
| 10 | /comparison/public-vs-private-blockchain-enterprise | public vs private blockchain comparison for enterprises | Platform H2 | Decision support |
| 11 | /services/hyperledger-fabric-network-setup | Hyperledger Fabric network setup | Platform H2 | Build service |
| 12 | /process/enterprise-blockchain-governance | enterprise blockchain governance process | Method H2 | Governance depth |
| 13 | /process/smart-contract-audit-process | smart contract audit process | Method H2 | Review depth |
| 14 | /services/blockchain-consulting | Blockchain consulting | Related H2 | Pre-build engagement |
| 15 | /resources/enterprise-blockchain-vendor-evaluation | Enterprise blockchain vendor evaluation | Related H2 | Buyer due diligence |
| + | /contact | contact our team; Book a Free Strategy Call | FAQ 12; CTA | Conversion |

Not linked on purpose: `/services/blockchain-development-supply-chain` (duplicate intent, file 05) and `/calculators/supply-chain-blockchain-roi-calculator` (unverified meta claim).

## 7. Inbound links to add (owner action)

| Source page | Anchor | Placement |
|---|---|---|
| /industries/blockchain-development-logistics | multi-party product traceability | Where it mentions FSMA or traceability |
| /industries/blockchain-development-agriculture | supply chain traceability beyond the farm | Traceability section |
| /industries/blockchain-development-retail | manufacturer-side serialization and provenance | Authenticity section |
| /services/blockchain-development-food-safety | blockchain development for supply chain | Intro |
| /services/blockchain-development-pharmaceutical | DSCSA traceability across trading partners | DSCSA mention |
| /listicles/best-blockchain-use-cases-supply-chain | supply chain blockchain development | Conclusion |
| /cost/enterprise-blockchain-cost | supply chain traceability projects | "Supply chain traceability" row |

## 8. Schema recommendation

The content-page route already emits Service + FAQPage + BreadcrumbList. If the legacy industry template is ever served again instead, add this @graph (no ratings, prices or reviews, which would be unsupported):

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://clickmastersblockchaintechnologies.com/industries/blockchain-development-supply-chain#webpage",
      "url": "https://clickmastersblockchaintechnologies.com/industries/blockchain-development-supply-chain",
      "name": "Blockchain Development for Supply Chain | Clickmasters",
      "description": "Blockchain development for supply chain traceability and provenance: shared FSMA 204, DSCSA and UFLPA records across suppliers, plants and brand owners.",
      "inLanguage": "en-US",
      "dateModified": "2026-12-03",
      "breadcrumb": { "@id": "https://clickmastersblockchaintechnologies.com/industries/blockchain-development-supply-chain#breadcrumb" }
    },
    {
      "@type": "Service",
      "@id": "https://clickmastersblockchaintechnologies.com/industries/blockchain-development-supply-chain#service",
      "name": "Blockchain Development for Supply Chain",
      "serviceType": "Supply chain traceability and provenance blockchain development",
      "provider": { "@type": "Organization", "name": "ClickMasters Blockchain Technologies", "url": "https://clickmastersblockchaintechnologies.com/" },
      "areaServed": { "@type": "Country", "name": "United States" },
      "audience": { "@type": "BusinessAudience", "audienceType": "Manufacturers, pharmaceutical companies, food companies and consumer goods brands" }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://clickmastersblockchaintechnologies.com/industries/blockchain-development-supply-chain#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://clickmastersblockchaintechnologies.com/" },
        { "@type": "ListItem", "position": 2, "name": "Industries", "item": "https://clickmastersblockchaintechnologies.com/industries" },
        { "@type": "ListItem", "position": 3, "name": "Supply Chain", "item": "https://clickmastersblockchaintechnologies.com/industries/blockchain-development-supply-chain" }
      ]
    }
  ]
}
```

FAQPage is valid markup, but Google has shown FAQ rich results mainly for government and health sites since 2023, so expect no FAQ rich result; the markup still helps machine reading. Valid structured data does not guarantee any enhanced result.

## 9. Pre-publish checklist

- [x] Title ≤60, ends " | Clickmasters", unique
- [x] Meta 140–160, equals excerpt and override
- [x] H1 ≤70 with primary keyword
- [x] Definition in first 150 words
- [x] 12 FAQs, standalone answers
- [x] 15 internal links, all 200
- [x] Forbidden-word grep: 0 hits
- [x] Not-legal-advice note in regulation H2 and CTA footer
- [ ] Company confirms [CONFIRM] items (file 10 §5)
- [ ] Owner resolves duplicate breadcrumb and service-page overlap
