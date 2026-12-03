# 06 — Fact-Check and Evidence

**Checked:** 3 December 2026. Status key: **Verified** (primary or official source read), **Verified (secondary)** (reputable press or law-firm source; primary not reachable), **Company-reported** (figure published by the organization itself), **Unverified**, **Wrong**.
Access notes: oecd.org, theblock.co, nxp.com, axios.com and congress.gov return 403 to curl and ftc.gov returns 404 to curl; these were read with a fetch tool or search summaries. gia.edu timed out to curl and was read with a fetch tool.

## 1. Claims on the live page

| # | Exact claim | Evidence | Status | Action |
|---|---|---|---|---|
| L1 | "We have built retail technology on blockchain since 2014" | No retail client or project on the site | Unverified | Generalised; [CONFIRM] |
| L2 | "1,000+ blockchain projects" | Style guide positioning only | Unverified | Kept once; [CONFIRM] |
| L3 | "US retail loses $80 billion annually to organized retail crime and counterfeiting" | No source found. NRF stopped its annual shrink report in 2024; its 2026 study reports survey percentages, not dollar totals | Unverified | Removed |
| L4 | "25% of luxury goods sold online… Global Brand Counterfeiting Report 2023" | Report not found at an original publisher; figure not reproducible | Unverified | Removed |
| L5 | "instant, unforgeable proof of authenticity" | A record can be unforgeable; a copied QR or cloned basic NFC tag can point a fake to it | Wrong as stated | Corrected |
| L6 | "Counterfeit items cannot replicate the on-chain record" | Same as L5 | Misleading | Corrected |
| L7 | Accept BTC, ETH, USDC, USDT online and in store; auto-convert to USD | Processors do this (PayPal, Shopify/Stripe, BitPay, Coinbase Commerce) | Verified (generally) | Kept, qualified |
| L8 | "Chargeback-free" | On-chain transfers cannot be charged back; refunds still required | Verified, incomplete | Reframed as refund process |
| L9 | "Processing cost under 0.5%" | Site's gateway page: plugin fee 1–2%; PayPal 0.99% intro to 31 Jul 2026 then 1.5%; Shopify USDC at standard Shopify Payments rate | Unsupported | Removed |
| L10 | NFT loyalty "retain customers at rates that points programs cannot match" | No evidence; Starbucks Odyssey closed | Unsupported | Removed |
| L11 | "A specialty retailer achieved 340% increase in repeat visit rate" | Site case study is labelled "Illustrative case study… not verified client results" and describes a 14-location restaurant group | Unverified / inconsistent | Removed; case study linked as illustrative |
| L12 | Case study numbers ($4,800/mo, 12% redemption, $50 threshold, 180 trades, $28,000 vs $57,600) | Differ from the site case study (847 transfers, $420/mo, 89% redemption) | Inconsistent | Removed |
| L13 | Counterfeiter lacks the brand's signing key | True for the ledger record | Verified (technical) | Kept in FAQ 3 with the tag caveat |
| L14 | In-store crypto via QR; 1–4 block confirmations; USDC final in under 60 seconds | Network-dependent; plausible for fast networks, not for Bitcoin | Partly verified | Qualified in FAQ 5 |

## 2. Claims used in the new page

| # | Claim | Source (date) | Status |
|---|---|---|---|
| N1 | Counterfeit trade USD 467bn in 2021, 2.3% of world imports; clothing, footwear and leather 62% of seized fakes | OECD press release, May 2025 — https://www.oecd.org/en/about/news/press-releases/2025/05/global-trade-in-fake-goods-reached-USD-467-billion-posing-risks-to-consumer-safety-and-compromising-intellectual-property.html | Verified (via fetch/search; curl 403) |
| N2 | CBP FY2025: 78.4m items seized; $7.4bn MSRP; top MSRP jewelry ($3.23bn), watches ($1.45bn), handbags/wallets ($0.98bn) | CBP IPR Seizure Statistics FY2025, publication 5471-0326, May 2026 — https://www.cbp.gov/document/annual-report/fy-2025-ipr-seizure-statistics (PDF read) | Verified |
| N3 | NRF 2026: 66 companies; 51% more loyalty fraud; 42% more gift card theft/fraud; shoplifting incidents −12.4% in 2025 | NRF press release, 30 July 2026 — https://nrf.com/media-center/press-releases/retailers-see-fraud-schemes-evolve-as-shoplifting-declines-nrf-study-finds | Verified (survey of perceptions; stated on page) |
| N4 | FSMA 204: Congress directed FDA not to enforce before 20 July 2028; FDA proposed moving compliance from 20 Jan 2026 to 20 July 2028; records within 24 hours | FDA FTR page — https://www.fda.gov/food/food-safety-modernization-act-fsma/fsma-final-rule-requirements-additional-traceability-records-certain-foods; Federal Register 7 Aug 2025 | Verified |
| N5 | Starbucks Odyssey: beta from Sept 2022 on Polygon; ended 31 March 2024; points expired; stamps to Nifty Gateway | TechCrunch, Feb 2024 — https://techcrunch.com/2024/02/22/starbucks-odysseys-nfts-brand-loyalty/ | Verified (secondary) |
| N6 | Nike RTFKT wind-down announced Dec 2024; class action (Cheema v. Nike, E.D.N.Y. 1:25-cv-02305) filed April 2025 alleging unregistered securities | The Block, April 2025 — https://www.theblock.co/post/352129/nike-class-action-lawsuit-nft-rtfkt | Verified (secondary) |
| N7 | Court compelled arbitration and stayed the case, 21 Jan 2026 | DLA Piper (Nike's counsel), Jan 2026 — https://www.dlapiper.com/news/2026/01/dla-piper-secures-pivotal-ruling-for-nike-in-nft-class-action | Verified (party's counsel; outcome of arbitration unknown) |
| N8 | Aura Blockchain Consortium founded 2021 by LVMH, Prada, Cartier; 40m+ products recorded (2024) | Luxury Tribune — https://www.luxurytribune.com/en/aura-blockchain-tops-the-40-million-mark-for-encrypted-products; Aura reported 50m+ in Sept 2024 (not used) | Company-reported |
| N9 | Tracr: 5m+ rough diamonds registered at source; GIA to acquire 30% stake (29 May 2026) | GIA — https://www.gia.edu/gia-news-press/gia-and-tracr | Verified / company-reported count |
| N10 | Walmart leafy-green suppliers asked to adopt blockchain traceability by Sept 2019 (announced Sept 2018) | Walmart press release PDF — https://corporate.walmart.com/content/dam/corporate/documents/press-center/in-wake-of-romaine-e-coli-scare-walmart-deploys-blockchain-to-track-leafy-greens/press-release-leafy-greens-on-blockchain.pdf | Verified; current status not confirmed (stated) |
| N11 | Walmart Canada / DLT Labs: disputes from over 70% at peak to under 2% | LF Decentralized Trust blog, Oct 2020 — https://www.lfdecentralizedtrust.org/blog/2020/10/20/dlt-labs-turns-to-hyperledger-fabric-to-resolve-freight-transportation-invoice-and-payment-challenges-for-walmart-canada | Company-reported |
| N12 | Shopify USDC on Base with Coinbase and Stripe, June 2025; standard Shopify Payments rate; dollars or USDC payout | Shopify — https://www.shopify.com/news/stablecoins-on-shopify | Verified |
| N13 | PayPal Pay with Crypto: July 2025; 100+ assets; 0.99% to 31 July 2026, then 1.5% | PayPal campaign page — https://www.paypal.com/us/campaign/pay-with-crypto; PayPal newsroom 28 July 2025 | Verified (current rate after promo not re-checked on a merchant account) |
| N14 | FinCEN: buying goods for own account is not money transmission; payment processors that accept and transmit value for merchants generally are | FIN-2019-G001 — https://www.fincen.gov/system/files/2019-05/FinCEN%20Guidance%20CVC%20FINAL%20508.pdf | Verified |
| N15 | GENIUS Act enacted 18 July 2025; OCC final rule Oct 2026, effective 18 Jan 2027 | OCC NR 2026-92 — https://occ.gov/news-issuances/news-releases/2026/nr-occ-2026-92.html | Verified |
| N16 | IRS: digital assets not counted toward Form 8300 $10,000 threshold until regulations issued | IRS news release / Announcement 2024-4, 16 Jan 2024 — https://www.irs.gov/newsroom/treasury-and-irs-announce-that-businesses-do-not-have-to-report-certain-transactions-involving-digital-assets-until-regulations-are-issued | Verified (no final regs found as of Dec 2026) |
| N17 | INFORM Consumers Act in effect 27 June 2023; marketplaces collect, verify, disclose high-volume seller data (200+ sales and $5,000+; disclosure at $20,000) | FTC business guidance — https://www.ftc.gov/business-guidance/resources/informing-businesses-about-inform-consumers-act | Verified (fetch tool) |
| N18 | Federal gift card rule excludes loyalty, award and promotional cards | 12 CFR 1005.20 — https://www.ecfr.gov/current/title-12/chapter-X/part-1005/subpart-A/section-1005.20 | Verified |
| N19 | State unclaimed property / gift card laws vary on rewards and stored value | Law-firm and CFPB material (2011–2025) | Verified (general); state specifics not checked — page says "vary" |
| N20 | SEC closed OpenSea investigation Feb 2025 without action | Axios / Bloomberg Law, Feb 2025 | Verified (secondary) |
| N21 | No SEC rule settles when a loyalty token is a security | Absence of a rule found in research | Stated as absence of a rule, not a negative finding |
| N22 | EU DPP under Regulation (EU) 2024/1781; battery passports mandatory 18 Feb 2027; textiles delegated act planned 2027 with ≥18 months transition | European Commission DPP page (indicative timeline) — https://single-market-economy.ec.europa.eu/single-market/digital-product-passport_en | Verified (indicative) |
| N23 | GS1 US Sunrise 2027: POS scanners able to read 2D barcodes by end of 2027 | GS1 US — https://www.gs1us.org/industries-and-insights/by-topic/sunrise-2027 | Verified |
| N24 | NTAG 424 DNA produces a tap-unique authenticated message (SUN) | NXP product page and brochure (vendor) | Verified (vendor); page says "makes copying much harder" and "no tag is impossible to attack" |
| N25 | CCPA treats unique identifiers linked to a person as personal information | Cal. Civ. Code 1798.140 (CCPA definitions); oag.ca.gov timed out to curl | Verified (statutory definition); stated generally |
| N26 | Cost ranges: custom gateway from $15,000 ($40k–$80k mid); Web3 integration from $15,000 ($30k–$60k); enterprise pilot from $80,000; white-label marketplace from $40,000 ($60k–$90k); ERC-1155 contract incl. audit $20k–$40k, 5–9 weeks | Style guide §5–6; `/cost/nft-development-cost` (reviewed Dec 2026); `/service/crypto-payment-gateway-development` (1–2% plugin fees) | Verified against site sources |
| N27 | Assessment from $15,000; loyalty build 8–16 weeks; CART method stages and weeks | Not on site cost pages | [CONFIRM] |

## 3. Claims deliberately not used

- NRF dollar figures for ORC or shrink (no longer published; survey-based).
- Aura's 50m+ figure (used the 40m figure with year to avoid over-precision; both company-reported).
- Walmart's "7 days to 2.2 seconds" mango trace (company demo figure from 2018; not needed).
- Market-size forecasts for "blockchain in retail" (vendor estimates, no primary source).
- Competitor case-study percentages.
- CBP item count by category beyond the top three by MSRP.
- Any claim that a given tag is unclonable.
