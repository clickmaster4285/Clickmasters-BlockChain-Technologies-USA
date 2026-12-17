# 09 — On-Page SEO and Internal Links

## Metadata (applied)

| Field | Value | Where |
|---|---|---|
| Title | Stablecoin Mechanisms: Peg Design and Risks \| Clickmasters (58 chars) | `config/title-overrides-2026.ts`, `pages.mjs` meta.title |
| Description | Stablecoin mechanisms for builders: reserve-backed, CDP, delta-neutral and algorithmic designs, how each holds its peg, how each has failed, and US rules. (154 chars) | `config/description-overrides.ts`, `pages.mjs` |
| H1 | Stablecoin Mechanisms: How Each Design Holds Its Peg, and How We Build One | `pages.mjs` h1 and file 11 |
| Canonical | /services/defi-stablecoin-mechanisms | Route default |
| OG image | og-defi-stablecoin-mechanisms.webp (1200×630) | `pages.mjs` og |

## Heading tree

- H1 Stablecoin Mechanisms: How Each Design Holds Its Peg, and How We Build One
  - H2 How a Stablecoin Holds Its Peg (image)
  - H2 The Five Stablecoin Designs Compared (image; hero CTA anchor `#the-five-stablecoin-designs-compared`)
  - H2 Reserve-Backed Payment Stablecoins
  - H2 Overcollateralized CDP Stablecoins
    - H3 A worked mint · H3 What goes wrong · H3 The mint check (compiled sketch)
  - H2 Delta-Neutral Synthetic Dollars
  - H2 Algorithmic Stablecoins: What Terra Taught
  - H2 How Stablecoins Have Lost Their Peg (image)
  - H2 US Rules for Stablecoins in December 2026
  - H2 Build, Integrate or Issue: Which Work You Need
  - H2 Mistakes We Correct · Who Does What · How We Build It · Cost
  - H2 FAQ (10 H3 questions)
  - H2 Plan Your Stablecoin Design (closing CTA)
  - Template: Related services and guides (from the Related section)

## Internal links (outbound, all live; `seo-validate --static` passes)

| Anchor | Destination | Section |
|---|---|---|
| crypto payment gateway development | /services/crypto-payment-gateway-development | Reserve-backed, routing table, Related |
| blockchain oracle integration | /process/blockchain-oracle-integration | Mint check, Related |
| GENIUS Act explainer | /news/us-stablecoin-legislation | Rules, Related |
| blockchain consulting for banks | /services/blockchain-consulting-banks | Rules |
| DeFi development | /services/defi-development-company | Routing table, Related |
| blockchain technical due diligence | /tools/blockchain-technical-due-diligence | How We Build It |
| smart contract audit process | /process/smart-contract-audit-process | How We Build It |
| blockchain maintenance and support | /services/blockchain-post-launch-support | How We Build It |
| DeFi development cost guide | /cost/defi-development-cost | Cost |
| Web3 and digital asset development | /services/web3-digital-assets | Related |
| Smart contract upgrade patterns | /services/smart-contract-upgrade-patterns | Related |
| CBDC vs stablecoin | /comparison/cbdc-vs-stablecoin | Related |
| Book a Free Strategy Call | /contact | Hero, closing |

Not linked: `/case-studies/case-study-stablecoin-payroll-protocol` and `/case-studies/case-study-defi-lending-protocol` (headline results not labelled illustrative; file 10 §6).

## Inbound

Existing: `/services/defi-development-company` (2), `/services/web3-digital-assets`, `/solution`. Suggested (not applied): crypto payment gateway page and the GENIUS Act news page (file 05 §4).

## Schema

FAQPage (10 questions) and BreadcrumbList from the content-page template; OG image per page.
