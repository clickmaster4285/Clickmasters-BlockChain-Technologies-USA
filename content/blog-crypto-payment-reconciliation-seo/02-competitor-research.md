# 02 — Competitor research

Researched 15 December 2026. Summary first; full notes appended.

| Page | Date | Strengths | Gaps |
|---|---|---|---|
| CoinGate, crypto payment reconciliation | Jul/Aug 2026 | Only exact-match article; unique address per invoice; idempotent callback | Shallow (~1,450 words); no confirmations, signatures, retries, ERP mapping or US GAAP; heavy CTAs |
| Transak, reconciliation (payouts) | Aug 2026 | Reference end-to-end; gross/fee/FX as separate lines; auditor evidence | About outgoing payments; no overpayments or confirmations |
| Bitwave, crypto invoice reconciliation | 2025/2026 | — | Product pitch; empty FAQs |
| Spark glossary | undated | Matching pseudocode, continuous reconciliation | No webhooks; unsourced volume figure |
| BitPay invoice states + notifications docs | 2025 | Clear states; "paid" not a guarantee; notifications as triggers | Vendor-specific |
| Coinbase Business webhooks | current | Signed events, 5-minute replay window | No under/overpaid statuses; Coinbase Commerce closed in 2026 |
| Circle payment intents | current | Late payments credited but unmatched | No under/overpayment |
| Stripe stablecoin payments | current | Fiat settlement; refunds in stablecoin; no disputes | Processor handles on-chain matching |

Not found: Intents, ItisPay, StableOps, OnGate reconciliation pages (three searches each). AICPA practice aid PDF is members-only (landing page only).

## Gaps the article fills
Four separate states (detected/confirmed/settled/reconciled); ranked matching keys; complete webhook engineering (signatures, re-fetch, duplicates, ordering, retries, delivery ≠ booking); exception statuses with records and owners; per-receipt record fields; sweep fees; issuer freezes; illustrative end-to-end example; neutral gateway evaluation; primary sources throughout.

---

# Competitor notes: crypto payment reconciliation blog (research date 15 Dec 2026)

Method: WebSearch (one standard search per keyword; US results; ranking order = order returned, approximate, not a true Google rank) + WebFetch full reads. No volume/KD tool available: NO volumes or difficulty invented. People Also Ask not visible; none invented.

## Brief references
- CoinGate "crypto payment reconciliation" -> FOUND, read in full.
- Intents, ItisPay, StableOps, OnGate -> NOT FOUND in any search (3 targeted queries). Could not verify these pages exist. "Intents" only surfaced as the generic payment-intent concept (Circle docs).
- AICPA "Accounting for and Auditing of Digital Assets" practice aid -> landing page read (aicpa-cima.com/digitalassets): "2026 Update", dated 2 Sep 2026, new content on stablecoins accounting + auditing mining revenue; PDF is members-only, so content NOT read. Jan 2025 revision aligned to ASU 2023-08 terms (Journal of Accountancy, per search snippet). Deloitte DART reports an Aug 2026 update (not read). Use only as "nonauthoritative US GAAP/GAAS guidance" citation; do not quote contents.
- Substitutes read: Transak, Bitwave, Spark glossary, BitPay invoice states + invoice webhooks docs, Coinbase Business checkout webhooks, Hookdeck guide to Coinbase Commerce webhooks, Circle payment-intent states, Stripe stablecoin payments docs.
- Failed loads: cregis.com (403, both articles - only search snippets used), docs.cdp.coinbase.com/commerce/docs/webhooks (404), coinbase commerce webhooks-security (404), web.coinsdo.com stablecoin invoicing (404), solvexia.com/blog/crypto-reconciliation (404), developer.bitpay.com/docs/instant-payment-notification (404).

## 1. Keyword SERP review

| Keyword | What ranks (top results) | Types | Intent | Freshness | Competition (qualitative) |
|---|---|---|---|---|---|
| crypto payment reconciliation | CoinGate blog (#1), Spark glossary, Transak AP blog, Elliptic "corpus" pages, Stripe "how to accept crypto", CoinTracker wallet reconciliation, CoinGate ledger API post, Goldsky solution page, QuickNode payments, BlockBee, BVNK docs, Shift4 help, Cregis (Jun 2026 x2), Solvexia, Kryptos, bikes.fan spam | Payment processor blogs dominate; infra vendors (Goldsky/QuickNode); one crypto accounting (CoinTracker/Kryptos); AI spam corpus pages (elliptic.co/corpus, bikes.fan) | Informational/how-to with commercial undertone | Very fresh (Jun-Aug 2026) | Medium. Many processors, few deep articles; CoinGate is the only exact-match post. Room for a dev-depth piece. |
| cryptocurrency payment reconciliation | Near-identical to above + Shopify generic payment reconciliation, Lightspark glossary, Bitwave stablecoin payouts, Coinbase Commerce help (payments dashboard), Blockchain Council, CoinGabbar | Same mix | Informational | Fresh | Medium, same SERP as primary. Use as variant. |
| crypto payment accounting | CoinGate accounting post, Stripe, Journal of Accountancy, Patriot Software, EY PDF, SF Magazine, KPMG, BDO, Accounting Today, Vena, Bloomberg Law, FM Magazine, Citi | Big 4 / AICPA publications / accounting software / processors | Informational, accounting-treatment (GAAP/IFRS, revenue recognition) | Mixed; some 2018-2022 | High authority SERP (Big 4, JofA). Different intent (accounting treatment) - a secondary, not primary. |
| blockchain payment reconciliation | Ripple insights, USPTO patents, Transak, QuickNode, AFP article, Spark, CoinGate, Goldsky, Stripe "blockchain for payments", ReconArt+Solana news (Aug 2026), Bitwave invoice recon, Nanonets, ECB 2018 PDF | Mixed: "blockchain as reconciliation tech" (banks/Ripple/ECB) vs crypto payment | Split intent (enterprise DLT vs accepting crypto) | Mixed, old + news | Medium-high noise; intent mismatch. Mention once, do not target. |
| reconcile crypto transactions | BVNK docs, Cryptoworth, Bitwave (crypto vs bank accounts), Deloitte, Elliptic, CoinTracker, KoinX month-end guide, Fiverr gigs, Medium tools list, Simetrik, Numeric template, Block3 Finance (2026 IRS/CRA guide), Quicken forum, EY Reconciler, Deloitte LedgerAlign | Crypto accounting/tax software, bookkeepers, Big 4 tools | Bookkeeping/tax, month-end close | Fresh-ish | Medium-high; tax/bookkeeping intent. Secondary only. |
| crypto payment tracking | QuickNode, BlockBee, PayPal crypto orders API, BVNK track transactions, cryptoprocessing.com docs, Elliptic, CoinsPaid knowledge base, Scorechain, OxaPay, Plisio, NOWPayments, Request Network payment detection, Slash, Fireblocks news | Gateways + infra + compliance (KYT) | Mixed: dev docs + explorer how-to | Fresh | Medium; gateway blogs. Good secondary for "payment detection" section. |
| crypto invoice reconciliation | Bitwave invoice recon, CoinGate, Transak, Elliptic (3-way match corpus), CoinsDo (stablecoin invoicing, 404 on fetch), Stripe generic invoice recon, CoinGabbar, Solvexia, Swiftask (Coinbase Commerce), KoinX, Cryptoworth AR, Aurpay, Wise/Brex/Ramp generic | Accounting software + processors + generic AP fintechs | Informational/commercial | Fresh | Medium-low for crypto-specific depth. Good secondary. |
| cryptocurrency transaction verification | Binance Academy, GoCardless, arXiv, patents, CoinLedger, OKX, Breet, Coin360, Kryptex | Exchanges/education | Educational (how nodes verify / confirmations) | Evergreen | High authority (Binance/OKX) and wrong intent. Do not target; use "confirmation vs verification" concept only. |
| stablecoin payment reconciliation | Transak, Stripe stablecoin orchestration, eco.com support articles (2026), Alchemy, Blockchain Council, Trovata, CoinGabbar, Kyriba PDF, Flutterwave dev.to, ReconArt, Bitwave payouts guide, Fireblocks PSP blueprint, Modern Treasury, Ramp, SAP digital currency hub, Chainlink, OneSafe | Treasury/AP fintechs, infra, Big ERP (SAP) | Informational, B2B treasury | Very fresh (2026), rising | Medium and rising; good secondary given stablecoin growth. |
| automated crypto payment reconciliation | Spark, Shopify, CoinGate x2, Transak, Goldsky, Bitwave x2, Elliptic, CoinTracker, QuickNode, BlockBee, Swiftask, bikes.fan, Cregis | Same as primary | Commercial investigation | Fresh | Medium; same SERP as primary. Strong secondary. |
| crypto payment accounting integration | Stripe "how to accept crypto payments" (many locale copies), CoinGate accounting, Stripe ecommerce, SF Magazine, Deel | Stripe dominates | Commercial/how-to (gateway + accounting software) | Mixed | Medium; Stripe saturation. Secondary via "ERP/accounting integration" H2. |

Visible related long-tails/concepts from SERP titles (not PAA): "matching on-chain receipts to internal ledger", "pay-in reconciliation", "month-end close", "unique deposit address per invoice", "ledger API", "three-way match crypto supplier invoices", "on-chain and off-chain settlement instructions", "reconcile crypto transactions with traditional bank accounts", "stablecoin payouts real-time reconciliation", "payment detection", "blockchain-confirmed payments still show unpaid" (onebullex news), "stablecoin invoicing deposit address".

### Recommendation
- Primary: **crypto payment reconciliation** (exact-match only CoinGate; commercial-informational; fits a gateway-development service page).
- Secondaries (6): automated crypto payment reconciliation; stablecoin payment reconciliation; crypto invoice reconciliation; crypto payment tracking (as "payment detection"); crypto payment accounting integration; cryptocurrency payment reconciliation (variant). Optional mention only: reconcile crypto transactions, blockchain payment reconciliation.
- Avoid targeting: cryptocurrency transaction verification (exchange-education intent), crypto payment accounting as H1 (Big 4 / accounting treatment intent).

## 2. Page-by-page reads

### A. CoinGate - "Crypto Payment Reconciliation: Matching On-Chain Payments to Your Accounting System"
- URL: https://coingate.com/blog/post/crypto-payment-reconciliation ; publisher CoinGate (processor, Lithuania, claims MiCA authorisation); posted 29 Jul 2026, updated 24 Aug 2026; author Vilius Barbaravicius; ~1,400-1,500 words.
- Outline: what reconciliation is / why crypto harder than card / unique address per customer or invoice / automating with callbacks and statuses / exchange-rate timing / month-end / 5 FAQs / short version.
- Matching: unique deposit address per customer/invoice ("payment channels") is the core; generic "invoice numbers, amounts, dates". No memos/destination tags.
- Confirmations: not explained (only status name "confirming").
- Under/over: flagged as mismatch source (overpayments "by a few cents" per search snippet), no policy/thresholds.
- Webhooks: callbacks; says make handler idempotent; verify by calling order-details endpoint. No signatures, no retries.
- Fees/conversion: network gas flagged ("Unreconciled gas is one of the most common reasons..." - unsourced); fiat settlement vs holding crypto; IFRS IC 2019 agenda decision cited without link (overstated as "concluded").
- Finance: fiat value + order ID for audit trail; no export formats / ERP.
- Bias: heavy CoinGate CTAs, own ledger API post.
- Gaps: confirmation thresholds per chain, tags/memos, signatures/retries, refunds, US GAAP (ASU 2023-08), ERP mapping.

### B. Transak - "How to Reconcile Stablecoin Payments Into Your AP System"
- URL: https://transak.com/blog/stablecoin-payments-ap-reconciliation (also /eu/); 22 Aug 2026 (upd 25 Aug); Sankrit K.; ~2,000 words. AP (outgoing) focus, not AR.
- Outline: AP system / reconciliation in AP / why stablecoins break it / 4 methods (manual month-end, spreadsheet mapping IDs, reference carried end-to-end, one account per counterparty) / problem cases / what auditor asks / setup / where Transak fits / 8 FAQs.
- Matching: no remittance field on-chain; fallback amount/date/vendor (weak with similar invoices); recommends unique reference from bill passed to provider and returned by webhook. Memos: chain support varies, intermediaries may drop them.
- Confirmations: only "pick a book date (on-chain confirmation vs provider record) and be consistent".
- Partial/combined payments and failed/retried duplicates covered; overpayment not.
- Webhooks: settlement webhook writes back tx hash, settled amount, fee. No signature/retry detail.
- Fees/FX: record gross, fee, FX rate as separate lines; netting hides differences. Good point.
- ERP: names NetSuite, Sage Intacct, QuickBooks, Xero, Bill.com; says generally no native integration, build via API/webhooks.
- Auditor evidence section - good. Stats: none. Bias: "Where Transak fits", Talk to Sales.

### C. Bitwave - "Invoice Reconciliation Guide for Blockchain Payments" (blockchain-invoice-reconciliation)
- URL: https://www.bitwave.io/blog/blockchain-invoice-reconciliation ; Pat White; byline 20 Feb 2025, schema dateModified 2026-09-21; ~1,100-1,300 words.
- Outline: why common solutions fall short / how Bitwave automates (ERP integration, smart payment processing, automated reconciliation, real-world impact) / well-worn path / FAQs (3 empty).
- Matching: "automatically matches" - mechanism not explained. Confirmations, under/over, webhooks, gas: not covered. FX gains/losses calc mentioned. ERP generic (NetSuite/QBO not named). Audit trail, GAAP, KYT mentioned. "Fortune 100 CFOs" unsourced. Pure product pitch; 4+ demo CTAs; thin.

### D. Spark - "Payment Reconciliation" glossary
- URL: https://www.spark.money/glossary/payment-reconciliation ; no date/author; ~2,000-2,500 words.
- Outline: takeaways / what is / how it works (frequency, traditional, crypto) / blockchain advantage / tools (crypto accounting platforms, processor recon, on-chain analytics) / traditional vs crypto table / use cases (ecommerce multi-rail, cross-border B2B, stablecoin treasury, batch settlement) / risks (timing, fee opacity, multi-entity, regulatory, automation gaps).
- Matching: reference, amount, timestamp, tx hash; pseudocode with matched / amount_mismatch / unmatched; net of gas if receiver pays.
- Under/over: edge cases for human review. Webhooks: none. Fees: who pays gas, congestion spikes. Conversion: link payment+swap+swap fee+final as one event. ERP: NetSuite/QBO/Xero via platforms. Cadence: continuous.
- Stat: ">$33T stablecoin settlement volume 2025 (Artemis)" - no link, UNVERIFIED. Bias: Spark/Lightning-ish promotion of on-chain settlement.

### E. BitPay developer docs - Invoice States + Invoice Webhooks (IPN)
- URLs: https://developer.bitpay.com/docs/invoice-states ; https://developer.bitpay.com/docs/invoice-webhooks ; both updated 2025-09-22.
- States: new (15-min window) -> paid (not a guarantee) -> confirmed (fulfil here) -> complete (credited; BTC ~2 confs ~20 min); expired; invalid (paid but unconfirmed within 1 h; can later recover).
- Exceptions: paidPartial (not credited, refunded to customer), paidOver (excess refunded). Only invoice amount credited.
- transactionSpeed high/medium/low trade-off between speed and fraud risk; credited for settlement only at complete.
- IPN: default for paid/confirmed/complete; expects HTTP 200 empty body; retries until success or gives up (no schedule given); confirmed IPN may be skipped (node outage) -> also watch complete; **IPNs are NOT signed** -> treat as trigger and GET /invoices/:id; don't rely on IP whitelisting; HTTPS; can resend via POST /invoices/:id/notifications. Idempotency not addressed (inference: retries imply duplicates).
- Excellent primary-source material for under/over & "trigger then re-fetch" pattern.

### F. Coinbase - Commerce webhooks (via Hookdeck guide) + Coinbase Business Checkout webhooks (official)
- Official Commerce docs URLs 404'd (docs.cdp.coinbase.com/commerce/...). Used Hookdeck guide (https://hookdeck.com/webhooks/platforms/guide-to-coinbase-webhooks-features-and-best-practices, no date/author shown) - SECONDARY source; verify before citing.
  - Events: charge:created, pending (detected on-chain), confirmed, failed, delayed, resolved (previously under/overpaid then resolved).
  - Signature: X-CC-Webhook-Signature = HMAC-SHA256 of raw body with shared secret; verify raw body; timing-safe compare.
  - Retries: exponential backoff up to 3 days, max interval 1 h (per Hookdeck; UNVERIFIED vs official).
  - Idempotency: charge code + event type key; ack 200 fast, process async; derive state from timeline array.
- Official Coinbase Business Checkout webhooks (https://docs.cdp.coinbase.com/coinbase-business/checkout-apis/webhooks; no last-updated; samples dated Sep-Nov 2025): events checkout.payment.success/failed/expired, checkout.refund.success/failed; X-Webhook-Signature with t/h/v1, HMAC-SHA256 over timestamp+headers+raw payload; reject >5 min old (replay protection); X-Hook0-Signature deprecated; fulfil on webhook or poll to terminal status, not on redirect. No under/overpaid statuses; no retry policy stated; idempotency not covered.
- Note: Coinbase Commerce appears to be transitioning toward Coinbase Business checkout APIs (inferred from doc structure; UNVERIFIED - do not assert deprecation).

### G. Circle - Payment intent states (CPN managed payments)
- URL: https://developers.circle.com/cpn/managed-payments/references/payment-intent-states.md ; no date.
- Intent states pending/paid/failed/expired; continuous (no amount/expiry) vs transient intents; per-payment states; **late payments after expiry are still credited but don't match the intent** -> must reconcile separately; failed payments have no webhook; Singapore Travel Rule statuses (compliance_review, awaiting_pii, compliance_denied). Under/overpaid not covered.
- Useful for "payment intent" model and late-payment edge case.

### H. Stripe - Stablecoin payments docs
- URL: https://docs.stripe.com/payments/stablecoin-payments ; no date shown.
- Accepts USDC on Tempo, Ethereum, Solana, Polygon, Base; USDP (ETH, SOL; US only); USDG (ETH; US only). Presentment USD. Settles to Stripe balance in local fiat -> reconciliation collapses into normal Stripe balance transactions. Refunds in stablecoin to original wallet. No disputes/chargebacks. 10,000 USD per-transaction limit. US + private preview EU/HK/MX/CH. Payout timing "varies by network".
- Point for article: "fiat-settled processor" model removes most on-chain reconciliation; self-hosted / direct wallet gateways do not.

### I. AICPA practice aid (landing page only) - see above. PDF members-only; not read.

### Search-snippet-only (not read in full; treat as unverified)
- Cregis (Jun 2026, 2 posts; 403): no standard reference structure across chains; match at ingestion before ledger; explicitly model underpaid/overpaid in state machine.
- Elliptic "corpus" pages: confirmation thresholds per chain/asset, pending/failed/replaced tx, decimal/rounding, wrapped/bridged assets; 3-way match for crypto supplier invoices; vendor wallet directory. These look like auto-generated SEO corpus pages on elliptic.co - low trust.
- Shift4 help: fields per payment (tx hash, confirmation timestamp, crypto amount).
- CoinGabbar: match on invoice + payer + token + chain + tx hash + amount; many hashes -> one invoice.
- FIS tip sheet / IQPC PDF: reconciliation to 18 decimals (ERC-20 typical) - UNVERIFIED.
- bikes.fan pages: machine-generated spam; ignore.

## 3. Cross-competitor gaps (opportunity)
1. **Confirmation/finality policy per chain** - nobody gives a table (BTC confs, Ethereum/L2 finality, Tron, Solana commitment levels) or explains reorg risk and "detected vs confirmed vs credited vs settled" as separate ledger states. (BitPay gives BTC-only.) Any numbers we add must be sourced to chain docs.
2. **Webhook engineering** - only BitPay/Coinbase docs cover it; no blog combines: signature verification (HMAC raw body / unsigned IPN -> re-fetch), retries & duplicates, idempotency keys, out-of-order events, replay windows, polling fallback, dead-letter queue, and a nightly full re-sync against chain + provider.
3. **Under/overpayment & late payment policy** - competitors flag but give no rules: tolerance bands (fixed/percent), top-up windows, auto-refund vs credit-note vs customer balance, late payment after quote expiry (Circle), multiple tx per invoice, one tx for many invoices, wrong-token/wrong-chain deposits.
4. **Matching key hierarchy** - put it together: unique address (HD-derived / per-invoice) > memo/destination tag (XRP/XLM/TON/ATOM-style chains, exchange-withdrawal pitfalls) > payment-intent ID > amount+time window (unique cents trick) > manual queue. Nobody gives a decision table.
5. **Fees and FX on the books** - gross vs net, network fee vs processor fee vs conversion spread vs sweep/gas-to-consolidate costs (nobody mentions sweeping costs from per-invoice addresses), rate source and timestamp (quote rate vs receipt rate), rounding/decimals (6 vs 18).
6. **Data model / ledger schema** - a concrete reconciliation record (order_id, intent_id, chain, token contract, address, tx_hash, log index, amount_raw, decimals, confirmations, fiat_rate, rate_source, fee lines, status, matched_by) + double-entry journal examples. None show it.
7. **Finance-team outputs** - exception queue, aging, daily vs month-end close, audit evidence pack (tx hash, explorer link, rate snapshot), ERP sync patterns (NetSuite/Xero/QBO via API, not CSV). Mention ASU 2023-08 (fair value for in-scope crypto assets; nonauthoritative AICPA aid) carefully and recommend accountant review; no competitor covers US GAAP properly (CoinGate cites IFRS only).
8. **Build vs buy / architecture choice** - fiat-settling processor (Stripe/BitPay: little on-chain recon) vs non-custodial self-built gateway (full recon burden). Fits the agency's service page naturally and no competitor is neutral (all sell their product).
9. **Refunds and reversals in the ledger** - refunds paid in crypto at a different rate, failed refunds, chargeback absence.
10. **Compliance hooks** - KYT/sanctions screening holds (Circle compliance statuses) as a reconciliation state; Travel Rule.
11. **Freshness/E-E-A-T** - most pages lack sources, dates (Spark), or have empty FAQs (Bitwave). A dated, sourced article with linked primary docs would stand out.

## Accuracy cautions for the writer
- Do not state Coinbase Commerce retry schedule as fact without official doc (Hookdeck only).
- Do not claim BitPay signs IPNs (docs say it doesn't).
- Stripe stablecoin token/network list and $10k limit are from docs at fetch time; recheck before publish.
- AICPA practice aid content not read (members-only); cite only existence/date/scope from landing page.
- Spark's $33T stat is unsourced on page; avoid.
- No volumes/difficulty available.
