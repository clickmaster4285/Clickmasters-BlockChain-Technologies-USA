# 09 — On-Page SEO and Internal Links

## Metadata (applied)

| Field | Value | Where |
|---|---|---|
| Title | Blockchain Grant Management for Nonprofits \| Clickmasters | `config/title-overrides-2026.ts`, `pages.mjs` meta.title |
| Description | Blockchain grant management for foundations and nonprofits: tranche releases against evidence, restricted fund tracking, funder reports and an audit trail. | `config/description-overrides.ts`, `pages.mjs` |
| H1 | Blockchain for Nonprofit Grant Management: Tranches, Restricted Funds and Audit Trails | `pages.mjs` h1 and file 11 |
| Canonical | /services/blockchain-nonprofit-grant-management | Route default |
| OG image | og-blockchain-nonprofit-grant-management.webp (1200×630) | `pages.mjs` og |

## Heading tree (rendered, checked on a local dev server, 9 Dec 2026)

- H1 Blockchain for Nonprofit Grant Management: Tranches, Restricted Funds and Audit Trails
  - H2 What Has Been Tried in Grant Tracking (hero CTA anchor `#what-has-been-tried-in-grant-tracking`)
  - H2 The Rules a Grant System Has to Support
  - H2 What We Build for Grantmakers and Grantees
  - H2 Tranches Released Against Evidence (image)
    - H3 A tranche contract with two signers (compiled sketch)
  - H2 Restricted Funds From Award to Release (image)
  - H2 Reporting to Funders and the Audit Trail (image)
  - H2 International Grants and Sanctions Screening
  - H2 Choosing a Ledger: Shared, Permissioned or Public
  - H2 Mistakes We Correct
  - H2 Who Does What
  - H2 How We Build It
  - H2 Cost
  - H2 FAQ (10 H3 questions)
  - H2 Plan Your Grant System
  - Template: "Discuss your project", "At a glance", "Related services and guides" (from the Related section)

## Internal links (outbound)

| Anchor | Destination | Section |
|---|---|---|
| blockchain for nonprofit donor engagement | /services/blockchain-nonprofit-donor-engagement | Key points, Related |
| blockchain grant funding guide | /resources/blockchain-grant-funding | Key points, Related |
| wallet key management | /process/crypto-wallet-key-management | H3 sketch notes, Related |
| enterprise blockchain governance | /services/enterprise-blockchain-governance | Ledger choice, Related |
| blockchain technical due diligence | /tools/blockchain-technical-due-diligence | How We Build It |
| smart contracts / Smart contract development | /services/smart-contract-development | How We Build It, Related |
| integrating blockchain with an existing business | /howto/how-to-integrate-blockchain-existing-business | How We Build It |
| smart contract audit process | /process/smart-contract-audit-process | How We Build It |
| blockchain maintenance and support | /services/blockchain-post-launch-support | How We Build It |
| Enterprise blockchain cost guide | /cost/enterprise-blockchain-cost | Cost |
| Smart contract development cost guide | /cost/smart-contract-development-cost | Cost |
| Blockchain for nonprofits | /comparison/blockchain-nonprofit-solutions | Related |
| Blockchain for government | /industries/blockchain-development-government | Related |
| Book a Free Strategy Call | /contact | Hero, closing |

All destinations exist (`seo-validate --static`: 769 passed, 0 failed; each slug confirmed in `data/services.ts`, `data/process.js`, `data/howtos.js`, `data/costs.ts`, `data/tools.js`, `data/resources.js`, `data/comparisons.js` or `paths.json`). The three dead legacy links are gone.

## External links (primary sources)

eCFR: 2 CFR Part 200 and sections 200.305, 200.332, 200.334, 200.344, 200.414, 200.501; 26 CFR 53.4945-5. FASB: ASU 2016-14 and ASU 2018-08 PDFs. IRS: Schedule I instructions. OFAC: Risk Matrix for the Charitable Sector, FAQ 562. Programs: Treasury Fiscal Service FIT blog, World Bank FundsChain, WFP USA, UNICEF (two pages).

## Inbound links (recommended, not applied)

| From | Anchor | Note |
|---|---|---|
| `/comparison/blockchain-nonprofit-solutions` | blockchain grant management | Its description mentions "grant disbursement"; owner approval |
| `/services/blockchain-nonprofit-donor-engagement` | grant management | Add when its package is written |
| `/industries/blockchain-development-government` | grant tracking | Only if it mentions federal grants |

## Schema

Rendered: Service, FAQPage (10 Questions), one BreadcrumbList (Home › Services › Blockchain Grant Management), Organization/WebSite from the layout, ImageObject for hero and OG.
