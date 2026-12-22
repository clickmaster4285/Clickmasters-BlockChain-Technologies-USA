# Research Report: Perpetual DEX Liquidation Engine Architecture

Market: United States. Date: 22 December 2026. Research was done before writing.

## 1. Keyword research

Keyword tool status: the Ubersuggest connector is not connected in this environment (it needs sign-in in claude.ai connector settings). Search volume, keyword difficulty and CPC were **not measured** and are not estimated anywhere in this package. Demand evidence comes from Google autocomplete (`suggestqueries.google.com`, `hl=en&gl=us`). It shows only whether a phrase is a recorded query, not how often it is searched.

### Keyword demand evidence (Google autocomplete, US, presence only)

| Candidate (from brief or variation) | Autocomplete result | Intent | Assessment for this domain |
|---|---|---|---|
| perpetual dex development | Confirmed, plus "perpetual dex development company" | Commercial | Real demand; SERP is agency service pages and agency blogs. Used as anchor text to the perpetuals service page, not as the blog's primary |
| perpetual exchange development | Confirmed, plus "crypto perpetual exchange development" | Commercial | Same as above |
| perpetual dex architecture | No suggestions | Informational | Low evidence; close to the perpetuals service's own head term ("DeFi perpetuals protocol architecture"), so avoided as primary |
| perpetual dex risk engine / defi risk engine / crypto risk engine | No suggestions | Informational | No evidence; used as a secondary, descriptive term |
| perpetual futures exchange development | No suggestions | Commercial | No evidence |
| liquidation bot development | No suggestions | Commercial | No evidence; "liquidation bot" head term is confirmed but owned by /services/defi-liquidation-bot-architecture (its live title targets "best infrastructure for DeFi liquidation bots") |
| liquidation engine | Confirmed (with unrelated noise), plus "hyperliquid liquidation engine" | Informational | Real query family with a protocol-engineering meaning. No site page targets it. **Chosen basis for the primary** |
| defi liquidation engine / perpetual dex liquidation engine | No suggestions | Informational | Long-tail of the confirmed head; realistic for a developing domain because the SERP is thin |
| how to build a perp dex | Confirmed | Informational (build intent) | Used in intro framing and FAQ language |
| cross margin vs isolated margin | Confirmed, many variants ("which is better", "example", "difference between") | Informational | Strong; mostly trader intent, so given its own H2 and FAQ from the builder's side |
| mark price vs index price | Confirmed ("vs last price" variant) | Informational | Used as an H3 and FAQ |
| auto deleveraging / auto-deleveraging crypto / adl crypto | Confirmed ("hyperliquid", "meaning", "event", "binance", "bybit") | Informational | Used in an H2 and FAQ |
| liquidation waterfall / liquidation waterfall mechanism | Confirmed (mixed with corporate-finance meaning) | Informational | Used in an H2 ("The Liquidation Waterfall: …") |
| maintenance margin (formula, vs initial margin) | Confirmed | Informational | Used in an H3 |
| funding rate calculation | Confirmed | Informational | Used in an H3 |
| mev protection (rpc, ethereum, crypto) | Confirmed | Commercial/informational | Owned by /services/defi-mev-protection; the blog uses "MEV-resistant execution" for its own H2 |
| perpetual dex mev / mev perpetual / oracle manipulation liquidation / perpetual dex oracle / insurance fund perpetual / perpetual dex liquidation mechanism | No suggestions | Informational | No evidence; covered as subtopics |
| decentralized derivatives (exchange) | Confirmed | Informational | Semantic term only |

### Selected keywords

- **Primary:** perpetual DEX liquidation engine (with "liquidation engine architecture" in the H1).
  - Why: "liquidation engine" is a confirmed query family, the protocol-side meaning is what the brief's three-system angle is about, no ClickMasters page targets it, and the ranking pages for the build-intent queries treat it only as one component (AWS, PixelPlex) or not at all (Groow Labs, Rock'n'Block). It avoids the head terms of all three service pages.
- **Secondary:** perpetual DEX risk engine, perpetual DEX development (anchor to the service), cross-margin vs isolated margin, mark price vs index price, auto-deleveraging, liquidation waterfall, insurance fund, partial liquidation, maintenance margin, funding rate calculation, MEV-resistant execution, oracle freshness.
- **Long-tail used in H2/H3 and FAQs:** how a perpetual DEX liquidation engine works; cross-margin vs isolated margin in a perpetual DEX; partial liquidation vs full liquidation; position discovery: how liquidation bots find eligible accounts; the liquidation waterfall: insurance fund and auto-deleveraging; how transaction ordering affects leveraged positions; why perpetual DEXs use mark price instead of last traded price; can MEV be eliminated from a perpetual DEX.
- **Semantic entities:** initial margin, maintenance margin, free collateral, equity, unrealized PnL, mark price, index price, oracle price, bankruptcy price, liquidation price, funding index, open interest, reserve factor, collateral haircut, backstop vault, insurance fund, ADL ranking, two-step execution, delayed settlement, commit-reveal, private mempool, slippage bound, L2 sequencer uptime, confidence interval, invariant testing, fuzzing; Hyperliquid, dYdX v4, GMX v2, Synthetix, Pyth, Chainlink, Flashbots, Foundry.
- **Related questions seen in SERP and competitor content:** what is a perpetual DEX; how is a perp DEX different from a regular DEX; biggest security risks in perp DEXs; why can ADL close a profitable position; how do perp liquidations work; cross margin vs isolated margin which is better.

### WebSearch queries run (copied from the transcript)

- `perpetual dex development`
- `how to build a perp dex risk engine liquidation`
- `hyperliquid liquidation engine backstop vault auto-deleveraging`
- `perpetual DEX liquidation MEV oracle front-running`

## 2. Competitor (SERP) review

| Page | Intent | Structure and depth | Gaps we address |
|---|---|---|---|
| [Groow Labs: perpetual DEX production architecture](https://groowlabs.com/blog/perpetual-dex-production-architecture/) (H1 "Building a Perpetual DEX: Production Architecture", ~1,400–1,500 words, 7 H2s, no H3s, no tables, no FAQ) | Informational/commercial, CTO audience, consulting CTA | Strong on oracle design (primary feed, TWAP guard rail, staleness check) and LP-toxicity fees; liquidation as "a system"; prefers partial liquidation | No margin math, no mark-price definition, no ADL, no testing method, no off-chain/on-chain reconciliation; unsourced audit and team cost figures |
| [Rock'n'Block: Perpetual DEX Development: Architecture & Mechanics](https://rocknblock.io/blog/perpetual-dex-development-architecture-mechanics) (~2,200–2,500 words, no tables, no FAQ) | Top-of-funnel explainer feeding /perpetual-dex service page | Protocol profiles (Hyperliquid, GMX, dYdX) and a founder checklist | Mechanics shallow or missing (margin, funding formula, liquidation, insurance fund, oracle staleness, testing). dYdX section contradicts itself (StarkEx L2 vs Cosmos v4); unsourced throughput figures |
| [PixelPlex: How to Build a Perpetual DEX](https://pixelplex.io/blog/how-to-build-a-perpetual-dex/) (H1 "How to Build a Perpetual DEX: Matching, Risk Engine, Oracles and Go-to-Market", ~8,000–9,500 words, 9 tables) | Commercial investigation for founders; budget table and service links | The deepest competitor: architecture table, worked liquidation example, oracle failure table, emergency modes, regulation, budget | **No MEV coverage**; testing shallow; keeper discovery and incentives not explained; cross vs isolated and open-order margin without formulas; no reconciliation mechanism |
| [AWS Web3: Building decentralized perpetual futures exchanges on AWS](https://aws.amazon.com/blogs/web3/building-decentralized-perpetual-futures-exchanges-on-aws/) (27 Oct 2026; 7-step lifecycle, hybrid vs fully on-chain table, 10 hybrid components) | Technical reference for AWS deployments | Clear components: oracle aggregator, Lambda margin engine with cumulative funding index, three-tier liquidation cascade, separate SQS queues, on-chain recheck as trust boundary | Says private relay routing is "eliminating mempool-based MEV" (overclaim); liquidation loop scans every position; no partial-liquidation sizing, no ADL ranking detail, no testing/invariants, no protocol-documented parameters |
| [QuillAudits: A Guide to Perpetual DEX Architecture & Security](https://www.quillaudits.com/blog/dex/perp-dex-architecture-and-security) (ranks for build/risk-engine queries; ~2,000–2,500 words; FAQ of 5) | Audit lead-gen | Security risk lists including MEV; two architecture models | Code samples are broken (always-true liquidation check, non-zero-sum funding, unsigned underflow); no ADL, no cross/isolated, no testing; unsourced stats; "single transaction" claim conflicts with its keeper flow |

**Not copied:** no competitor headings, wording, examples or structure were reused. The worked example and all diagrams are original.

## 3. Site audit

- Service pages (all live, legacy data/services.ts entries): /services/defi-perpetuals-architecture (title "DeFi Perpetuals Protocol Architecture", GLP pool vs order book), /services/defi-liquidation-bot-architecture (live title "Best Infrastructure for DeFi Liquidation Bots", keeper-side: nodes, bundles, flash loans, latency), /services/defi-mev-protection (title "MEV Protection Architecture", commit-reveal, Flashbots Protect, slippage, TWAP).
- No existing page targets "liquidation engine", "risk engine" for perpetuals, "cross margin vs isolated margin" or "auto-deleveraging". The liquidation bot entry lists an internal link to /defi-liquidation-engine-architecture/, which does not exist.
- Additional links chosen (all return 200 locally): /process/blockchain-oracle-integration, /services/blockchain-qa-testing-strategy, /services/defi-development-company, /blogs/how-to-scope-a-defi-protocol-mvp, /blogs/institutional-crypto-exchange-architecture.

## 4. Angle

The gap competitors leave is the interaction between three systems: the risk engine (is the account safe), the liquidation engine (what happens when it is not), and execution protection (does the close land at the assumed price and time). The article is built around that, with:

- a computed worked example showing that partial liquidation only works if detection is fast (35.4% close at the threshold; 137% needed $68 later);
- margin treatment of unrealized PnL, accrued funding and resting orders, with sources where protocols document it and labelled recommendations where they do not;
- liquidation discovery (index by liquidation price + event-sourced store + rescans), which no competitor explains;
- the documented waterfall and ADL rules of Hyperliquid, dYdX v4 (from its source code), GMX v2 (from its contracts) and Synthetix;
- MEV defenses for perps specifically (two-step execution, delayed settlement, private submission and its limits), which PixelPlex omits and AWS overstates;
- off-chain/on-chain consistency rules and a concrete invariant list.

## Second pass: multi-source keyword evidence (22 Dec 2026)

Sources: Google, Bing (DuckDuckGo returns the same list) and YouTube autocomplete, and Google Trends relative interest (US, last 5 years, one comparison, 0–100). None of them gives search volume. Ubersuggest was unavailable.

| Keyword | Google AC | Bing AC | YouTube AC | Trends, last-12-month avg (5-year avg) |
|---|---|---|---|---|
| perp dex | — | — | — | 26.8 (6.9) |
| liquidation engine | yes | no (unrelated company liquidations) | no | 22.3 (5.4) |
| perpetual dex | — | — | — | 14.7 (3.4) |
| auto deleveraging | yes | yes | yes | 0.6 (0.1) |
| cross margin vs isolated margin | yes | yes | yes | 0.6 (0.1) |
| liquidation waterfall | yes | yes | yes | — |
| mark price vs index price | yes | no | no | — |
| how to build a perp dex, perpetual dex development, perpetual futures liquidation, insurance fund crypto | yes | no | no | — |
| perpetual dex liquidation engine, perp dex liquidation, perpetual/perp dex risk engine, perp dex architecture | no | no | no | — |

**Conclusion:** the primary combines the two strongest rising terms ("perp dex" or "perpetual dex", plus "liquidation engine"). Both now appear in the article: "perp DEX" was added once in the introduction because it has about twice the Trends interest of "perpetual dex". H1, title and URL are unchanged.
