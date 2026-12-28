# 00 — Research Report: Crypto Market Surveillance

**Date:** 28 December 2026. **URL:** /blogs/crypto-market-surveillance

## 1. Cannibalization

| Page | Owns | Decision |
|---|---|---|
| /services/crypto-exchange-market-microstructure (live, 200) | Spread, depth, market impact, fee tiers, order types, latency | No mention of surveillance, wash trading or spoofing. Distinct. Linked for fees and rebates |
| /services/crypto-exchange-development (live, 200) | "crypto exchange development company" | One short paragraph on surveillance. Commercial; linked |
| /services/crypto-exchange-regulatory-strategy (live, 200) | US licensing roadmap | No surveillance content; linked |
| /blogs/institutional-crypto-exchange-architecture | Institutional matching, risk controls, settlement | Closest overlap: a four-bullet surveillance section. New post covers what it only lists |
| /blogs/crypto-aml-red-flags, /services/crypto-exchange-aml-compliance, /blogs/crypto-exchange-customer-risk-rating | AML and customer risk | Separate topic; one comparison table, linked |

No page had "crypto market surveillance" as a primary keyword.

## 2. Keyword evidence

Volume, CPC and difficulty: **not available**. Google Trends returned HTTP 429. US autocomplete (28 December 2026) shows that a phrase is searched, not how often.

| Phrase | Google autocomplete | Use |
|---|---|---|
| **crypto market surveillance** | exact phrase; also suggested for two other queries | Primary |
| crypto trade surveillance | exact phrase, plus "jobs" | Secondary |
| wash trading detection; how to detect wash trading | yes | Secondary |
| how to detect spoofing (trading) | yes, mixed with phone, email and GPS spoofing | Secondary, qualified with "order book" |
| layering and spoofing, plus "difference" | yes | FAQ |
| market surveillance system / software; trade surveillance software | yes, wider finance | Secondary; vendor intent, not targeted |
| crypto market abuse | yes, plus MiCA and FCA | Secondary |
| crypto exchange market surveillance; crypto market manipulation detection; cryptocurrency wash trading detection; crypto exchange surveillance system; crypto spoofing detection; order book surveillance; crypto trading anomaly detection; automated market surveillance software; how crypto exchanges detect wash trading; the other long-tail candidates | none for the exact phrase | Covered as topics, not targeted |

**Intent:** informational with vendor pages mixed in. **Audience:** exchange founders, trading infrastructure teams, compliance leads.

## 3. Competitors

Results came from a US web search tool, not Google itself, so no ranking positions are claimed.

| Page | Type | Covers | Missing |
|---|---|---|---|
| [IoT Digital Twin PLM: trade surveillance architecture](https://iotdigitaltwinplm.com/trade-surveillance-market-abuse-detection-spoofing-layering-wash-trading-mar-architecture-2026/) | Technical article, ~6,900 words | Architecture, a layering detector, false-positive arithmetic, MAR | Traditional markets; no wash trade code; detector not run against honest traders; no crypto rules |
| [Coincub: wash trading on DEXs](https://coincub.com/blog/wash-trading-dexs/) | Article, ~3,300 words | On-chain heuristics, graphs | No order books or exchange systems |
| [Eventus: surveilling crypto futures and OTC](https://www.eventus.com/cat-article/the-challenges-of-surveilling-crypto-futures-and-otc-markets) | Vendor post, ~1,900 words | Why crypto differs, AI uses | No architecture or rules |
| [Kaiko: market surveillance](https://www.kaiko.com/use-cases/market-surveillance) | Vendor page, ~650 words | Use cases by client type | No method |
| [Solidus Labs](https://www.soliduslabs.com/) | Vendor page | Product scope | No method |
| [GARP: surveillance sells in crypto](https://www.garp.org/risk-intelligence/culture-governance/surveillance-sells-in-crypto-sector) | Trade article, ~1,850 words | Vendor adoption around 2019 | Dated; not technical |
| [Deloitte: manipulation and surveillance trends](https://www.deloitte.com/us/en/services/consulting/articles/emerging-trends-in-digital-assets-manipulation-and-surveillance.html) | Consulting page, ~1,100 words | Scheme types | No design |

Could not open: Elliptic articles (404), Nasdaq and Kraken (no response), A-Team Insight and CEPR (403).

**Gaps filled:** rules run against honest market makers; effect of account linking; a tested ring detector; a rule that failed first and why; feed completeness limits; graded account links; crypto-specific regulatory table; build or buy.

## 4. Links

Service pages (exactly three): crypto-exchange-development, crypto-exchange-market-microstructure, crypto-exchange-regulatory-strategy, with one back-link each. Blogs: AML red flags, institutional architecture, customer risk rating.
