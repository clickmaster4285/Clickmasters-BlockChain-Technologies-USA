# 09 — On-Page SEO and Internal Links

## Metadata (applied)

| Field | Value | Where |
|---|---|---|
| Title | ESOP Tokenization: On-Chain Options, Vesting \| Clickmasters | `config/title-overrides-2026.ts` (existing override replaced), `pages.mjs` meta.title |
| Description | ESOP tokenization for US companies: on-chain stock ledgers, option and RSU records, vesting and token grants, built around Rule 701, 409A and 83(b). | `config/description-overrides.ts` (new), `pages.mjs` |
| H1 | Employee Stock Option Tokenization: On-Chain Equity Records, Vesting and Token Grants | `pages.mjs` h1 and file 11 |
| Canonical | /services/employee-stock-option-tokenization-esop | Route default |
| OG image | og-employee-stock-option-tokenization-esop.webp (1200×630) | `pages.mjs` og |

## Heading tree (rendered, checked on the local dev server, 9 Dec 2026)

- H1 Employee Stock Option Tokenization: On-Chain Equity Records, Vesting and Token Grants
  - H2 What ESOP Tokenization Means, and Which ESOP
  - H2 US Rules That Shape Tokenized Employee Equity
  - H2 What Goes On-Chain and What Stays Off-Chain (image; hero CTA anchor `#what-goes-on-chain-and-what-stays-off-chain`)
  - H2 Vesting, Cliffs and Exercise Flows (image)
  - H2 Token Grants for Crypto-Native Teams (image)
    - H3 A token grant contract that can end a grant cleanly (compiled sketch)
  - H2 Transfer Restrictions and Secondary Sales
  - H2 Mistakes We Correct
  - H2 Who Does What
  - H2 How We Build It
  - H2 Cost
  - H2 FAQ (10 H3 questions)
  - H2 Plan Your Equity Records
  - Template: "Discuss your project", "At a glance", "Related services and guides" (from the Related section)

## Internal links (all live, checked by seo-validate)

| Anchor | Destination | Section |
|---|---|---|
| blockchain for HR | /industries/blockchain-development-hr | Key points, Related |
| crypto exchange KYC and AML | /services/crypto-exchange-kyc-aml | Transfer restrictions |
| token vesting attack vectors | /services/defi-vesting-attack-vectors | Code sketch, Related |
| blockchain technical due diligence | /tools/blockchain-technical-due-diligence | How We Build It |
| smart contract audit process | /process/smart-contract-audit-process | How We Build It |
| blockchain maintenance and support | /services/blockchain-post-launch-support | How We Build It |
| asset tokenization cost guide | /cost/asset-tokenization-cost | Cost, Related |
| Asset tokenization platform | /services/asset-tokenization-platform | Related |
| Asset tokenization legal structure | /process/asset-tokenization-legal-structure | Related |
| How to launch a token | /howto/how-to-launch-a-token | Related |
| Blockchain development for startups | /services/blockchain-development-startups | Related |
| Book a Free Strategy Call | /contact | Hero, closing |

Legacy links dropped: `/token-vesting-lockup-contracts/` (dead), `/asset-tokenization-platform/` and `/industries/blockchain-development-hr/` (old-style paths, replaced by the live URLs above).

## Inbound links (recommended, not applied)

| From | Suggested anchor | Note |
|---|---|---|
| /services/asset-tokenization-platform | "ESOP tokenization" | Already present |
| /services/blockchain-development-startups ("Tax on tokens and equity") | "employee equity and token grants" | Owner approval |
| /howto/how-to-launch-a-token (team vesting) | "employee token grants" | Owner approval |

## Schema

Rendered by the content-page template: one FAQPage (10 questions), one BreadcrumbList (Home › Services › ESOP Tokenization). No Service schema with ratings or offers.

## External links

Primary sources only: delcode.delaware.gov, sec.gov (staff statement, release 33-11412, transfer agents), ecfr.gov (Rule 701, Rule 144, Form S-8, 409A regulations), law.cornell.edu (IRC 83, 422), irs.gov (virtual currency FAQs, digital assets).
