# 02 — Competitor Research

**Queries checked (9 December 2026):** "crypto tax reporting integration 1099-DA software for exchanges", "1099-DA reporting engine cost basis lot tracking build exchange broker compliance solution", "DeFi protocol tax reporting API transaction export for crypto tax software developers". No rank-tracking tool was connected; results come from web search result sets.

## Who ranks

| Result type | Examples | Typical quality (rubric in file 10) |
|---|---|---|
| Broker-side reporting vendors | Sovos (1099-DA on its crypto tax platform, IRIS filing), Wolters Kluwer GainsKeeper for Digital Assets, CoinTracker enterprise broker suite | ~45. Clear on the form, but product pages: no build detail, no reconciliation design, claims unverified |
| Consumer tax tools and their blogs | Koinly, CoinTracker, CoinLedger "best tax software for Form 1099-DA", CoinTracking "Form 1099-DA" | ~40. Aimed at taxpayers, not at the broker building the data; affiliate-style rankings |
| Tax and accounting press | Bloomberg Tax ("New crypto tax form requires tax pros to keep asset inventories"), Thomson Reuters ("Form 1099-DA debut will test broker, taxpayer readiness"), The Tax Adviser ("Navigating the Form 1099-DA reporting maze", March 2026), Forvis Mazars (September 2026) | ~50. Accurate and dated, but for practitioners: what the form means, not how to build it |
| Data-API docs | Etherscan "tax and accounting" guide, Zerion API blog, Tatum, Bybit tax API, Octav export guide | ~35. Useful for ingestion, no tax rules, vendor claims |
| Agency pages | Generic "crypto tax software development" pages | ~30. Feature lists, no 2025–2027 dates, often still describe the DeFi broker rule as pending |

## Gaps no competitor covers

1. **One dated timeline from 2024 to 2027** joining T.D. 10000, the DeFi rule repeal, Notice 2025-33, the first filing season, Notice 2026-20 and the electronic-statement proposal, each tied to what the system must do.
2. **A field-by-field map** from Form 1099-DA boxes to where the data lives in a broker's systems.
3. **Wallet-by-wallet basis as an engineering rule** (no pooling, earliest first, customer data for lot choice only), with a working sketch.
4. **Reconciliation checks** before filing and how corrections are produced.
5. **What DeFi teams should build** now that they are not filers: exports with event types, not tax treatment.
6. **Who does what** between engineers and tax advisers.
7. **Backup withholding, TIN matching and state filing** as build items with dates.

## Positioning that follows

A page for the engineering, finance and tax leads at brokers and exchanges who have to make the forms correct, and for DeFi and wallet teams who need exports. It treats the rules as inputs (dated, sourced, owned by the client's advisers) and spends its depth on data, lots, reconciliation and process.

## Sources

- https://sovos.com/taxapedia/?p=46
- https://www.wolterskluwer.com/en-ca/solutions/gainskeeper
- https://business.cointracker.io/blog/clarity-in-time-for-1099-das
- https://coinledger.io/tools/best-tax-software-for-form-1099-da
- https://cointracking.info/blog/form-1099-da/
- https://news.bloombergtax.com/crypto/new-crypto-tax-form-requires-tax-pros-to-keep-asset-inventories
- https://tax.thomsonreuters.com/news/form-1099-da-debut-will-test-broker-taxpayer-readiness-in-transition-year/
- https://www.thetaxadviser.com/issues/2026/mar/navigating-the-form-1099-da-reporting-maze/
- https://www.forvismazars.us/forsights/2026/09/form-1099-da-digital-asset-basis-what-to-know
- https://docs.etherscan.io/resources/tax-and-accounting
- https://octav.fi/blog/export-crypto-transactions-tax-software.md
