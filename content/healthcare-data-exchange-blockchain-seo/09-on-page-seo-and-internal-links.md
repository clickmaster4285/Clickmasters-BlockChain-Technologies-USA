# 09 — On-Page SEO and Internal Links

## 1. Metadata

| Element | Value | Length |
|---|---|---|
| SEO title | Healthcare Data Exchange Blockchain Systems \| Clickmasters | 58 chars, 554px (limit 60 / 561px, `scripts/check-titles.cjs` method) |
| Meta description | Healthcare data exchange blockchain systems beside FHIR and TEFCA: consent registries, record locators and access audit trails, with PHI kept off-chain. | 151 |
| H1 | Healthcare Data Exchange Blockchain: Consent, Record Locators and Audit Trails | 77 |
| URL | /service/healthcare-data-exchange-blockchain (unchanged) | — |
| Breadcrumb | Home › Services › Healthcare Data Exchange Blockchain | — |
| Kicker / navLabel | Healthcare / Healthcare Data Exchange Blockchain | — |
| OG image | /images/healthcare-data-exchange-blockchain/og-healthcare-data-exchange-blockchain.webp | 1200×630 |
| Body | ~4,700 words incl. tables and one Solidity sketch + ~710 FAQ words; 10 FAQs; hero + 3 in-body images | — |

## 2. Heading tree

H1 → What a Ledger Adds to Health Data Exchange, and What It Does Not · Where the Ledger Sits Beside TEFCA, FHIR APIs and CMS Payer APIs (H3: TEFCA · FHIR APIs and the data standards · CMS payer APIs and the CMS Interoperability Framework) · Three Patterns: Consent Registry, Record Locator and Audit Anchoring (H3: Consent registry · Record locator · Audit anchoring · A consent registry contract, written to fail safely) · What Never Goes On-Chain · What Changed in 2025 and 2026 · US Rules That Shape the Design (H3: HIPAA · Information blocking · Substance use disorder records and state laws) · What Healthcare Blockchain Deployments Show · When a Ledger Is the Wrong Tool · Designing a Health Data Exchange Ledger: The Decisions · How We Build It · Related · FAQ (H3 × 10) · Plan Your Health Data Exchange Ledger.

"Blockchain development for healthcare", "clinical trial", "DSCSA", "pharmaceutical", "Hyperledger Fabric network setup" and "cost" do not appear in any heading.

## 3. Snippet targets

- Definition: first sentence ("A healthcare data exchange blockchain is a shared, permissioned ledger that sits beside the networks that already move health records…").
- Table: seven exchange jobs × what a ledger adds (answers "blockchain for health information exchange").
- Table: never on the ledger (answers "can PHI be stored on blockchain").
- Table: 18 dated 2025–2026 changes.
- Numbered list: ten design decisions; code sketch for "blockchain consent registry".
- FAQ answers on TEFCA, PHI, HIPAA, BAAs, FHIR consent, information blocking, deletion, platform, production use.

## 4. Map position

Depth page under the healthcare industry pillar. Nav "Healthcare" (Industries) points to `/industries/blockchain-development-healthcare`, which links here with the exact anchor. No nav item, no pillar card (file 05 §4).

## 5. Internal links (19 unique body paths + /contact; all 200 on 8 Dec 2026; 57 unique internal hrefs incl. site chrome and 17 image URLs, all 200)

/contact (×2); /industries/blockchain-development-healthcare; /industries/blockchain-development-supply-chain; /service/enterprise-blockchain-solutions; /service/hyperledger-fabric-network-setup; /service/blockchain-consulting; /service/blockchain-post-launch-support; /comparison/hyperledger-fabric-vs-ethereum; /comparison/on-chain-vs-off-chain-storage; /case-studies/case-study-clinical-trial-blockchain; /process/enterprise-blockchain-governance; /process/crypto-wallet-key-management; /process/smart-contract-audit-process; /tools/blockchain-technical-due-diligence; /resources/enterprise-blockchain-vendor-evaluation; /cost/enterprise-blockchain-cost; /partners/partners-trail-of-bits; /partners/partners-certora; /partners/partners-blockchain-legal-counsel; /partners/partners-aws-blockchain.

Not linked on purpose: `/service/blockchain-development-healthcare` (recommended 301), `/service/healthcare-token-burn-mechanisms` (recommended 301).

**Inbound (existing):** `/industries/blockchain-development-healthcare` ("healthcare data exchange blockchain"), `/service/enterprise-blockchain-solutions` ("healthcare data exchange on blockchain"), related cards on legacy healthcare/pharma pages and the clinical trial case study, `/service` listing (legacy title and excerpt).

**Recommended inbound changes (not actioned):** add a link from the industry page's "Cross-organization access audit trails" H3 (anchor "healthcare audit trail on blockchain"); update the `/service` listing card's title/excerpt (currently the legacy "TEFCA and Blockchain Patient Record Sharing" text from `data/services.ts`).

**External (24 unique, 25 links):** healthit.gov ×3, hhs.gov ×2, cms.gov ×2, govinfo.gov ×2, public-inspection.federalregister.gov, law.cornell.edu ×3, hl7.org, fda.gov, ftc.gov, app.leg.wa.gov, hyperledger-fabric.readthedocs.io, lfdecentralizedtrust.org, pmc.ncbi.nlm.nih.gov, hklaw.com, managedhealthcareexecutive.com, nabp.pharmacy, prnewswire.com.

## 6. Schema (rendered by the content-page template)

FAQPage (10 Q&As), Service, BreadcrumbList, plus site-wide Organization/WebSite.
