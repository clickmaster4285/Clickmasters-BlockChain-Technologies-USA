# 02 — Competitor Research

**Researched:** 4 December 2026. Pages read with a fetch tool; SERP make-up from a search API (result order is not a verified Google ranking; People Also Ask and featured snippets not visible). Word counts are estimates. No spoofed headers; blocked pages recorded as blocked.

## 1. SERP make-up (7 queries)

| Query | What ranks | Agency pages? | Notes |
|---|---|---|---|
| blockchain for small business / how can small businesses use blockchain | ~18 locale copies of one DHL page; Inc. paid content (Intel); agency blogs (PixelPlex, Intellectsoft, SoluLab); Blockchain Council; Business News Daily | Blogs only | DHL repeats an unsourced "29% of SMBs used blockchain in 2021" and "eliminates processor fees". SBA, NerdWallet and Forbes did not appear |
| accept crypto payments small business | PayPal, Stripe guides; Small Business Trends; Fit Small Business; US Chamber CO—; Gusto | None | Provider and SMB-publisher territory |
| stablecoin payments for small business | Stripe resource hub (many locales); Shopify USDC news; Coinbase Business; law-firm GENIUS Act explainers | None | Providers own it |
| NFT loyalty program small business | US Chamber CO— (2023); Mastercard 2022; Entrepreneur; thin sites with unsourced "2.3x retention"; BNB Chain solution pages | None | Stale and weak |
| smart contract invoicing | Consensys blog; patents; academic paper; Smart Invoice (open source); Chainlink article | Few | Informational, crypto-native |
| blockchain development cost small business | Clutch pricing; ~12 agency cost guides (PixelPlex, Appinventiv, Cleveroad, ScienceSoft) | **Yes** | The one commercial query agencies dominate |

**Pattern:** no page covers payments, stablecoins, loyalty, invoicing, authenticity and farm traceability together for US small businesses, and none tells a small business when not to build.

## 2. Pages analysed

Rubric (/100): intent 15, depth 20, accuracy and sourcing 20, freshness 10, practical detail 15, trust 10, UX 10.

| # | Page | Type | Date | Words | Score |
|---|---|---|---|---|---|
| C1 | solulab.com/blockchain-for-smbs/ | Agency blog | Aug 2026 | ~2,000 | 64 |
| C2 | blockchain-council.org — blockchain for small businesses | Certification seller | Jun 2026 | ~2,000 | 62 |
| C3 | pixelplex.io — top 10 blockchain use cases 2026 | Agency blog | Jan 2026 | ~3,300 | 56 |
| C4 | pixelplex.io — blockchain development cost 2026 | Agency cost guide | upd. Sep 2026 | ~4,500 | 78 |
| C5 | appinventiv.com — blockchain for startups | Agency blog | "Sep 2026" | ~3,200 | 43 |
| C6 | stripe.com — how to accept crypto payments | Provider guide | Mar 2026 | ~1,800 | **79** |
| C7 | paypal.com — accept crypto payments 2026 | Provider guide | Aug 2026 | ~1,100 | 73 |
| C8 | stripe.com — stablecoin in crypto for businesses | Provider guide | Nov 2026 | ~2,500 | 76 |
| C9 | uschamber.com — accept cryptocurrency payments | SMB publisher | Dec 2023 | ~750 | 62 |
| C10 | uschamber.com — 5 ways NFTs benefit small business | SMB publisher | Dec 2023 | ~700 | 53 |
| C11 | practicalecommerce.com — stablecoin law may slash fees | Ecommerce publisher | Aug 2025 | — | 61 (reference) |

Not readable: Intellectsoft (404, snippets only, not scored), Business News Daily (403), Fit Small Business (403), 101 Blockchains (403), DHL (timed out), LeewayHertz (now serves an AI homepage), Shippo article (gone).

### C1. SoluLab (64)
Back-office focus: automation, supply chain visibility, audits, identity, payments. Five FAQs; no costs; an old Gartner forecast; no stablecoins, loyalty, GENIUS Act, Shopify or Stripe. Split: 11, 13, 10, 9, 9, 5, 7.

### C2. Blockchain Council (62)
Balanced wording ("reduce", not "eliminate"; "chargeback-heavy models"); a challenges section. No costs, no FAQ, stablecoins in passing, sources named without links; certification promotions in the body. Split: 11, 13, 10, 9, 7, 5, 7.

### C3. PixelPlex use cases (56)
Enterprise examples; **presents Starbucks Odyssey as a live loyalty example** with no mention that it closed in March 2024; unsourced ad-fraud and ROI figures. Split: 6, 14, 8, 8, 7, 6, 7.

### C4. PixelPlex cost guide (78) — the cost benchmark
Most detailed published ranges: basic token $5k–$20k; proof of concept $10k–$40k; MVP $40k–$120k; audit under 1,000 lines $3k–$7k; legal and compliance $10k–$50k a year; RPC from about $50 a month. Some internal contradictions; nothing small-business specific. Split: 9, 18, 13, 10, 14, 7, 7.

### C5. Appinventiv (43)
Promotes ICOs; "completely unhackable" permissioned systems; 2021 market data under a 2026 date. Split: 7, 11, 6, 3, 5, 5, 6.

### C6. Stripe — accept crypto payments (79) — best overall
Three acceptance models (platform, gateway, direct wallet), rate locks, confirmations, reconciliation, IRS property treatment. Weaknesses: "there are no chargebacks with crypto" (absolute, though it advises a refund policy); no fee figures; no GENIUS Act; no FAQ. Split: 13, 15, 13, 9, 12, 8, 9.

### C7. PayPal — accept crypto payments 2026 (73)
Best sourcing (Harris Poll for the National Cryptocurrency Association, Federal Reserve, IRS); five FAQs. No fee figures, no chargeback discussion, no GENIUS Act, does not describe its own Pay with Crypto product. Split: 13, 10, 15, 10, 8, 8, 9.

### C8. Stripe — stablecoins for businesses (76)
Risks listed (custody, depegging, no deposit insurance, irreversibility). No small-business angle, no GENIUS Act, no fees. Split: 9, 16, 15, 10, 9, 8, 9.

### C9–C10. US Chamber CO— (62, 53)
Clear SMB steps but December 2023: predates the GENIUS Act, Shopify USDC and 1099-DA. The NFT piece oversells resale royalties and ignores wallet friction and closed brand programs.

### C11. Practical Ecommerce (61, reference)
Useful balance: small and mid-size businesses "will likely see relatively few benefits, at least in the near term"; Shopify's USDC pricing resembled card pricing.

## 3. Outdated or misleading claims seen

| Claim | Where | Status (file 06) |
|---|---|---|
| Starbucks Odyssey as a live loyalty example | PixelPlex | Closed 31 Mar 2024 |
| "No chargebacks" as a plain benefit | Stripe, Coinbase Business | No card chargebacks, but refund and consumer-protection duties remain (FTC) |
| "Eliminates processor fees" | DHL | Processors charge 0.8%–1.5% for crypto and stablecoin payments |
| "29% of SMBs used blockchain in 2021" | DHL, recycled by others | No primary source |
| ICO fundraising for startups | Appinventiv | Securities risk; excluded |

## 4. Gaps this page can own

1. **One small-business page across all use cases** (payments, stablecoins, loyalty, milestone escrow, authenticity, farm traceability).
2. **"Do you need to build anything?"** A buy / configure / build table that starts with Shopify, Stripe, PayPal and Coinbase. No agency does this.
3. **Dated US rules:** GENIUS Act (effective 18 Jan 2027), IRS property treatment, 1099-DA and 1099-K thresholds, Form 8300 deferral, FinCEN merchant guidance, FTC on refunds, FSMA 204 (July 2028).
4. **Honest fees and chargebacks:** processor rates in a dated table; demand reality (2% of adults paid with crypto in 2025).
5. **What happened to NFT loyalty** and what to do instead.
6. **Small-business costs, including monthly running costs,** with a "no build" row.
7. **Milestone escrow explained:** the buyer must fund it; delivery needs a confirmation step.
8. **12-question buyer FAQ.**

## 5. Scorecard summary

| Criterion (competitor rubric) | Best agency (PixelPlex cost guide) | Best overall (Stripe crypto guide) | Live Clickmasters page |
|---|---|---|---|
| Intent (15) | 9 | 13 | 11 |
| Depth (20) | 18 | 15 | 4 |
| Accuracy & sourcing (20) | 13 | 13 | 4 |
| Freshness (10) | 10 | 9 | 2 |
| Practical (15) | 14 | 12 | 5 |
| Trust (10) | 7 | 8 | 3 |
| UX (10) | 7 | 9 | 5 |
| **Total** | **78** | **79** | **34** |

File 10 converts these into the house SEO rubric.
