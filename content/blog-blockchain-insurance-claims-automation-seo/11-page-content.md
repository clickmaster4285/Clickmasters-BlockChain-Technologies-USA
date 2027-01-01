<!--
PAGE METADATA (for implementation — not visible copy)
Page type: blog post (/blogs/blockchain-insurance-claims-automation). Research in 00-research-report.md; facts in 06-fact-check-and-evidence.md; tested code in code/.
Primary keyword: blockchain insurance claims automation.
Secondary: insurance claims automation, blockchain insurance, smart contracts in insurance, smart contract insurance claims, parametric insurance blockchain, automated insurance claims processing, insurance payout automation.
Not targeted (owned elsewhere): blockchain development for insurance, blockchain insurance claims processing services, insurance blockchain cost and platform choice (/industries/blockchain-development-insurance); cover for smart contract risk (/news/defi-insurance-2025); oracle integration service (/process/blockchain-oracle-integration).
Company claims: approved only. No claim that ClickMasters has built an insurance platform or has insurance clients. Harborline is fictional. Not legal advice.
-->

# Blockchain Insurance Claims Automation: Smart Contract Architecture, Verification and Payouts

Blockchain insurance claims automation uses smart contracts and a shared ledger to apply agreed claim rules, record who approved each step and tell a payment system what is owed. It works best when several companies must rely on the same claim record. It cannot tell you whether a claim is true.

> - **Automate approval, not denial.** Let code approve routine claims and send everything else to a person with the reasons attached.
> - **Signed data can still be wrong.** In our test, two approved sources signed the same false wind speed and the contract calculated a $100,000 payout.
> - **Keep the money outside the contract.** The contract can issue one payment instruction after its checks pass. Your payment system moves the funds.
> - **Parametric cover still needs proof of a loss in some places.** California's insurance department said so in November 2026, and many designs leave the step out.
> - **Many claims need no blockchain.** If one insurer controls the whole process, ordinary claims software with a good audit log is simpler.

This guide is for insurers, insurtech teams and developers planning a claims platform. We built a small wind-cover contract in Solidity 0.8.28 and a set of intake rules in Node.js, then ran 24 tests on them. Results described as ours come from those tests. The code is for teaching and has not been audited. Legal points are linked to their sources, are current to 30 December 2026 and are not legal advice.

## What Blockchain Insurance Claims Automation Means

Two different things share the word "automation".

**Traditional insurance claims automation** is software inside one company. It reads documents, applies business rules, routes work and starts payments. The insurer runs it and can change its records.

**Blockchain-based claims automation** moves a small part of that work onto infrastructure that several parties share. A smart contract applies rules they have all agreed, and each party can check the result for itself.

| | Traditional claims automation | Blockchain-based claims automation |
|---|---|---|
| **Who runs it** | One insurer or its vendor | Several companies under shared rules |
| **Rules** | In a rules engine the insurer controls | In a contract every party can inspect |
| **Record** | Audit log held by the operator | Shared history that no single member can quietly rewrite |
| **Good at** | Documents, workflow, judgment support | Agreed facts, calculations, handoffs between companies |
| **Main weakness** | Partners must trust the operator or reconcile | Governance, onboarding and data quality |
| **Decides if a loss is genuine** | No, people and evidence do | No, people and evidence do |

Most working designs use both. The claims system stays where it is, and the ledger holds the few facts that other companies need to rely on.

### When a blockchain is not worth it

Stay with ordinary software if one insurer handles the claim from start to finish, if partners will not use a shared record, or if most of your delay comes from inspections and missing documents. A ledger does not make an adjuster arrive sooner.

It becomes worth studying when an insurer, a reinsurer, an administrator and a distributor each keep their own version of the same claim and spend time comparing them. If you are unsure which case is yours, start with a short [feasibility assessment](/services/blockchain-consulting) and be ready for the answer to be no.

## How an Automated Claim Moves Through the System

| Step | What happens | What is recorded | Where it can stop |
|---|---|---|---|
| **1. Policy registered** | The policy system sends terms and dates | Policy reference, wording hash, limits | Terms fail validation |
| **2. Claim submitted** | The claimant files a claim with evidence | Claim reference, evidence fingerprint, time | Policy not found |
| **3. Outside data collected** | Weather, flight, repair or police data is requested | Source, reading, signature | Source late or missing |
| **4. Evidence verified** | Services check documents, identity and duplicates | Check result and version | A check fails or is unclear |
| **5. Rules applied** | Cover dates, peril, limits and amount are tested | Rule version and result | Any rule is not met |
| **6. Outcome set** | Approved, or sent to a person who approves or rejects | Decision, reason, role | Disagreement or appeal |
| **7. Payment instructed** | Final checks pass and payment is requested | Instruction, amount, bank reference | Screening or payee problem |
| **8. File closed** | Records are matched and kept for audit | Closing status | Totals do not match |

Every row has an exit to a person. Design those exits first. The routine path is the easy part, and the exits decide whether claims staff will trust the system.

## Insurance Claims Platform Architecture

A claims platform is easier to plan as seven parts:

| Part | Its job | Decision to make first |
|---|---|---|
| **Policy connector** | Copies agreed terms from the policy system | Which system owns each field |
| **Claims intake** | Accepts claims and evidence from people and APIs | Minimum data for a valid claim |
| **Evidence store** | Keeps documents, photos and reports | Retention period and access |
| **Verification services** | Check identity, documents and duplicates | What counts as a clear pass |
| **Oracle layer** | Delivers signed outside data | Named source and fallback |
| **Claims contract** | Applies rules and records status | Which rules are truly fixed |
| **Payment and audit connectors** | Send instructions and match results | Who can release money |

### What goes on-chain and what stays off

| Keep off-chain | May go on-chain | Never on-chain |
|---|---|---|
| Policy wording, photos, invoices, medical and repair reports | Random policy and claim references | Names, addresses, bank details |
| Adjuster notes and fraud scores | Hash of the wording, salted evidence fingerprints | Health or injury details |
| Screening results | Status, amount, reason code, time | Plain hashes of policy numbers or birth dates |

The last item catches teams out. A hash of a short, predictable value can be reversed by trying every option. We hashed a policy number with seven digits and recovered it by counting, on attempt 482,914, in about a second.

## Representing an Insurance Policy in a Smart Contract

The policy document stays the legal agreement. The contract holds only the parts a computer must act on. Here is the record from our example:

```solidity
struct Policy {
    bytes32 station;
    bytes32 termsHash; // hash of the filed wording and schedule
    uint64 start;
    uint64 end; // moved earlier on cancellation
    uint32 lowTrigger; // tenths of mph
    uint32 highTrigger;
    uint128 lowPayout; // US cents
    uint128 highPayout;
    uint128 limitLeft;
}
```

Four details deserve care:

- **Link the wording to the code.** `termsHash` shows which document the record belongs to. It does not prove that the numbers match, so have an underwriter and a developer sign off the same worked examples.
- **Test cover against the event date.** A storm on Monday stays covered if the policy is canceled on Wednesday and the claim is processed on Friday. A contract that checks only today's status would reject it.
- **Track the remaining limit.** After one $25,000 claim against a $100,000 yearly limit, a second storm that owes $100,000 should go to a person. Our contract does that, and never pays a smaller amount without saying so.
- **Plan for endorsements.** Policies change mid-term. Add a new version with its own effective date and leave the old one readable.

Terms such as "reasonable", "sudden" or "caused by" need judgment. Leave them out of the code. Our [smart contract development](/services/smart-contract-development) work starts by sorting terms into those a contract can test and those a person must decide.

## Claims Submission and Evidence Verification

Evidence raises three separate questions, and technology answers them unevenly:

| Question | What helps | What it cannot show |
|---|---|---|
| **Has this file changed since it was submitted?** | A fingerprint recorded at intake | Whether it was altered before that |
| **Who supplied it?** | A digital signature from a known company | Whether they were careful or honest |
| **Is it true?** | Inspection, cross-checks, outside records | Nothing in software settles this alone |

A repair invoice shows the difference. The ledger can prove that the invoice has not changed since Tuesday and that an approved repair shop signed it. It cannot prove that the bumper was replaced.

Practical rules for intake:

1. **Fingerprint evidence when it arrives,** before anyone opens or converts it. Salt each fingerprint with a random value.
2. **Ask partners to sign at the source.** A signed record from a repair network is stronger than a PDF forwarded by the claimant.
3. **Keep every version.** A corrected estimate is added beside the first one and does not replace it.
4. **Record the check, not only the result.** Store which tool and version checked a document, so the decision can be explained a year later.
5. **Treat model output as an opinion.** A damage estimate from image software can help route a claim. It should not be the only reason to refuse one.

## Oracle Integration and External Data Validation

A smart contract cannot look up the weather. An oracle brings outside data to it. This creates the **oracle problem**: the contract executes faithfully on whatever it receives, so its result is only as good as the data and the people who control it.

Our example asks for at least two signed readings. Each signature covers the station, the event, the wind speed, the time and the contract address, using the [EIP-712](https://eips.ethereum.org/EIPS/eip-712) format. That blocks a reading from being reused for a different station or contract. We then tried to break the design:

| What we tried | Result |
|---|---|
| One source signs twice | Refused |
| An unapproved source signs | Refused |
| Two sources differ by 7 mph | Sent to a person |
| Readings of 89.8 and 90.3 mph around a 90 mph trigger | Sent to a person |
| Two approved sources sign the same false speed | **Payout calculated** |
| Two sources agree, and the third source's lower reading is left out | **Payout calculated** |

The last two rows are the ones to discuss with your oracle provider. More signatures do not help if every signer copies the same faulty station. A submitter who can choose which readings to include can also hide the one that disagrees.

So require a fixed set of sources, record any that did not report, and hold results for a review period. Ours is three days. Any adjuster can stop a result in that time, including a "not triggered" result.

### The data source can be a legal question

New York law covers [parametric insurance for weather-related events](https://www.willkie.com/publications/2026/11/parametric-insurance-recent-updates-to-the-regulatory-landscape) as measured and reported by a state or federal government agency. A network of private sensors may be excellent engineering and still be the wrong source for that product. Settle the source with counsel and write it into the policy, along with what happens if the agency later revises the figure.

For the delivery side, see our [oracle integration process](/process/blockchain-oracle-integration).

## Eligibility Checks and Claims Evaluation

Rules should have two possible results: approve, or send to a person. This function handles routine claims such as glass repair:

```js
export function triage(claim, policy, rules) {
  const reasons = [];
  if (claim.lossDate < policy.start || claim.lossDate >= policy.end) reasons.push("NOT_IN_FORCE");
  if (!policy.perils.includes(claim.peril)) reasons.push("PERIL_NOT_LISTED");
  for (const d of rules.requiredDocuments)
    if (!claim.documents.includes(d)) reasons.push("MISSING_" + d);
  if (claim.amount > rules.autoApproveLimit) reasons.push("OVER_AUTO_LIMIT");
  if (claim.injury) reasons.push("INJURY_REPORTED");
  if (claim.duplicateFlag) reasons.push("POSSIBLE_DUPLICATE");
  const net = Math.max(0, claim.amount - policy.deductible);
  if (net === 0) reasons.push("BELOW_DEDUCTIBLE");
  return reasons.length ? { route: "review", reasons } : { route: "approve", amount: net, reasons };
}
```

A $640 glass claim with a $100 deductible and both documents is approved for $540. A claim that fails several rules goes to review with every reason listed, so nobody has to rediscover them.

There is a legal reason not to automate refusals. In California, for example, a denied first-party claim needs [a written explanation of every factual and legal basis](https://www.law.cornell.edu/regulations/california/10-CCR-2695.7). A failed rule is a starting point for that letter and does not replace it.

These rules contain personal data and change often, so ours run off-chain. The ledger records the rule version and the outcome. Put a rule in the contract itself only when several companies need to verify it independently.

## Parametric Insurance and Event-Driven Claims

Smart contracts in insurance fit parametric cover best, because the payout depends on a measured event.

| | Indemnity claim | Parametric claim |
|---|---|---|
| **Pays for** | The assessed loss, within policy terms | A set amount when an event meets a threshold |
| **Key evidence** | Damage, cause, cost | An index reading |
| **Suited to full rule-based calculation** | Only simple, low-value cases | Yes |
| **Typical dispute** | How much, and is it covered? | Was the reading right? |
| **Main risk to explain** | Time and uncertainty | Basis risk: the payout may not match the loss |

### A worked example

Harborline is a fictional boatyard with cover linked to one weather station. A gust of 90 mph pays $25,000 and a gust of 110 mph pays $100,000.

| Gust at the station | Amount owed |
|---|---|
| 89.9 mph | $0 |
| 90.0 mph | $25,000 |
| 109.9 mph | $25,000 |
| 110.0 mph | $100,000 |

One-tenth of a mile per hour is worth $75,000 at the upper step. That is a product design problem, and code only makes it exact. More steps or a sliding scale make each reading less critical, and give people less reason to argue over or tamper with it.

### Proof of loss still matters

Parametric cover is often described as needing no claim at all. Be careful with that. In a November 2026 opinion letter, the California Department of Insurance's general counsel listed [proof of loss among three criteria](https://www.willkie.com/publications/2026/11/parametric-insurance-recent-updates-to-the-regulatory-landscape) for a product to count as parametric insurance. A photo or a text message can be enough. The letter is not a regulation, and other places differ: Puerto Rico's rule allows payment without actual damage.

Our contract therefore refuses to instruct payment until a loss statement is on file. It is one field, and adding it after launch would be much harder.

## Smart Contract Settlement and Automated Payouts

"Automatic payout" should mean that nobody has to recalculate or retype anything. It should not mean that money leaves without checks. Our contract opens four gates before it issues an instruction:

```solidity
function instructPayment(bytes32 claimId) external onlyRole(PAYMENTS) {
    Claim storage c = claims[claimId];
    if (c.status != Status.Payable) revert WrongStatus();
    if (block.timestamp < c.openUntil) revert WindowOpen();
    if (c.lossStatement == 0) revert NoLossStatement();
    if (block.timestamp > c.clearedAt + CLEARANCE_LIFE) revert ClearanceStale();
    c.status = Status.Instructed;
    emit PaymentInstructed(claimId, c.amount);
}
```

The claim must be payable, the review period must be over, a loss statement must exist, and sanctions clearance must be less than a day old. The last gate reflects [OFAC's insurance guidance](https://ofac.treasury.gov/faqs/topic/1616), which advises insurers to consider screening at claim submission and again at claim payment. A check made when the policy was sold is not enough.

### Choosing how the money moves

| Option | Strength | Watch for |
|---|---|---|
| **Bank transfer from an instruction** | Fits existing controls, and claimants need no wallet | Match the bank reference back to the claim |
| **Stablecoin sent by the payment team** | Fast and visible to all parties | Wallet ownership, issuer rules, tax and accounting |
| **Funds held in the contract** | Claimant can see that money is reserved | A bug or stolen key puts the whole pool at risk |

**Our recommendation:** start with a bank transfer driven by a contract instruction. It delivers most of the benefit of insurance payout automation without holding customer money in code.

### Paying once, and fixing mistakes

A claim that has been instructed cannot be instructed again, and our tests confirm it. That is not full protection. The same storm submitted under a second event reference was accepted, and only the policy limit capped the total. Create event references by one agreed rule, such as the agency's storm number, and never let the submitter choose them.

If data is corrected after payment, the ledger cannot pull money back. Record a linked adjustment and follow your normal recovery process.

## Fraud Prevention, Identity and Duplicate Claims

A blockchain can help with one narrow fraud problem: the same loss claimed from two insurers that both use the network. Staged accidents, inflated bills and false statements still need investigation.

The usual method is a fingerprint built from the facts of the loss, such as the vehicle number, date and cause. Each insurer posts its fingerprint, and a match raises a flag. Our tests showed what a real design has to handle:

- **Clean the data first.** Spaces, hyphens and lowercase letters change a hash. After cleaning, the same vehicle number matched in every format we tried.
- **Allow for wrong dates.** A claim reported one day later did not match. Checking the day before and the day after found it.
- **Think about who holds the key.** Matching needs every insurer to use the same secret key. Any member with that key can test guesses about another member's customers. We recovered a hidden loss date that way in under 365 tries.

That last point is rarely mentioned. A neutral matching service that holds the key and answers only "match" or "no match" is often better than a registry every member can search. Limit and log the queries either way.

A match is a reason to look, never a reason to refuse. Two honest claims can share a car and a date.

**Identity** needs its own check. A signature proves control of a key and does not prove who is holding it. Verify claimants through your existing process, and let companies sign as organizations. Digital credentials can carry a repairer's license or an adjuster's authority, as we explain in [how decentralized identity works](/blogs/how-decentralized-identity-works).

## Privacy and Permissioned Data Sharing

Claims between known companies usually suit a permissioned network, where members are approved and access is limited. Give each party only what its job needs:

| Party | Needs to see | Should not see |
|---|---|---|
| **Claimant** | Own claim status, reasons, payment | Fraud indicators, other claims |
| **Insurer** | Full claim for its own policies | Other insurers' claims |
| **Reinsurer** | Trigger data, amounts, totals by contract | Claimant identity, unless the contract requires it |
| **Repairer or administrator** | Assigned claims | The rest of the policy |
| **Auditor or regulator** | Decisions, reasons and evidence on request | Nothing by default |

[Hyperledger Fabric's private data collections](https://hyperledger-fabric.readthedocs.io/en/latest/private-data/private-data.html) support this pattern. Selected members hold the data, while a hash of it goes on every member's ledger. That hash stays, so make sure it cannot be guessed. Members must also agree who has to approve each kind of change, which we cover in [Fabric endorsement policy design](/blogs/hyperledger-fabric-endorsement-policy-design).

Our [enterprise blockchain solutions](/services/enterprise-blockchain-solutions) team works on this layer: membership, private data and the links to systems you already run.

## Integration With Existing Insurance Systems

The ledger should be the smallest part of the project. Most of the work is connecting older systems that were never designed to share.

| System | Sends | Receives | Common problem |
|---|---|---|---|
| **Policy administration** | Terms, dates, endorsements | Limit used | Backdated changes arrive late |
| **Claims system** | Claim facts, decisions | Trigger result, status | Two systems both think they own the status |
| **Document store** | Evidence fingerprints | Retention instructions | Files converted before hashing |
| **Payments** | Bank reference, failures | Payment instruction | A failed transfer is never reported back |
| **Reinsurance accounting** | Contract references | Paid amounts and evidence | Different event names for one storm |

Four rules prevent most trouble:

- **One owner for each field.** The claims system owns the claim. The ledger owns the shared status.
- **Make every message safe to repeat.** Networks retry, and a retry must not create a second claim or payment.
- **Compare totals daily.** Match payable, instructed and paid amounts across the ledger, claims system and bank.
- **Use the formats partners already use.** If they exchange ACORD messages, map to those before inventing a new API.

Our guide to [enterprise blockchain integration](/blogs/enterprise-blockchain-integration) covers queues, retries and reconciliation in more depth.

### Build the legal clock into the workflow

State rules set deadlines, and a claim waiting on an oracle is still a claim. California requires an insurer to [acknowledge a claim within 15 calendar days](https://www.law.cornell.edu/regulations/california/10-CCR-2695.5). It must generally [accept or deny it within 40 days of receiving proof of claim](https://www.law.cornell.edu/regulations/california/10-CCR-2695.7), and pay an accepted amount within 30 days. Other states differ. Start the timer at intake and alert a person well before each limit.

## Exceptions, Disputes and Audit Trails

| Exception | System response | Who decides |
|---|---|---|
| **Sources disagree** | Hold and show both readings | Claims adjuster |
| **Source is silent** | Try the fallback named in the policy, then hold | Adjuster, using the policy wording |
| **Agency revises a reading** | Reopen if unpaid, or record an adjustment | Adjuster and finance |
| **Limit is too low** | Hold with the remaining amount shown | Adjuster |
| **Possible sanctions match** | Block payment | Compliance |
| **Claimant disagrees** | Record the appeal and reopen | A different adjuster |
| **Contract fault** | Pause new decisions and work manually | Incident lead |

A useful audit trail answers five questions for any claim: which terms applied, what data was used, which rule version ran, who decided and why. Test it by handing one closed claim to someone outside the project and asking them to rebuild the decision.

An unchangeable log is not automatically a complete one. If staff settle a claim by email, the ledger will show nothing. Count the claims that finish outside the system and treat that number as a warning sign.

### What to monitor

- Claims waiting in each status, and for how long
- Late, missing or conflicting oracle reports
- The share of claims people overturn, listed by rule
- Instructions with no matching bank reference
- Changes to roles, sources and contract versions

## Security and Governance

Separate the powers so that no single account can invent a claim and pay it:

| Role | Can do | Cannot do |
|---|---|---|
| **Policy admin** | Register and cancel policies, file loss statements | Decide or pay |
| **Reporter** | Sign readings | Decide or pay |
| **Adjuster** | Stop, approve or deny with a reason | Pay |
| **Compliance** | Record clearance | Decide or pay |
| **Payments** | Issue and confirm instructions | Change the amount |

One role sits above this table. The administrator who grants roles could grant itself all of them, so use a multi-party wallet and a delay for that account. Our guide to [Solidity access control](/blogs/solidity-access-control) shows how to test permissions properly.

Shared platforms also need written rules on who can add a data source, upgrade the contract, pause it and pay for it. Agree which version governs claims that are already open. Then have the contract reviewed by an independent firm before it affects real claims.

## How to Build a Blockchain Insurance Platform in Stages

1. **Choose one product and one claim type.** Simple triggers or low-value, high-volume claims are good candidates.
2. **Name the companies that will share the record.** If you can name only one, stop here and use ordinary software.
3. **Sort every policy term** into fixed rule, outside data or human judgment.
4. **Replay past claims on paper.** Compare what the rules would have paid with what was paid, and study each difference.
5. **Settle the data source, fallback and revision rule** with underwriting, counsel and your reinsurer.
6. **Build the exits first:** review queue, appeal, pause and manual payment.
7. **Test the contract and its failures.** Our [smart contract testing plan](/blogs/smart-contract-testing-before-deployment) covers boundaries, call sequences and release checks.
8. **Run in shadow mode.** Let the system decide without paying while staff work as usual, and compare results.
9. **Go live with a low limit,** then raise it when the overturn rate and daily matching are stable.

Step 4 is the cheapest and the one most often skipped. It can show within days that a trigger pays the wrong people.

For cost ranges, timelines, platform choice and wider US rules, see our page on [blockchain development for insurance](/industries/blockchain-development-insurance).

## Choosing a Blockchain Insurance Development Partner

Ask for answers you can check:

- What happens in your design when two sources agree and both are wrong?
- Show us a claim that was stopped, reopened and approved. Who did what, and why?
- Which of our policy terms would you refuse to put in code?
- Can a claim be paid twice if the same event arrives under two names?
- Who can change a data source, and who would notice?
- What would you build for us without a blockchain?

Be wary of anyone who promises to eliminate fraud, settle every claim instantly or guarantee compliance.

## Common Questions About Blockchain Insurance Claims

### Can a smart contract approve an insurance claim by itself?

It can for narrow cases where the rules are fixed and the data is agreed, such as a parametric trigger or a small routine claim. Claims about cause, fault, injury or disputed value need a person.

### Does blockchain verify that a claim is true?

No. It can show that a record has not changed and which account signed it. Truth still depends on inspection, reliable outside data and investigation.

### Do claimants need a crypto wallet?

No. They can file through a normal website or app and be paid by bank transfer. Company systems handle the ledger behind the scenes.

### Is smart contract insurance the same thing?

Not always. The phrase can mean insurance that runs on smart contracts, as in this guide. It can also mean cover against a smart contract failing, which is a separate market described in our article on [DeFi insurance](/news/defi-insurance-2025).

## Related Guides and Services

- [Blockchain development for insurance](/industries/blockchain-development-insurance): use cases, costs, platform choice and US rules.
- [Oracle provider comparison](/comparison/blockchain-oracle-comparison): how the main oracle networks differ.
- [Enterprise blockchain integration](/blogs/enterprise-blockchain-integration): keeping older systems and a ledger in sync.
- [Smart contract testing before deployment](/blogs/smart-contract-testing-before-deployment): a worked test plan.

## Plan Your Claims Automation Project

ClickMasters has built blockchain systems since 2022 and delivered more than 1,000 projects. For a claims project, we would start with one product, a sorted list of its policy terms and a set of closed claims to replay. That shows where automation helps, where people must stay involved and whether a shared ledger is worth its cost.

Bring one claim type and the systems it touches. If ordinary software would do the job, we will say so.

**[Book a Free Strategy Call](/contact)**

## Sources

- Willkie Farr & Gallagher: [Parametric insurance: recent updates to the regulatory landscape](https://www.willkie.com/publications/2026/11/parametric-insurance-recent-updates-to-the-regulatory-landscape), 30 November 2026. Used for the California opinion letter, New York law and Puerto Rico rule.
- California Code of Regulations, title 10: [section 2695.5](https://www.law.cornell.edu/regulations/california/10-CCR-2695.5) and [section 2695.7](https://www.law.cornell.edu/regulations/california/10-CCR-2695.7).
- US Treasury, OFAC: [Compliance for the insurance industry](https://ofac.treasury.gov/faqs/topic/1616).
- Ethereum: [EIP-712, typed structured data signing](https://eips.ethereum.org/EIPS/eip-712).
- Hyperledger Fabric: [Private data](https://hyperledger-fabric.readthedocs.io/en/latest/private-data/private-data.html).
- University of Missouri: [Formal verification for blockchain-based insurance claims processing](https://arxiv.org/abs/2402.13169), an academic example of a claims platform built on Fabric.
