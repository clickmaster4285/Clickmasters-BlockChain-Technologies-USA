<!--
PAGE METADATA (for implementation — not visible copy)
Source: research in 00-research-report.md (site overlap, keyword evidence, SERP and competitor review, design verification); fact-check in 06-fact-check-and-evidence.md
Page type: blog post (architecture guide for bank technology leaders, enterprise architects and CTOs), category Guides
SEO title: Interbank Reconciliation on Blockchain (renders as "Interbank Reconciliation on Blockchain | ClickMasters", 53 chars, 474px)
Meta description: Interbank reconciliation on a permissioned blockchain: a Hyperledger Fabric design that matches both banks' records without sharing the underlying data.
URL: /blogs/interbank-reconciliation-permissioned-blockchain
Breadcrumb: Home › Blog › Interbank Reconciliation on a Permissioned Blockchain
Primary keyword: interbank reconciliation; secondary: permissioned blockchain for banks, blockchain in banking, Hyperledger Fabric for banking, nostro reconciliation, interbank settlement, permissioned blockchain architecture, distributed ledger technology in banking
Supports: /services/blockchain-consulting-banks (keeps "blockchain consulting for banks"), /services/enterprise-blockchain-banking (keeps "enterprise blockchain banking"), /services/hyperledger-fabric-network-setup (keeps "Hyperledger Fabric network setup")
Not targeted (owned elsewhere): consortium governance and operating models (/blogs/blockchain-consortium-governance-for-banks), Fabric governance and change control (/blogs/permissioned-blockchain-governance-hyperledger-fabric), endorsement policy design (/blogs/hyperledger-fabric-endorsement-policy-design), recovery (/blogs/permissioned-blockchain-disaster-recovery), ERP sync patterns (/blogs/enterprise-blockchain-integration), stablecoin settlement (/case-studies/case-study-blockchain-settlement-financial-services)
Code: content/blog-interbank-reconciliation-permissioned-blockchain-seo/code/ (11 node:test tests pass against a Fabric stub; fabric-contract-api 2.5.8; Gateway client snippet type-checked against @hyperledger/fabric-gateway 1.13.0). Not run on a live Fabric network.
Bank names, BICs and UETRs in examples are fictional. No legal or regulatory conclusions. Author: ClickMasters Blockchain Team · Published 23 December 2026
-->

# Interbank Reconciliation on a Permissioned Blockchain: A Hyperledger Fabric Design for Banks

**Interbank reconciliation is the work two banks do to prove that their separate records of the same payments agree. Each bank keeps its own books, so every timing difference, charge deduction, wrong value date or missing entry becomes a "break" that someone has to find and clear.**

**A permissioned blockchain helps when it gives both banks one shared, signed record of what each side says happened. It does not move the money. Settlement still runs through Fedwire, CHIPS, correspondent accounts or another rail, and legal settlement finality comes from those systems and your agreements, not from a ledger.**

This guide is for banking technology leaders, enterprise architects and CTOs evaluating permissioned blockchain for shared financial records. It covers:

- where interbank and nostro reconciliation breaks today, and what a ledger can and cannot fix;
- what live networks such as Italy's Spunta and SWIFT's nostro proof of concept showed;
- a Hyperledger Fabric reference architecture for a reconciliation network;
- a matching design in which **each bank keeps its record in its own private collection and the ledger compares hashes**, so no other member, and not even the operator, sees amounts or counterparties;
- tested chaincode, ISO 20022 field mapping, break handling, throughput limits and governance.

## What Interbank Reconciliation Is, and Where It Breaks

When Bank A holds an account at Bank B, Bank A calls it a **nostro** account ("ours, held by you") and Bank B calls it a **vostro** account ("yours, held by us"). Both banks record every movement on that account in their own systems. Nostro reconciliation is the daily job of matching Bank A's expected movements against Bank B's statement of what actually happened.

The data usually arrives late and in pieces. The servicing bank sends an end-of-day statement (camt.053 in ISO 20022, formerly MT950) and possibly intraday debit and credit notifications (camt.054). The account owner matches those against its own payment instructions (pacs.008 for customer transfers, pacs.009 for bank-to-bank transfers) and its general ledger. A matching engine clears most items automatically. The rest go to an exceptions queue.

The breaks that reach that queue are mostly of a few kinds:

| Break type | Typical cause | What each bank sees |
|---|---|---|
| Missing entry | One side has not booked it yet, or never received the instruction | An open item on one side only |
| Amount difference | Charges deducted along the chain, FX conversion, a keying error | Both sides booked, values differ |
| Value date difference | Booked after cut-off, holiday calendars, back-valuation | Same amount, different settlement date |
| Reference mismatch | References truncated or changed between systems | Two entries nobody can pair |
| Duplicate | A message resent after a timeout | Two entries on one side, one on the other |
| Counterparty or account error | Wrong BIC, wrong account, misrouted payment | An entry that belongs to someone else |

Clearing an exception means asking the other bank. That is where the time goes: a case is opened, messages or emails go back and forth (camt.029 and camt.056 exist for investigations and cancellations), and each bank checks its own records until both agree. Neither bank can see the other's view directly, so each investigation starts by re-establishing what the other side booked.

## What a Shared Ledger Changes, and What It Doesn't

A shared ledger changes one thing: **both banks write their view of each movement to the same record, signed by their own keys, as they book it**. Matching can then happen continuously instead of after statements arrive, a break is visible to both sides as soon as it exists, and the investigation starts from a common record of what each side said.

It does not change four things that architects should state up front.

1. **The money does not move on the ledger.** In a reconciliation network the ledger records obligations and bookings. The funds still settle in reserve accounts, correspondent accounts or a payment system. Moving value itself on a shared ledger is a separate design: tokenized deposits or a stablecoin, with very different legal and regulatory questions. Our [enterprise blockchain for banking](/services/enterprise-blockchain-banking) service covers that settlement side.
2. **Technical finality is not legal finality.** Fabric does not fork: once a block is committed, a valid transaction in it stays committed. That is technical irreversibility of a record. The CPMI lists ambiguity about settlement finality among the main open questions for DLT in payments and settlement. When a transfer becomes legally irrevocable is defined by the payment system rules and law that govern the money, and a ledger entry does not override them.
3. **Your books stay your books.** Each bank still keeps its own general ledger and its own regulatory records. The shared ledger is a common evidence layer between them.
4. **Bad data stays bad.** If one bank's adapter sends the wrong value date, the ledger records the wrong value date quickly and permanently. Data quality at the point of entry matters more, not less.

So the honest pitch for **blockchain in banking** reconciliation is narrower than most marketing: fewer and shorter investigations, one record of who said what and when, and continuous rather than end-of-day matching. That can still be a large operational saving, and it is the part that live networks have shown.

## What Live Bank Networks Have Shown

Two projects are the most documented evidence for interbank and nostro reconciliation on a distributed ledger. Neither moves money on-ledger.

**Spunta Banca DLT (Italy).** The Italian Banking Association's ABI Lab built Spunta on R3's Corda Enterprise, with SIA running the network infrastructure and NTT DATA designing the application. It reconciles the reciprocal (nostro and vostro) accounts Italian banks hold with each other. In R3's November 2020 case study, the vendor reports that 100 banks had used it as their only reconciliation method since October 2020 and that it processed 204 million transactions in its first six months with an automatic match rate of 97.6%. Those are vendor-published figures, not an independent audit. The same case study is unusually frank about what was hard: governance, running and infrastructure costs, integration with each bank's internal systems, a migration plan, testing in a production-like environment, avoiding lock-in, and the legal and contractual model. ABI also said it needed to archive information off the ledger to meet GDPR, because the process contains some personal data.

**SWIFT's nostro reconciliation proof of concept (2017–2018).** SWIFT ran a sandbox on Hyperledger Fabric 1.0 with 34 transaction banks, each with its own node, to test whether a shared ledger could support real-time nostro reconciliation. Its March 2018 report found that the technology could provide real-time event handling, transaction status updates, full audit trails and visibility of expected and available balances. It also set out what stood in the way. Account servicers would first need to move to real-time liquidity reporting and processing, and the technology needed more development to run at global scale. The test used 528 private channels, while SWIFT's release said covering all existing nostro relationships would take far more (Cointelegraph's report of the release gives 10,000).

Both lessons shape the design below. Spunta shows that bilateral privacy, archiving and governance are core requirements, not extras. SWIFT's channel-scaling caveat is the reason the design does not use one Fabric channel per pair of banks. The wider record also includes consortia that closed for commercial reasons; our guide to [blockchain consortium governance for banks](/blogs/blockchain-consortium-governance-for-banks) covers those lessons.

## A Hyperledger Fabric Reference Architecture for Interbank Reconciliation

Hyperledger Fabric fits this job well. Participants are known institutions, each organization has its own certificate authority and membership service provider (MSP), transactions finalize without probabilistic forks, and private data collections let two parties share data that other members never receive. The current release lines are Fabric 3.1 and the 2.5 long-term support line.

### Participants and roles

| Participant | Fabric organization | Runs | Can see |
|---|---|---|---|
| Member bank | One MSP per bank (BankAMSP, BankBMSP, …) | Two or more peers, its own Fabric CA backed by an HSM, an integration adapter | Its own records in full; hashes and status of everything on the channel |
| Network operator | OperatorMSP | Ordering nodes, monitoring, the participant registry | Hashes, statuses and the participant registry, never amounts |
| Auditor or supervisor (optional) | AuditorMSP with read access | A read-only peer, if the agreement allows it | What the agreement grants: statuses and hashes by default, more only by disclosure |

### Ordering, peers and the client path

- **Ordering service.** Raft is crash-fault tolerant and is the usual choice when the operator and members trust each other not to act maliciously. Fabric 3.0 added a Byzantine-fault-tolerant ordering option based on SmartBFT, which tolerates a minority of misbehaving orderers but needs more nodes and more operational care. Spread ordering nodes across institutions or sites so that no single member holds a majority.
- **Peers.** Each bank runs at least two peers so maintenance and failures don't stop its postings. A peer holds the channel ledger, the bank's own implicit private collection, and the chaincode.
- **Fabric Gateway.** Since Fabric 2.4 the client connects to a Gateway service on a peer, which gathers endorsements and submits the transaction. For reconciliation, the client tells the Gateway exactly which organization may endorse a private posting (shown in the code below).
- **Integration adapter.** A service inside each bank that reads payment messages and bookings, builds the canonical side record, posts it, listens for ledger events and feeds results back to the bank's reconciliation workbench.
- **Off-chain stores.** The full payment messages, investigation notes and documents stay in each bank's systems. The ledger holds hashes, statuses and revision history.

Production network topology, certificate authorities, HSM integration and Kubernetes deployment are covered by our [Hyperledger Fabric network setup](/services/hyperledger-fabric-network-setup) service.

## Choosing the Privacy Topology: Channels, Collections or Hashes

A reconciliation network has a hard privacy requirement: Bank C must not learn what Bank A and Bank B paid each other. Fabric offers three ways to meet it, and they scale very differently.

**Option 1: one channel per pair of banks.** Each channel has its own ledger and only the two banks (plus the operator's orderers) join it. Privacy is strong and simple to explain. But the number of channels grows with every pair: n(n−1)/2. Each channel needs its own configuration, membership updates, chaincode lifecycle, monitoring and backups.

**Option 2: one channel with an explicit private data collection per pair.** Collections are defined in the chaincode definition, so the number of collections grows the same way, and adding a member means a new chaincode definition that the channel must approve. That turns every onboarding into a network-wide change.

**Option 3: one channel, each bank's implicit collection, and hash matching.** Since Fabric 2.0, every organization automatically has an implicit private collection for each chaincode, named `_implicit_org_<MSPID>`, stored only on that organization's peers. When a bank writes to it, the private value stays on its own peers, but a hash of the key and value is written to the channel ledger for every peer. Chaincode can read those hashes on any peer with `GetPrivateDataHash()`. If Bank A and Bank B each write byte-identical canonical records for the same payment, their hashes are equal. If a field differs, its hash differs. Matching happens without either record leaving its owner.

| Members | Option 1: pairwise channels | Option 2: pairwise collections | Option 3: implicit collections |
|---|---|---|---|
| 5 | 10 channels | 10 collections | 5 (automatic) |
| 10 | 45 | 45 | 10 |
| 34 (the SWIFT test, which used 528 channels) | 561 | 561 | 34 |
| 100 | 4,950 | 4,950 | 100 |
| Adding one bank | New channels to every counterparty | New chaincode definition approved by the channel | Register the bank; nothing else changes |

Option 3 is the pattern Fabric's own secured asset transfer tutorial uses for buyer and seller price agreements, applied here to payment records. It has two costs that you must design for.

- **Dictionary attacks on hashes.** An amount or a date has few possible values. Without a secret salt, another member could hash guesses until one matches. The design below salts every field with a secret that only the two counterparties hold.
- **Metadata is still visible.** Every transaction carries the submitting organization's identity, so channel members can see that Bank A and Bank B both posted at about the same time, and roughly how often. If the volume and timing of a bilateral relationship are themselves confidential, use separate channels for those relationships, or have an operator relay postings. Write the decision into the network agreement.

## The Matching Design: Post Sides, Compare Hashes

The design has three parts: a canonical record that both banks build identically, a posting transaction that writes only to the poster's own collection, and a matching transaction that compares hashes and writes a status everyone can see.

### The canonical side record

Two banks can only produce equal hashes if they produce identical bytes. The adapter therefore normalizes every field before posting. ISO 20022 helps here, because both sides of an interbank payment carry the same structured fields:

| Compared field | ISO 20022 source | Normalization |
|---|---|---|
| Match key | UETR (unique end-to-end transaction reference) | Lowercase UUID v4; the ledger key is a hash of it |
| amount | Interbank settlement amount (IntrBkSttlmAmt) | Integer minor units using the ISO 4217 exponent, so "1500.5" and "1500.50" agree |
| currency | Currency of the interbank settlement amount | Uppercase ISO 4217 code |
| settlementDate | Interbank settlement date (IntrBkSttlmDt) | ISO date, YYYY-MM-DD |
| instructingAgent | Instructing agent (InstgAgt) BIC | Uppercase, 8-character BICs padded to 11 with XXX |
| instructedAgent | Instructed agent (InstdAgt) BIC | Same as above |

The timing is good for this. The Fedwire Funds Service moved to ISO 20022 on 14 July 2025, and SWIFT ended MT and ISO 20022 coexistence for cross-border payment instructions on 22 November 2025. UETRs and structured settlement fields are now standard on the main US and cross-border rails.

The salt is an HMAC of the UETR under a secret the two banks agree at onboarding and rotate on a schedule. The UETR alone is not enough as a salt, because intermediary banks in the payment chain also know it.

```js
// normalize.js (excerpt): runs in each bank's adapter, off-chain
const EXPONENT = { USD: 2, EUR: 2, GBP: 2, JPY: 0, BHD: 3, KWD: 3 };

function toMinorUnits(decimal, currency) {
  const exp = EXPONENT[currency];
  if (exp === undefined) throw new Error(`unknown currency ${currency}`);
  const m = /^(\d+)(?:\.(\d+))?$/.exec(String(decimal).trim());
  if (!m) throw new Error(`bad amount ${decimal}`);
  const frac = (m[2] || "").replace(/0+$/, "");
  if (frac.length > exp)
    throw new Error(`${currency} allows ${exp} decimals, got ${decimal}`);
  return (m[1] + frac.padEnd(exp, "0")).replace(/^0+(?=\d)/, "");
}

function pairSalt(pairSecret, uetr) {
  return crypto.createHmac("sha256", pairSecret).update(uetr).digest("hex");
}

function sideRecord(view, pairSecret) {
  const uetr = String(view.uetr).toLowerCase();
  const currency = String(view.currency).toUpperCase();
  return {
    uetr,
    salt: pairSalt(pairSecret, uetr),
    fields: {
      amount: toMinorUnits(view.amount, currency),
      currency,
      settlementDate: view.settlementDate,
      instructingAgent: normBic(view.instructingAgent),
      instructedAgent: normBic(view.instructedAgent),
    },
    internalRef: view.internalRef ?? null, // stored, never compared
  };
}
```

Amounts are never handled as floating-point numbers, and a currency with no minor unit, such as the yen, rejects a decimal amount instead of rounding it.

### Posting a side

The posting transaction carries the record in Fabric's transient field, so the record itself never appears in a block. The chaincode writes each compared field under its own key in the caller's implicit collection. Because the transaction writes only to that collection, its endorsement policy is the bank's own peer, and the Gateway is told to endorse on that organization only. Two checks stop mistakes and abuse: the transaction must be endorsed by a peer of the caller's own organization, and the caller must be one of the two agents on the payment according to the operator's participant registry.

```js
// reconciliation-contract.js (excerpt): Fabric chaincode, Node.js
async PostSide(ctx) {
  const msp = ctx.clientIdentity.getMSPID();
  if (ctx.stub.getMspID() !== msp)
    throw new Error("submit PostSide to a peer of your own organization");
  const member = await this._member(ctx, msp);
  const side = JSON.parse(
    Buffer.from(ctx.stub.getTransient().get("side")).toString(),
  );
  const { uetr, salt, fields } = side;
  const ours = [fields.instructingAgent, fields.instructedAgent];
  if (!ours.some((bic) => member.bics.includes(bic)))
    throw new Error("neither agent on this payment belongs to the caller");

  const matchId = sha256(`match:${uetr}`);
  for (const f of FIELDS) {
    await ctx.stub.putPrivateData(
      `_implicit_org_${msp}`,
      ctx.stub.createCompositeKey("recon~f", [matchId, f]),
      Buffer.from(JSON.stringify({ f, u: uetr, s: salt, v: fields[f] })),
    );
  }
  // ...the full record, with a revision number, goes under recon~rec
  ctx.stub.setEvent("SidePosted", enc({ matchId, msp }));
  return matchId;
}
```

On the client side, the adapter submits through the Fabric Gateway and names its own organization as the only endorser, so the transient record never reaches another organization's peer:

```ts
const result = await contract.submit("PostSide", {
  transientData: { side: JSON.stringify(sideRecord(view, pairSecret)) },
  endorsingOrganizations: ["BankAMSP"],
});
```

## Matching Both Sides on Hashes

Once both banks have posted, either party can call the matching transaction. It reads the hash of each field from both banks' implicit collections and records one of five outcomes in public state.

```js
async Reconcile(ctx, matchId, mspA, mspB) {
  const caller = ctx.clientIdentity.getMSPID();
  if (caller !== mspA && caller !== mspB)
    throw new Error("only a party to the payment can reconcile it");
  const breaks = [];
  const present = { [mspA]: 0, [mspB]: 0 };
  for (const f of FIELDS) {
    const key = ctx.stub.createCompositeKey("recon~f", [matchId, f]);
    const ha = hex(await ctx.stub.getPrivateDataHash(`_implicit_org_${mspA}`, key));
    const hb = hex(await ctx.stub.getPrivateDataHash(`_implicit_org_${mspB}`, key));
    if (ha) present[mspA]++;
    if (hb) present[mspB]++;
    if (ha && hb && ha !== hb) breaks.push(f);
  }
  // NOT_FOUND | ONE_SIDED | KEY_OR_SALT_MISMATCH | BREAK | MATCHED
  // ...status, break fields and tx timestamp written under recon~status
}
```

| Status | Meaning | Typical next step |
|---|---|---|
| MATCHED | Every compared field agrees | Both banks close the item |
| BREAK | Both sides posted; the listed fields differ | Investigate only those fields |
| ONE_SIDED | One bank has not posted | The other bank's adapter or booking is late; ages off-chain |
| KEY_OR_SALT_MISMATCH | Every field differs | Almost always a stale pair secret or a normalization bug, not a real break |
| NOT_FOUND | Neither side posted under this key | Wrong UETR, or nothing booked yet |

Because the result depends only on hashes that every peer holds, the status write can run under the channel's ordinary chaincode endorsement policy, for example a majority of members. No single organization can then write a false MATCHED. A BREAK says which field differs (amount, value date, agent) without revealing either value, which is exactly what the investigating teams need to know first.

The full contract, the normalizer and 11 tests are in the article's code package. The tests run against a stub that reproduces the Fabric behaviour the design relies on: implicit collections readable only by their owner, SHA-256 value hashes visible to every peer, transient data and events. They cover a clean match, an amount break caused by deducted charges, a value-date break, a one-sided posting, a stale pair secret, a correction that clears a break, a third bank trying to reconcile someone else's payment, a posting sent to the wrong organization's peer, a bank posting a payment it is not party to, and a check that no amount, UETR or BIC reaches public state or events. They have not been run on a live Fabric network; that belongs in your integration test environment.

## Breaks, Investigations and Corrections

A ledger record is permanent, so corrections are new records, not edits.

- **Corrections.** When an investigation shows that Bank B's adapter booked the wrong amount, Bank B posts its side again. The chaincode increments the revision, the next Reconcile writes a new status, and the history of the status key shows the break, the correction and the match in order. Nobody deletes anything.
- **Ageing.** Chaincode must be deterministic and cannot read the clock during simulation, so ONE_SIDED items age in each bank's reconciliation workbench, driven by ledger events. The workbench raises the exception at the bank's own thresholds.
- **Investigations.** The ledger tells both teams which field is wrong. The conversation about why still happens through existing channels: camt.029 and camt.056 messages, the bank's case management tool, or a bilateral collection if the two banks want the case history on the same ledger. Spunta built its communication channel into the application, and ABI counted it among the main benefits.
- **Duplicates.** A second payment with the same UETR is not a correction. The adapter should flag a reused UETR before posting, because the chaincode cannot tell a resend from a genuine second payment.
- **Retention and erasure.** Fabric can purge private data from all peers that hold it, using `PurgePrivateData` or an automatic block-to-live setting on a collection, while the hashes stay on the channel as evidence. That supports retention schedules and the kind of off-ledger archiving Spunta needed for GDPR. Whether a salted hash is still personal data is a question for your privacy counsel; the EDPB's blockchain guidelines are the reference point in the EU.

## Integrating With Core Banking and Payment Messaging

The ledger does not replace the bank's reconciliation engine. It becomes one more trusted source that the engine matches against, and the place where the counterparty's view arrives.

1. **Capture.** The adapter subscribes to the bank's payment hub for outgoing pacs.008 and pacs.009 messages and to booking events for incoming ones. It uses the UETR as the join key.
2. **Normalize and post.** It builds the canonical record and calls PostSide. An outbox table inside the bank makes posting at-least-once without double posting: the record is written to the outbox in the same database transaction as the booking, and a worker posts it and marks it sent.
3. **Listen.** The adapter follows Reconciled events and updates the matching status in the reconciliation workbench, so operations staff keep working in the tool they already use.
4. **Report.** End-of-day reports can show the ledger status alongside the camt.053 statement, which makes a ledger outage visible instead of silent.

For the general patterns, event-driven integration, the outbox, idempotency and keeping two systems of record in step, see our guide to [enterprise blockchain integration](/blogs/enterprise-blockchain-integration).

## Throughput, Latency and Hot Keys

Fabric validates transactions with multi-version concurrency control. A transaction records the version of every key it read during simulation, and at commit the peer marks it invalid if any of those keys changed in the meantime. That has one big consequence for banking designs: **never keep a running balance in a single key**. If every posting on a nostro account updates the same balance key, concurrent postings invalidate each other and throughput collapses under load.

The design above avoids hot keys by construction. Every payment gets its own keys, derived from its UETR, and nothing is updated by two different payments. Balances, if you want them on the ledger at all, are better computed off-chain from events, or as per-period snapshots written once.

Other practical points:

- **Latency.** A posting waits for endorsement, ordering and commit, typically on the order of a block interval plus network time. That is fast compared with end-of-day statements, but it means the adapter must post asynchronously and never hold up the payment itself.
- **Volume.** Spunta's vendor case study cites 204 million transactions in six months, with nightly processing, and a projected 8.4 billion a year at full capacity. Your own capacity depends on peer hardware, block size, the number of keys per posting and the state database, so load-test with production-like volumes and a geographically distributed set of nodes, as the Spunta team did. Don't plan on a published transactions-per-second figure.
- **Write batching.** Fabric 3.1 can batch many key writes from chaincode into a single round trip to the peer. This design writes six private keys per posting, so the option is worth testing.
- **Availability.** If a bank's peers are down, it cannot post or match, but nobody else is blocked. That is a good property for a reconciliation network, and it should still be covered by service levels and a recovery plan. Our guide to [permissioned blockchain disaster recovery](/blogs/permissioned-blockchain-disaster-recovery) covers restoring Fabric nodes without forking the ledger.

## Identity, Governance and Regulatory Considerations

**Identity.** Each bank issues its own identities from its own Fabric CA, keeps CA and signing keys in an HSM, and uses node OUs to separate peers, clients and administrators. The participant registry maps MSPs to BICs; the operator maintains it, and the consortium agreement says who approves changes to it. For the mechanics of onboarding, revocation and member removal, see our guide to [Hyperledger Fabric governance](/blogs/permissioned-blockchain-governance-hyperledger-fabric).

**Endorsement.** Three policies are at work in this design: the implicit collection policy for postings, the chaincode-level policy for status writes, and channel policies for configuration. Each should be written down with a reason. Our [endorsement policy design guide](/blogs/hyperledger-fabric-endorsement-policy-design) works through a bilateral settlement scenario in detail.

**Governance.** Decide before launch who operates the ordering service, who can update the chaincode, how pair secrets are issued and rotated, what an auditor may read, and what happens when a bank leaves. Spunta's own lesson was that a shared network means shared governance and a lot of collective decisions.

**Regulation.** In the US, a shared network operated by a third party falls under each bank's third-party risk management. The 2023 interagency guidance is in force, and the agencies proposed replacement guidance on 15 September 2026 and later extended the comment period. Each bank also stays accountable for its own books, record retention, operational resilience and data protection. None of this is legal advice; your counsel and examiners decide how it applies to your institution. Our [blockchain consulting for banks](/services/blockchain-consulting-banks) service prepares the permission map, vendor diligence and controls documentation that those conversations need.

## When a Shared Ledger Is the Wrong Tool

A permissioned ledger is not always the right answer for interbank reconciliation. Consider something simpler when:

- **Volumes are low and bilateral.** Two banks reconciling a few hundred items a month can exchange structured statements and run a shared matching rule set.
- **A central utility already exists, or one party is trusted by all.** If every member is willing to send data to one operator, a central matching service is simpler to run. A ledger earns its cost when no single party should hold everyone's data or control the record.
- **The pain is data quality, not visibility.** If breaks come from bad reference data, fix the data first. A ledger will record bad data just as quickly.
- **Nobody will fund the network's governance.** The technology is the smaller part of the cost. Operating model, onboarding, legal agreements and change control are the larger part.

The test is concrete: count the breaks per month, the hours spent per break, the share of investigations that start with "what did you book?", and the number of counterparties involved. If those numbers are small, or if one bank can solve the problem alone, a shared ledger will not pay back.

## An Implementation Roadmap

1. **Discovery (weeks).** Measure the break population by type, counterparty and age. Confirm the ISO 20022 fields each bank already has. Agree the compared fields and the normalization rules in writing.
2. **Design.** Choose the privacy topology, the ordering model and operator, the endorsement policies, the participant registry and the pair-secret scheme. Draft the consortium agreement in parallel.
3. **Pilot with two or three banks.** Run the adapter in shadow mode next to the existing process, compare the ledger's results with today's reconciliation, and tune normalization until KEY_OR_SALT_MISMATCH is rare.
4. **Production hardening.** HSM-backed CAs, monitoring, purge and archive policies, disaster recovery tests, a load test at production volumes and a security review.
5. **Onboarding waves.** Spunta went from a 14-bank proof of concept in 2018 to a mandated national process in 2020 in stages. Plan waves, a migration date and a point at which the legacy process stops.

## Frequently Asked Questions

### What is interbank reconciliation?

It is the process of confirming that two banks' separate records of the payments between them agree: amounts, value dates, references and counterparties. Nostro reconciliation is the most common case, where a bank matches its own expected movements on an account held at another bank against that bank's statements.

### How can a permissioned blockchain help with interbank reconciliation?

It gives both banks a shared, signed record of what each side booked, as they book it. Matching can run continuously, breaks show up for both sides at once, and investigations start from a common record. The money still settles through the existing payment systems.

### Why use Hyperledger Fabric for banking networks?

Fabric is built for networks of known institutions. Each bank runs its own certificate authority and peers, transactions finalize without forks, and private data collections let two banks share data that other members never receive. Implicit collections and hash comparison let banks match records without sharing them.

### Does blockchain replace SWIFT or Fedwire for interbank settlement?

Not in a reconciliation network. The payment message still travels over SWIFT, Fedwire or another rail, and the funds settle there. The ledger records each bank's view of the payment so the two views can be matched. Settling value on a ledger is a separate tokenized-deposit or stablecoin design.

### Can other banks on the network see our transactions?

Not in the design described here. Each bank's record stays in its own implicit private collection, and only salted hashes reach the shared ledger. Other members can see that two banks posted, and roughly how often, because transaction submitters are identified. If that metadata is confidential, use separate channels for those relationships.

### How long does it take to build a bank reconciliation network?

The software is the shorter part. A two- or three-bank pilot running in shadow mode is usually a matter of months; the governance, agreements, onboarding and migration of a wider network take longer. Spunta took about two years from its 2018 proof of concept to national production.

### Is a reconciliation ledger the same as a stablecoin or tokenized deposit?

No. A reconciliation ledger records information about payments. A stablecoin or tokenized deposit is itself money, which brings licensing, reserve, deposit insurance and custody questions that a reconciliation network does not raise.

## Sources

- R3, [Spunta case study: Fast and Transparent Interbank Reconciliation Powered by Distributed Ledger Technology](https://www.smallake.kr/wp-content/uploads/2021/05/Corda_Spunta_Case_Study_R3_Nov2020.pdf) (November 2020, vendor-published); Euromoney, [Italian banking system goes on blockchain to cut operational risk](https://www.euromoney.com/article/27bjsstsqxhkmh1znxfwu/fintech/italian-banking-system-goes-on-blockchain-to-cut-operational-risk/) (May 2020).
- SWIFT, [Swift completes landmark DLT proof of concept](https://www.swift.com/news-events/news/swift-completes-landmark-dlt-proof-concept) (March 2018), as reported by Cointelegraph, [SWIFT's blockchain pilot for bank-to-bank transfers went "extremely well"](https://cointelegraph.com/news/swifts-blockchain-pilot-for-bank-to-bank-transfers-went-extremely-well); [Global financial community completes switch to ISO 20022](https://www.swift.com/news-events/migrated-news/press-releases/global-financial-community-completes-switch-iso-20022-paving-way-new-levels-cross-border-payment-speed-and-innovation-around-world) (November 2025).
- Federal Reserve Financial Services, [Fedwire Funds Service ISO 20022 FAQ](https://www.frbservices.org/resources/financial-services/wires/fedwire-services-frequently-asked-questions/fedwire-service-iso-20022-faq/format-faq/).
- CPMI, [Distributed ledger technology in payment, clearing and settlement: an analytical framework](https://www.bis.org/cpmi/publ/d157.htm) (February 2017).
- Hyperledger Fabric documentation: [Private data](https://hyperledger-fabric.readthedocs.io/en/latest/private-data/private-data.html), [Secured asset transfer tutorial](https://hyperledger-fabric.readthedocs.io/en/latest/secured_asset_transfer/secured_private_asset_transfer_tutorial.html), [Read-write set semantics](https://hyperledger-fabric.readthedocs.io/en/latest/readwrite.html), [Fabric Gateway](https://hyperledger-fabric.readthedocs.io/en/latest/gateway.html), [The ordering service](https://hyperledger-fabric.readthedocs.io/en/latest/orderer/ordering_service.html), [What's new](https://hyperledger-fabric.readthedocs.io/en/latest/whatsnew.html); [Fabric releases](https://github.com/hyperledger/fabric/releases).
- Federal Register, [Interagency Guidance on Third-Party Relationships: Risk Management](https://www.federalregister.gov/documents/2023/06/09/2023-12340/interagency-guidance-on-third-party-relationships-risk-management) (June 2023) and [Proposed Third-Party Risk Management Guidance](https://www.federalregister.gov/documents/2026/09/15/2026-18859/proposed-third-party-risk-management-guidance) (September 2026).
- EDPB, [Guidelines 02/2025 on processing of personal data through blockchain technologies, version 2.0](https://www.edpb.europa.eu/system/files/2026-07/edpb_guidelines_202502_blockchain_v2_en.pdf).

## Related Guides and Services

- [Blockchain consulting for banks](/services/blockchain-consulting-banks): use case, permission map, vendor diligence and controls before any build
- [Enterprise blockchain for banking](/services/enterprise-blockchain-banking): intraday liquidity, reconciliation and cross-border settlement designs
- [Hyperledger Fabric network setup](/services/hyperledger-fabric-network-setup): production CAs, peers, ordering and Kubernetes deployment
- [Blockchain consortium governance for banks](/blogs/blockchain-consortium-governance-for-banks): operating models, membership and accountability
- [Hyperledger Fabric endorsement policy design](/blogs/hyperledger-fabric-endorsement-policy-design): who must approve each transaction
- [Hyperledger Fabric governance](/blogs/permissioned-blockchain-governance-hyperledger-fabric): membership, identity and change control
- [Roaming settlement between mobile operators](/blogs/blockchain-telecom-roaming-settlement): the same matching problem in telecom billing

## Plan Your Reconciliation Network

If you are deciding whether a shared ledger belongs in your interbank or nostro reconciliation, or need the Fabric network, chaincode and bank adapters designed and built, we can work through it with you, starting from your own break data. We build the technology; settlement, accounting and regulatory decisions stay with your bank, your counsel and your examiners.

**[Book a Free Strategy Call](/contact)**
