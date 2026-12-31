<!--
PAGE METADATA (for implementation — not visible copy)
Page type: blog post (/blogs/blockchain-telecom-roaming-settlement). Research in 00-research-report.md; facts in 06-fact-check-and-evidence.md; tested code in code/.
Primary keyword: blockchain roaming settlement (built on the measured head term "roaming settlement").
Secondary: international roaming settlement, wholesale roaming settlement, roaming clearing house, TAP file roaming, BCE vs TAP, telecom wholesale billing, inter-operator billing, telecom billing reconciliation.
Not targeted (owned elsewhere): blockchain for telecom and 5G in general, network slicing (/comparison/blockchain-telecom-5g-networks); interbank reconciliation (/blogs/interbank-reconciliation-permissioned-blockchain); general integration patterns (/blogs/enterprise-blockchain-integration); crypto payment gateway pages.
Company claims: approved only. No claim of telecom clients, GSMA membership or partnership, certifications or deployments. Examples are fictional.
-->

# Blockchain Telecom Roaming Settlement: How Operators Can Reconcile Usage, Bills and Wholesale Payments

Your customer flies abroad and uses another company's network for a week. Weeks later, that company sends you a bill for the month. Your own records show 40.4 million megabytes. Theirs show 41.2 million. Blockchain roaming settlement is meant for this moment, when two operators hold different numbers and need one agreed answer.

> - **A shared ledger records agreement, not truth.** It shows what each operator claimed and accepted. It cannot measure usage.
> - **Copied figures always match.** In our test, a bill inflated by 10% passed every check, because one side had only copied the other's file.
> - **Start with discounts and newer services.** GSMA's own project did not expect blockchain to support the older TAP process.
> - **Keep customer records off the ledger.** Store fingerprints and decisions, never phone numbers or call details.
> - **People still approve the money.** Software can match, flag and count. Finance staff decide.

This guide is for mobile operators, roaming and billing teams, settlement providers and enterprise architects. We built a small reconciliation tool in Node.js and a settlement ledger in Solidity 0.8.28, then ran 25 tests. Results described as ours come from those tests. The code is for teaching and has not been audited. Facts are current to 30 December 2026.

## What Is Wholesale Roaming Settlement?

Wholesale roaming settlement is how mobile operators pay each other when customers use a partner's network. The traveler pays their own operator. That operator then owes the foreign network for the calls, messages and data it carried.

The price between the two companies is called the inter-operator tariff. It is set in their roaming agreement and is separate from what the customer pays.

### Who takes part?

| Participant | Role in roaming settlement |
|---|---|
| **Home operator** | Has the customer. Checks the usage and pays |
| **Visited operator** | Carries the traffic. Records the usage and bills for it |
| **Data clearing house** | Passes on usage files, often checks them |
| **Financial clearing house** | Handles invoices, netting and payment between operators |
| **Roaming and finance teams** | Agree on prices, investigate differences, approve payment |

Every operator plays both roles. Your customers visit partners, and their customers visit you. The final payment is usually the difference between the two amounts.

The scale explains the effort. GSMA, the mobile industry association, estimated that a large operator has [around 600 roaming relationships](https://www.gsma.com/newsroom/wp-content/uploads/GSMA-Blockchain-for-Wholesale-Roaming-MVP-Report.pdf) and 400 to 500 discount agreements to settle.

## How International Roaming Settlement Works Today

Two methods exist side by side. Any new platform has to work with both.

| | TAP | BCE |
|---|---|---|
| **Full name** | Transferred Account Procedure | Billing and Charging Evolution |
| **What is exchanged** | Files of individual calls and sessions, already priced | Summary usage and billing reports, with detail when needed |
| **Typical use** | Established voice, message and data roaming | Newer services such as IoT and 5G standalone |
| **Timing** | Frequent files, monthly invoices | [Settlement periods agreed](https://www.csgi.com/insights/six-reasons-mobile-network-operators-need-bce-roaming-settlements) by the two operators |
| **Status** | Still maintained. GSMA published a [new edition in September 2026](https://www.gsma.com/get-involved/working-groups/wp-content/uploads/2026/09/TD57-TAP3.12-1.pdf) | Newer standard, in gradual adoption |

### The monthly cycle under TAP

1. **Record.** The visited network logs each call, message and data session.
2. **Price.** It applies the agreed rates and builds TAP files.
3. **Send.** Files go to the home operator, usually through a clearing house.
4. **Check.** The home operator tests each file against the standard and the agreement.
5. **Reject or accept.** Errors go back through a process called RAP, the Returned Accounts Procedure.
6. **Invoice.** The visited operator bills for the month.
7. **True up.** Discounts and volume commitments are settled later, [usually once a year](https://www.gsma.com/newsroom/wp-content/uploads/GSMA-Blockchain-for-Wholesale-Roaming-MVP-Report.pdf).

Step 5 has money attached. Under the TAP rules, a **fatal** error lets the home operator [refuse the whole file](https://www.gsma.com/get-involved/working-groups/wp-content/uploads/2026/09/TD57-TAP3.12-1.pdf). A **severe** error lets it refuse one record. A **warning** changes nothing about payment. Your platform must keep these three levels apart.

## Why Roaming Bills Do Not Match

Most differences have ordinary causes. Fix these first, with or without blockchain.

| Cause | What it looks like | How to catch it |
|---|---|---|
| **Missing file** | One day is absent on one side | Compare daily totals and file numbers |
| **Old price list** | Usage matches, amounts do not | Compare the rate as well as the total |
| **Different month end** | Small gaps on the first and last day | Agree on one time zone for the cut |
| **Repeated record** | One side is slightly higher | Check record identifiers |
| **Different units** | The gap is large and regular | Agree on units and rounding in writing |
| **Discount not applied** | A gap appears only at the yearly true-up | Both sides run the same calculation |

Two of these deserve more attention.

**Prices are typed in twice.** GSMA's report notes that each operator enters the agreed rates in its own system, using different teams. That makes [two sets of rates](https://www.gsma.com/newsroom/wp-content/uploads/GSMA-Blockchain-for-Wholesale-Roaming-MVP-Report.pdf) for one agreement.

**Midnight is not the same everywhere.** TAP times use the sender's [local time plus an offset](https://www.gsma.com/get-involved/working-groups/wp-content/uploads/2026/09/TD57-TAP3.12-1.pdf). In our test, a session at 00:30 on 1 April in the visited country belonged to March in universal time. If the two sides cut the month differently, totals will differ and nobody has made a mistake.

## What Blockchain Can Add to Roaming Settlement

A permissioned blockchain is a shared record that only approved companies can join. For roaming, it is useful for four things:

- **One signed price list.** Both operators confirm the same terms before usage is compared.
- **An ordered history.** Every submission, correction and approval has a time and an owner.
- **The same status for both teams.** Nobody asks by email which version is current.
- **Shared rules.** Neither side can quietly skip a step, such as the second approval.

It does not replace network records, billing systems or the roaming contract.

### What the industry has already tried

This is not a new idea, so learn from earlier work.

- **GSMA's pilot.** Operators including Deutsche Telekom, Orange, Telefónica, Verizon and Vodafone built a [first version for discount settlement](https://www.gsma.com/newsroom/wp-content/uploads/GSMA-Blockchain-for-Wholesale-Roaming-MVP-Report.pdf), reported in October 2021. It used Hyperledger Fabric and summary data only.
- **GSMA's network.** In June 2021, GSMA declared its [eBusiness Network ready for commercial use](https://www.gsma.com/newsroom/press-release/global-mobile-operators-and-gsma-team-up-to-build-blockchain-to-transform-back-office-roaming/). It was still [presented as a service in 2023](https://servicesshowcase.gsma.com/gsma-services-showcase-mwc23/blockchain-roaming). We found no public figure for how many operators use it.
- **A carrier network.** A separate group [announced a shared settlement platform in 2019](https://www.ledgerinsights.com/telecoms-blockchain-communications-blockchain-network/). Its website did not load when we checked on 30 December 2026.

The GSMA report is honest about its limits. Data was loaded by hand. Dispute handling was not built yet. Payment was out of scope. It also said blockchain was not expected to support the TAP process, which was in maintenance. It saw more potential in discount settlement and BCE.

GSMA estimated that a settlement could fall from about one day to 10 to 15 minutes. That is a projection, and it depends on most partners joining. Measure your own process before using it in a business case.

## Five Checks That People Often Mix Up

"Verified on the blockchain" can mean five different things. Each needs its own evidence.

| Question | What answers it | What it does not prove |
|---|---|---|
| **Who sent this?** | A signature from a known operator | That the sender is right |
| **Has it changed?** | A matching fingerprint | That the content was correct |
| **Was the usage real?** | Independent measurements on both sides | Nothing on the ledger can show this |
| **Do the bills agree?** | Reconciliation of usage and rates | That both sides measured well |
| **May we pay?** | Approval by authorized finance staff | No match replaces this step |

A fingerprint, or hash, is a short code calculated from data. Change one number and the code changes.

### Why the third question depends on network routing

Mobile data can take two paths, and they give the home operator very different evidence.

- **Home routed.** Traffic returns through the home network, so the home operator can count it too.
- **Local breakout.** Traffic leaves directly from the visited network. The home operator relies much more on what its partner reports.

The 3GPP charging standard for 5G data [covers both cases](https://www.3gpp.org/ftp/specs/PDF/2026-09/Rel-19/32_series/32255-j70.pdf), including how charging information reaches the home network.

We tested why this matters. The visited operator inflated its data usage by 10%. When the home operator had its own measurement, the tool flagged the gap. When it had copied the visited file into its own system, the two sides matched perfectly and the bill passed. **Before you trust a match, ask where each number came from.**

## Architecture of a Blockchain Roaming Settlement Platform

This is a concept, not a description of a system we have deployed.

| Layer | What it holds | Examples |
|---|---|---|
| **Operator systems** | Original usage and prices | Charging, billing, roaming agreements |
| **Integration** | Clean, comparable data | TAP and BCE readers, unit and time conversion |
| **Reconciliation engine** | Line-by-line comparison | Tolerance rules, daily drill-down |
| **Identity and permission** | Who may act for which operator | Company certificates, staff roles |
| **Shared ledger** | Fingerprints, status, approvals | Terms, rounds, exceptions, holds |
| **Private storage** | The actual files | Statements, contracts, evidence |
| **Settlement connection** | Approved instructions | Finance system, clearing house, bank |

The reconciliation engine runs inside each operator's own systems. Both sides use the same version and record only the result. GSMA's pilot also ran its calculations locally.

### What belongs on the ledger?

| Keep on the ledger | Keep off the ledger |
|---|---|
| Salted fingerprint of each statement | Call records and customer numbers |
| Fingerprint of the agreed terms | Prices, discounts and commitments |
| Round number, status and time | Usage totals |
| Exceptions, holds and approvals | Emails, evidence and invoices |

Add a random value, called a salt, before creating each fingerprint. Without it, small totals can be guessed. Our script recovered an unsalted SMS total of 96,400 by trying numbers in order, in under a second.

## How Automated Telecom Billing Reconciliation Works, Step by Step

1. One operator proposes the terms. The other confirms the identical version.
2. Each side submits a fingerprint of its monthly statement. Neither has seen the other's figures.
3. The two sides exchange the real statements privately.
4. Each runs the agreed calculation and records the result.
5. If the results differ, or a line falls outside the tolerance, someone raises an exception.
6. One side proposes a fix. The other must accept the exact wording.
7. Corrected statements start a new round. The earlier round stays readable.
8. One approver at each operator signs the final result.
9. The payer's treasury sends one payment instruction to its own finance system.
10. The operator receiving the money confirms that it arrived.

Submitting fingerprints first is deliberate. It stops one operator from waiting to see the other's number and then agreeing with it.

### What should smart contracts automate?

A smart contract is a program that applies the same rules for everyone on the ledger.

| Safe to automate | Needs a person |
|---|---|
| Are both statements in? | Which measurement is right? |
| Do the terms match? | Was the discount meant to apply? |
| Is the gap within tolerance? | Is this fraud or a missing file? |
| Did two different people act? | Should we accept a goodwill credit? |
| Has this month been paid already? | Should payment be held? |

A tolerance is the largest gap both sides accept without discussion. GSMA's report suggests agreeing on one in the contract to settle small differences quickly. Apply it to usage only. In our tool, a price conflict always goes to review, however small it is.

## A Worked Example: Two Operators, One Month

Alba and Borea are fictional operators. Alba's customers used Borea's network in March 2027. The agreed tolerance is 0.5%.

### Round 1

| Service | Borea (visited) | Alba (home) | Difference | Result |
|---|---|---|---|---|
| **Data** | 41,200,000 MB at €0.002 | 40,380,000 MB at €0.002 | €1,640.00 | Review: usage gap of 2% |
| **Voice** | 610,000 min at €0.030 | 610,000 min at €0.028 | €1,220.00 | Review: price conflict |
| **SMS** | 96,400 at €0.01 | 96,250 at €0.01 | €1.50 | Within tolerance |
| **Total** | **€101,664.00** | **€98,802.50** | **€2,861.50** | Not payable yet |

### What the teams found

- **Data.** Daily totals matched except on 18 March. Alba had never loaded that day's file. This was Alba's error.
- **Voice.** The signed price list said €0.028 from 1 March. Borea was still using the old rate. This was Borea's error.
- **SMS.** The gap was 0.16%, so nobody spent time on it. The agreement says to use the visited operator's figure.

### Round 2

Each side corrected its own statement. Borea's charge became **€100,444.00**. In the other direction, Borea owed Alba €50,000.00 for the same month. After netting, Alba paid **€50,444.00**.

The ledger did not find either mistake. Comparing daily totals and prices did. The ledger kept both rounds, showed who accepted each fix, and blocked payment until the open points were closed.

## Handling Roaming Billing Disputes

An unchangeable record does not settle an argument. It makes the argument easier to follow.

Our contract follows five rules:

- An operator cannot close an exception using its own proposal.
- Both sides must accept exactly the same wording.
- A new round cannot start while an exception is still open.
- Silence changes nothing. No deadline turns it into consent.
- Either operator can place a hold until the payment instruction is sent.

Your roaming agreement must cover the rest: how long a bill can be challenged, whether the undisputed part is paid first, who decides if talks fail, and which country's law applies.

Missing files need their own alarm. As one example, Oracle's roaming software sends a notice when [seven days pass without a TAP file](https://docs.oracle.com/en/industries/communications/billing-revenue/15.2/implementing-roaming/implementing-roaming.pdf). Do not leave this until month end.

## Connecting Telecom Billing and Finance Systems

The ledger should sit beside your current systems, not replace them.

| System | What it exchanges with the platform |
|---|---|
| **Charging and billing** | Usage totals, rates and adjustments |
| **Roaming agreement database** | Tariffs, discounts and start dates |
| **Clearing house** | TAP and RAP files, BCE reports, invoice status |
| **Fraud system** | Early warnings, before the monthly bill |
| **ERP and finance** | Invoices, credit notes and payment references |
| **Identity system** | Staff roles, leavers and approval limits |

Decide which system owns each field. Normally, billing owns usage, the agreement database owns prices and finance owns payment. The ledger owns only the shared status. Our guide to [enterprise blockchain integration](/blogs/enterprise-blockchain-integration) explains retries, duplicate messages and matching records between systems.

### Do you still need a clearing house?

Often, yes. Clearing houses convert formats, reach hundreds of partners and support smaller operators. GSMA's report describes several options: keep the clearing house, run both side by side, or bring the work in-house. It also expected clearing houses to offer blockchain services themselves.

Partners that never join the network still need to be settled. Keep the existing route running for them.

## Privacy, Confidentiality and Security

### Customer data

Roaming records show where a person was and whom they contacted. European rules allow operators to process traffic data for [interconnection payments](https://www.legislation.gov.uk/eudr/2002/58/article/6), but only until the bill can no longer be challenged. A permanent ledger conflicts with that limit.

Hashing does not remove the duty. The European Data Protection Board says a salted hash of personal data is [still personal data](https://www.edpb.europa.eu/system/files/2026-07/edpb_guidelines_202502_blockchain_v2_en.pdf). So create fingerprints from monthly totals, not from customer records. In the United States, carriers must also protect [information received from other carriers](https://www.law.cornell.edu/uscode/text/47/222).

### Commercial secrets

Even without prices, a ledger can reveal who does business with whom. GSMA's team found that Fabric's private data feature could [expose these relationships](https://www.gsma.com/newsroom/wp-content/uploads/GSMA-Blockchain-for-Wholesale-Roaming-MVP-Report.pdf), and designed around it. Our example has the same weakness. Every member could see that Alba and Borea share a case. Use a separate channel for each pair, or a similar design.

### Security risks to plan for

| Risk | Sensible control |
|---|---|
| **Stolen API key or signing key** | Short-lived access, hardware-protected keys, fast suspension |
| **False or careless submission** | Independent measurement, daily totals, sample audits |
| **One person does everything** | Separate roles for submitting, approving and paying |
| **Error in the smart contract** | Outside review, tests, an agreed upgrade process |
| **Network outage** | A written fallback for month end |
| **Different software versions** | Record the calculation version with each result |

In our contract, a user who submitted a statement could not approve it. A removed user lost access at once.

## Who Runs the Network?

Governance decides whether other operators will join. Agree on these points before writing code:

- **Joining and leaving.** Who approves a member, and what happens to its open cases?
- **Running costs.** Who pays, and does a small operator pay the same as a large one?
- **Changes.** Who approves a new contract version, and how much notice is given?
- **Data ownership.** Each operator should own its statements and control access to them.
- **Support.** Who answers when the platform fails on the last day of the month?
- **Competition law.** Rivals share this network. Get legal advice on what they may see.

Our article on [Hyperledger Fabric governance](/blogs/permissioned-blockchain-governance-hyperledger-fabric) covers membership, identity and change control in detail.

## When Is Blockchain the Wrong Choice?

| Your situation | Better first step |
|---|---|
| Only your own team finds mismatches late | Improve daily checks in your billing system |
| Most differences come from old price lists | Fix how rates are entered and confirmed |
| You settle with a few partners | A shared portal or API |
| Everyone trusts one clearing house | Ask it for better status and dispute tools |
| Many operators dispute versions and no one can host the record | A shared ledger may be worth testing |

If a normal database run by a trusted party would work, it will be cheaper. Our [blockchain feasibility checklist](/blogs/does-my-business-need-blockchain) helps you decide.

## A Practical Development Roadmap

1. **Measure.** For three months, record each difference, its cause, its value and the time spent.
2. **Clean up.** Fix units, time zones and rate entry. Some disputes will disappear here.
3. **Choose one partner and one service.** IoT data or a discount agreement is a good start.
4. **Agree on the rules.** Write down tolerance, month end, roles and dispute steps.
5. **Build the reconciliation engine first.** It is useful even if the ledger never goes live.
6. **Add the ledger.** Begin with terms, fingerprints, exceptions and approvals.
7. **Run in parallel.** GSMA's team suggested running beside the existing process for the first year.
8. **Test bad days.** Try late files, wrong rates, stolen keys and a partner who stops answering.
9. **Connect payment last.** Send instructions to finance only after an outside security review.

### How ClickMasters could help

We have built blockchain systems since 2022. For a telecom project, we could help you design:

- Permissioned networks for several operators.
- Reconciliation engines and dispute workflows.
- Smart contracts for terms, approvals and holds.
- Connections to billing, clearing house and finance systems.

This describes possible work. We are not claiming past roaming deployments, telecom operator clients or a link with GSMA. See our [enterprise blockchain solutions](/services/enterprise-blockchain-solutions) and [Hyperledger Fabric network setup](/services/hyperledger-fabric-network-setup) services. If you are still weighing the idea, start with [blockchain consulting](/services/blockchain-consulting).

## Common Questions About Roaming Settlement

### How do mobile operators reconcile roaming charges?

The home operator compares the visited operator's files or reports with its own records and the agreed rates. Differences outside the tolerance are investigated, corrected and then settled.

### How does blockchain improve telecom roaming settlement?

It gives both operators one signed set of terms and one history of claims, corrections and approvals. It does not measure usage or decide who is right.

### Can blockchain reduce roaming billing disputes?

It can reduce disputes about prices and versions, because both sides confirm the same terms first. Disputes about real usage still need independent measurements.

### What is the difference between TAP and BCE?

TAP exchanges detailed, priced records of each call or session. BCE exchanges summary usage and billing reports, and lets operators agree on their own settlement periods.

### Does blockchain replace the roaming clearing house?

Not necessarily. Many operators would keep one for format conversion, partner reach and support, and use a ledger only with selected partners.

### How can operators share usage records safely?

Share totals first and detailed records only for a specific dispute. Send them privately, limit who can open them, delete them on schedule, and put only salted fingerprints on the ledger.

## Related Guides and Services

- [Blockchain for telecom and 5G networks](/comparison/blockchain-telecom-5g-networks): network slicing and other telecom uses.
- [Interbank reconciliation on a permissioned blockchain](/blogs/interbank-reconciliation-permissioned-blockchain): matching two companies' records in Hyperledger Fabric.
- [Enterprise blockchain integration](/blogs/enterprise-blockchain-integration): connecting a ledger to billing and ERP systems.
- [Hyperledger Fabric governance](/blogs/permissioned-blockchain-governance-hyperledger-fabric): membership, identity and change control.

## Plan Your Roaming Settlement Project

Bring one partner relationship, one month of totals from each side and a list of your most common differences. We can help you find the causes, design the matching rules and judge whether a shared ledger is worth it.

**[Book a Free Strategy Call](/contact)**

## Sources

- GSMA: [Blockchain for Wholesale Roaming, first version report](https://www.gsma.com/newsroom/wp-content/uploads/GSMA-Blockchain-for-Wholesale-Roaming-MVP-Report.pdf) (October 2021), [eBusiness Network announcement](https://www.gsma.com/newsroom/press-release/global-mobile-operators-and-gsma-team-up-to-build-blockchain-to-transform-back-office-roaming/) (June 2021), [roaming services showcase](https://servicesshowcase.gsma.com/gsma-services-showcase-mwc23/blockchain-roaming) (2023)
- GSMA TAP documents: [TD.57 format specification](https://www.gsma.com/get-involved/working-groups/wp-content/uploads/2026/09/TD57-TAP3.12-1.pdf) and [TD.58 implementation handbook](https://www.gsma.com/get-involved/working-groups/wp-content/uploads/2026/09/TD.58-TAP3.12.pdf) (both September 2026)
- 3GPP: [TS 32.255, 5G data connectivity charging, Release 19](https://www.3gpp.org/ftp/specs/PDF/2026-09/Rel-19/32_series/32255-j70.pdf)
- Vendor documentation: [Oracle, Implementing Roaming](https://docs.oracle.com/en/industries/communications/billing-revenue/15.2/implementing-roaming/implementing-roaming.pdf), [CSG on BCE settlement](https://www.csgi.com/insights/six-reasons-mobile-network-operators-need-bce-roaming-settlements)
- Privacy: [Directive 2002/58/EC, Article 6](https://www.legislation.gov.uk/eudr/2002/58/article/6), [EDPB Guidelines 02/2025, version 2.0](https://www.edpb.europa.eu/system/files/2026-07/edpb_guidelines_202502_blockchain_v2_en.pdf), [47 U.S.C. 222](https://www.law.cornell.edu/uscode/text/47/222)
- Industry history: [Ledger Insights on the 2019 carrier network](https://www.ledgerinsights.com/telecoms-blockchain-communications-blockchain-network/)
