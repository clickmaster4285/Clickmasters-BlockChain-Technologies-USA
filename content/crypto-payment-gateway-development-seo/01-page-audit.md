# 01 — Page Audit

**Audited:** 8 December 2026, local dev server (http://192.168.88.38:3000/service/crypto-payment-gateway-development), before registration.

## Before

| Item | State |
|---|---|
| Source | Legacy `slug: "crypto-payment-gateway-development"` entry in `data/services.ts` (id 12, line ~1762), rendered by the generic service template. Two further unrendered legacy records with the same slug sit at lines ~9714 and ~11827 (old `/crypto-payment-gateway-development/` URL), plus drafts in `data/md-services.js` and `data/schemas.js` |
| Title | "Crypto Payment Gateway \| Clickmasters" (37 chars; no "development", no override) |
| Meta description | Legacy excerpt: "We build crypto payment gateways that accept Bitcoin, Ethereum, USDC, and USDT — with auto-conversion to USD and accounting integration." (137 chars) |
| H1 | "Crypto Payment Gateway — Accept Bitcoin, Ethereum, and USDC Payments" (does not contain the slug keyword "development") |
| Body (rendered) | "Overview" paragraph cut off mid-sentence ("...webhook..."), a placeholder heading **"Capability 2"**, a plugin paragraph, four credibility tags repeated three times, template blocks "Technical deliverables", "Integrations: The Graph, Alchemy/Infura, OpenZeppelin Defender…", "Timeline: Discovery 1-2 weeks / Build 3-8 weeks / Launch 1-2 weeks", "Quick estimate: Small module 2–4 weeks · Medium 6–10 weeks · Large 10+ weeks", two FAQs, related cards. About 350 words of page-specific text |
| Body (source, not rendered) | Featured answer with prices ($15,000–$40,000 / $40,000–$80,000), two option lists; none of the lists rendered |
| Dated | "2025-06-23", byline "ClickMasters Team", "6 min read" |
| Images | OG falls back to site-wide `/media/hero.webp`; card image `/assets/payment-gateway.webp` |
| Sources | None |
| Schema | Service and BreadcrumbList only; no FAQPage although two FAQs render |
| Related cards | Blockchain Development for FinTech, **Logistics**, **Atlanta location**, Retail, **HR** (three off-topic); guides: Ethereum vs Bitcoin, USDC payroll case study, crypto payment gateway FAQ, best gateways listicle, two how-tos |
| Inbound links | Footer "Crypto Payment Gateway" (site-wide), `/solution` ("Crypto payment gateways"), `lib/related-links.ts` core service; content-page JSON of blockchain-development-finance, -fintech, -retail, -services, blockchain-for-small-business, blockchain-solutions, case-study-cross-border-payment-blockchain, crypto-exchange-development, crypto-wallet-development, web3-digital-assets (pillar); `data/industries.js` |
| Nav | No nav item. "FinTech Companies" and "Small Businesses" (Who We Serve) point to industry pages that link here |

## Errors in the legacy copy

| Legacy claim | Problem | Correct position (file 06) |
|---|---|---|
| FAQ: "With auto-conversion: zero [volatility risk] … your exchange's spread (typically 0.1–0.3%)" | Not zero: exposure remains between quote and conversion; spread figure unsourced; who converts (a licensed exchange or partner) unstated | Price in dollars, stablecoins first, rate lock for BTC/ETH, conversion through a licensed partner |
| FAQ: FinCEN — merchant "generally not classified as an MSB" | Correct for a merchant, but silent on the question a gateway builder actually faces: a processor paying other merchants is generally a money transmitter (FinCEN 2019 guidance; FIN-2014-R012) | "Buy, Integrate or Build" table and FinCEN H3 with the 2019 quote and the exemption's conditions |
| "FinCEN regulatory assessment included" (source) / "regulatory classification assessment as part of every engagement" (FAQ) | Presents legal analysis as an engineering deliverable; we are not a law firm | Counsel decides; Cooley LLP partner introduction offered |
| Plugin option "BitPay, Coinbase Commerce, or NOWPayments … Fee: 1–2%" | Self-managed Coinbase Commerce ended 31 Mar 2026 (moved to Coinbase Business); Shopify has native USDC since June 2025; fee figures undated | Processor row names Stripe, Shopify, BitPay, Coinbase Business; fees left to the processors and the listicle |
| Prices "$15,000–$40,000, 5–8 weeks" and "$40,000–$80,000, 8–14 weeks" vs template "Build 3-8 weeks" and "Quick estimate 2–4 weeks" | Four different time/price sets on one page; partly inconsistent with the cost guides | Only the published cost-guide rows, attributed and labelled indicative |
| "OpenZeppelin Defender" in integrations | Hosted Defender retired 1 July 2026 | Not mentioned; self-hosted monitoring |
| "Per-order unique payment addresses" as the only model | Omits sweep gas cost, key exposure, and the contract-checkout alternative; omits that exchange withdrawals cannot call contracts | Deposit address vs checkout contract table plus contract sketch |
| "Blockchain transaction monitoring with configurable confirmation requirements" | No chain-specific guidance; 2025–2026 finality changes (Polygon 5 s, Solana Alpenglow, Base Denim) missing | Confirmation table per chain, dated December 2026 |
| "Refund workflow (crypto refunds as outbound payments)" | Correct but no address confirmation, screening or approval | Exceptions table and refund rules |
| "Accounting integration (QuickBooks, Xero, NetSuite)" | Capability claim with no evidence on the site | Generic "exports for your accounting system"; named systems listed for owner confirmation |
| Unrendered record (~9714): "$14 trillion in 2023 — Chainalysis", "420 million people", chargebacks "$2.40 for every $1.00", card fees "1.5–3.5%", "under 0.5% including FX" | Undated or unsourced; the 0.5% all-in figure contradicts the fintech package fact-check (ramps and FX extra) | Not used |
| Unrendered record (~11827): "MATIC" as a token, "auto-conversion via DEX aggregator", "0.1–0.5% vs 1–2%" | MATIC migrated to POL in September 2024; converting customer funds via a DEX for merchants is exchange activity with licensing implications | Not used |
| No mention of GENIUS Act, 1099-DA, OFAC, state licensing, PCI scope, agent payments | These shape what a 2026 gateway must record and check | "What Changed" table and "US Rules That Shape the Build" |
| Title and H1 without "development" | The slug and commercial query are "crypto payment gateway development" | Title, H1 and meta lead with it |

## Decision

Replace the legacy entry with a content page at the same URL (no redirect). `data/services.ts` untouched; the content-page registry takes precedence in `app/service/[...slug]`.
