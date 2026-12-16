# 02 Competitor and SERP Research

Web search on 16 December 2026 for "crypto bridge transaction tax reporting matching cross-chain transfers cost basis", "cross-chain transaction reconciliation bridge transfers accounting" and "wrapped token tax reporting cost basis bridged tokens". No rank-tracking tool was available, so this is qualitative.

## What ranks

- **Tax software blogs** (CoinTracker "accounting for bridged assets", CoinLedger "wrapped crypto taxes", Summ "bridging crypto tax", Koinly "are wrapped crypto tokens taxable", CryptoTrader.Tax, CoinTaxReporting, KoinX). Consumer intent: "is bridging or wrapping taxable?" They disagree on treatment and mostly say to ask a tax professional.
- **Tax software help centres**, which reveal how products match legs:
  - CoinTracker (link/unlink): link types Bridge, Transfer, Linked trade; manual Transfer link allowed when amounts are "within 15% of each other"; automatic cross-chain linking "depends on the protocol and blockchain".
  - Summ (send/receive/transfer): transfers group with a 12-hour window (send before receive) or 1-hour (send after receive), 5% amount tolerance; unmatched legs can produce "Missing Purchase History" and a $0 acquisition cost.
  - Summ (bridging): bridge legs group automatically "within a 24-hour window", "up to 5% tolerance", next chronological Bridge In.
  - CoinTracking (wrapped / cross-chain / bridged): user records Swap (non-taxable) or Trade (taxable), then withdrawal and deposit; "check with your tax advisor".
  - Koinly (transfers between own wallets): **HTTP 403 to automated fetches; not read and not cited.**
- **Practitioner and data-vendor pages** (Elliptic corpus pages, an ameblo.jp guide) and one academic paper on bridge accounting invariants (arXiv 2410.01107).

## Gap

All of the ranking content is written for taxpayers using a product. None explains how to *build* matching: which identifiers each bridge exposes, evidence strength, integer fee and decimal handling, failure and retry paths, provenance records, test cases or audit trails. The fixed windows used by consumer tools (24 hours) do not fit documented slow routes such as the 7-day OP Stack withdrawal. That engineering view is the article's angle.
