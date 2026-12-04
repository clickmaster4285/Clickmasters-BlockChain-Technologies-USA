# 06 — Fact Check and Evidence

**Checked:** 4 December 2026. Primary sources preferred: processor pricing pages and docs, IRS, FinCEN, Federal Reserve, FDA, FTC, SBA, FBI IC3. **Confidence:** High = primary text read; Med = primary source partly seen or several consistent secondary sources; Low = single secondary source. Blocked to automated fetches: help.coinbase.com, bitpay.com/pricing, advocacy.sba.gov (figures from search snippets of the release).

## 1. Claims on the live page

| # | Live claim | Verdict | Evidence | Action |
|---|---|---|---|---|
| L1 | Card processing costs "2.9% + $0.30" | **Partly.** Stripe's US online card rate is 2.9% + 30¢; Square's free plan is 2.6% + 15¢ in person and 3.3% + 30¢ online | stripe.com/pricing; squareup.com/us/en/pricing (4 Dec 2026) | Replaced with a range and two named rates |
| L2 | Crypto "processing cost under 0.5%" | **False for mainstream processors.** Stripe stablecoin payments 1.5% (0.8% promotional rate shown through 1 Jan 2027); PayPal Pay with Crypto 0.99% until 31 Jul 2027, then 1.5%; Coinbase lists 1%; Shopify USDC at the standard rate with up to 0.5% rebate. Only direct self-custody acceptance can be lower, before gas, exchange spread, compliance and accounting | Stripe, PayPal, Coinbase, Shopify pages | Removed; dated processor table added |
| L3 | "Instant settlement" | **Partly.** On-chain transfer is fast; processor payouts to a bank follow the processor's schedule and "vary by network" (Stripe) | docs.stripe.com/payments/stablecoin-payments | Corrected |
| L4 | "No chargebacks" | **Misleading as a benefit.** No card-network chargebacks, but the FTC notes crypto payments lack the legal protections of cards; refunds remain the merchant's job; PayPal Seller Protection does not apply; Stripe refunds in stablecoin | consumer.ftc.gov; PayPal; Stripe | Reframed as "no card-style chargebacks", with refund duties |
| L5 | Fee saving "compounds" for high-ticket businesses | **Unsupported.** Saving depends on the share of customers paying in crypto: 2% of US adults used crypto to buy something or pay in 2025 (Fed SHED) | federalreserve.gov (May 2026) | Removed; demand test added |
| L6 | NFT loyalty "retains customers more effectively than points programs" | **No evidence found.** Starbucks Odyssey closed 31 Mar 2024; Nike's RTFKT wound down Dec 2024–Jan 2025 | Restaurant Dive; The Block | Removed |
| L7 | A tradable loyalty NFT is "worth fundamentally more" than points | **Opinion; raises risk.** Tradability invites securities, fraud and unclaimed-property questions | — | Removed |
| L8 | Smart contract invoicing "eliminates 30–60 day payment terms" | **Overstated.** Automatic release works only if the buyer pre-funds or escrows the payment; terms are commercial. Instant rails (FedNow, RTP, both $10M limit since Nov 2025) already allow same-day payment | frbservices.org (Nov 2025) | Reframed: milestone escrow by agreement |
| L9 | FAQ: accepting crypto for goods generally needs no FinCEN MSB registration | **Verified for a merchant's own sales.** FinCEN: a user who obtains virtual currency to purchase goods or services is not an MSB (FIN-2013-G001); consolidated in FIN-2019-G001 (9 May 2019). Does not cover exchanging, transmitting for others or holding customer crypto | fincen.gov | Kept, with limits |
| L10 | FAQ: email-claimed custodial loyalty tokens | Sound concept; no federal rule found specific to tokenized loyalty | — | Kept |
| L11 | Price ranges ($15k–$40k payments; $25k–$60k loyalty; $8k–$25k invoices) | **Inconsistent** with the site's service page and with processor-based options that need no build | file 05 | Replaced with style-guide ranges and a "no build" row |
| L12 | "Since 2014"; "1,000+ projects" | Company positioning | — | [CONFIRM] |

## 2. Claims used in the new page

| # | Claim (as written) | Source | Date | Conf. |
|---|---|---|---|---|
| N1 | 36.2 million small businesses (99.9% of US businesses) employing 62.3 million people, 45.9% of private-sector workers | SBA Office of Advocacy, FAQ 2026 | 3 Feb 2026 | Med |
| N2 | 10% of US adults used crypto in 2025; 2% used it to buy something or make a payment; top reason for paying in crypto: the recipient preferred it (26%) | Fed SHED 2025 (published May 2026) | May 2026 | High |
| N3 | Consumers paying with crypto fell from about 3% (2021–22) to under 2% (2023–24) | Kansas City Fed | Sep 2025 | High |
| N4 | 59% of US small businesses have invoices overdue by 30+ days; average owed $17.7K (vendor survey of 1,305 owners, Dec 2025) | QuickBooks 2026 Late Payments Report | 2026 | High (as vendor survey) |
| N5 | FedNow (launched July 2023) and RTP network limits are $10 million since 12 Nov 2025; banks may set lower limits | Federal Reserve Financial Services | Nov 2025 | High |
| N6 | Stripe card rate 2.9% + 30¢ online; Square free plan 2.6% + 15¢ in person, 3.3% + 30¢ online | Stripe; Square pricing | 4 Dec 2026 | High |
| N7 | Stripe stablecoin payments: 1.5% (promotional 0.8% shown through 1 Jan 2027), settle to the Stripe balance in dollars, refunds in stablecoin, no disputes, $10,000 per-transaction customer limit, US businesses eligible | Stripe pricing and docs | 4 Dec 2026 | High |
| N8 | PayPal Pay with Crypto (US merchants, July 2025): 0.99% until 31 Jul 2027, then 1.5%; no Seller Protection; refunds in PYUSD | PayPal campaign page; Fortune | 2025–26 | High |
| N9 | Shopify USDC on Base (12 Jun 2025, with Coinbase and Stripe): standard Shopify Payments rate, rebate up to 0.5% in the US; dollar payout by default | Shopify news and changelog | Jun 2025 | High |
| N10 | Coinbase Commerce folded into Coinbase Business (US transition deadline 31 Mar 2026); 1% fee listed for Commerce | coinbase.com/business/payments | 2025–26 | Med |
| N11 | FTC: crypto payments do not come with the legal protections of cards | consumer.ftc.gov | May 2022 (current) | High |
| N12 | IRS: digital assets are property; crypto received for goods or services is income at fair market value in dollars; Form 1099-DA for broker transactions from 1 Jan 2025 | irs.gov/businesses/small-businesses-self-employed/digital-assets | Sep 2026 review | High |
| N13 | Form 1099-K threshold restored to more than $20,000 and more than 200 transactions (One Big Beautiful Bill Act, signed 4 Jul 2025) | IRS IR-2025-107 | Oct 2025 | High |
| N14 | Form 8300 reporting of digital assets over $10,000 deferred until final regulations (Announcement 2024-4); none found as of Dec 2026 | irs.gov | Jan 2024 | Med |
| N15 | GENIUS Act signed 18 Jul 2025; takes effect 18 Jan 2027; payment stablecoins are not FDIC-insured and may not be marketed as insured; obligations fall on issuers, not merchants that accept them | congress.gov; Senate Banking fact sheet | 2025 | High / Med-High |
| N16 | FDA will not enforce the Food Traceability Rule (FSMA 204) before 20 Jul 2028; farms with produce sales of $25,000 or less are exempt, and smaller retail food establishments have partial exemptions | fda.gov; 21 CFR 1.1305 | Nov 2026 | High (date); Med (thresholds) |
| N17 | FBI IC3 2025: $20.9 billion reported losses; crypto-related $11.4 billion; business email compromise $3.05 billion | IC3 2025 report | Apr 2026 | High |
| N18 | Starbucks Odyssey closed 31 Mar 2024; Nike's RTFKT wound down by end of Jan 2025 | Restaurant Dive; The Block | 2024 | High / Med-High |
| N19 | Blackbird (restaurant loyalty and payments on its own chain) raised $50 million in April 2025 | TechCrunch | Apr 2025 | Med (2026 status unknown; written as "raised", not "operating") |
| N20 | World Bank global average cost of sending $200: 6.49% (Q1 2025) | World Bank RPW (fintech package file 06) | 2025 | High |

## 3. Claims considered and not used

| Claim | Why not used |
|---|---|
| BitPay rates | Pricing page blocked |
| Coinbase Business current fee | Shown only in logged-in accounts |
| Atradius and Fed SBCS late-payment percentages | Not confirmed |
| Visa/Mastercard settlement (preliminary approval 9 Jun 2026) and Credit Card Competition Act | Not final; would date quickly |
| "86% of BEC losses involved crypto" | Misreading of IC3 data |
| Aura Blockchain Consortium | Enterprise luxury scale; covered on the retail page |
| CFPB Circular 2024-07 on card rewards | Card-specific; current status not verified |
| State unclaimed-property treatment of loyalty tokens | Not verified; page says "ask counsel" |

## 4. Company claims (need confirmation)

| Claim | Status |
|---|---|
| Building blockchain systems since 2014; 1,000+ projects | [CONFIRM]; no small-business client named |
| Mutual NDA before the first call | [CONFIRM] |
| START method name, outputs and week ranges | [CONFIRM] |
| Fit and cost review priced $3,000–$8,000 | [CONFIRM]; not a style guide row |
| "We will tell you when a processor is enough" (no-build outcome) | [CONFIRM] |

## 5. Evidence appendix (URLs)

| Topic | URL |
|---|---|
| Stripe pricing | https://stripe.com/pricing |
| Stripe stablecoin payments docs | https://docs.stripe.com/payments/stablecoin-payments |
| Square pricing | https://squareup.com/us/en/pricing |
| PayPal Pay with Crypto | https://www.paypal.com/us/campaign/pay-with-crypto |
| PayPal launch (Fortune) | https://fortune.com/crypto/2025/07/28/paypal-100-cryptocurrencies-accept-merchants-bitcoin-ethereum/ |
| Shopify USDC | https://www.shopify.com/news/stablecoins-on-shopify |
| Coinbase Business payments | https://www.coinbase.com/business/payments |
| FTC crypto and scams | https://consumer.ftc.gov/articles/what-know-about-cryptocurrency-and-scams |
| Fed SHED 2025 | https://www.federalreserve.gov/publications/2026-economic-well-being-of-us-households-in-2025-banking.htm |
| Kansas City Fed | https://www.kansascityfed.org/research/payments-system-research-briefings/us-consumers-use-of-cryptocurrency-for-payments/ |
| Pew 2026 | https://www.pewresearch.org/short-reads/2026/06/08/about-1-in-5-americans-have-used-crypto-republicans-use-has-ticked-up/ |
| QuickBooks 2026 late payments | https://quickbooks.intuit.com/r/small-business-data/small-business-late-payments-report-2026/ |
| FedNow limit | https://www.frbservices.org/news/communications/111225-fednow-transaction-limit-increase |
| FinCEN 2013 guidance | https://www.fincen.gov/resources/statutes-regulations/guidance/application-fincens-regulations-persons-administering |
| FinCEN 2019 guidance | https://www.fincen.gov/resources/statutes-regulations/guidance/application-fincens-regulations-certain-business-models |
| IRS digital assets | https://www.irs.gov/businesses/small-businesses-self-employed/digital-assets |
| IRS 1099-K threshold | https://www.irs.gov/newsroom/irs-issues-faqs-on-form-1099-k-threshold-under-the-one-big-beautiful-bill-dollar-limit-reverts-to-20000 |
| IRS Form 8300 deferral | https://www.irs.gov/newsroom/treasury-and-irs-announce-that-businesses-do-not-have-to-report-certain-transactions-involving-digital-assets-until-regulations-are-issued |
| GENIUS Act | https://www.congress.gov/119/plaws/publ27/PLAW-119publ27.htm |
| FSMA 204 | https://www.fda.gov/food/food-safety-modernization-act-fsma/fsma-final-rule-requirements-additional-traceability-records-certain-foods |
| SBA Advocacy FAQ 2026 | https://advocacy.sba.gov/2026/02/03/frequently-asked-questions-about-small-business-2026/ |
| IC3 2025 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf |
| Starbucks Odyssey | https://www.restaurantdive.com/news/starbucks-shutters-nft-beta-test/710544/ |
| RTFKT | https://www.theblock.co/news/business/2024-12-02-nike-owned-nft-wearables-startup-rtfkt-is-winding-down-329097 |
| Blackbird | https://techcrunch.com/2025/04/08/blackbird-gobbles-up-50m-for-its-blockchain-based-payment-loyalty-app-for-restaurants |
| World Bank RPW | https://remittanceprices.worldbank.org/sites/default/files/rpw_main_report_and_annex_q125_1_0.pdf |

## 6. Claims to avoid

1. "Crypto processing under 0.5%" (except direct self-custody, with costs listed).
2. "2.9% + 30¢" as the universal card cost.
3. "No chargebacks" without refund duties; "instant settlement" to the bank.
4. NFT loyalty outperforming points.
5. Smart contracts "eliminating" payment terms.
6. Form 8300 crypto reporting as current law; $600 or $5,000 1099-K thresholds.
7. FSMA 204 "January 2026 deadline".
8. Stablecoins as insured or "as safe as a bank deposit"; GENIUS Act "in effect" before 18 Jan 2027.
