<!--
PAGE METADATA (for implementation — not visible copy)
Source: research in 00-research-report.md (site overlap, keyword evidence, SERP and competitor review, gap); fact-check in 06-fact-check-and-evidence.md
Page type: blog post (architecture guide for founders, finance and HR technology leaders, equity platform providers, CTOs), category Guides
SEO title: Equity Administration on a Tokenized Ledger (renders as "Equity Administration on a Tokenized Ledger | ClickMasters", 58 chars, 529px)
Meta description: Equity administration on a tokenized share register: grants, vesting, leavers, splits and repricing as events, reconciled with HR, payroll and cap table.
URL: /blogs/tokenized-equity-administration
Breadcrumb: Home › Blog › Equity Administration on a Tokenized Share Register
Primary keyword: equity administration; secondary: equity plan administration, stock plan administration, cap table management, cap table reconciliation, tokenized equity, digital stock ledger, post-termination exercise period, option repricing
Supports: /services/employee-stock-option-tokenization-esop (keeps "ESOP tokenization", "tokenized employee equity"), /services/asset-tokenization-platform (keeps "asset tokenization platform"), /services/blockchain-private-equity-venture-capital (keeps "private equity tokenization")
Not targeted (owned elsewhere): US securities and tax rules for employee equity, the exercise flow and token grants (/services/employee-stock-option-tokenization-esop); fund versus company layers, investor rights and waterfalls (/blogs/tokenized-private-equity-architecture); choosing a tokenization vendor (/blogs/how-to-evaluate-rwa-tokenization-platform-provider)
Code: content/blog-tokenized-equity-administration-seo/code/ (13 node:test tests pass; every transaction validated against the published OCF v1.2.1 JSON schemas). Not audited; not a production system.
-->

# Equity Administration on a Tokenized Share Register: Employee Lifecycle, Corporate Actions and Reconciliation

Equity administration is the day-to-day work of running a company's equity plan:

- recording grants and checking them against the plan pool;
- tracking vesting, leaves of absence and terminations;
- processing exercises;
- adjusting everything when the company splits its stock or reprices options;
- keeping the cap table, HR system, payroll and finance reports in agreement.

Most of the errors that end up in due diligence come from this ongoing work, not from the original grant.

Moving a company's stock ledger onto a blockchain does not remove any of that work. It changes where the records live and how strictly the rules can be enforced. This guide explains the administration side of a tokenized share register:

- how each lifecycle event and corporate action is recorded;
- how the register stays consistent with the systems around it;
- where the technology stops and the legal documents decide.

The code excerpts come from a small reference register we wrote and tested for this article. Every transaction it processes is checked against the published schemas of the Open Cap Table Format.

Two related topics have their own pages. The US securities and tax rules for employee equity (Rule 701, section 409A, incentive stock options, 83(b) elections and the exercise flow) are on our [employee stock option tokenization](/services/employee-stock-option-tokenization-esop) page. How tokenized company equity fits alongside fund interests and investor rights is covered in our [tokenized private equity architecture](/blogs/tokenized-private-equity-architecture) guide.

## What Equity Administration Involves

Whether a company uses a spreadsheet, cap table software or an outsourced administrator, the same work recurs:

| Task | What it involves | Where it usually goes wrong |
|---|---|---|
| Grants | Board-approved grants under the plan, checked against the shares left in the pool | Grants issued after the pool is exhausted; approvals that do not match the grant record |
| Vesting | Tracking when each tranche vests, including cliffs, accelerations and leave rules | Months counted as 30 days; schedules copied by hand from agreements |
| Status changes | Hires, leaves of absence, terminations and their effective dates | HR tells the equity team late, so options vest or are exercised after employment ended |
| Exercises | Checking vested amounts, expiry and post-termination windows; issuing shares | Exercises allowed after the window closed; shares issued without the right legends |
| Cancellations and pool returns | Ending unvested grants and returning shares to the plan pool | Unvested options left on the cap table; the pool understated |
| Corporate actions | Stock splits, reverse splits, repricings, pool increases | Inconsistent rounding; adjusted prices that differ from the board resolution |
| Reporting | Stock-based compensation expense, tax forms such as IRS Form 3921 for incentive stock option exercises, audit requests | Reports built from a different source than the cap table |
| Reconciliation | Keeping the cap table, HR system, payroll and any transfer agent in agreement | Two records that disagree, with no agreed rule for which one wins |

The records involved live in several places:

- the plan document, grant agreements and board consents;
- the cap table system;
- the HR system;
- payroll;
- once a company has registered securities, a transfer agent.

A tokenized register adds one more record. That makes the questions of which record is authoritative and how the others are reconciled to it central to the design.

## Recording an Entitlement Versus Issuing a Security

A tokenized register can hold two different kinds of record, and they must not be confused.

- **Shares** are securities the company has issued. Delaware allows a corporation's records, "including its stock ledger", to be kept on "1 or more distributed electronic networks or databases". The ledger must be convertible to legible paper within a reasonable time. With respect to the stock ledger, it must also be able to produce the stockholder list, record the information the statute requires, and "record transfers of stock as governed by Article 8" of the Uniform Commercial Code ([8 Del. C. § 224](https://delcode.delaware.gov/title8/c001/sc07/index.html)). A token can therefore be the record of who owns shares, if the company's governing documents and processes make it so.
- **Options, RSUs and other plan awards** are contractual rights under the plan, not shares. Recording a grant on a ledger records an entitlement. Shares are issued only when an option is exercised and paid for, or an RSU settles, on the terms the plan and the board have set.

The difference has practical consequences:

| Record | What it is legally | How the register should represent it |
|---|---|---|
| Issued shares | Securities; ownership recorded in the stock ledger | Balances of a permissioned share token per holder and class, if the token is the stock ledger, or a reconciled mirror if it is not |
| Option and RSU grants | Rights under the plan and grant agreement | Grant records in the register, readable by the holder, not freely transferable tokens in a wallet |
| Plan pool | The number of shares reserved for future grants | A counter the register updates on every grant, cancellation and return to pool |
| Board approvals, plan documents | The legal source of every number above | Off-chain documents, referenced by hash from the records they authorize |

A token never grants rights the documents do not. If the register and the signed documents disagree, the documents win, and the register has a bug to fix. Tokenized shares are still securities, and the format they are recorded in does not change how securities law applies; our [ESOP tokenization](/services/employee-stock-option-tokenization-esop) page sets out the SEC statements on this and the US rules that follow from them.

## An Event Model for Employee Equity

A share register that stores only current balances cannot explain itself. Delaware's section 224 asks the ledger to record transfers, not just holdings. Auditors and acquirers ask the same question in practice: how did each holding come to be? So the register stores events and computes balances from them.

The events do not need to be invented. The [Open Cap Table Format (OCF)](https://github.com/Open-Cap-Table-Coalition/Open-Cap-Format-OCF) is an open, JSON-based standard for cap table data published by the Open Cap Table Coalition. Its latest release, [v1.2.1](https://github.com/Open-Cap-Table-Coalition/Open-Cap-Format-OCF/releases/tag/v1.2.1), dates from 13 December 2026. It defines a transaction type for each administration event, which gives the register a vocabulary that cap table software and law firms already use. It also makes the register's data portable: it can be imported from, and exported to, other systems without a custom mapping for each.

| Administration event | OCF transaction | Register effect | Share token operation |
|---|---|---|---|
| Option or RSU grant | `TX_EQUITY_COMPENSATION_ISSUANCE` | Grant recorded; pool reduced; vesting schedule stored | None |
| Hire, leave, return, termination | `CE_STAKEHOLDER_STATUS` | Status and effective date stored; on termination, unvested units cancelled | None |
| Unvested units ended | `TX_EQUITY_COMPENSATION_CANCELLATION` and `TX_STOCK_PLAN_RETURN_TO_POOL` | Generated by the register at termination | None |
| Acceleration | `TX_VESTING_ACCELERATION` | Extra units vested, capped at what is unvested | None |
| Exercise | `TX_EQUITY_COMPENSATION_EXERCISE` plus the resulting `TX_STOCK_ISSUANCE` | Exercised count increased; shares issued to the holder | Mint |
| Founder or investor share issue | `TX_STOCK_ISSUANCE` | Holding recorded | Mint |
| Approved transfer | `TX_STOCK_TRANSFER` plus the resulting `TX_STOCK_ISSUANCE` | Source reduced; recipient holding recorded | Transfer |
| Repricing | `TX_EQUITY_COMPENSATION_REPRICING` | New exercise price; old price kept in history | None |
| Split or reverse split | `TX_STOCK_CLASS_SPLIT` | Holdings, grants, prices and pool adjusted | Mint or burn per holder |

## Three Rules for an Event-Based Register

Three design rules follow from building on events:

- **Every event has an id, and the same id is processed once.** Replaying a transaction is ignored; reusing an id with different content is refused. Our tests check both. Without this, a retried API call can issue shares twice.
- **Records the register generates get deterministic ids**, built from the event that caused them. The cancellation created by a termination is `<termination id>:cancel:<grant id>`, so replaying the termination produces the same records rather than new ones.
- **Linked records stay linked.** In OCF, an exercise and a transfer each name the new security in `resulting_security_ids`, and that security's `TX_STOCK_ISSUANCE` arrives as its own record. The register holds the exercise as pending until the matching issuance arrives. It then checks that the quantity and stock class match and, for an exercise, that the shares go to the option holder.

The schema check caught two errors in our own design. A shortcut we tried for transfers, which put the recipient on the transfer record, is not valid OCF. And our first stock issuance fixtures left out three fields OCF requires: `custom_id`, `share_price` and `stock_legend_ids`. Both were fixed before the tests passed. Validating against the published schemas is cheap, and it keeps the register importable.

## Employee Lifecycle Events: Grants and Leave

### The first grant

A grant should not be recorded until the approval that authorizes it exists. The register checks two things the board cares about:

- the plan pool has enough shares left;
- where a valuation floor applies, the exercise price is not below the current valuation.

The [ESOP tokenization](/services/employee-stock-option-tokenization-esop) page explains the section 409A rule behind that floor. The grant stores its vesting schedule as dated tranches. OCF calls this materialised projection `vestings`, and the register refuses a grant whose tranches do not add up to the grant quantity.

Dates are calendar dates, not counts of days. A grant that starts on 31 January vests its monthly tranches on 29 February in a leap year, 28 February otherwise, then 31 March. A schedule built by adding 30 days drifts away from the grant agreement within months. The register stores stakeholder ids, never names, tax numbers or salaries: those stay in the HR system.

### Leave of absence

Plans treat leave differently. Some keep vesting during an approved leave, some suspend it, some suspend it only after a set number of days. The register should not guess. It reads a rule the plan administrator configures, and it records the leave as status changes with effective dates.

Our tests showed why the rule has to be precise. In one test, an employee's leave began on 1 April, the same day a tranche was due. Under our rule, a tranche dated on the first day of leave still vests, and only later tranches move back by the length of the leave. The opposite reading is just as defensible. The plan or the administrator's written policy must say which applies; the code then makes that choice consistently for every employee.

## Terminations and Exercise Windows

### Termination and the post-termination exercise window

When employment ends, three things happen to each of the employee's grants:

1. Unvested units are cancelled.
2. Those units return to the plan pool.
3. A deadline is set for exercising the vested options.

OCF stores the deadline rules on each grant as `termination_exercise_windows`. Each window has a reason (voluntary, involuntary, death, disability, retirement, termination for cause), a period, and a unit of days, months or years. The register applies all three steps from the single status-change event (abridged):

```js
CE_STAKEHOLDER_STATUS(tx) {
  // ... leave and return handled above ...
  if (s.startsWith("TERMINATION_")) {
    const reason = s.replace("TERMINATION_", "");
    for (const g of grantsOf(tx.stakeholder_id)) {
      g.terminatedOn = tx.date;
      const unvested = g.quantity - g.cancelled - vestedAt(g, tx.date);
      if (unvested > 0) {
        g.cancelled += unvested;
        pools.set(g.planId, pools.get(g.planId) + unvested);
        derived.push(
          { object_type: "TX_EQUITY_COMPENSATION_CANCELLATION", id: `${tx.id}:cancel:${g.id}`,
            security_id: g.id, date: tx.date, quantity: unvested, reason_text: "Unvested at termination" },
          { object_type: "TX_STOCK_PLAN_RETURN_TO_POOL", id: `${tx.id}:pool:${g.id}`,
            security_id: g.id, stock_plan_id: g.planId, date: tx.date, quantity: unvested,
            reason_text: "Unvested at termination" },
        );
      }
      const w = g.windows.find((x) => x.reason === reason);
      const deadline = w ? addPeriod(tx.date, w.period, w.period_type) : tx.date;
      g.exerciseDeadline = g.expiration && g.expiration < deadline ? g.expiration : deadline;
    }
  }
}
```

In the test case, a 48,000-option grant with a one-year cliff starts on 1 January 2024, and the employee resigns on 15 July 2025:

- 18,000 options have vested: the cliff and six monthly tranches;
- 30,000 are cancelled and return to the pool;
- the three-month voluntary window closes on 15 October 2025.

An exercise of 18,001 options is refused, as is any exercise on 16 October. Whether a window longer than three months changes the tax treatment of an incentive stock option is a tax question, covered on the [ESOP page](/services/employee-stock-option-tokenization-esop).

The weak point in practice is timing. HR systems often record a termination days or weeks after its effective date. If the register only learns of a termination late, it may already have allowed vesting or an exercise that should not have happened. Two controls help:

- **Status changes carry their effective date,** and the register re-evaluates every grant from that date, cancelling anything that vested afterwards.
- **Exercises wait for a fresh status check.** If the HR feed for that person has not been confirmed since a set time, an exercise is queued rather than processed.

## Acceleration and Exercise

### Acceleration

Acceleration vests units ahead of schedule, typically on a change of control, or on a change of control followed by termination (single and double trigger). It is recorded as its own event with a reason, as OCF requires. The register caps it at the units still unvested, so an acceleration entered twice, or larger than the remaining grant, cannot vest more than the grant holds.

### Exercise

An exercise is accepted only if all of the following hold:

- the grant has not expired;
- any post-termination deadline has not passed;
- the quantity is within what has vested and not yet been exercised.

The resulting shares are issued in a separate stock issuance record to the option holder, with the acquisition date that any holding period runs from. The register refuses to issue exercised shares to anyone else. Payment, tax withholding and disclosure checks happen around this step and are described in the exercise flow on the [ESOP tokenization](/services/employee-stock-option-tokenization-esop) page.

## Corporate Actions on Employee Equity

### Stock splits and reverse splits

A split changes every holding and every outstanding option in a stock class at once. The plan and the board resolution decide how fractions are handled; the register's job is to apply those decisions identically to every holder. Our reference register uses common choices:

- **Shares:** round each holding down, and record the fraction for any cash payment in lieu.
- **Options:** scale the number of options; round the exercise price up to the next cent.
- **Vesting tranches:** scale cumulative totals, so the tranches still sum to the grant and vested never exceeds the total.

```js
TX_STOCK_CLASS_SPLIT(tx) {
  const { numerator: n, denominator: d } = tx.split_ratio;
  const scale = (x) => Math.floor((x * n) / d);
  for (const [id, s] of stockInClass(tx.stock_class_id)) {
    const next = scale(s.quantity);
    const frac = (s.quantity * n) / d - next;
    if (frac > 0) cashInLieu.push({ security_id: id, fraction: frac });
    if (next !== s.quantity) ops.push({ op: next > s.quantity ? "MINT" : "BURN",
      holder: s.stakeholder, amount: Math.abs(next - s.quantity) });
    s.quantity = next;
  }
  for (const g of grantsInClass(tx.stock_class_id)) {
    let cum = 0, prev = 0;
    g.vestings = g.vestings.map((v) => { cum += v.amount; const c = scale(cum); const a = c - prev; prev = c; return { ...v, amount: a }; });
    g.quantity = scale(g.quantity);
    g.exercised = scale(g.exercised);
    g.cancelled = scale(g.cancelled);
    g.price = Math.ceil((g.price * d) / n / 10_000) * 10_000; // micro-dollars, up to the cent
  }
}
```

The test case applies a 2-for-1 split followed by a 1-for-3 reverse split:

| | Start | After 2-for-1 | After 1-for-3 reverse |
|---|---|---|---|
| Founder shares | 1,000,001 | 2,000,002 | 666,667 (0.333333 of a share for cash in lieu) |
| Employee options | 48,001 | 96,002 | 32,000 |
| Exercise price | $1.25 | $0.63 ($0.625 rounded up) | $1.89 |
| Fully diluted total | baseline | doubled | divided by three, less fractions |

After each step, the token balances were reconciled against the register and agreed. That means the share token burned exactly the right amount from each holder. Two points are easy to miss:

- **Rounding is a decision, not a default.** Rounding an option price up and the share count down keeps the total exercise cost close to the original, but it is the plan's adjustment clause and the board's resolution that decide, and the register's parameters should cite them.
- **The token contract must support the adjustment.** A share token without an authorised mint and burn per holder cannot carry out a split. One that rebases balances by a global multiplier changes balances without an event per holder, which makes reconciliation harder.

### Repricing

Repricing lowers the exercise price of outstanding options, usually after the company's valuation has fallen. OCF records it as `TX_EQUITY_COMPENSATION_REPRICING` with a `new_exercise_price`. The register checks the new price against the current valuation floor where the company applies one, and keeps the old price in the grant's history rather than overwriting it.

A repricing can also have accounting, securities and, for incentive stock options, tax consequences. Those are for the company's advisers. The register's part is to refuse a price the company's rules do not allow, and to keep a complete record of what changed.

### Pool changes and corrections

Increases to the plan pool, approved by the board and usually by stockholders, are recorded as their own events (OCF has `TX_STOCK_PLAN_POOL_ADJUSTMENT`). Mistakes are corrected the same way: by a new event that reverses or amends an earlier one (OCF provides retraction transactions for this), never by editing history. A register that allows silent edits can no longer prove how a holding came to be.

## Smart Contract and Token Architecture

The register in this article is the administration layer. Underneath it, issued shares can be represented by a permissioned token. A few choices decide whether that works for employee equity.

**Options do not belong in wallets as transferable tokens.** Incentive stock options must not be transferable during the employee's lifetime, and most plans restrict transfers of all awards. Keep grants as records in the register, visible to the holder, and mint share tokens only when shares are actually issued.

**General-purpose token standards are the wrong fit for restricted shares.** ERC-20 and ERC-721 let any holder transfer to any address. Restricted equity needs:

- an identity check on every holder;
- transfer rules the issuer controls;
- the ability to correct the ledger by court order or on a holder's death;
- recovery of a lost wallet.

[ERC-3643](https://eips.ethereum.org/EIPS/eip-3643), a Final Ethereum standard for permissioned security tokens, defines these through an identity registry, a compliance contract consulted by `canTransfer`, and an agent role. Its agent functions map closely to administration needs:

| ERC-3643 function | Administration use |
|---|---|
| `mint`, `burn` | Shares issued on exercise; holdings adjusted in a split; shares cancelled on repurchase |
| `forcedTransfer` | A transfer the company is legally required to record, such as on a holder's death or under a court order |
| `recoveryAddress` | Moving a holder's shares to a new wallet after the old one is lost, once identity is re-verified |
| `freezePartialTokens`, `setAddressFrozen` | Holding shares subject to a repurchase right or a dispute; blocking transfers while a reconciliation break is open |
| `pause` | Stopping all transfers during a corporate action |

**Roles need separation of duties:**

| Role | Can do | Cannot do |
|---|---|---|
| Plan administrator | Record grants within the pool, status changes and exercises | Mint shares without an exercise or a board-approved issuance |
| Registrar agent (company or transfer agent) | Mint, burn and force transfers that the register has approved | Change the plan rules |
| Issuer governance (board-controlled multisig) | Approve corporate actions, change the agent list, upgrade contracts behind a timelock | Act alone on routine events |
| Employees | Read their own grants and holdings; request exercises | See anyone else's records |

**Upgrades and errors.** Contracts holding a company's stock ledger will need changes over a decade or more. Use an upgrade path controlled by issuer governance, with a timelock and an independent audit of each change; our [smart contract audit process](/process/smart-contract-audit-process) describes ours. Ledger errors are corrected with new, documented events, as above, not by upgrading the contract to rewrite balances.

**Public or permissioned chain?** Most private companies should keep the share register on a permissioned network, or keep only salted hashes on a public chain, because cap tables reveal compensation and ownership. The trade-offs between platforms are covered on our [asset tokenization platform](/services/asset-tokenization-platform) page.

## Integration With HR, Payroll, Cap Table and Finance Systems

A tokenized register is only as current as the systems that feed it. These are the main connections:

| System | Data flow | What to get right |
|---|---|---|
| HR system | Hires, leaves, returns and terminations into the register as status-change events | Effective dates, not entry dates; a reason that maps to the plan's termination windows |
| Payroll | Exercise events out of the register, so payroll can calculate and withhold tax on non-qualified option exercises | The register supplies the facts; payroll does the tax calculation |
| Cap table software | OCF export and import in both directions, or a one-time migration | One system is authoritative; the other is reconciled to it |
| Identity and wallet binding | Verified identity linked to a stakeholder id and wallet before any share token is minted | Re-verification before `recoveryAddress`; no personal data on-chain |
| Document store | Board consents, plan documents, grant agreements, valuation reports | Hash references on every event they authorize |
| Finance and audit | Grants, cancellations, repricings and exercises for stock-based compensation reporting; ISO exercise data for Form 3921 | Reports built from the same events as the cap table, with the register's version and timestamp |

The integration API should treat OCF transaction ids as idempotency keys, so a retried request cannot double-issue. It should accept events out of order, sorted by effective date and then by sequence, and it should publish every change as an event that other systems can subscribe to. Our [enterprise blockchain integration](/blogs/enterprise-blockchain-integration) guide covers the general patterns: outbox tables, retries and event subscriptions.

## Reconciliation: Keeping the Records in Agreement

With a tokenized register, at least three records describe the same equity:

- the HR system's view of who is employed;
- the register's view of grants and holdings;
- the share token's balances.

Pick one authoritative record for ownership. For most companies, that is the register, from which the stockholder list is produced. Then reconcile the others against it every day, and after every corporate action.

The reconciliation compares the register's holdings, per holder and stock class, with the balances obtained by replaying the token's operations:

```js
export function reconcile(authoritative, onchain) {
  const breaks = [];
  for (const [k, q] of authoritative) {
    const c = onchain.get(k);
    if (c === undefined) breaks.push({ key: k, type: "MISSING_ON_CHAIN", expected: q, actual: 0 });
    else if (c !== q) breaks.push({ key: k, type: "QUANTITY_MISMATCH", expected: q, actual: c });
  }
  for (const [k, c] of onchain)
    if (!authoritative.has(k)) breaks.push({ key: k, type: "UNEXPECTED_ON_CHAIN", expected: 0, actual: c });
  return breaks;
}
```

Our test seeds three faults:

- an exercise whose mint never reached the chain;
- a founder balance one share short;
- a balance for a holder the register does not know.

The reconciliation reports exactly one break of each type.

When a break appears:

1. **Freeze the class.** Transfers in the affected stock class stop (for example with ERC-3643's freeze functions) until the break is resolved.
2. **Find the cause in the events.** A missing mint, a failed transaction or an operation applied twice.
3. **Correct with a new event.** Never edit a balance directly.
4. **Record the resolution** with its approval.

The HR-to-register check runs alongside: every active grant should belong to a stakeholder HR shows as employed or on leave, or one with a recorded termination and an exercise window. A grant for someone HR shows as terminated, with no termination event in the register, is a break in its own right.

## Privacy and Employee Data

A cap table shows what each employee was granted and at what price, which is confidential compensation data. A ledger can be copied by anyone with read access and cannot be edited afterwards. So:

- **Use stakeholder ids, not personal data.** Names, addresses, tax ids and salaries stay in the HR system. The register and the token use stakeholder ids, and wallets are linked to ids off-chain.
- **Permissioned read access.** Employees see their own records. Administrators see what their role needs. Auditors get time-limited access.
- **Salted hashes for anything anchored publicly.** An unsalted hash of a small value, such as a grant size or a price, can be guessed.
- **Erasure.** In the EU, the European Data Protection Board's [guidelines on processing personal data through blockchain technologies](https://www.edpb.europa.eu/system/files/2026-07/edpb_guidelines_202502_blockchain_v2_en.pdf) say that only data "necessary to achieve the purpose may be processed on a blockchain" and that the rights to erasure and to object "must be complied with by design". Keeping personal data off-chain is the simplest way to meet both.

## Compliance and Operational Limits

A tokenized register is an administration tool, not a legal opinion, and these limits apply:

- **Securities law applies to the shares however they are recorded.** Issuing equity to employees relies on exemptions with limits and disclosure duties. Shares issued under them are restricted, and resale needs a further exemption. The US rules are summarised on the [ESOP tokenization](/services/employee-stock-option-tokenization-esop) page. Other countries have their own regimes, and counsel decides how each applies.
- **Transfer restrictions come from documents.** Bylaws, the plan, stockholder agreements and securities law set them; the register enforces what counsel has specified.
- **Tax reporting stays with payroll and tax advisers.** The register supplies exercise and grant data; it does not decide tax treatment.
- **Corporate approvals cannot be automated away.** Grants, pool increases, repricings and splits need board and sometimes stockholder approval. The register should refuse events that lack a reference to one.
- **The documents control.** If a signed agreement and the register disagree, the agreement wins and the register must be corrected.
- **Registered securities change the picture.** Once a company's securities are registered under the Exchange Act, anyone keeping the ledger on its behalf as transfer agent must be registered with the SEC and follow its transfer agent rules.

## Implementation Roadmap

1. **Assess the current workflow.** List every system that holds equity data, who updates each one, how status changes reach the equity team, and where the records disagree today. A migration that starts from an unreconciled cap table moves its errors onto the new register.
2. **Define the legal and operational requirements.** Counsel confirms which record will be the stock ledger, which plans and award types are in scope, the transfer rules, and the jurisdictions involved. The plan administrator writes down the policies the code will apply: leave rules, termination windows, rounding in corporate actions.
3. **Design the ownership and permission model.** Stakeholder ids, roles and their limits, what is on-chain and what stays off-chain, and the reconciliation rules.
4. **Select the infrastructure.** A permissioned network or a public chain with private data; a permissioned token standard such as ERC-3643 for shares; how wallets and identity are handled for employees who have never used one.
5. **Build and test the register and contracts.** Validate every event against the OCF schemas. Test terminations, leaves, accelerations, splits, repricings, blocked transfers and reconciliation breaks. Commission an independent audit of the contracts.
6. **Integrate the surrounding systems.** HR status feed, payroll, document store, identity and the existing cap table system, each with idempotent, effective-dated events.
7. **Migrate and reconcile.** Import the current cap table as OCF events, replay it, and reconcile share by share against the existing records and the signed documents before the new register becomes authoritative. Run both in parallel for at least one reporting cycle.
8. **Go live with governance and monitoring.** Board-controlled admin keys behind a timelock, daily reconciliation with alerts, and a documented process for corrections and corporate actions.

The main trade-off is scope. Extending a company's existing cap table software with an on-chain share register is quicker than replacing it, and keeps familiar workflows for the finance team. A full tokenized register pays off when a company needs the ledger itself on-chain, for example for tokenized secondary sales through a regulated platform, or to share one record with investors and a fund structure, as described in our [private equity and venture capital tokenization](/services/blockchain-private-equity-venture-capital) page.

## Testing the Register Before It Holds Real Grants

The reference register's 13 tests cover:

- **Calendar vesting:** month-end handling, such as 31 January plus one month.
- **Termination:** cancellation, return to the pool and the exercise deadline.
- **Exercise:** the vested-amount and window limits, and the rule that exercised shares go to the option holder.
- **Leave of absence:** suspension and the boundary rule described above.
- **Acceleration caps.**
- **Corporate actions:** a forward and a reverse split with fractions and price rounding; repricing against a valuation floor.
- **Transfers:** default-deny, and company-approved transfers.
- **Reconciliation:** all three break types.
- **Idempotency.**
- **Invariant:** the fully diluted total is unchanged by grants, exercises and terminations.

Every transaction the tests apply, and every record the register generates, is validated against the published OCF v1.2.1 schemas. The code is a reference design, not a production system or an audited contract. Before a company relies on a tokenized register, it needs:

- an audited contract;
- a full migration rehearsal against the real cap table;
- sign-off from counsel on the rules it enforces.

## Frequently Asked Questions

### What is equity administration?

It is the ongoing work of running a company's equity plan: recording grants, tracking vesting, processing leaves, terminations and exercises, adjusting for splits and repricings, and keeping the cap table, HR, payroll and finance records in agreement. It starts with the first grant and continues for as long as the company has equity holders.

### Can a company keep its stock ledger on a blockchain?

Delaware allows a corporation's stock ledger to be kept on distributed electronic networks or databases. The ledger must be convertible to legible paper, able to produce the stockholder list, record the required information, and record transfers under Article 8 of the UCC. Other states and countries have their own rules, and the company's counsel decides whether its register qualifies.

### Is a tokenized stock option the same as a share?

No. An option is a right under the plan to buy shares at a set price. It becomes shares only when it is exercised and paid for. A well-designed register keeps options as non-transferable records and issues share tokens only when shares are issued.

### What happens to unvested options when an employee leaves?

Under most plans, unvested options are cancelled on the termination date and the shares return to the plan pool. Vested options can be exercised for a limited period, which the plan sets by reason of termination. The exact rules are in the plan and the grant agreement, and the register should apply them from the effective date of the termination.

### How does a stock split affect employee stock options?

The number of options and the exercise price are adjusted in proportion to the split, so the total exercise cost stays about the same. In a 2-for-1 split, an option over 1,000 shares at $1.25 becomes an option over 2,000 shares at about $0.63. The plan's adjustment clause and the board resolution decide how fractions and rounding are handled.

### How do you reconcile a cap table with a blockchain ledger?

Choose one authoritative record. Then compare holdings per holder and stock class with the token balances every day and after every corporate action. Any difference is a break: freeze transfers in that class, find the cause in the event history, and correct it with a new, approved event rather than by editing balances.

## Sources

- Delaware Code, [Title 8, § 224, Form of records](https://delcode.delaware.gov/title8/c001/sc07/index.html).
- Open Cap Table Coalition, [Open Cap Format (OCF)](https://github.com/Open-Cap-Table-Coalition/Open-Cap-Format-OCF) and [release v1.2.1](https://github.com/Open-Cap-Table-Coalition/Open-Cap-Format-OCF/releases/tag/v1.2.1) (13 December 2026).
- [ERC-3643: T-REX, Token for Regulated EXchanges](https://eips.ethereum.org/EIPS/eip-3643) (Final).
- IRS, [About Form 3921, Exercise of an Incentive Stock Option Under Section 422(b)](https://www.irs.gov/forms-pubs/about-form-3921).
- European Data Protection Board, [Guidelines 02/2025 on processing of personal data through blockchain technologies, version 2.0](https://www.edpb.europa.eu/system/files/2026-07/edpb_guidelines_202502_blockchain_v2_en.pdf).

## Related Guides and Services

- [Employee stock option tokenization](/services/employee-stock-option-tokenization-esop): US rules, exercise flows, token grants and transfer restrictions for employee equity
- [Asset tokenization platform development](/services/asset-tokenization-platform): issuance, compliance and investor platforms for tokenized assets
- [Private equity and venture capital tokenization](/services/blockchain-private-equity-venture-capital): fund interests, company equity and investor registers
- [Tokenized private equity architecture](/blogs/tokenized-private-equity-architecture): how fund, company and employee records fit together
- [How to evaluate an RWA tokenization platform provider](/blogs/how-to-evaluate-rwa-tokenization-platform-provider): questions to ask before choosing a vendor
- [Enterprise blockchain integration](/blogs/enterprise-blockchain-integration): connecting a ledger to the systems around it

## Plan Your Equity Register

If you are deciding whether to move your stock ledger or equity plan records onto a tokenized register, or need one built and connected to your cap table, HR and payroll systems, we can work through it with you from your current records. We build and test the technology. Your counsel, board and tax advisers decide the legal and tax questions.

**[Book a Free Strategy Call](/contact)**
