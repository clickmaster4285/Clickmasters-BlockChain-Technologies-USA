# 09 — On-Page SEO, Internal Links and Schema

## 1. Metadata

| Field | Value | Notes |
|---|---|---|
| SEO title | Blockchain Development for PropTech \| Clickmasters | 50 chars; now pinned in `config/title-overrides-2026.ts` |
| Meta description | Blockchain development for proptech: lease and rent records within state law, tenant-consented rental history, property and building energy data. | 145 chars; replaces the 156-char override; equals the excerpt |
| H1 | Blockchain Development for PropTech: Leases, Tenants, Building Data | 67 chars |
| URL | /industries/blockchain-development-proptech | Unchanged |
| OG image | /images/blockchain-development-proptech/og-blockchain-development-proptech.webp | 1200×630 WebP |
| Breadcrumb | Home › Industries › PropTech | |

## 2. Heading tree (published)

H1 · At a glance · H2 Covers · H2 Problems · H2 Programs · H2 Failure modes (3 H3s) · H2 Use cases (8 H3s: leases; rent; deposits; rental history; property data; building performance; maintenance; access and devices) · H2 Lease flow · H2 Architecture (2 H3s) · H2 Standards · H2 Platform · H2 US rules (7 H3s: landlord-tenant; payments; FCRA; fair housing; building performance and climate disclosure; mortgage data; device security) · H2 LEASE method · H2 Costs · H2 Fit · H2 Comparison · H2 Related · H2 FAQs (12) · H2 CTA

## 3. Snippet and answer-engine targets

| Query | Target block |
|---|---|
| what is blockchain development for proptech | At-a-glance definition |
| can smart contracts replace lease agreements | FAQ 4 |
| automate late fees and security deposits | FAQ 5 |
| blockchain tenant screening | FAQ 6 |
| pay rent in stablecoins | FAQ 7 |
| Local Law 97 blockchain | FAQ 8 |
| proptech vs real estate blockchain | FAQ 12 |

## 4. Image alt text

See `10-images.md`; eight images with descriptive alt text.

## 5. Internal links (all verified HTTP 200 on the live site on 3 Dec 2026 and present in the sitemap list)

| # | Destination | Anchor | Section |
|---|---|---|---|
| 1 | /industries/blockchain-development-real-estate | blockchain development for real estate; real estate page | Covers; status table; related |
| 2 | /industries/blockchain-development-energy | blockchain development for energy | Covers; related |
| 3 | /industries/blockchain-development-hr | blockchain development for HR | Related |
| 4 | /process/blockchain-oracle-integration | blockchain oracle integration | Standards |
| 5 | /services/hyperledger-fabric-network-setup | Hyperledger Fabric network setup | Platform |
| 6 | /comparison/public-vs-private-blockchain-enterprise | public versus private blockchains for enterprise | Platform |
| 7 | /news/us-stablecoin-legislation | summary of US stablecoin legislation | Regulation |
| 8 | /cost/enterprise-blockchain-cost | enterprise blockchain cost guide | Cost |
| 9 | /cost/smart-contract-development-cost | smart contract development cost guide | Cost |
| 10 | /services/smart-contract-development | Smart contract development | Related |
| 11 | /process/blockchain-architecture-design | Blockchain architecture design | Related |
| 12 | /services/blockchain-development-real-estate | Real estate blockchain services | Related |
| 13 | /industries | All industries we serve | Related |
| 14 | /contact | Book a Free Strategy Call; Request a proptech project assessment | Hero, CTA |

## 6. Inbound links to add (not edited in this task)

| Source page | Anchor |
|---|---|
| /industries/blockchain-development-real-estate | leases, rent, tenant history and building data (link exists; check anchor) |
| /industries/blockchain-development-energy | building energy benchmarking and performance standards |
| /services/blockchain-development-real-estate | property operations and leasing |
| /listicles/best-blockchain-use-cases-real-estate | blockchain development for proptech |

## 7. Schema

Emitted (local check, port 3000): Organization, WebSite, Service, BreadcrumbList ×2, FAQPage (12), ImageObject. Keep Service + BreadcrumbList + FAQPage; remove the duplicate BreadcrumbList (template). `audienceType`: "Rental operators, property managers, proptech platforms, building owners, lenders, appraisers and insurers"; breadcrumb name "PropTech".

## 8. Pre-publish checks

- [x] Title ≤60; description 145 = excerpt; H1 ≤70 with keyword
- [x] Definition first; "since 2022" and "1,000+ projects" once each ([CONFIRM])
- [x] LEASE method; comparison (8 rows); costs; fit list; 12 FAQs; CTA and NDA line
- [x] 13 internal destinations + /contact, all 200 and in the sitemap
- [x] No forbidden words
- [ ] Anonymized case study with KPIs — not added (no verified proptech project)
- [ ] Inbound links (§6) — pending
