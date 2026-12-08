# 02 — Competitor Research

**Researched:** 8 December 2026 with a web search tool (US results). No keyword or rank-tracking tool was available (the Ubersuggest connector needs authorization in claude.ai connector settings), so SERP make-up is from search results, not verified Google positions.

## Queries checked

| Query | What ranks | Intent |
|---|---|---|
| crypto payment gateway development company | Agency service pages (PixelPlex, SoluLab, Merehead, Suffescom, SPD Technology, Aetsoft), a Medium "top companies" list, GoodFirms directory (updated Aug 2026), vendor forum posts | Commercial |
| build your own crypto payment gateway stablecoin checkout 2026 | Vendor guides (GoodFirms blog, Merehead, PixelPlex cost blog), DEV Community tutorials for specific gateways, Polygon and WalletConnect guides, stablecoin-gateway roundups | Informational / investigational |
| crypto payment gateway (head term, from the site's existing listicle research) | Processors (BitPay, Coinbase Business, NOWPayments, CoinGate), Stripe and Shopify stablecoin pages | Transactional (processors) — not this page's target |

## Pages scored (editorial rubric, file 10 §3)

| Page type | Typical strengths | Typical gaps | Score |
|---|---|---|---|
| Large agency gateway page (SoluLab, PixelPlex-type) | Long feature lists, process steps, cost hints, FAQ | No legal model (who holds funds), no FinCEN payment-processor analysis, no GENIUS dates, no finality per chain, "white-label" framing, unsourced market sizes | 45–52 |
| Mid-size agency (Merehead, Suffescom, Aetsoft-type) | Module lists, multi-currency claims | Generic copy, "30+ countries" style claims, no US law, no refund/exception rules | 35–45 |
| Developer tutorials (DEV, vendor blogs) | Concrete code for one product | Single-vendor, no compliance or reconciliation | 30–40 |
| Directories / listicles (GoodFirms, Medium) | Comparison format | Pay-to-list, no evaluation criteria | 25–35 |

**Typical competitor ≈ 42/100. Best competitor ≈ 52** (a large agency page with the broadest feature list and cost section).

## Gaps no competitor covers

1. The legal model first: user vs money transmitter, FinCEN's payment processor exemption and why crypto processors fail it (2019 guidance, FIN-2014-R012).
2. State layer with 2026 dates: California DFAL licensing (1 Jul 2026) with its merchant exemption; NY BitLicense merchant exemption; CSBS MTMA count.
3. GENIUS Act dates that change coin choice: effective 18 Jan 2027; permitted-issuer-only offering from 18 Jul 2028; OCC final rule 21 Oct 2026.
4. Confirmation rules per chain as of December 2026 (Solana Alpenglow, Base Denim, Polygon Heimdall v2).
5. Deposit address vs checkout contract trade-off, with an original contract sketch that never holds funds.
6. Exception rules (under/over/late/wrong chain) and refunds as new payments.
7. Form 1099-DA for payment processors (PDAP thresholds) and sales tax on the dollar value.
8. Processor-first advice: when not to build, and the 2025–2026 processor landscape (Stripe, Shopify, Coinbase Business).

## Price quotes seen

Vendor pages and posts quote from about $8,000–$18,000 (basic API or plugin integration, SoluLab) to $40,000–$150,000 (basic to standard gateway, vendor-affiliated forum post). Most give no breakdown. This page uses only the site's published cost-guide rows.
