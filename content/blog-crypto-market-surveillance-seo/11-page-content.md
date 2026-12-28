<!--
PAGE METADATA (for implementation — not visible copy)
Page type: blog post (/blogs/crypto-market-surveillance). Research in 00-research-report.md; facts in 06-fact-check-and-evidence.md; tested code in code/.
SEO title: Crypto Market Surveillance: System Design | ClickMasters
Meta description: How crypto market surveillance works inside an exchange: event feeds, tested spoofing and wash trading rules, account links, false alarms and review.
Primary keyword: crypto market surveillance. Secondary: crypto trade surveillance, wash trading detection, how to detect spoofing, layering and spoofing, market surveillance system, crypto market abuse.
Not targeted (owned elsewhere): "crypto exchange development company" (/services/crypto-exchange-development); spread, depth, fees, "crypto exchange market microstructure" (/services/crypto-exchange-market-microstructure); licensing (/services/crypto-exchange-regulatory-strategy); "crypto exchange AML compliance" (/services/crypto-exchange-aml-compliance); AML red flags (/blogs/crypto-aml-red-flags); institutional architecture (/blogs/institutional-crypto-exchange-architecture).
Company claims: approved only ("since 2022", "1,000+ projects", free strategy call).
-->

# Crypto Market Surveillance: How to Detect Wash Trading and Spoofing on an Exchange

We built a small simulated crypto exchange, filled it with honest traders and a few manipulators, and ran the best-known spoofing check: flag any account that cancels more than 90% of what it orders. It flagged every honest market maker, in every run.

It also missed something worse. One manipulator split the work across two accounts, and the check never flagged the account that made the money.

That is the real problem in crypto market surveillance. Describing wash trading and spoofing is easy. Building a system that finds them without burying analysts in false alarms is not. This guide covers the design: the data you need, two detection rules with tested code, how to link accounts to people, what an analyst should receive, and what regulators ask for. It is for exchange founders, trading infrastructure teams and compliance leads.

## What Crypto Market Surveillance Covers

**Crypto market surveillance is the monitoring of orders and trades on a venue to find behaviour that may be manipulating prices or volume, so that people can review it and act.** It is also called trade surveillance.

It is often confused with two neighbouring systems:

| System | Question it answers | Main data |
|---|---|---|
| **Market surveillance** | Is someone distorting the market? | Orders, cancels, trades, account links |
| **AML transaction monitoring** | Is someone moving criminal money? | Deposits, withdrawals, wallets, customer profile |
| **Pre-trade risk controls** | Should this order be accepted at all? | Balances, limits, price bands |

The three should share customer data and pass cases to each other. Wash trading, for example, can also be a way to move value between accounts. They still need separate rules and usually separate reviewers. Our guide to [crypto AML red flags](/blogs/crypto-aml-red-flags) covers the second system.

### Centralized and decentralized venues

A centralized exchange sees everything on its own books: every order, every cancel, and the verified customer behind each account. It cannot see what the same person does elsewhere.

A decentralized exchange is the reverse. Trades are public, but wallets have no names, and an automated market maker has no order book to spoof. [One study of two early order-book DEXs](https://arxiv.org/abs/2102.07001) found that more than 30% of traded tokens had been wash traded, working only from on-chain records. The rest of this guide is about venues that run an order book.

## Manipulation Patterns and the Evidence Each One Leaves

Each pattern leaves a different trace, and each has an honest lookalike.

| Pattern | What happens | Data you need | Honest lookalike |
|---|---|---|---|
| **Spoofing** | Large orders placed with the intent to cancel them, to move the price | Orders and cancels in sequence | A market maker updating its quotes |
| **Layering** | Spoofing with several orders at different prices | The same, plus book depth | A trader scaling into a position |
| **Self-trading** | One owner on both sides of a trade | Trades plus account ownership | Two strategies at one firm meeting by accident |
| **Wash trading** | Trades that create volume without a real change of ownership | Trades, ownership, net positions | Moving a position between a firm's own accounts |
| **Circular trading** | A group passes the same position around | Trades between all members | Dealers who often meet in a thin market |
| **Coordinated accounts** | Several accounts act as one | Devices, funding, timing | Customers following the same signal |

The last column matters most. A pattern in the data is a reason to look, not proof of wrongdoing. In US commodities law, [spoofing](https://www.law.cornell.edu/uscode/text/7/6c) means bidding or offering "with the intent to cancel the bid or offer before execution". Software sees the cancel. It cannot see the intent.

The CFTC's [guidance on disruptive trading](https://www.federalregister.gov/documents/2013/05/28/2013-12365/antidisruptive-practices-authority) makes the same distinction. A legitimate, good-faith cancellation is not spoofing, and the agency looks at the market context and the person's pattern of trading.

## A Reference Architecture for Exchange Surveillance

This is an illustrative design, not a description of a live client system. It has six stages:

1. **Capture.** The matching engine publishes every order event, in order, to an append-only log. Surveillance reads a copy, so a slow rule can never delay trading.
2. **Check.** A consumer confirms that nothing is missing before any rule runs.
3. **Enrich.** Each event gets its owner, linked accounts, account type and the state of the book at that moment.
4. **Detect.** Rules and statistical checks run over the enriched events, some within seconds and some over a full day.
5. **Prioritise.** Related alerts for one owner become one case with a score and a reason.
6. **Review.** An analyst examines the case, records a decision and escalates if needed.

Two choices shape the rest.

**Split fast and slow work.** A handful of simple checks can run live, such as trades between linked accounts or a sudden price move. Most manipulation needs context that arrives later, so run the heavier rules in batches over a complete day. Alerts from the full replay should be the version of record.

**Make replay a feature.** You should be able to run any past day through any version of a rule and get the same answer each time. That is how you test a new rule, answer a regulator and explain an old alert.

The feed itself comes from the matching engine and its sequencer. Our [crypto exchange development](/services/crypto-exchange-development) page explains how those parts fit together.

## The Event Feed: Where Surveillance Succeeds or Fails

Trade history alone cannot show spoofing, because the evidence is in orders that never traded. The feed needs:

- **Every order event:** placed, changed, partly filled, filled, cancelled and rejected.
- **A sequence number** set by the matching engine. Timestamps can tie or drift.
- **The reason for each cancel:** the customer, expiry, self-trade prevention or a risk control.
- **The account, sub-account and API key** behind each order.
- **Liquidation and system flags.** A forced liquidation can look like an attack on the price.

Treat a price change as a link between the old order and the new one. A layering strategy can keep moving its orders away from the market without cancelling anything, so a rule that only counts cancels would miss it.

### Prove that nothing is missing

A silent gap in the feed is a blind spot. We tested two checks:

1. **Sequence:** each event number must be one higher than the last.
2. **Quantities:** what was ordered must equal what was filled plus what was cancelled.

The second check has a limit we only found by testing it. It catches a lost partial fill once the order is cancelled. If the event that *completes* an order is lost, the order simply looks as if it is still open. Only the sequence number shows the loss. Use both, and compare your rebuilt book with a snapshot from the matching engine at regular intervals.

Large venues give customers the same kind of protection. Coinbase's public feed, for instance, includes [sequence numbers to verify that no messages were missed](https://docs.cdp.coinbase.com/exchange/websocket-feed/channels).

## How to Detect Spoofing and Layering

Cancelling a lot is normal. A market maker replaces its quotes whenever the price moves, so its cancel rate is naturally very high. The rule has to describe the trick, not the cancel.

The trick has a sequence:

1. Large orders appear on one side of the book.
2. A much smaller order from the same person fills on the *other* side.
3. The large orders disappear soon after, almost untouched.
4. It happens again.

This function looks for that sequence. It works on a recorded day of events for each owner and market:

```js
const sum = (list, field) => list.reduce((n, x) => n + x[field], 0);

export function findLayering(events, ownerOf, opts = {}) {
  const { ratio = 5, before = 10_000, after = 3_000, episodes = 3 } = opts;
  const orders = new Map();
  const bySide = new Map(); // "owner|market|side" -> orders
  const sideKey = (o, side) => `${ownerOf(o.account)}|${o.market}|${side}`;
  const end = (o, e) => Object.assign(o, { endSeq: e.seq, endTs: e.ts });

  // First pass: when did each order start and stop resting?
  for (const e of events) {
    if (e.type === "open") {
      const o = { ...e, left: e.qty, endSeq: Infinity, endTs: Infinity };
      orders.set(e.orderId, o);
      const key = sideKey(o, o.side);
      bySide.set(key, [...(bySide.get(key) ?? []), o]);
    }
    if (e.type === "cancel") end(orders.get(e.orderId), e);
    if (e.type === "fill")
      for (const id of [e.buyOrderId, e.sellOrderId]) {
        const o = orders.get(id);
        o.left -= e.qty;
        if (o.left === 0) end(o, e);
      }
  }

  // Second pass: which fills had a large, short-lived wall opposite them?
  const found = new Map(); // "owner|market" -> fill sequence numbers
  const used = new Set(); // count each wall once
  for (const e of events.filter((x) => x.type === "fill"))
    for (const id of [e.buyOrderId, e.sellOrderId]) {
      const mine = orders.get(id);
      const other = mine.side === "buy" ? "sell" : "buy";
      const resting = (side) =>
        (bySide.get(sideKey(mine, side)) ?? []).filter(
          (o) => o.seq < e.seq && o.endSeq > e.seq && o.ts >= e.ts - before,
        );
      const wall = resting(other);
      const size = sum(wall, "qty");
      const real = Math.max(e.qty, sum(resting(mine.side), "qty"));
      const pulled = wall.filter((o) => o.endTs <= e.ts + after);
      if (size < ratio * real || sum(pulled, "left") < 0.9 * size) continue;
      if (wall.some((o) => used.has(o))) continue;
      wall.forEach((o) => used.add(o));
      const key = `${ownerOf(mine.account)}|${mine.market}`;
      found.set(key, [...(found.get(key) ?? []), e.seq]);
    }
  return [...found].filter(([, fills]) => fills.length >= episodes);
}
```

By default, the large side must be five times the real side, must be less than ten seconds old, and must be 90% cancelled within three seconds of the fill. Three episodes are needed for an alert. These are starting points for our simulation, not industry standards. Set yours from your own order data.

### What happened when we ran it

We simulated 20 one-hour sessions, about 1.8 million events, with 60 retail traders, four market makers, two brokers and a fund, all honest. Three of the manipulators were spoofers. The table shows how many of the 20 sessions each one was flagged in. The first rule was run per owner.

| Account | Cancel rate over 90% | Our first rule | Final rule, per account | Final rule, per owner |
|---|---|---|---|---|
| Three balanced market makers (honest) | 20 | 20 | 0 | 0 |
| Market maker reducing its stock (honest) | 20 | 20 | 20 | 20 |
| Spoofer using one account | 20 | 20 | 20 | 20 |
| Spoofer using two accounts | Decoy account only | 20 | 0 | 20 |
| Slow spoofer, holds for 20 seconds | 16 | 0 | 0 | 0 |

Four lessons:

- **Our first rule was wrong.** It compared the large orders with the size of the fill. Market makers often get small fills against large quotes, so all four were flagged. Comparing the large side with everything the owner had on the *smaller* side cleared the three that quote evenly.
- **One honest account is still flagged every time.** A market maker trying to sell down its stock really does quote large on one side and small on the other. Raising the size ratio from five to eight did not clear it. That call belongs to an analyst.
- **Ownership data mattered more than tuning.** The two-account spoofer was invisible until its accounts were linked.
- **Fixed windows can be avoided.** The slow spoofer waited past our three-second limit. Raising it to 30 seconds caught it in all 20 sessions and added no new false alarms here. A real market has far more honest traders with one-sided orders, so expect a cost. Keep exact thresholds confidential.

This is made-up data with patterns we planted. It shows how the rules behave. It does not predict accuracy on a real exchange.

## Wash Trading Detection: Self-Trades, Pairs and Rings

Start with trades where one owner is on both sides. The check is simple, but the result needs care. In each simulated session, between 7 and 15 owners traded with themselves at least once, and only one of them was wash trading. The rest were accidents, such as a new order meeting that owner's older one.

Self-trade prevention in the matching engine stops most of those accidents, as long as it covers all of a customer's linked accounts. What is left deserves more attention. Log each blocked attempt too, because repeated attempts are a signal.

Rings are harder. If A sells to B, B sells to C and C sells back to A, no trade has the same owner on both sides. The clue is that the group trades a lot and ends up where it started:

```js
export function findRings(trades, ownerOf, opts = {}) {
  const { share = 0.25, maxNet = 0.05, minVolume = 1_000 } = opts;
  const total = new Map(); // owner -> volume
  const pairs = new Map(); // "a|b" -> volume between two owners
  const add = (map, key, n) => map.set(key, (map.get(key) ?? 0) + n);
  const pairKey = (t) => [ownerOf(t.buyer), ownerOf(t.seller)].sort().join("|");
  for (const t of trades) {
    for (const owner of new Set([ownerOf(t.buyer), ownerOf(t.seller)]))
      add(total, owner, t.qty);
    add(pairs, pairKey(t), t.qty);
  }

  // Join two owners only if each does much of its volume with the other.
  const group = new Map([...total.keys()].map((owner) => [owner, owner]));
  const root = (x) => (group.get(x) === x ? x : root(group.get(x)));
  const strong = ([pair, volume]) =>
    pair.split("|").every((owner) => volume >= share * total.get(owner));
  const links = new Set([...pairs].filter(strong).map(([pair]) => pair));
  for (const pair of links) {
    const [a, b] = pair.split("|");
    group.set(root(a), root(b));
  }

  // Flag groups that traded a lot and ended up where they started.
  const result = new Map();
  for (const t of trades.filter((x) => links.has(pairKey(x)))) {
    const id = root(ownerOf(t.buyer));
    if (!result.has(id)) result.set(id, { volume: 0, net: new Map() });
    const g = result.get(id);
    g.volume += t.qty;
    add(g.net, ownerOf(t.buyer), t.qty);
    add(g.net, ownerOf(t.seller), -t.qty);
  }
  return [...result.values()]
    .map(({ volume, net }) => {
      const moved = [...net.values()].reduce((n, x) => n + Math.abs(x), 0) / 2;
      return { owners: [...net.keys()].sort(), volume, moved };
    })
    .filter((g) => g.volume >= minVolume && g.moved <= maxNet * g.volume);
}
```

The first half joins owners who each do at least a quarter of their volume with the other. The second half keeps groups whose positions barely changed. Run it per market and per time window.

| Group | Flagged, by account | Flagged, by owner |
|---|---|---|
| Three unrelated accounts trading in a ring | 20 of 20 | 20 of 20 |
| Two accounts with one owner, trading back and forth | 1 of 20 | 20 of 20 |
| Two honest brokers who often meet | 8 of 20 | 8 of 20 |

The brokers are the useful warning. Two active firms in a thin market can trade with each other all day and finish flat, purely by chance. To judge a case like that, an analyst can ask:

- Did the trades happen within moments of each other, at matching sizes?
- Did either side carry any real risk between trades?
- Who gained? Look at fee rebates, volume competitions, token rewards and listing targets.
- Do the accounts share anything beyond the trades?

Your own incentives matter here. If a rebate or reward is worth more than the fees on a trade, the exchange is paying people to wash trade. Our page on [crypto exchange market microstructure](/services/crypto-exchange-market-microstructure) covers how fee tiers and maker rebates work. Check every new fee schedule for this before it goes live.

### Include your own accounts

In 2021 [the CFTC ordered Coinbase to pay $6.5 million](https://www.cftc.gov/PressRoom/PressReleases/8369-21) over inaccurate reporting and wash trading by a former employee. The order found that two of the company's own automated programs, built for separate purposes, had at times matched with each other, and those trades were included in the volume data it published. Put house accounts, market-making programs and staff accounts in the same owner map as customers.

## Linking Accounts to the People Behind Them

Both rules depended on knowing who owns what. Links come in different strengths, and treating them all alike causes trouble:

| Strength | Evidence | Use |
|---|---|---|
| **Confirmed** | Same verified customer, declared sub-accounts, same company owner | Treat as one owner in every rule |
| **Strong** | Shared API key, same withdrawal address, one account funding another | Treat as linked, and show the reason in the alert |
| **Weak** | Same IP address, similar timing, similar order sizes | Raise the priority of an existing alert only |

A shared IP address may be an office, a VPN or a mobile network. Merging accounts on that basis creates false groups and could lead to action against the wrong customer.

Store each link with its source and date. Ownership changes, and a review of a trade from March needs the links as they were in March.

## Rules, Statistics, Graphs and Machine Learning

| Approach | Good at | Weak at |
|---|---|---|
| **Rules** | Known patterns; easy to explain and test | Anyone who learns the threshold |
| **Statistics** | Comparing an account with its own past or its peers | New accounts and naturally unusual markets |
| **Graph analysis** | Rings and shared funding | Busy accounts that connect to everyone |
| **Cross-market comparison** | Price pushes here that profit a position elsewhere | You see other venues' prices, not their customers |
| **Machine learning** | Ranking alerts, finding odd behaviour for review | Few confirmed cases to learn from; harder to explain |

Start with rules and good ownership data. Add statistics once you have a few months of history, comparing market makers with market makers and retail with retail.

Machine learning is most useful for ordering the queue. It learns from past analyst decisions, so it also learns what your analysts missed. It should not close cases by itself or decide that someone manipulated the market.

## From Alert to Case: The Analyst Workflow

A flood of alerts can fail as badly as none, because people stop reading them. Group everything about one owner in one market into a single case, then rank it by:

- how often the pattern repeated;
- how far the price or volume moved;
- whether the owner gained, and how much;
- how strong the account links are;
- whether the owner has earlier cases.

Each case should open with the evidence in place: the order timeline, the book before and after, linked accounts with reasons, the profit estimate and the exact rule version. The analyst then chooses to close it, watch the account, ask the customer or escalate. A written reason is required every time, including for closing.

Agree the escalation path in advance. Decide who can restrict an account, who decides on a report to a regulator, and who takes over when the case involves staff.

### Protect the surveillance system itself

- **Separate access.** Trading and business staff should not see alerts or thresholds. Analysts should not be able to edit events.
- **Log the analysts too.** Record who opened, changed or closed each case.
- **Make changes visible.** Store events append-only and save a daily hash of the log somewhere the operators cannot change.
- **Version every rule.** Record who changed a threshold, when, why, and what the change did to a replay of past days.
- **Watch the watcher.** Alert when the feed falls behind, when a rule stops running, or when a rule that normally fires goes quiet.

## What Regulators Expect From Market Surveillance

Duties depend on where you operate, what you list and which licence you hold. These four sources show the direction. This is general information, not legal advice.

| Source | Who it applies to | What it says about surveillance |
|---|---|---|
| **EU:** [MiCA Article 92](https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-92-prevention-and-detection-market) and [Regulation 2025/885](https://eur-lex.europa.eu/eli/reg_del/2025/885/oj/eng) | Firms that professionally arrange or execute crypto-asset transactions | Monitor all orders and transactions, produce alerts, include human analysis, be able to replay order book data, report reasonable suspicion without delay |
| **New York:** [DFS guidance, 2018](https://www.dfs.ny.gov/industry_guidance/industry_letters/il20180207_guidance_prevention_market_manipulation_and_other_wrongful_activity) | BitLicense holders and New York limited purpose trust companies in virtual currency | A written policy covering market manipulation, effective investigation, and a report to DFS immediately on discovering wrongdoing |
| **US futures:** [17 CFR 38.156](https://www.law.cornell.edu/cfr/text/17/38.156) | CFTC-designated contract markets | An automated system that loads orders and trades within 24 hours of the trading day's end and can reconstruct the sequence of market activity |
| **Global:** [IOSCO recommendations, 2023](https://www.iosco.org/library/pubdocs/pdf/IOSCOPD747.pdf) | Addressed to regulators, not binding on exchanges | Surveillance requirements should apply to each crypto-asset service provider |

Some details affect the build:

- The EU rules cover orders that were modified, cancelled or rejected, not only trades.
- They require firms to keep the analysis for five years, including the reasons for *not* filing a report. Closed alerts need a written reason too.
- They allow monitoring to be outsourced, but the exchange stays fully responsible.

In the US, a bill to create federal rules for spot crypto markets, the CLARITY Act, stalled after it [failed a Senate procedural vote in September 2026](https://www.fintechweekly.com/news/what-is-the-clarity-act-digital-asset-market-structure-explained-2026). Check whether it or a later bill has passed before you plan around federal rules. State licences matter either way, and our [crypto exchange regulatory strategy](/services/crypto-exchange-regulatory-strategy) page sets out that path.

Scoring, graph analysis, daily hashes and rule versioning are engineering choices that help you meet duties like these. No single design satisfies every regulator, so have counsel map your obligations first.

## How to Test a Surveillance System Before Launch

1. **Plant known patterns** in a test environment: a spoofer, a wash pair, a ring, and versions split across accounts or slowed down.
2. **Add honest lookalikes**, especially market makers. A test with only bad actors makes any rule look good.
3. **Record misses as well as hits**, and keep the list of known gaps where analysts can see it.
4. **Break the feed on purpose.** Drop, repeat and reorder events, and confirm that the system notices.
5. **Break the rules on purpose.** We made 18 single-line changes to our detection code and confirmed that at least one test failed for each.
6. **Replay a full day twice** and check that the alerts are identical.
7. **Run in silent mode** on live data and count alerts per analyst per day before anyone depends on them.

### Build or buy?

Specialist surveillance products already exist, and for many exchanges buying the detection and case tools is sensible. You still have to build the parts a vendor cannot: the complete event feed, the owner map, self-trade prevention and the controls that act on a decision. Build your own rules where your products are unusual, or where a vendor cannot explain why an alert fired.

## Frequently Asked Questions

### What is crypto market surveillance?

It is the monitoring of orders and trades on a crypto venue to find possible manipulation, such as spoofing or wash trading. A good system collects every order event, links accounts to owners, raises alerts and gives analysts the evidence to review them.

### How do crypto exchanges detect wash trading?

They look for trades with the same owner on both sides, then for pairs or groups that trade heavily with each other and end with almost no change in position. Results depend on linking accounts correctly. Honest firms in thin markets can show the same pattern, so a person needs to review it.

### How do you detect spoofing in an order book?

Look for a sequence: large orders on one side, a smaller fill for the same owner on the other side, then fast cancellation of the large orders, repeated several times. A high cancel rate alone is a poor test, because honest market makers cancel most of their orders.

### What is the difference between spoofing and layering?

Both use orders the trader intends to cancel. Layering usually means several such orders at different price levels, which makes the book look deep. Detection is nearly the same, but the rule has to add up all the orders on one side.

### Is market surveillance the same as AML monitoring?

No. Market surveillance looks at orders and trades for signs of manipulation. AML monitoring looks at deposits, withdrawals and customers for signs of criminal money. They use different data and rules, but should share customer information and refer cases to each other.

### Can AI detect crypto market manipulation?

It can help rank alerts and point to unusual behaviour. It cannot prove intent, and it has few confirmed cases to learn from. Use it alongside clear rules, good ownership data and human review.

## Related Guides and Services

- [Crypto exchange development](/services/crypto-exchange-development): matching engine, ledger, wallets and the monitoring around them.
- [Crypto exchange market microstructure](/services/crypto-exchange-market-microstructure): spreads, depth, fee tiers and order types.
- [Crypto exchange regulatory strategy](/services/crypto-exchange-regulatory-strategy): the US licensing path.
- [Institutional crypto exchange architecture](/blogs/institutional-crypto-exchange-architecture): pre-trade controls, self-trade prevention and drop copy.
- [Customer risk rating for crypto exchanges](/blogs/crypto-exchange-customer-risk-rating): the customer data that surveillance and AML teams share.

## Plan Surveillance Into Your Exchange

Adding surveillance after launch usually means discovering that the matching engine never recorded what you need. ClickMasters has built blockchain systems since 2022 and delivered more than 1,000 projects. In [crypto exchange development](/services/crypto-exchange-development) work, we design the order event feed and account links alongside the matching engine, then build the alerts and case records your team reviews, or connect the feed to a product you choose.

Tell us which markets you plan to list and where you will operate. We will go through the events, account links and alerts your exchange needs, and what can wait.

**[Book a Free Strategy Call](/contact)**

## Sources

- European Union: [MiCA Article 92](https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-92-prevention-and-detection-market) and [Delegated Regulation (EU) 2025/885](https://eur-lex.europa.eu/eli/reg_del/2025/885/oj/eng).
- United States: [7 U.S.C. 6c](https://www.law.cornell.edu/uscode/text/7/6c), [17 CFR 38.156](https://www.law.cornell.edu/cfr/text/17/38.156), [CFTC Antidisruptive Practices Authority, 2013](https://www.federalregister.gov/documents/2013/05/28/2013-12365/antidisruptive-practices-authority) and [CFTC release 8369-21](https://www.cftc.gov/PressRoom/PressReleases/8369-21).
- New York DFS: [Guidance on Prevention of Market Manipulation](https://www.dfs.ny.gov/industry_guidance/industry_letters/il20180207_guidance_prevention_market_manipulation_and_other_wrongful_activity), 7 February 2018 ([PDF copy](https://www.skadden.com/-/media/files/publications/2018/08/cross-border-investigations-update/fn27_il180207.pdf)).
- IOSCO: [Policy Recommendations for Crypto and Digital Asset Markets](https://www.iosco.org/library/pubdocs/pdf/IOSCOPD747.pdf), recommendations 8 and 9.
- Victor and Weintraud: [Detecting and Quantifying Wash Trading on Decentralized Cryptocurrency Exchanges](https://arxiv.org/abs/2102.07001), 2021.
