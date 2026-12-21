# Fact check and evidence: Institutional Crypto Exchange Architecture

Checked 21 December 2026. Quotes in the article were matched against the fetched source text.

## Claims and sources

| Claim in article | Source | Status |
|---|---|---|
| FIFO "uses price and time as the only criteria for filling an order" | CME Group client documentation, Supported Matching Algorithms (updated Feb 2025) | Quoted verbatim |
| Pro-rata: "an incoming aggressor order's quantity is multiplied by each resting order's pro-rated percentage", rounded down, residual FIFO | Same | Quoted / paraphrased from the page |
| Allocation and threshold pro-rata give the price-improving order a priority | Same ("enhanced pro-rata algorithm that incorporates a priority (top order)") | Paraphrased |
| LMMs "are each allocated a configurable percentage of an aggressor order quantity" | Same | Quoted verbatim |
| Velocity Logic suspends a market "if an execution occurs outside a predefined point value within a predefined time period" | CME Market Integrity Controls | Quoted verbatim |
| SEC Rule 15c3-5 controls: credit or capital thresholds; erroneous orders exceeding price or size parameters | 17 CFR 240.15c3-5(c)(1)(i)-(ii), law.cornell.edu | Quoted verbatim. Article states the rule does not govern crypto exchanges and uses it only as a benchmark |
| Coinbase Exchange offers four STP modes: decrease and cancel, cancel oldest, cancel newest, cancel both | Coinbase Exchange REST API, create order (stp: dc, co, cn, cb) | Verified |
| Coinbase FIX Drop Copy "provides execution reports for orders placed through other FIX sessions or the REST API"; sessions "only receive execution reports and administrative messages" | Coinbase Exchange FIX Drop Copy docs | Quoted verbatim |
| Deribit cancel-on-disconnect cancels "all orders created via this connection"; not on graceful logout | Deribit API, private/enable_cancel_on_disconnect | Quoted verbatim / paraphrased |
| Kraken "Dead Man's Switch" cancels all orders if the countdown timer is not reset | Kraken REST API, CancelAllOrdersAfter | Verified |
| Spoofing: "bidding or offering with the intent to cancel the bid or offer before execution"; wash sales; "not a true and bona fide price" | 7 U.S.C. 6c(a)(5)(C), 6c(a)(2), law.cornell.edu | Quoted verbatim. Article says applicability depends on products and jurisdiction |
| Fireblocks Off Exchange: segregated MPC wallets, on-chain settlement, launched November 2023 with Deribit as first live integration | Fireblocks press release | Labelled as vendor description |
| Copper ClearLoop keeps assets in Copper custody, settles within its network, collateral made available to connected exchanges | Copper product material via search summaries (copper.co not fetched in full) | Labelled as vendor description; low detail on purpose |
| Fireblocks is one of our technology partners | Owner-confirmed partnership (memory: partnerships confirmed, 8 Dec 2026); same wording as the exchange development page | Allowed |
| Effective spread, quoted spread, depth, slippage, markout definitions | Standard market microstructure definitions; formulas stated in the article | No numeric claims |

## Deliberately not claimed

- No latency, throughput, uptime, volume, spread or depth figures, for ClickMasters or for any exchange.
- No statement that any regulation applies to a given crypto venue; no compliance outcome promised.
- No client names, deployments or case results.
- No claim that ClickMasters supplies liquidity, market makers or licences (the article says the opposite).
- No comparison of vendors' settlement networks on safety or cost.

## Unsourced figures on related pages (not edited; owner decision)

The brief excluded changes to unrelated service pages, so these were left as they are. The article does not repeat any of them:

- `/services/crypto-exchange-market-microstructure` (data/services.ts): tier table naming Binance, Coinbase, Kraken and Bybit with spread and depth figures; a launch target of 0.15% spread / $100K depth; a latency table by trader type (for example "<1ms"). No sources given.
- `/services/crypto-exchange-institutional-features`: "Every major institutional trading desk uses FIX"; "FIX development cost $40,000–$80,000"; FAQ claim that institutional traders "will not trade >$100,000/day" without FIX; "$500K+ daily volume" sub-account trigger. No sources given.
- `/process/crypto-exchange-matching-engine` (data/process.js): performance target table and cost FAQ without sources.
- `/services/crypto-exchange-development`: FIX "commonly FIX 4.4 or 5.0 SP2" still carries a [CONFIRM] note in the source markdown.

## Consistency with other pages

- Fireblocks partner wording matches the exchange development page and links to the same partner page.
- "A development company can't guarantee trading volume" (exchange development page) and this article's "We do not supply liquidity, trading volume or licences" agree.
- Self-trade prevention, sequencing and journaling are described the same way as on the exchange development page.
