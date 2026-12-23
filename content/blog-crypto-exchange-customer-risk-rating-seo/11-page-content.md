<!--
PAGE METADATA (for implementation — not visible copy)
Source: research in 00-research-report.md (site overlap, keyword evidence, SERP and competitor review, gap); fact-check in 06-fact-check-and-evidence.md
Page type: blog post (architecture guide for exchange founders, CTOs, compliance technology leads and exchange development teams), category Guides
SEO title: Customer Risk Rating for Crypto Exchanges (renders as "Customer Risk Rating for Crypto Exchanges | ClickMasters")
Meta description: Customer risk rating for crypto exchanges: which KYC, wallet, monitoring and Travel Rule signals to score, how ratings drive controls, with tested code.
URL: /blogs/crypto-exchange-customer-risk-rating
Breadcrumb: Home › Blog › Customer Risk Rating for Crypto Exchanges
Primary keyword: customer risk rating; secondary: customer risk rating model, customer risk rating methodology, AML risk scoring, crypto exchange compliance, crypto wallet screening, KYT crypto, enhanced due diligence
Supports: /services/crypto-exchange-aml-compliance (keeps "crypto exchange AML compliance", transaction monitoring rules, SAR case management), /services/crypto-exchange-kyc-aml (keeps "crypto exchange KYC", onboarding flow, tiers, KYB), /services/crypto-exchange-regulatory-strategy (keeps licensing roadmap)
Not targeted (owned elsewhere): red flag rules (/blogs/crypto-aml-red-flags); Travel Rule messaging (/blogs/crypto-travel-rule-implementation); custody and withdrawal signing (/blogs/crypto-exchange-custody-architecture)
Code: content/blog-crypto-exchange-customer-risk-rating-seo/code/ (10 node:test tests pass). Reference code, not audited; weights, thresholds and limits are illustrative.
-->

# Customer Risk Rating for Crypto Exchanges: Connecting KYC, Transaction Monitoring and Travel Rule Data

Every compliance diagram for a crypto exchange has a box labelled "customer risk rating". KYC feeds it, transaction monitoring reads from it, and withdrawal limits depend on it. Yet it is usually the least engineered part of the stack: a spreadsheet of weights, a score computed once at onboarding, and a label nobody can explain six months later.

This guide treats the customer risk rating as what it is in practice: the service that joins identity data, wallet screening, monitoring results and Travel Rule outcomes into one decision about how closely to watch each customer. It covers:

- what US rules say, and do not say, about rating customers;
- which factors an exchange can actually measure;
- how to score them so every point has a reason;
- how ratings drive limits, monitoring and enhanced due diligence;
- event-driven re-rating, model changes, failure handling and audit.

The code excerpts come from a reference engine we wrote and tested for this article (10 tests, all passing). The weights, thresholds and limits in it are illustrative: your compliance officer sets and approves the real ones. Three related topics have their own pages:

- the onboarding flow, verification tiers and KYB are on our [crypto exchange KYC](/services/crypto-exchange-kyc-aml) page;
- monitoring rules, screening order and SAR case management are on our [crypto exchange AML compliance](/services/crypto-exchange-aml-compliance) page;
- licensing and the state-by-state roadmap are on our [crypto exchange regulatory strategy](/services/crypto-exchange-regulatory-strategy) page.

This article describes engineering practice. It is not legal advice; your counsel and compliance officer decide how each rule applies to your exchange.

## What US Rules Say About Rating Customers

A US exchange that exchanges or transmits convertible virtual currency is generally a money services business (MSB) under FinCEN's rules. The MSB rules are less specific about customer risk than many teams assume.

| Source | Applies to | What it says about customer risk | Status (23 Dec 2026) |
|---|---|---|---|
| [31 CFR 1022.210](https://www.ecfr.gov/current/title-31/subtitle-B/chapter-X/part-1022/subpart-B/section-1022.210) | MSBs | The AML program "shall be commensurate with the risks posed by the location and size of, and the nature and volume of the financial services provided". MSBs with automated systems "should integrate their compliance procedures with such systems" | In force |
| [31 CFR 1020.210](https://www.ecfr.gov/current/title-31/subtitle-B/chapter-X/part-1020/subpart-B/section-1020.210) | Banks (similar text for broker-dealers, mutual funds, FCMs) | Ongoing customer due diligence, including "understanding the nature and purpose of customer relationships for the purpose of developing a customer risk profile" | In force; not an MSB rule |
| [31 CFR 1010.230](https://www.ecfr.gov/current/title-31/subtitle-B/chapter-X/part-1010/subpart-B/section-1010.230) | "Covered financial institutions" as defined in 1010.605(e)(1): banks, broker-dealers, FCMs and introducing brokers, mutual funds | Beneficial ownership of legal entity customers | In force; MSBs are not on the list |
| [FinCEN AML/CFT program proposal](https://www.federalregister.gov/documents/2026/04/10/2026-07033/anti-money-laundering-and-countering-the-financing-of-terrorism-programs) | All program rules, including MSBs | Proposed MSB text requires "risk assessment processes" covering products, services, distribution channels, customers and geographic locations, and "directing more attention and resources toward higher-risk customers and activities" | Proposed 10 April 2026; comments closed 9 June 2026; not final |
| [23 NYCRR 200.15](https://www.law.cornell.edu/regulations/new-york/23-NYCRR-200.15) | New York BitLicense holders | An initial risk assessment covering "activities, services, customers, counterparties, and geographic location", repeated annually "or more frequently as risks change"; enhanced due diligence "may be required … for high risk customers" | In force in New York |

Three practical conclusions follow:

1. **No federal rule hands an MSB a customer risk rating formula.** The rating is how most exchanges make a risk-commensurate program workable at scale, and how they show an examiner that higher-risk customers get more attention.
2. **The bank-style "customer risk profile" language is not, today, an MSB requirement.** If the April 2026 proposal is finalized as proposed, risk assessment processes that cover customers become explicit for MSBs too. Design for that now; it costs little.
3. **State rules and banking partners often ask for more.** New York requires risk assessments and enhanced due diligence. Banks that hold your fiat accounts will usually ask to see how you rate customers.

Outside the US, the FATF's [Updated Guidance for a Risk-Based Approach to Virtual Assets and VASPs](https://www.fatf-gafi.org/en/publications/Fatfrecommendations/Guidance-rba-virtual-assets-2021.html) (October 2021) sets the international expectation, and each country implements it differently. If you serve customers in several jurisdictions, keep jurisdiction-specific rules as configuration, not code.

## Where the Rating Sits in an Exchange's Compliance Architecture

The rating is a service with inputs, outputs and its own records, not a column on the customer table.

**Inputs (events from other systems):**

- **KYC and KYB:** customer type, residence, declared occupation and expected activity, PEP status, ownership of business customers.
- **Wallet screening:** the share of deposited value with direct or indirect exposure to high-risk sources, from your blockchain analytics provider.
- **Transaction monitoring (KYT):** actual volumes and patterns compared with expected activity, and the outcome of closed alerts.
- **Travel Rule:** repeated failures to obtain counterparty data, or transfers to providers you could not identify. Our guide to [Travel Rule implementation](/blogs/crypto-travel-rule-implementation) covers the messaging side.
- **Case management:** whether a suspicious activity report has been filed.

**Outputs (read by other systems):**

- withdrawal and deposit limits;
- monitoring threshold multipliers, so the same rule fires earlier for higher-risk customers;
- enhanced due diligence tasks;
- periodic review dates;
- policy for self-hosted wallet withdrawals and Travel Rule exceptions.

Two design rules shape everything else:

- **The withdrawal path reads a stored rating; it never computes one.** Ratings are computed asynchronously from events. The hot path does a key lookup, so a slow analytics provider cannot slow down withdrawals.
- **Sanctions screening is not an input to the rating.** It is a separate, blocking control, covered below.

## Choosing Risk Factors an Exchange Can Measure

A factor is only useful if you can measure it reliably from data you hold. For each one, record the source, how it is measured and how it can mislead.

| Factor | Data source | How it can mislead |
|---|---|---|
| Customer type (individual or business) | KYC / KYB | Business accounts used as personal accounts, and the reverse |
| Business is itself a VASP or payment processor (nested activity) | KYB, website review, on-chain behaviour | Customers rarely declare it; it often appears first in transaction patterns |
| Politically exposed person | Screening provider | Name matches need review; status changes over time |
| Residence in a higher-risk jurisdiction | KYC documents and proof of address | The list itself changes; keep it versioned |
| Login location differs from declared residence | IP and device signals | VPNs and travel; treat as a weak signal |
| Exposure of deposits to high-risk sources | Blockchain analytics | Indirect exposure through many hops; provider categories differ |
| Activity far above expected | Monitoring aggregates vs. KYC expected activity | Expected activity was a guess at onboarding; update it on review |
| Mostly withdrawing to self-hosted wallets | Withdrawal records | Common for legitimate self-custody users; weight it lightly |
| Repeated Travel Rule data failures | Travel Rule gateway | Often a counterparty's technical problem, not the customer's |
| Previous suspicious activity report | Case management | Must never be visible to the customer or support staff |
| New account | Account records | Fades on its own; do not let it dominate |

Individuals and businesses should be rated by different factor sets, or at least with different weights. A business adds ownership, industry, and whether it serves its own customers through your exchange. That last case, nested activity, is one of the most important things a rating can catch, because your monitoring sees the business's transactions but not its customers.

Keep the rating service's inputs to attributes, not documents. It needs "PEP: yes" and "country: XA", not the passport image. That keeps the most sensitive data inside the identity service, where our [KYC integration](/services/crypto-exchange-kyc-aml) design already restricts access.

## From Factors to a Rating: A Scoring Method You Can Explain

A weighted, additive score with floors is the most common method because it is easy to explain to an examiner. Each factor returns points and a reason. Some factors also set a floor that the rating cannot go below, whatever the score.

```js
export function rate(c, model = MODEL_V1) {
  if (c.sanctionsMatch) throw new Error("sanctions match: route to the sanctions workflow, not the risk model");
  let score = 0, floor = "low";
  const reasons = [];
  for (const f of model.factors) {
    const r = f.score(c, model);
    if (!r) continue;
    score += r.points;
    reasons.push({ factor: f.id, points: r.points, reason: r.reason });
    if (f.floor) floor = max(floor, f.floor);
  }
  const byScore = score >= model.thresholds.high ? "high" : score >= model.thresholds.medium ? "medium" : "low";
  return { rating: max(byScore, floor), score, byScore, floor, reasons, modelVersion: model.version, inputsHash: hashInputs(c) };
}
```

In the tests:

- **An ordinary customer** scores 0 and rates low, with no reasons.
- **A customer with three weaker signals** scores 45 and rates medium (thresholds 30 and 60). The record lists every contribution: "10 login country XA differs from declared US", "15 8% of deposits exposed to high-risk sources", "20 activity 3.6x the expected monthly volume".
- **A politically exposed person** scores only 25, which would be low, but the PEP floor makes the rating high.

Floors matter because additive scores dilute single serious facts. A PEP with an otherwise ordinary profile should not rate low because nothing else happened.

Every rating stores the model version and a hash of its inputs. When an examiner asks why a customer was rated medium on a given date, you can show the inputs, the model and the reasons, rather than reconstructing them.

**Machine learning models** can rank customers well, but they are harder to explain, and data quality problems hurt them first. If you use one, keep a rules-based layer of floors on top, and record the factors that drove each rating.

## Sanctions Are Not a Risk Factor

Treat sanctions as a separate control that sits outside the rating entirely.

OFAC's [Sanctions Compliance Guidance for the Virtual Currency Industry](https://ofac.treasury.gov/media/913571/download?inline) (October 2021) encourages "a tailored, risk-based sanctions compliance program". It describes screening customer information against sanctions lists "at the time of onboarding", screening transactions to identify addresses, and geolocation tools.

The risk-based part is about how you design the program. A confirmed match is not something a good score can outweigh. So:

- a sanctions match never produces a rating; our reference `rate()` function refuses to run and routes the customer to the sanctions workflow;
- a low-rated customer is screened exactly as often as a high-rated one;
- sanctioned jurisdictions are blocked by geographic controls, not just given a high jurisdiction score.

Our [AML compliance](/services/crypto-exchange-aml-compliance) page covers the screening order for deposits and withdrawals.

## What a Rating Changes: Mapping Ratings to Controls

A rating that changes nothing is a label. Each level should map to specific controls, stored as configuration that compliance owns, with a change history.

| Control | Low | Medium | High |
|---|---|---|---|
| Daily withdrawal limit (illustrative) | $50,000 | $25,000 | $10,000 |
| Monitoring threshold multiplier | 1.0 | 0.75 | 0.5 |
| Enhanced due diligence | No | On trigger | Required |
| Periodic review | 36 months | 12 months | 6 months |
| Rating downgrade | Automatic | Analyst review | Analyst review |

The figures are examples from our reference code, not recommendations. No federal rule sets them. Your compliance officer sets them from your risk assessment, and New York or other states may set specific requirements.

A monitoring multiplier of 0.5 means a rule that fires at $10,000 for a low-risk customer fires at $5,000 for a high-risk one. That is how the rating reaches transaction monitoring without duplicating rules. Our guide to [crypto AML red flags](/blogs/crypto-aml-red-flags) covers the rules themselves.

**Enhanced due diligence** for a high-risk crypto customer usually means more than more documents:

- source of funds and source of wealth, checked against on-chain history where you can;
- a review of counterparties and the wallets the customer withdraws to;
- for business customers, how they serve their own customers and what their own compliance program looks like;
- a named approver for continuing the relationship.

## Event-Driven Re-Rating

Ratings computed once at onboarding go stale. Re-rate when something changes:

- KYC updates, such as a new address, occupation or ownership change;
- a new wallet exposure result;
- monthly activity crossing the expected profile;
- a Travel Rule failure;
- a SAR filing;
- a change to the high-risk jurisdiction list or to the model itself.

The rating service consumes these as events. Two properties matter:

- **Each event is applied once.** Message queues deliver duplicates. The service records event IDs and skips repeats.
- **Stale events are ignored.** An exposure result from Tuesday must not overwrite one from Wednesday because it arrived later.

```js
handle(evt) {
  if (seen.has(evt.id)) return { skipped: "duplicate" };
  seen.add(evt.id);
  const key = `${evt.customerId}:${evt.type}`;
  if (evt.type !== "travelrule.failure" && (fieldTs.get(key) ?? -1) > evt.ts) return { skipped: "out of order" };
  fieldTs.set(key, evt.ts);
  // apply the event to the profile, re-rate, apply the transition rules, log the change
}
```

In the test, one customer's history logs as "e1 null→low, e2 low→medium, e4 medium→high, e5 high→high":

1. A clean KYC record rates low.
2. 30% high-risk exposure raises the rating to medium.
3. A repeated copy of that event is skipped as a duplicate, and an older exposure result is skipped as out of order.
4. A SAR filing raises the rating to high.
5. A later clean exposure result does not bring it down, because the SAR floor still applies.

### Upgrades now, downgrades after review

An upgrade should take effect at once: if exposure rises, limits should tighten before the next withdrawal. A downgrade should wait for an analyst. Otherwise one quiet month undoes a rating that took evidence to raise. The reference `transition()` function applies upgrades immediately and stores downgrades as "pending" until someone approves them.

### Overrides

Analysts sometimes need to set a rating by hand, for example after a law enforcement request. An override needs a reason, an expiry date and a second approver who is not the person requesting it. When it expires, the computed rating returns. The tests check all three conditions.

## Risk Signals Are Not Findings

The most damaging design mistake is letting the system treat a signal as a conclusion. Keep four things distinct:

| What the system produces | What it means | Who decides what happens |
|---|---|---|
| Wallet exposure score | A provider's assessment of where funds came from | Your rules decide whether it raises an alert |
| Monitoring alert | A pattern worth looking at | An analyst reviews it |
| Customer risk rating | How closely to watch this customer | Controls apply automatically; downgrades need review |
| Suspicious activity determination | A person's conclusion after investigation | Your compliance team; filing is a legal decision |

The SAR rule for MSBs applies where a transaction involves at least $2,000 and the MSB "knows, suspects, or has reason to suspect" one of the listed conditions. The report is due within "30 calendar days after the date of the initial detection" of facts that may support filing ([31 CFR 1022.320](https://www.ecfr.gov/current/title-31/subtitle-B/chapter-X/part-1022/subpart-C/section-1022.320)).

None of that is triggered by a score. A high rating means "watch more closely", not "file a report" or "close the account". Automatic account closure on score alone is a policy choice your compliance officer should make knowingly, if at all.

Two consequences for the design:

- **A filed SAR raises the rating, but the rating record must not reveal the SAR.** Reasons visible to support staff should say "compliance review" rather than "SAR filed", because SAR confidentiality rules restrict disclosure.
- **Closed alerts feed back.** An alert closed as "not suspicious, explained by documented business activity" should update the expected activity profile, so the same pattern does not raise the same alert again next month.

## Changing the Model Without Surprises

Every change to weights, thresholds or factors moves customers between levels, and every move changes limits and review workloads. Run the new model against your current population before switching, and look at the migration matrix.

In our test, lowering the thresholds from 30/60 to 25/55 on 10,000 synthetic customers produced this matrix:

| v1 rating ↓ / v2 rating → | Low | Medium | High |
|---|---|---|---|
| Low | 8,612 | 220 | 0 |
| Medium | 0 | 1,050 | 24 |
| High | 0 | 0 | 94 |

The population is synthetic, so the counts say nothing about real customers. The method is what matters. Before the switch, you know that:

- 220 customers will get tighter limits and new review dates;
- 24 will need enhanced due diligence;
- nobody moves down.

Your compliance officer approves the change with those numbers in front of them, and operations knows how many reviews are coming.

After the switch, every customer has to be re-rated under the new version. A daily reconciliation catches the ones that were missed:

- customers with no rating;
- ratings computed under an old model version;
- ratings past their periodic review date.

Each is a task, not an error log line.

## Failure Handling and the Withdrawal Path

Design the failure cases before the happy path:

```js
export function withdrawalPolicy(stored, now) {
  if (!stored) return { allow: false, reason: "no customer risk rating on file" };
  const eff = effectiveAt(stored, now);
  const ctl = controlsFor(eff);
  const ageMonths = (now - stored.ratedAt) / (30 * 864e5);
  if (ageMonths > ctl.reviewMonths) {
    const capped = LEVELS[Math.min(rank(eff) + 1, 2)];
    return { allow: true, limitUsd: controlsFor(capped).dailyWithdrawalUsd, reason: `rating overdue for review (${ageMonths.toFixed(0)} months); limits capped as ${capped}`, task: "periodic-review" };
  }
  return { allow: true, limitUsd: ctl.dailyWithdrawalUsd, reason: `rated ${eff}` };
}
```

| Failure | Safe behaviour |
|---|---|
| No rating on file | Block the withdrawal; open a task. Never default to low |
| Rating overdue for review | Allow within the next level's limits; open a review task. In the test, a medium rating 18 months old was capped at the high-risk limit |
| Analytics provider down | Keep the last rating; mark exposure as stale; do not lower anything |
| Rating service down | The withdrawal path still reads the stored rating; event processing catches up from the queue |
| Model deployment fails halfway | Reconciliation lists customers still on the old version |

**Observability.** Track:

- the share of customers at each level, and alert on sudden shifts;
- the number of pending downgrades and their age;
- the number of overrides and how many are near expiry;
- how far rating events lag behind;
- how many customers are overdue for review.

A sudden jump in high-risk ratings is more often a provider category change than a crime wave.

## Data, Access and Audit

- **Separate the data.** Identity documents stay in the identity service. The rating service holds attributes, scores, reasons and versions.
- **Restrict reasons.** Support staff see the level and the limits. Analysts see the reasons. SAR-related reasons are visible only to the compliance team.
- **Keep an append-only history.** Store every rating change with its trigger event, model version, inputs hash, and who approved any downgrade or override.
- **Retention.** Records required under FinCEN's rules must be kept for five years ([31 CFR 1010.430(d)](https://www.ecfr.gov/current/title-31/subtitle-B/chapter-X/part-1010/subpart-D/section-1010.430)). Rating records support those records, so most exchanges keep them on the same schedule. Your counsel decides.
- **Vendors.** Analytics and screening providers change categories and scoring. Record the provider and version with every exposure result, so a rating can be traced to the data behind it.
- **Independent review.** The MSB rule requires independent review of the program "commensurate with the risk" ([31 CFR 1022.210(d)(4)](https://www.ecfr.gov/current/title-31/subtitle-B/chapter-X/part-1022/subpart-B/section-1022.210)). A rating engine with versioned models, tests and a migration report is much easier to review than a spreadsheet.

Custody-side controls, such as withdrawal approvals and signing, are covered in our guide to [crypto exchange custody architecture](/blogs/crypto-exchange-custody-architecture).

## Limitations and Trade-Offs

- **A rating is only as good as its inputs.** Expected activity collected at onboarding is often a guess. Wallet exposure depends on your provider's attribution, which is probabilistic.
- **Additive scores hide interactions.** Two moderate factors together can matter more than their sum. Floors and combination rules help, but every rule added makes the model harder to explain.
- **Thresholds are judgment.** No public benchmark tells you the right share of high-risk customers. Measure what your thresholds produce and let your compliance officer decide.
- **Synthetic tests are not validation.** The reference code proves the mechanics, such as idempotency, floors and transitions. Validating the model needs your own data and an independent reviewer.
- **Rules move.** The April 2026 FinCEN proposal is not final, and state rules differ. Build the model and the control mapping as versioned configuration.

## Implementation Roadmap

1. **Assess obligations.** With counsel: federal MSB rules, the states you operate in, banking partner requirements and non-US customers.
2. **Map the data flows.** Onboarding, deposits, trading, withdrawals and Travel Rule: which system produces each risk factor, and when.
3. **Define the model.** Factors, weights, floors and thresholds for individuals and businesses, each with a written rationale.
4. **Map ratings to controls.** Limits, monitoring multipliers, EDD triggers and review cadence, as configuration.
5. **Build the rating service.** An event consumer with idempotency and ordering, an append-only history, and a stored rating that the withdrawal path reads.
6. **Build review workflows.** Pending downgrades, overrides with a second approver, EDD tasks and periodic reviews.
7. **Test failure cases.** Duplicates, out-of-order events, provider outages, missing ratings and partial model deployments.
8. **Run a migration report** before go-live and before every model change. Reconcile daily.
9. **Operate and review.** Dashboards, quarterly model review, and independent testing at the cadence your program sets.

## Frequently Asked Questions

### What is a customer risk rating?

A customer risk rating is the level, usually low, medium or high, that an exchange assigns to each customer to decide how closely to monitor them. It combines identity data, wallet exposure, transaction activity and other factors. It drives limits, monitoring thresholds, enhanced due diligence and review frequency.

### Is a customer risk rating required for US crypto exchanges?

Not by name. FinCEN's MSB rule requires an AML program "commensurate with the risks" of the business. The explicit "customer risk profile" language is in the bank, broker-dealer, mutual fund and FCM rules. FinCEN's April 2026 proposal would require MSB risk assessment processes that cover customers, but it is not final. New York's BitLicense rule requires risk assessments and enhanced due diligence for high-risk customers. In practice, examiners and banking partners expect a documented method.

### When must a customer risk rating be done?

At onboarding, before the customer can deposit, and again whenever something material changes: new KYC data, new wallet exposure, activity outside the expected profile, a Travel Rule failure or a SAR. Periodic reviews catch what events miss. A common pattern is every 6, 12 or 36 months for high, medium and low.

### What is the difference between a wallet risk score and a customer risk rating?

A wallet risk score describes funds or an address: where the funds came from, according to a blockchain analytics provider. A customer risk rating describes a relationship. Wallet exposure is one input to the customer rating, alongside identity, location, activity and history.

### Does a high risk rating mean an exchange must file a SAR?

No. A rating means "watch more closely". A SAR is filed when the exchange knows, suspects or has reason to suspect a reportable condition, after a person has investigated. For MSBs, the rule applies to transactions of at least $2,000, and the report is due within 30 calendar days of initial detection.

### Can a customer risk rating model use machine learning?

Yes, but it has to be explainable to your compliance officer and to examiners. Many exchanges keep a rules-based layer of floors for facts like PEP status or previous SARs. They record the factors that drove each rating, and they test every model change against the current population before switching.

## Sources

- [31 CFR 1022.210](https://www.ecfr.gov/current/title-31/subtitle-B/chapter-X/part-1022/subpart-B/section-1022.210), AML programs for money services businesses (eCFR, current as of 21 Dec 2026).
- [31 CFR 1020.210](https://www.ecfr.gov/current/title-31/subtitle-B/chapter-X/part-1020/subpart-B/section-1020.210), AML program requirements for banks.
- [31 CFR 1010.230](https://www.ecfr.gov/current/title-31/subtitle-B/chapter-X/part-1010/subpart-B/section-1010.230), beneficial ownership requirements for legal entity customers, and [31 CFR 1010.605](https://www.ecfr.gov/current/title-31/subtitle-B/chapter-X/part-1010/subpart-F/section-1010.605) for the definition of covered financial institution.
- [31 CFR 1022.320](https://www.ecfr.gov/current/title-31/subtitle-B/chapter-X/part-1022/subpart-C/section-1022.320), suspicious activity reports by money services businesses.
- [31 CFR 1010.430](https://www.ecfr.gov/current/title-31/subtitle-B/chapter-X/part-1010/subpart-D/section-1010.430), nature of records and retention period.
- FinCEN, [Anti-Money Laundering and Countering the Financing of Terrorism Programs](https://www.federalregister.gov/documents/2026/04/10/2026-07033/anti-money-laundering-and-countering-the-financing-of-terrorism-programs), proposed rule, 91 FR 18704, 10 April 2026.
- New York, [23 NYCRR 200.15](https://www.law.cornell.edu/regulations/new-york/23-NYCRR-200.15), anti-money laundering program (virtual currency licensees).
- OFAC, [Sanctions Compliance Guidance for the Virtual Currency Industry](https://ofac.treasury.gov/media/913571/download?inline), October 2021.
- FATF, [Updated Guidance for a Risk-Based Approach to Virtual Assets and Virtual Asset Service Providers](https://www.fatf-gafi.org/en/publications/Fatfrecommendations/Guidance-rba-virtual-assets-2021.html), October 2021.

## Related Guides and Services

- [Crypto exchange AML compliance](/services/crypto-exchange-aml-compliance): screening order, monitoring rules, Travel Rule and SAR case management.
- [Crypto exchange KYC and identity verification](/services/crypto-exchange-kyc-aml): onboarding flow, verification tiers, KYB and provider integration.
- [Crypto exchange regulatory strategy](/services/crypto-exchange-regulatory-strategy): the licensing roadmap these systems support.
- [Crypto Travel Rule implementation](/blogs/crypto-travel-rule-implementation): counterparty identification, messaging and unhosted wallets.
- [Crypto AML red flags](/blogs/crypto-aml-red-flags): turning red flags into monitoring rules.
- [Crypto exchange custody architecture](/blogs/crypto-exchange-custody-architecture): wallet tiers and withdrawal controls.
- [Crypto exchange development](/services/crypto-exchange-development): the exchange platform these services plug into.

## Plan Your Exchange's Risk Rating Service

We design and build customer risk rating services for crypto exchanges. That includes event pipelines from KYC, screening, monitoring and Travel Rule systems, versioned models with explainable reasons, control mapping, review workflows and audit records. Your compliance officer owns the model and the decisions. We make them work reliably in your systems.

**[Book a Free Strategy Call](/contact)**
