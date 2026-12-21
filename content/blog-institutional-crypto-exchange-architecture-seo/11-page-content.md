# Institutional Crypto Exchange Architecture: Matching, Liquidity, Risk Controls and Settlement

A retail crypto exchange and an institutional one can share the same matching engine and still be very different systems. The difference is not mainly speed. Institutional clients (funds, market makers, brokers and trading firms) arrive with their own order management systems, credit arrangements, risk officers and auditors. They ask questions retail users never ask:

- What happens to my resting orders if my connection drops?
- Can my two strategies trade against each other?
- Where is my collateral while I trade?
- How do I reconcile every fill independently of the screen I traded on?

This guide is about the architecture that answers those questions. It assumes you know what an order book and a matching engine are (our [crypto exchange development](/services/crypto-exchange-development) page covers the core components: gateway, sequencer, matching engine, ledger and wallets). Here we cover what institutional trading adds:

- the choice of execution model, not only price-time priority;
- the pre-trade controls institutions expect, and where they run;
- connectivity for order entry, market data and drop copy;
- liquidity programmes and how to measure execution quality;
- custody and off-exchange settlement;
- surveillance and operations.

It is written for exchange founders, fintech product owners, institutional trading operators and the technical teams evaluating a build. It contains no performance or liquidity promises: those depend on your hardware, your workload and the market makers you sign. Nothing here is legal advice.

## What Changes When the Clients Are Institutions

| Area | Retail-first exchange | Institutional exchange |
|---|---|---|
| How clients connect | Web and mobile apps, REST and WebSocket | APIs plus FIX sessions from the client's order management system, separate market-data and drop-copy sessions |
| Account structure | One user, one account | Master accounts with sub-accounts per fund or strategy, scoped API keys, separate trading and withdrawal permissions |
| Funding | Prefunded balances on the exchange | Prefunded, credit lines, or collateral held with a third-party custodian (off-exchange settlement) |
| Risk controls | Balance check and basic order validation | Credit limits, size and price limits, throttles, self-trade prevention, cancel-on-disconnect, kill switches |
| Execution models | Continuous order book | Order book plus RFQ, block trades and auctions |
| Post-trade | Trade history in the app | Real-time drop copy, settlement reports, reconciliation files, audit-ready records |
| Liquidity | Users and a market maker | Contracted market makers with obligations, measured execution quality, often external venue connectivity |

Each row is a design decision with consequences for the rest of the system. The rest of this guide takes them in the order they affect the architecture.

## A Reference Architecture for Institutional Trading

The core path stays simple: every command enters through a gateway, receives a position in one ordered sequence, passes risk checks and reaches the matching engine for its market. Matching emits events that everything else consumes. What institutional trading adds sits around that path:

- **Three kinds of session.** Order entry (REST, WebSocket or FIX), market data, and a read-only drop copy that sends execution reports for everything an account does, whichever session placed the order. Coinbase Exchange, for example, documents a FIX Drop Copy session that "provides execution reports for orders placed through other FIX sessions or the REST API" and accepts no order entry messages ([Coinbase Exchange FIX Drop Copy](https://docs.cdp.coinbase.com/exchange/fix-api/drop-copy.md)).
- **An account and credit service** that holds the hierarchy (firm, sub-account, trader, API key) and the limits at each level.
- **A pre-trade risk stage** in the sequenced path, not beside it (see below).
- **Settlement connectors** to custodians and off-exchange settlement networks, alongside the exchange's own wallets.
- **A surveillance pipeline** that consumes every order event, including cancels and amendments, not only trades.

The ordering detail that matters most: a credit or balance check must reserve funds in the same sequence that matching uses. If risk checks run asynchronously beside the engine, two orders that each pass on their own can together exceed a limit. Keeping the check in the sequenced path, with a reservation that matching later consumes or releases, removes that race. The deterministic sequencing, journaling and replay that make this possible are described on our [crypto exchange development](/services/crypto-exchange-development) page, and our [matching engine guide](/process/crypto-exchange-matching-engine) covers the data structures.

## Choosing Execution Models: Order Book, RFQ, Auctions and Blocks

Price-time priority (first in, first out at each price) is the default for crypto spot books, but it is one choice among several. CME Group documents several matching algorithms side by side ([CME, Supported Matching Algorithms](https://cmegroupclientsite.atlassian.net/wiki/spaces/EPICSANDBOX/pages/457218479/Supported+Matching+Algorithms)):

- **FIFO** "uses price and time as the only criteria for filling an order".
- **Pro-rata**: "an incoming aggressor order's quantity is multiplied by each resting order's pro-rated percentage", with fills rounded down and any residual allocated FIFO.
- **Allocation and threshold pro-rata** variants give the first order to improve the price a priority share.
- **Lead market maker (LMM) allocation**, where designated market makers "are each allocated a configurable percentage of an aggressor order quantity".

The algorithm is a market-design lever. FIFO rewards speed and early quotes. Pro-rata rewards size, which can draw larger quotes but also encourages traders to over-post. An LMM allocation gives contracted market makers a reason to quote continuously.

The order book is also not the only venue for every trade:

| Model | How it works | Best for | Design cost |
|---|---|---|---|
| Continuous order book (FIFO or pro-rata) | Orders match as they arrive against resting liquidity | Liquid pairs, price discovery, algorithmic and market-maker flow | Matching, market data and fairness controls must be right under load |
| Request for quote (RFQ) | A client asks selected liquidity providers for a price; it accepts one | Large or illiquid trades that would move a thin book | Counterparty selection, quote expiry, last-look rules and audit of every quote |
| Block trades | Two parties agree a trade privately and report it to the venue | Negotiated size between known counterparties | Reporting, price validation against the book, credit and settlement checks |
| Call auction | Orders collect for a period and cross at one price | Opening a market, reopening after a halt, very illiquid assets | An auction state machine, indicative price publication, uncrossing rules |

A practical institutional venue often runs a FIFO book for liquid pairs, RFQ or blocks for size, and auctions to reopen markets after a pause. CME, for instance, lists "Velocity Logic", which suspends a market "if an execution occurs outside a predefined point value within a predefined time period", among its market integrity controls ([CME, Market Integrity Controls](https://cmegroupclientsite.atlassian.net/wiki/spaces/EPICSANDBOX/pages/457216065/Market+Integrity+Controls)). Whatever you choose, every model must post to the same ledger and the same surveillance stream. Our [institutional exchange features](/services/crypto-exchange-institutional-features) page shows an RFQ block desk data flow.

## Pre-Trade Risk Controls Institutions Expect

Institutional clients will ask what stops a runaway algorithm, a typo or a dropped connection from causing losses. In US equities, broker-dealers with market access must have controls that "prevent the entry of orders that exceed appropriate pre-set credit or capital thresholds" and "prevent the entry of erroneous orders, by rejecting orders that exceed appropriate price or size parameters" ([SEC Rule 15c3-5](https://www.law.cornell.edu/cfr/text/17/240.15c3-5)). That rule does not govern crypto exchanges, but it is a useful benchmark: institutional clients and their brokers will expect at least the same categories.

| Control | What it prevents | Where it runs |
|---|---|---|
| Credit and position limits per firm, sub-account and key | Exposure beyond what the client or the venue agreed | Sequenced risk stage, with reservations |
| Maximum order size and notional | Fat-finger orders | Risk stage, per order |
| Price bands around a reference price | Orders far from the market, erroneous prints | Risk stage, using a mark or index price |
| Message throttles | Runaway algorithms flooding the gateway | Gateway, per key and session |
| Self-trade prevention | A firm's own orders matching each other | Matching engine |
| Cancel-on-disconnect | Stale orders resting after a client loses its connection | Session layer, triggering cancels through the sequencer |
| Dead man's switch | Orders resting after the client's systems stop responding | Timer in the order service |
| Kill switch and mass cancel | Everything for an account, on demand | Admin and client APIs, sequenced like any command |
| Market circuit breakers | Disorderly moves across a market | Matching engine and market state machine |

Crypto venues already document most of these. Coinbase Exchange offers four self-trade prevention modes: decrease and cancel, cancel oldest, cancel newest and cancel both ([Coinbase Exchange, create order](https://docs.cdp.coinbase.com/api-reference/exchange-api/rest-api/orders/create-new-order.md)). Deribit's cancel-on-disconnect cancels "all orders created via this connection" when the connection closes, but not if the client logs out gracefully ([Deribit API](https://docs.deribit.com/api-reference/session-management/private-enable_cancel_on_disconnect.md)). Kraken's "Dead Man's Switch" cancels all client orders if the client stops resetting a countdown timer ([Kraken API](https://docs.kraken.com/api/docs/rest-api/cancel-all-orders-after)).

Three design points decide whether these controls work in practice:

- **Scope matches the account hierarchy.** Limits, self-trade prevention and kill switches need to apply at the right level: a market maker usually wants self-trade prevention across all its sub-accounts, while a fund administrator may want limits per strategy.
- **Controls are sequenced.** A mass cancel must take its place in the same sequence as orders, so there is never doubt about whether a fill happened before or after it.
- **Every rejection explains itself.** Institutional clients reconcile rejections as carefully as fills. Each one needs a stable reason code in the API, FIX and drop copy.

## Liquidity Management and Execution Quality

No software creates liquidity. Market makers and active traders do, under agreements and fee terms you negotiate. The architecture's job is to make liquidity possible and measurable:

- **Market-maker programmes.** Dedicated connectivity, maker fee tiers and, where you use them, LMM allocations. Each obligation (maximum spread, minimum size, minimum time in market) needs automated measurement so you can enforce the contract.
- **External liquidity and routing.** If you aggregate quotes from other venues or hedge internalised flow, you need venue connectors that keep local copies of external books in sync, a smart order router, and clear disclosure of how routed orders are handled.
- **Execution-quality measurement.** Publishable, repeatable metrics, calculated from your own trade and quote history.

The metrics institutions use to judge a venue are standard and simple to define:

| Metric | Definition | What it tells you |
|---|---|---|
| Quoted spread | (best ask − best bid) / mid-price | Cost of crossing the spread at the top of the book |
| Depth at N basis points | Resting quantity within N bps of the mid, per side | How large an order the book absorbs near the mid |
| Effective spread | 2 × absolute(trade price − mid at arrival) / mid | What takers actually paid, including walking the book |
| Slippage vs arrival | Signed difference between average fill price and the mid when the order arrived | Total cost of executing a parent order |
| Markout | Signed move of the mid N seconds after a fill, from the maker's side | Whether makers are being picked off by better-informed flow |
| Fill and cancel ratios | Filled orders and cancels per order sent | Order-book health and quoting behaviour |

Our [crypto exchange market microstructure](/services/crypto-exchange-market-microstructure) page covers fee schedules, tick sizes and the order types professional traders use. The design rule here is that execution quality must be computed from the same sequenced event stream as everything else, so that the numbers you show a market maker and the numbers your surveillance team sees agree.

## Connectivity: FIX Sessions, Drop Copy and Market Data

Many institutional trading desks connect through FIX from their order and execution management systems; others are API-first. Plan for both, and keep the session types separate:

- **Order entry sessions** carry new orders, cancels and amendments, and return execution reports.
- **Market data sessions or streams** publish the book and trades with sequence numbers, so a client can detect a gap and resynchronise from a snapshot.
- **Drop copy sessions** give a firm's risk and middle-office systems a complete, real-time copy of executions across all its sessions. They are read-only: Coinbase's documentation states that drop copy sessions "only receive execution reports and administrative messages".

Each session type has its own failure mode. An order entry session that reconnects must not replay orders twice (client order IDs and FIX sequence numbers handle that). A market data consumer must never trade on a book with a gap. A drop copy consumer must be able to request missed messages, or its reconciliation breaks. Certification environments, where clients test these behaviours before production, are part of the build, not an afterthought.

## Custody and Off-Exchange Settlement

The prefunded model asks institutions to move assets onto the exchange before they trade, which leaves them exposed to the venue for as long as the assets sit there. Off-exchange settlement networks offer an alternative: the client's assets stay with a custodian or in a segregated wallet arrangement, the exchange extends trading credit against them, and net positions settle on a schedule. Two published designs differ in how they protect the collateral:

- **Fireblocks Off Exchange** keeps client assets in segregated MPC wallets and settles on-chain; Fireblocks launched it in November 2023 with Deribit as the first live exchange integration ([Fireblocks press release](https://fireblocks.com/press/fireblocks-launches-off-exchange-the-first-solution-to-truly-mitigate-exchange-counterparty-risk-with-deribit-as-first-live-exchange-integration/)).
- **Copper ClearLoop** keeps assets in Copper's custody and settles within its network, with collateral availability broadcast to connected exchanges.

Both descriptions come from the vendors. Assess each network's legal structure, settlement cycle and failure handling with counsel before you rely on it.

For the exchange, supporting off-exchange settlement changes the architecture:

- **Credit replaces balance.** The risk stage checks trading against the collateral the network reports, not against an on-exchange deposit.
- **Settlement becomes a process.** Net obligations are calculated per cycle, instructed to the network and confirmed, and the ledger tracks unsettled positions separately from settled balances.
- **Failure handling is designed upfront.** What happens if a client cannot settle: limits reduced, positions closed, collateral claimed under the network's rules.

Your own wallet infrastructure (hot, warm and cold tiers, MPC or HSM signing) still matters for clients who do prefund. We integrate custody providers including [Fireblocks, one of our technology partners](/partners/blockchain-partner-fireblocks), as well as building in-house signing infrastructure.

## Surveillance and Market Integrity

Institutions ask how you detect and handle manipulation, because their own compliance teams will be asked about the venues they use. US commodities law, for example, defines spoofing as "bidding or offering with the intent to cancel the bid or offer before execution", and prohibits wash sales and trades that cause a price that is "not a true and bona fide price" to be reported ([7 U.S.C. 6c](https://www.law.cornell.edu/uscode/text/7/6c)). Which rules apply to your venue depends on its products and jurisdictions, but the detection problems are the same.

A surveillance pipeline needs:

- **The full event stream.** Spoofing and layering are visible only in placements and cancellations, not in trades.
- **Identity across accounts.** Linked accounts, sub-accounts and API keys must resolve to the firms and people behind them, or wash trading between related accounts goes unseen.
- **Rules plus review.** Alerts for patterns (high cancel ratios near the touch, trades between linked accounts, prints outside price bands), routed to case management with the evidence attached.
- **Separation from trading.** If the operator also runs a market-making or proprietary desk, surveillance must cover that desk too, and its access to client order information must be controlled.

Transaction monitoring for AML is a separate pipeline with different inputs; our [crypto exchange AML compliance](/services/crypto-exchange-aml-compliance) page covers it.

## Reliability and Operations

Institutions measure a venue as much by its bad days as by its good ones. The architecture must support:

- **Predictable failover.** A standby engine that follows the same journal can take over without lost or duplicated fills. Test it with real clients connected, not only in staging.
- **Latency measured in percentiles.** Median, 99th and 99.9th percentile latency from gateway to acknowledgement, under a realistic order mix, with risk checks and market-data fan-out switched on.
- **Health of the controls themselves.** Alert if a risk limit service, a drop copy feed or a surveillance consumer falls behind. A control that silently stops is worse than no control.
- **Change management.** Versioned APIs, a sandbox that matches production behaviour, and advance notice to clients for any change in matching, fees or risk rules.

## Architecture Decisions to Make Before You Build

| Decision | Options | Why it matters early |
|---|---|---|
| Client types | Market makers, funds, brokers, retail, or a mix | Determines connectivity, account hierarchy and fee design |
| Execution models | Order book only, plus RFQ, blocks, auctions | Each adds states, reporting and surveillance rules |
| Matching algorithm per market | FIFO, pro-rata, allocations for market makers | Shapes market-maker incentives and quoting behaviour |
| Funding model | Prefunded, credit lines, off-exchange settlement | Changes the risk stage, the ledger and legal agreements |
| Control scope | Per key, sub-account, firm | Must match how clients organise their trading |
| Connectivity | REST and WebSocket, FIX order entry, market data, drop copy | Certification and session management effort |
| Jurisdiction and licensing | Depends on products and clients | Decides surveillance, reporting and custody requirements; counsel leads |

## Frequently Asked Questions

### What is an institutional crypto exchange?

A trading venue designed for funds, market makers, brokers and trading firms as well as, or instead of, retail users. In practice that means FIX and API connectivity with drop copy, sub-accounts and credit, pre-trade risk controls, execution models such as RFQ and block trades, and custody or settlement options that limit exposure to the venue.

### Which matching algorithm should an institutional crypto exchange use?

Most crypto spot markets use price-time priority (FIFO). Pro-rata and allocation models, used on some derivatives markets, reward size or designated market makers instead of speed. The right choice depends on the product and the liquidity providers you want to attract; it can differ per market.

### What pre-trade risk controls do institutional traders expect?

Credit and position limits at firm and sub-account level, maximum order size and price bands, message throttles, self-trade prevention, cancel-on-disconnect, a dead man's switch, and kill switch and mass-cancel functions. Each should be applied in the same sequence as matching.

### What is off-exchange settlement in crypto?

An arrangement where a client's assets stay with a custodian or in a segregated wallet while it trades on an exchange. The exchange extends trading credit against that collateral, and net positions settle periodically. It reduces how much a client must hold on the exchange itself.

### How do you measure liquidity on a crypto exchange?

With quoted and effective spreads, depth within a set distance of the mid-price, slippage against the arrival price, markouts after fills, and fill and cancel ratios, all calculated from the exchange's own order and trade history.

## Where ClickMasters Fits

We design and build exchange infrastructure: matching engines and ledgers, account hierarchies and pre-trade risk stages, FIX order entry, market data and drop copy, RFQ and block workflows, custody and settlement integrations, surveillance pipelines and the tests behind them. We do not supply liquidity, trading volume or licences; you arrange those with market makers and counsel, and we build the systems that support them.

Related reading:

- [Crypto exchange development](/services/crypto-exchange-development) for the full exchange stack, from the matching engine to wallets and admin tools.
- [Institutional exchange features](/services/crypto-exchange-institutional-features) for FIX gateways, sub-accounts, portfolio margin and block trading.
- [Crypto exchange market microstructure](/services/crypto-exchange-market-microstructure) for spreads, depth, fees and professional order types.
- [Crypto exchange matching engine guide](/process/crypto-exchange-matching-engine) for order book data structures and matching logic.
- [Crypto exchange AML compliance](/services/crypto-exchange-aml-compliance) for transaction monitoring alongside market surveillance.

## Plan Your Institutional Trading Infrastructure

Tell us which clients you want to serve, which products you will list and how they will fund their trading. In a free strategy call, a solution architect will help you map the execution models, risk controls, connectivity and settlement design your venue needs. **[See how we build crypto exchanges](/services/crypto-exchange-development)**

## Sources

- CME Group: [Supported Matching Algorithms](https://cmegroupclientsite.atlassian.net/wiki/spaces/EPICSANDBOX/pages/457218479/Supported+Matching+Algorithms) and [Market Integrity Controls](https://cmegroupclientsite.atlassian.net/wiki/spaces/EPICSANDBOX/pages/457216065/Market+Integrity+Controls) (client documentation, updated February 2025).
- US Securities and Exchange Commission: [17 CFR 240.15c3-5, risk management controls for brokers or dealers with market access](https://www.law.cornell.edu/cfr/text/17/240.15c3-5).
- US Code: [7 U.S.C. 6c, prohibited transactions, including spoofing and wash sales](https://www.law.cornell.edu/uscode/text/7/6c).
- Coinbase Exchange documentation: [create order and self-trade prevention](https://docs.cdp.coinbase.com/api-reference/exchange-api/rest-api/orders/create-new-order.md) and [FIX Drop Copy](https://docs.cdp.coinbase.com/exchange/fix-api/drop-copy.md).
- Deribit API documentation: [enable cancel on disconnect](https://docs.deribit.com/api-reference/session-management/private-enable_cancel_on_disconnect.md).
- Kraken API documentation: [cancel all orders after (dead man's switch)](https://docs.kraken.com/api/docs/rest-api/cancel-all-orders-after).
- Fireblocks: [Off Exchange launch announcement](https://fireblocks.com/press/fireblocks-launches-off-exchange-the-first-solution-to-truly-mitigate-exchange-counterparty-risk-with-deribit-as-first-live-exchange-integration/) (November 2023).
