# Research report: Institutional Crypto Exchange Architecture

Research date: 21 December 2026. Market: United States, English.

## 1. Services supported (set by the brief)

| Service | Template | Before this article |
|---|---|---|
| /services/crypto-exchange-development | Content page (`crypto-exchange-development-seo/07-…md`) | Full exchange stack: components, matching engine, sequencing and recovery, ledger, wallets, liquidity, APIs. No institutional guide linked. |
| /services/crypto-exchange-institutional-features | Legacy entry in `data/services.ts` | FIX integration, sub-accounts, portfolio margin, RFQ block desk; no supporting blog. |
| /services/crypto-exchange-market-microstructure | Legacy entry in `data/services.ts` | Spread, depth, market impact, fee schedules, order types, latency tiers; no supporting blog. |

## 2. Existing site coverage and cannibalization

- **Exchange development page** already explains components, price-time matching, order types, self-trade prevention, sequencing/journaling/replay, the ledger and wallet tiers. The article links to it for those topics and does not repeat them. It adds what that page lacks: execution-model choice (pro-rata, LMM, RFQ, auctions), the full pre-trade control set and where each runs, drop copy, execution-quality metrics, off-exchange settlement and surveillance.
- **/process/crypto-exchange-matching-engine** covers order book data structures. Linked, not repeated.
- **Institutional features and microstructure pages** cover FIX message types, sub-account schemas and fee schedules with code. The article stays at architecture level and links to them.
- No existing blog targets "institutional crypto exchange architecture" or its secondary terms (checked `data/blogs.ts` and the content-page sources).

## 3. SERP and competitor review

Queries run (WebSearch, US English):
1. "institutional crypto exchange architecture matching engine risk controls settlement"
2. "institutional crypto exchange development"
3. "crypto exchange matching engine architecture order book"
4. "off-exchange settlement crypto institutional tri-party custody ClearLoop Fireblocks Off Exchange"

Competitors reviewed:

| # | Page | Read | Strengths | Weaknesses |
|---|---|---|---|---|
| 1 | ChainScore, "How to Architect a Platform for Institutional Crypto Trading" (chainscorelabs.com) | In full | FIX, credit lines, kill switch mentioned | Price-time only; latency and throughput numbers without sources |
| 2 | Kajol Shah, "Architecture Decisions When You're Asked to Build a Crypto Exchange" (dev.to, Dec 2025) | In full | Plain build-vs-buy framing | Generic; no institutional controls, settlement or surveillance |
| 3 | Fireblocks, "Buyer's Guide for Exchanges" (fireblocks.com/report/buyers-guide-exchanges) | In full | Custody and off-exchange settlement detail | Vendor guide; leaves matching and risk to the exchange; vendor statistics |
| 4 | Riley Quinn, "Order Matching Engine: What Every Crypto Exchange Developer Must Know" (dev.to) | In full | Price-time and pro-rata explained | Unsourced benchmark figures; no pre-trade controls or post-trade |
| 5 | AWS, "Build a digital assets exchange on AWS: a reference architecture" (aws.amazon.com/blogs/web3) | Search summary only (body not extractable) | Cloud component layout | Infrastructure-led; little on market design |
| 6 | Debut Infotech, "Crypto exchange development for institutional investors" | Search summary only (HTTP 403) | Institutional feature list | Sales page; no technical depth visible |
| 7 | B2Broker, AlphaPoint, Gemini and Coinbase institutional pages | Search summaries only | Product feature lists | Product marketing, not architecture guidance |

SERP intent: mixed. Commercial vendor pages (white-label and development firms) sit next to informational architecture guides. Searchers are founders, product owners and technical leads comparing approaches before a build or vendor choice.

## 4. Content gaps addressed (vs the SERP)

1. **The full pre-trade control set and where each control runs:** credit limits, size and price bands, throttles, self-trade prevention, cancel-on-disconnect, dead man's switch, kill switch. Competitors mention one or two; none say that credit must be reserved in the sequenced path.
2. **Execution models beyond price-time:** pro-rata, allocation, LMM, RFQ, block trades and call auctions, compared in one table with primary-source definitions (CME).
3. **Execution-quality measurement:** formulas for quoted and effective spread, depth at N bps, slippage against arrival and markouts. Competitors claim "deep liquidity" without saying how to measure it.
4. **Drop copy and session separation:** order entry, market data and drop copy, each with its own failure mode, plus certification. Not covered by any competitor reviewed.
5. **Surveillance as an architecture component:** full event stream, linked-account identity, separation from proprietary desks, with US statutory definitions of spoofing and wash sales. Competitors give it one line at most.
6. **Sourced, number-free claims:** every control is tied to a public exchange or regulator document; no latency, volume or liquidity figures.

## 5. Keyword strategy (no metrics)

Search volume, keyword difficulty and CPC are **not available**: no keyword tool was connected in this session (Ubersuggest needs authorization), so no metrics are stated anywhere in this package. Selection is based on SERP review, competitor headings and terms used in primary documentation.

| Type | Keyword | Section |
|---|---|---|
| Primary | institutional crypto exchange architecture | Title, H1, intro, meta, reference architecture H2 |
| Secondary | institutional crypto trading platform | "What Changes When the Clients Are Institutions", FAQ 1 |
| Secondary | crypto exchange matching engine architecture | Reference architecture; execution models |
| Secondary | crypto exchange order book architecture | Execution models (order book, FIFO, pro-rata) |
| Secondary | institutional crypto trading infrastructure | Connectivity; reliability; CTA |
| Secondary | cryptocurrency exchange liquidity management | "Liquidity Management and Execution Quality", FAQ 5 |
| Supporting | pre-trade risk controls | Pre-trade H2, FAQ 3 |
| Supporting | self-trade prevention | Pre-trade table and paragraph |
| Supporting | cancel on disconnect / dead man's switch | Pre-trade paragraph |
| Supporting | FIX drop copy | Reference architecture; connectivity |
| Supporting | off-exchange settlement | Custody H2, FAQ 4 |
| Supporting | RFQ vs order book | Execution model table |
| Supporting | pro-rata matching algorithm | Execution models, FAQ 2 |
| Supporting | execution quality / slippage | Metrics table |
| Supporting | market surveillance spoofing wash trading | Surveillance H2 |
| Supporting | market maker program | Liquidity H2 |

## 6. Internal links

Out: /services/crypto-exchange-development (4 links including CTA), /services/crypto-exchange-institutional-features, /services/crypto-exchange-market-microstructure, /process/crypto-exchange-matching-engine, /partners/blockchain-partner-fireblocks, /services/crypto-exchange-aml-compliance. All return 200 locally.

In: exchange development page (liquidity section sentence), and `relatedGuides` on the institutional-features and microstructure entries.
