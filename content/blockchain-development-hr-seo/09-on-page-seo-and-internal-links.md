# 09 — On-Page SEO, Internal Links and Schema

## 1. Metadata

| Field | Value | Notes |
|---|---|---|
| SEO title | Blockchain Development for HR and Workforce \| Clickmasters | 58 chars; now pinned in `config/title-overrides-2026.ts` |
| Meta description | Blockchain development for HR: verifiable work history and credentials, candidate identity checks, stablecoin contractor payouts and portable records. | 150 chars; replaces the 152-char override; equals the excerpt |
| H1 | Blockchain Development for HR: Verification, Payroll, Work Records | 66 chars |
| URL | /industries/blockchain-development-hr | Unchanged |
| OG image | /images/blockchain-development-hr/og-blockchain-development-hr.webp | 1200×630 WebP |
| Breadcrumb | Home › Industries › HR and Workforce | |

## 2. Heading tree (published)

H1 · At a glance · H2 Covers · H2 Problems · H2 Programs · H2 Failure modes (3 H3s) · H2 Use cases (7 H3s: employment history; education and licences; candidate identity; contractor payouts; employee payroll; portable records; onboarding records) · H2 Verified hire flow · H2 Architecture (2 H3s) · H2 Standards · H2 Platform · H2 US rules (6 H3s: FCRA; anti-discrimination; I-9; classification; wages and tax; stablecoins and sanctions) · H2 HIRED method · H2 Costs · H2 Fit · H2 Comparison · H2 Related · H2 FAQs (12) · H2 CTA

## 3. Snippet and answer-engine targets

| Query | Target block |
|---|---|
| what is blockchain development for HR / blockchain for HR | At-a-glance definition |
| can blockchain stop resume fraud | FAQ 5 |
| is USDC payroll legal | FAQ 6 |
| stablecoin contractor payouts tax | FAQ 7 |
| blockchain background check FCRA | FAQ 8 |
| deepfake candidates | FAQ 9 |
| HR blockchain cost | Cost table; FAQ 1 |

## 4. Image alt text

See `10-images.md`; eight images with descriptive alt text.

## 5. Internal links (all verified HTTP 200 on the live site on 3 Dec 2026 and present in the sitemap list)

| # | Destination | Anchor | Section |
|---|---|---|---|
| 1 | /industries/blockchain-development-education | blockchain development for education; education page | Covers; use case; related |
| 2 | /industries/blockchain-development-fintech | blockchain development for fintech | Covers; related |
| 3 | /comparison/blockchain-customer-identity-management | blockchain customer identity management | Covers; related |
| 4 | /case-studies/case-study-stablecoin-payroll-protocol | illustrative stablecoin payroll case study | Contractor payouts H3 (labelled) |
| 5 | /process/crypto-wallet-key-management | crypto wallet key management | Standards |
| 6 | /comparison/public-vs-private-blockchain-enterprise | public versus private blockchains for enterprise | Platform |
| 7 | /news/us-stablecoin-legislation | summary of US stablecoin legislation | Regulation |
| 8 | /cost/enterprise-blockchain-cost | enterprise blockchain cost guide | Cost |
| 9 | /cost/smart-contract-development-cost | smart contract development cost guide | Cost |
| 10 | /services/smart-contract-development | Smart contract development | Related |
| 11 | /services/crypto-wallet-development | Crypto wallet development | Related |
| 12 | /case-studies/case-study-cross-border-payment-blockchain | Illustrative cross-border payment case study | Related (labelled) |
| 13 | /services/blockchain-development-hr | HR blockchain services overview | Related |
| 14 | /industries | All industries we serve | Related |
| 15 | /contact | Book a Free Strategy Call; Request an HR project assessment | Hero, CTA |

## 6. Inbound links to add (not edited in this task)

| Source page | Anchor |
|---|---|
| /services/blockchain-development-hr | blockchain development for HR (or 301) — and remove "31% of applicants" |
| /case-studies/case-study-stablecoin-payroll-protocol | blockchain development for HR and workforce payouts |
| /case-studies/case-study-cross-border-payment-blockchain | stablecoin contractor payouts |
| /industries/blockchain-development-education | employer verification and screening (link exists; check anchor) |
| /industries/blockchain-development-fintech | contractor payouts (when upgraded) |

## 7. Schema

Emitted (local check, port 3000): Organization, WebSite, Service, BreadcrumbList ×2, FAQPage (12), ImageObject. Keep Service + BreadcrumbList + FAQPage; remove the duplicate BreadcrumbList (template). `audienceType`: "Employers, staffing firms, background screening companies, HR and payroll platforms, employer-of-record providers"; breadcrumb name "HR and Workforce".

## 8. Pre-publish checks

- [x] Title ≤60; description 150 = excerpt; H1 ≤70 with keyword
- [x] Definition first; "since 2022" and "1,000+ projects" once each ([CONFIRM])
- [x] HIRED method; comparison (8 rows); costs; fit list; 12 FAQs; CTA and NDA line
- [x] 14 internal destinations + /contact, all 200 and in the sitemap
- [x] No forbidden words
- [ ] Anonymized case study with KPIs — not added; the live page's scenario is now labelled illustrative and its inconsistent figures removed
- [ ] Inbound links (§6) — pending
