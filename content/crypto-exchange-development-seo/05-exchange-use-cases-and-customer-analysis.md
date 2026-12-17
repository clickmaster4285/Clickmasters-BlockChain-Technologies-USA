# 05 — Exchange Use Cases and Customer Analysis

## 1. Exchange product categories: requirements and ClickMasters evidence

The "ClickMasters evidence" column records only what the live site already says. Anything without evidence on the site is marked `[CONFIRM]` and must not appear as a confirmed service on the page.

| # | Category | Core technical requirements | Main extra complexity | ClickMasters evidence (site) | Treatment on page |
|---|---|---|---|---|---|
| 1 | **Centralized exchange (CEX)** | Matching engine, order book, double-entry ledger, wallet and custody stack, KYC/AML integrations, REST/WebSocket APIs, web and mobile apps, admin | Custody, reconciliation, uptime, compliance operations | Target page: "matching engines in Go… HSM/MPC wallet infrastructure, KYC/AML integration (Jumio, Chainalysis), REST/WebSocket APIs, iOS and Android apps". Depth pages: matching engine, cold storage, KYC/AML, market microstructure | **Core service** |
| 2 | **Decentralized exchange (DEX)** | AMM or on-chain order book contracts, router, frontend, indexer, LP management | Smart contract security, MEV, liquidity bootstrapping | Target page: "AMM protocols (constant product, concentrated liquidity, StableSwap…)". /services/defi-development-company, /services/concentrated-liquidity-market-making, /services/defi-mev-protection | Core service (short section, linked out) |
| 3 | **Hybrid exchange** | Off-chain matching, on-chain settlement contracts, user-controlled or escrowed balances, proofs or settlement batching | Trust model, settlement latency, failure modes when matching and settlement disagree | No explicit site claim | Explain it, plus `[CONFIRM]` |
| 4 | **P2P exchange** | Ad and order book for offers, escrow (custodial or contract), payment-method handling, chat, dispute resolution, reputation | Fraud, chargebacks, dispute operations | Not on the site (/services/blockchain-p2p-lending-platform is lending, not exchange) | `[CONFIRM]` |
| 5 | **White-label exchange** | Licensed prebuilt software, branding, configuration, integrations | Vendor lock-in, source access, upgrade dependency | /comparison/crypto-exchange-white-label-vs-custom exists. The current target FAQ quotes white-label timelines | Explained as an option compared with custom builds. `[CONFIRM]` whether ClickMasters resells or customises white-label software |
| 6 | Spot trading platform | The CEX core | — | Implied by CEX | Core |
| 7 | Margin trading | Borrowing/lending ledger, collateral valuation, margin calls, liquidation | Risk engine, price index, legal treatment | Not explicit | `[CONFIRM]` |
| 8 | Futures and perpetuals | Contract specs, mark price/index, funding, liquidation engine, insurance fund, ADL | A full derivatives risk stack. Heavily regulated (CFTC in the US) | /services/defi-perpetuals-architecture (on-chain perps) | `[CONFIRM]` for CEX derivatives. Link the DeFi perps page for on-chain |
| 9 | OTC desk | RFQ, quote streaming, credit limits, settlement workflows | Counterparty and settlement risk | /services/crypto-exchange-institutional-features | Short mention + link. `[CONFIRM]` |
| 10 | Institutional trading platform | FIX API, sub-accounts, permissions, reporting | Connectivity and SLAs | Same institutional features page | Short mention + link |
| 11 | Crypto brokerage | Routing to external venues, client accounts, best-execution logic | Execution quality, regulation | Not explicit | Mention only under liquidity/routing |
| 12 | Tokenized asset trading | Transfer-restricted tokens, investor eligibility checks, possibly an ATS or regulated venue | Securities law | /services/asset-tokenization-platform | Link only. Don't present it as an exchange offering |
| 13 | Multi-asset platform | Instrument model, multiple settlement paths | Product scope | Not explicit | Not featured |

## 2. Target audiences

| Audience | What they're building | Top concerns | What the page must show |
|---|---|---|---|
| **Crypto exchange founders and fintech startups** | A new CEX or hybrid venue | Total cost, time to launch, licensing uncertainty, liquidity at launch | Clear model comparison, an honest software-vs-licence-vs-liquidity split, deliverables, a phased roadmap |
| **Existing financial service providers** (brokers, payment firms, neobanks) | Adding crypto trading for existing customers | Integration with core systems, custody choices, regulatory fit | Custody options (in-house vs custody provider), APIs, integration approach, compliance integrations |
| **Brokerage companies** | Crypto trading routed to external venues | Execution quality, uptime, reporting | Liquidity aggregation and routing, FIX/REST connectivity |
| **Institutional trading businesses** | OTC/RFQ, prime-style features | FIX, credit limits, settlement, audit trails | Institutional features link, ledger and audit-trail explanation |
| **Web3 entrepreneurs and DeFi teams** | DEX or hybrid | Contract security, MEV, liquidity incentives | DEX section, audit approach, links to DeFi pages |
| **Tokenization platforms** | Secondary trading for tokenized assets | Eligibility checks and transfer restrictions, securities law | Link to tokenization. Note on regulated-venue requirements |
| **Companies evaluating white-label** | Fast launch | Lock-in, source ownership, customisation limits | The custom vs white-label section |

## 3. Customer pain points and how the page answers them

| Pain point | Where it's answered (07) |
|---|---|
| Choosing between CEX, DEX and hybrid | "Types of exchanges" table: custody, execution, settlement, liquidity, operating burden |
| Uncertainty about architecture | "How a crypto exchange is put together", a component-by-component walkthrough |
| Security and custody risk | Wallet and custody H2, Security H2 |
| Matching engine performance | Matching engine H2, including "how to judge performance claims" |
| Liquidity at launch | Liquidity H2: what software does and what software can't do |
| Compliance uncertainty | Compliance H2 + licensing FAQ: integration vs programme vs licence |
| Third-party integrations | APIs and integrations H2 |
| API reliability for algorithmic traders | APIs H2 (snapshots and diffs, sequence numbers, rate limits) |
| Scalability | Infrastructure H2 |
| UX and mobile | Web, mobile and admin H2 |
| Operations and monitoring | Admin + infrastructure + maintenance H2s |
| Vendor lock-in and source ownership | Custom vs white-label H2, Deliverables H2. `[CONFIRM]` IP and source-code terms |
| Maintenance and upgrade cost | Maintenance H2 + cost FAQ |

## 4. Buying concerns ranked by likely weight

1. **"Will it hold customer funds safely?"** Custody, withdrawal controls and ledger integrity.
2. **"Can I legally launch it where I want?"** Licensing is outside software scope, but the page has to address it honestly.
3. **"Will anyone trade on it?"** Liquidity.
4. **"What will it cost, and when will it be live?"** Cost drivers and phasing.
5. **"Will I own and control it?"** Source code, IP and vendor independence.
6. **"Will it stay up and fast?"** Architecture and testing.

## 5. Positioning opportunities

- **Lead with what competitors gloss over:** the ledger and the withdrawal pipeline. That's where exchanges actually lose money.
- **Separate three things nobody separates:** software, licensing and liquidity. The page states clearly what ClickMasters delivers (software and integrations) and what the operator must arrange (licences, compliance programme, banking, liquidity capital or market makers).
- **Treat performance claims honestly.** Explain how throughput and latency should be measured, and offer to benchmark against the client's own workload. No headline TPS figure.
- **Frame derivatives as a separate risk system,** not as a checkbox feature.
- **Promise ownership,** pending confirmation: source code, documentation and runbooks handed over.
