# Blockchain Grant Milestone Verification: Evidence Attestation, Disputes and Conditional Fund Release

A foundation agrees to fund a literacy program in three payments. The first is due when the centers open, the second when enrolment reaches an agreed number, and the third when the final assessment is in. Writing a smart contract that pays out in three steps takes an afternoon. The hard part comes before each payment: deciding what counts as proof, who checks it, what happens when a reviewer says no, and how a grantee challenges a decision they think is wrong. The verification and approval layer is where milestone grants succeed or fail, and most blockchain grant guides skip it.

This guide is about that layer. It covers the milestone lifecycle, how to structure evidence so it can be checked later, reviewer and quorum design, disputes and partial releases, a contract state machine with tested code, a worked three-milestone example, and security and testing checklists. It also explains when a shared ledger adds something and when an ordinary grants system is enough.

It is written for foundation grant managers, program officers, finance teams, nonprofit operations leads, impact funds and the developers who build grant systems for them. The code examples are illustrative, not audited, and should not be deployed as they are. Nothing here is legal or accounting advice.

## What Blockchain Grant Milestone Verification Means

Blockchain grant milestone verification is a process in which a grantee submits evidence that a funded milestone is complete, named reviewers check that evidence off-chain, and their decisions are recorded on a shared ledger together with a hash of the evidence they reviewed. A smart contract releases the milestone payment only after the required approvals are recorded and any dispute window has closed. The ledger proves who approved which version of the evidence, and when. It does not prove that the evidence is true. That judgment stays with the reviewers.

Four distinctions run through everything that follows. Keep them separate in your design documents and in what you tell funders.

| Easily confused | What it actually means |
|---|---|
| Integrity vs truthfulness | A hash proves a file has not changed since it was recorded. It says nothing about whether the attendance sheet in that file is genuine |
| On-chain record vs real-world verification | The ledger records that a reviewer approved. The verification itself happened when the reviewer read reports, called the school or visited the site |
| Automated checks vs human approval | Software can check that required files are present, dates fall inside the grant period and totals add up. Deciding that a milestone was met is a human decision, and the contract should treat it as one |
| Approval decision vs payment execution | Reviewers decide whether work was done. Finance staff or a treasury multisig move the money. Keeping these as separate roles and separate transactions is one of the main controls |

## The Milestone Lifecycle, From Award to Closeout

A milestone grant runs through the same stages whatever technology sits underneath. Writing them down first makes the contract design much easier, because each stage becomes a state and each handoff becomes a permission.

1. **Award.** The grant agreement defines each milestone, its amount, the evidence required, the reviewers, the approval rule and the dispute window. Funds are deposited into the payment contract or held by the funder until each release.
2. **Evidence submission.** The grantee assembles an evidence bundle for the milestone, stores it off-chain and submits a hash of the bundle's manifest. Each submission gets a version number.
3. **Automated checks.** Before reviewers see anything, software checks completeness: required documents present, dates in range, totals consistent, files readable. Failed checks go straight back to the grantee.
4. **Review.** Named reviewers examine the evidence off-chain and record an approval or a rejection against that exact version.
5. **Rejection and resubmission.** A rejection carries a reason. The grantee corrects the evidence and submits a new version, which starts a fresh review. Approvals given to the old version no longer count.
6. **Approval and dispute window.** When the approval rule is met, a dispute window opens. During it, a reviewer or the program officer can challenge the approval. A grantee can challenge a rejection.
7. **Dispute resolution.** A designated resolver, usually a grants committee acting off-chain, decides the dispute and records the outcome: approve in full, approve part of the amount, or reject.
8. **Release.** After the window closes, or once a dispute is resolved, the finance role releases the approved amount. The contract refuses a second release for the same milestone.
9. **Closeout or cancellation.** When the grant ends or is cancelled, unreleased funds go back to the funder and the final record is kept for auditors.

At any point the program administrator can suspend the grant, which pauses submissions, approvals and releases while a problem is investigated.

## Designing the Evidence Package

Evidence is where most milestone disputes start, so define it in the grant agreement, not after the first submission. Each milestone needs a list of evidence types, how each will be verified, who verifies it and what, if anything, goes on-chain.

| Evidence type | How it is verified | Typical reviewer | What goes on-chain |
|---|---|---|---|
| Signed deliverable or report | Read against the milestone definition in the agreement | Program officer | Hash of the report inside the bundle manifest |
| Attendance or enrolment records | Sampled and cross-checked with the partner school or site | Program officer or field monitor | Manifest hash only; the records contain personal data and stay off-chain |
| Site visit or call notes | Visit conducted against a checklist | Independent field monitor | Hash of the visit report |
| Photos or video | Date and location checked, compared with earlier visits | Field monitor | Hash only |
| Expense summary for the period | Reconciled to the general ledger and the grant budget | Finance reviewer | Hash of the reconciled summary |
| Third-party certificate or test result | Checked with the issuing body | Technical reviewer | Hash, and the issuer's attestation if they publish one |
| Data from an oracle or API, such as a public registry | Automated check against the agreed source | Software, confirmed by a reviewer | The value and source reference |

A few rules make the evidence usable later:

- **Hash a manifest, not a pile of files.** The bundle should have a manifest listing each file, its own hash, its type and the milestone it supports. The contract stores the hash of the manifest, so one value commits to the whole bundle.
- **Version every submission.** A resubmission is a new version with a new manifest hash. Reviewers approve a specific version, so nobody can swap a file after approval without it showing.
- **Record who submitted it and when.** The submission transaction carries the grantee's address and a block timestamp. Keep the grants system's own submission log too, with the user who uploaded each file, so the two can be reconciled.
- **Link every identifier.** The manifest should name the grant ID and milestone ID, and the release event should name the milestone ID, so an auditor can go from a payment transaction to the evidence version that justified it, and back.
- **Correct by adding, never by overwriting.** A corrected file goes into a new manifest version. The old version and its hash stay in the record, with the reason for the change.
- **Keep personal data off the ledger.** Beneficiary names, children's records, medical or location data never go on-chain, even encrypted. A public ledger is permanent and readable by anyone, records cannot be deleted when a beneficiary asks or a retention period ends, and encryption that is strong today may not be in twenty years. Hashes of documents containing personal data are generally safe only if the documents cannot be guessed; add a random salt to each manifest so a hash cannot be matched against likely contents.
- **Store the files somewhere durable and access-controlled.** The grant management system, a document store with retention rules or a private bucket all work. If the files are lost, the hash proves nothing useful.
- **Record the evidence standard.** Put the evidence list and the review checklist in the grant agreement, and record its hash at award. Reviewers then judge against a standard both sides agreed to.

## Reviewer and Approval Design

Who approves, and how many must agree, is the most consequential design choice. There are three common models.

| Model | How it works | Strengths | Weaknesses | Fits |
|---|---|---|---|---|
| Single reviewer | One program officer approves or rejects | Fast, simple, clear accountability | One person can be wrong, absent or compromised; no second look at large payments | Small grants, low-risk milestones, trusted long-term grantees |
| All of several reviewers | Every named reviewer must approve | Strong check; each specialist signs off on their area | One absent reviewer blocks payment; slow | Milestones with distinct technical, financial and program aspects |
| Quorum (M of N) | Any M of N named reviewers must approve, for example 2 of 3 | Tolerates one absence or recusal; no single point of failure | Needs rules for conflicts and for split decisions | Larger grants, multi-funder programs, grants with independent monitors |

Whatever the model, a few rules matter more than the number:

- **The grantee is never a reviewer.** Enforce this in the contract, not only in policy.
- **Conflicts of interest are declared before review.** A reviewer with a connection to the grantee recuses, and the quorum must still be reachable without them. With 2 of 3, one recusal leaves no slack; with 3 of 5, it does.
- **Approvals are tied to an evidence version.** If the evidence changes, earlier approvals stop counting.
- **A rejection is a decision too.** Record who rejected, against which version and why (as a hash of the written reason). In the example contract below, one rejection sends the milestone back to the grantee. Some programs prefer to count rejections against a threshold instead.
- **Reviews have deadlines.** The agreement should say how long reviewers have to decide, and what happens when they miss it: escalation to the program officer, or a replacement reviewer. Never treat silence as approval.
- **Reviewers rotate.** Long-running programs replace reviewers as staff change. Removing a reviewer's role should take effect immediately, and the record of their past approvals should stay.
- **Approval and payment are different roles.** A reviewer cannot release funds, and the person who releases funds cannot approve milestones.

Some decisions should stay with people even when they could be automated: whether the evidence shows the milestone was met, whether partial delivery deserves partial payment, how to resolve a dispute, and whether to suspend a grant. Automated checks fit before human review, not instead of it. Use them to reject incomplete submissions early and to flag anomalies, such as an expense total that does not match the ledger, for reviewers to look at. Some platforms show an AI-generated rating alongside a submission; [Karma GAP's reviewer guide](https://docs.gap.karmahq.xyz/how-to-guides/for-reviewers/milestone-reviewer-guide.md) shows such a score but states that the decision is the reviewer's.

## Disputes, Partial Releases and Suspension

A milestone process without a dispute path pushes disagreements into email, and the ledger then records a decision that nobody actually agreed on. Build the dispute path into the contract and the grant agreement together.

**The dispute window.** After the approval rule is met, payment waits for a fixed period. During that window, a reviewer or the program officer can challenge the approval, for example because a site visit report arrived late. The length is a program decision; it should be long enough for the slowest reviewer to raise a concern and short enough that grantees are not left waiting. The example contract takes it as a parameter rather than suggesting a value.

**Who can dispute what.** Reviewers and the program officer can dispute an approval. The grantee can dispute a rejection. Outsiders cannot open disputes on the contract; if a donor or the public raises a concern, the program officer decides whether to act on it.

**Resolution.** The dispute is decided off-chain by a person or committee named in the agreement, such as a grants committee. The contract records the outcome and a hash of the written decision. The resolver role should be held by someone who is neither a reviewer nor the releaser for that grant.

**Possible outcomes:**

- **Approve in full.** The milestone becomes payable at once; it cannot be disputed again.
- **Approve part of the amount.** Useful when most of a milestone was delivered. The resolver sets the payable amount, which can never exceed the milestone amount. The remainder stays in the contract and returns to the funder at closeout unless the agreement is amended.
- **Reject.** The milestone goes back to the grantee, who can submit corrected evidence as a new version.

**Amendments.** Real grants change: a milestone is split, a deadline moves, an amount is reallocated. Treat an amendment as a new signed agreement version. The simplest safe pattern is to cancel the affected milestones and add new ones under the amended terms, both done by the program administrator role and recorded with the hash of the amendment. Avoid functions that let an administrator edit a milestone's amount in place.

**Delayed and unclaimed funds.** If a grantee stops submitting, the agreement should set a final date after which unclaimed milestones lapse and the program administrator cancels them. If a release fails, for example because the grantee's address can no longer receive the token, the milestone should stay approved and unpaid rather than being marked as paid; changing the payment address is an amendment, not an admin edit.

**Suspension and cancellation.** Suspension pauses submissions, approvals and releases while an issue is investigated, for example suspected fraud or a sanctions question. Cancellation ends the grant, marks unreleased milestones as cancelled and returns the remaining balance to the funder's address. Cancellation should still work while the contract is paused, so a suspended grant can be closed without being reopened first.

## Worked Example: A Foundation Paying a Grant in Three Milestones

This example is fictional. A foundation awards $100,000 to a literacy program, paid in a test stablecoin, with three reviewers (a program officer, an education specialist and an independent field monitor), a 2-of-3 approval rule and a 7-day dispute window chosen for the example.

| Milestone | Amount | Evidence required | What happened | Released |
|---|---|---|---|---|
| 1. Centers open | $40,000 | Lease agreements, hiring records for four tutors, opening-day visit report | Version 1 approved by two reviewers; no dispute in 7 days | $40,000 |
| 2. Enrolment reached | $35,000 | Enrolment register summary, baseline assessment results, partner school confirmation | Version 1 rejected: attendance sheets missing for one center. Version 2 approved by two reviewers; the approval given to version 1 did not count | $35,000 |
| 3. Final assessment | $25,000 | Endline assessment, field monitor visits to five sites, final expense summary | Approved by two reviewers. The third reviewer disputed it within the window because only three of five sites had been visited. The grants committee approved $15,000 | $15,000 |

At closeout, the program administrator cancelled the grant record and the contract returned the remaining $10,000 to the foundation. An auditor can follow every step on the ledger: which manifest hash each reviewer approved, the rejection reason hash, the dispute and the decision hash, each release, and the refund. The auditor still has to open the evidence files to judge whether the work was done. The ledger tells them which files to open and proves those files are the ones that were reviewed.

We wrote the contract below and ran this scenario through it as automated tests (Solidity 0.8.28, OpenZeppelin Contracts 5.4.0, Hardhat). All 13 tests pass. The tests cover quorum, the dispute window, double-release attempts, stale approvals, partial resolution, role conflicts, pausing and cancellation.

## Smart Contract Architecture: A Milestone State Machine

A full grant platform separates responsibilities into components, even if some live in the same contract:

| Component | Responsibility | In the example contract |
|---|---|---|
| Grant registry | Grant IDs, grantee, funder, agreement hash and status | Grantee, refund address and settings fixed at deployment (one contract per grant) |
| Escrow or treasury | Holds the funds and pays out only on instruction from the disbursement controller | The contract holds the token balance |
| Milestone manager | Milestone amounts, states and transitions | The milestone array and state checks |
| Evidence attestation registry | Evidence versions and reviewer decisions | Stored per milestone; could be EAS instead (see below) |
| Reviewer authorization module | Who may review which grant, conflicts and rotation | OpenZeppelin AccessControl with a role-conflict check |
| Disbursement controller | Releases approved amounts once, after the dispute window | The release function |
| Event and audit history | A complete, ordered record that an indexer and auditors can rebuild | Events on every decision |

Model each milestone as a state machine. Every function moves a milestone from one named state to another, and anything else is rejected. The exact states depend on the grant agreement. A fuller platform might use Draft, Funded, Evidence Submitted, Under Review, Approved, Partially Released, Released, Rejected, Resubmitted, Disputed, Suspended and Cancelled. The example below keeps seven: funding happens at deployment, a resubmission is a new version of Submitted, suspension is a contract-wide pause and partial release is an Approved state with a lower amount.

| From | Action | Who | To |
|---|---|---|---|
| Pending | Submit evidence (version 1) | Grantee | Submitted |
| Submitted | Approve, quorum not yet reached | Reviewer | Submitted |
| Submitted | Approve, quorum reached | Reviewer | Approved (dispute window opens) |
| Submitted | Reject | Reviewer | Rejected |
| Rejected | Submit new evidence (version + 1) | Grantee | Submitted |
| Approved, window open | Raise dispute | Reviewer or program admin | Disputed |
| Rejected | Raise dispute | Grantee | Disputed |
| Disputed | Resolve: approve full or partial amount | Resolver | Approved (final, no further dispute) |
| Disputed | Resolve: reject | Resolver | Rejected |
| Approved, window closed or final | Release | Finance releaser | Released |
| Any state except Released | Cancel grant | Program admin | Cancelled |

The roles are separate accounts with separate permissions:

| Role | Can do | Cannot do |
|---|---|---|
| Grantee | Submit evidence, dispute a rejection | Hold any other role, approve, release |
| Reviewer | Approve or reject a specific evidence version, dispute an approval | Release funds, resolve disputes |
| Resolver | Record the outcome of a dispute, including a partial amount | Approve milestones, release funds |
| Finance releaser | Release an approved milestone after the window | Approve, resolve, change amounts |
| Program admin | Add milestones, pause, unpause, cancel | Approve or release (in production, keep this role on a multisig) |

These are the core functions of the example contract. The full contract also has the constructor, events, errors and view functions.

```solidity
// Nobody may hold two operational roles, and the grantee may hold none.
function _grantRole(bytes32 role, address account)
    internal override returns (bool)
{
    if (account == grantee) revert ConflictingRole(account);
    if (role == REVIEWER_ROLE || role == RELEASER_ROLE || role == RESOLVER_ROLE) {
        bytes32[3] memory ops = [REVIEWER_ROLE, RELEASER_ROLE, RESOLVER_ROLE];
        for (uint256 i; i < 3; ++i) {
            if (ops[i] != role && hasRole(ops[i], account)) revert ConflictingRole(account);
        }
    }
    return super._grantRole(role, account);
}

function submitEvidence(uint256 id, bytes32 evidenceHash) external whenNotPaused {
    if (msg.sender != grantee) revert NotGrantee();
    Milestone storage m = _milestones[id];
    if (m.status != Status.Pending && m.status != Status.Rejected) revert WrongStatus(id, m.status);
    m.version += 1; // approvals are keyed to the version, so old ones stop counting
    m.evidenceHash = evidenceHash;
    m.approvals = 0;
    m.status = Status.Submitted;
    emit EvidenceSubmitted(id, m.version, evidenceHash);
}

// The reviewer names the version they reviewed.
function approve(uint256 id, uint32 version) external onlyRole(REVIEWER_ROLE) whenNotPaused {
    Milestone storage m = _milestones[id];
    if (m.status != Status.Submitted) revert WrongStatus(id, m.status);
    if (version != m.version) revert StaleVersion(m.version, version);
    if (approvedBy[id][version][msg.sender]) revert AlreadyApproved();
    approvedBy[id][version][msg.sender] = true;
    m.approvals += 1;
    emit MilestoneApproved(id, version, msg.sender, m.approvals);
    if (m.approvals >= quorum) {
        m.status = Status.Approved;
        m.approvedAmount = m.amount;
        m.approvedAt = uint64(block.timestamp);
        emit QuorumReached(id, version, m.approvedAt + disputeWindow);
    }
}

function resolveDispute(uint256 id, bool approved, uint256 approvedAmount, bytes32 decisionHash)
    external onlyRole(RESOLVER_ROLE)
{
    Milestone storage m = _milestones[id];
    if (m.status != Status.Disputed) revert WrongStatus(id, m.status);
    if (approved) {
        if (approvedAmount == 0 || approvedAmount > m.amount) revert InvalidAmount();
        m.status = Status.Approved;
        m.approvedAmount = approvedAmount; // partial release is allowed
        m.finalised = true;
    } else {
        m.status = Status.Rejected; // the grantee may resubmit
        m.approvedAmount = 0;
    }
    emit DisputeResolved(id, approved, approvedAmount, decisionHash);
}

function release(uint256 id) external onlyRole(RELEASER_ROLE) whenNotPaused {
    Milestone storage m = _milestones[id];
    if (m.status != Status.Approved) revert WrongStatus(id, m.status);
    if (!m.finalised) {
        uint64 endsAt = m.approvedAt + disputeWindow;
        if (block.timestamp < endsAt) revert DisputeWindowOpen(endsAt);
    }
    uint256 amount = m.approvedAmount;
    m.status = Status.Released; // state changes before the transfer
    emit FundsReleased(id, amount);
    token.safeTransfer(grantee, amount);
}
```

Design notes on the example:

- **No duplicate release.** Release moves the milestone to Released before transferring, and Released is a final state, so a second call fails.
- **Stale approvals cannot count.** Approvals are stored per milestone, per evidence version, per reviewer. A new submission resets the count and changes the version a reviewer must name.
- **Separation of duties is enforced in code.** The overridden `_grantRole` refuses to give the grantee any role, or to give one account two of the reviewer, releaser and resolver roles.
- **The contract never judges evidence.** It stores a hash and counts decisions by authorized people. That is deliberate.
- **A known limitation.** The dispute window keeps running while the contract is paused, and disputes cannot be raised during a pause, so a window can close during a suspension. A production version should extend open windows by the length of the pause or require a fresh window after unpausing.
- **What it leaves out.** Milestone ordering, deadlines, multiple funders, multiple tokens, upgradeability and reviewer recusal per milestone are all omitted to keep it readable. Add what your agreement needs, and get the result audited.

If your program already uses a Safe multisig for treasury, the releaser role can be the Safe itself, so each release needs the agreed number of finance signers. [Safe's documentation](https://docs.safe.global/home/what-is-safe) describes how a threshold of owners must confirm each transaction.

## Recording Decisions as Attestations

You do not have to put review decisions in your own contract. An attestation registry can hold them instead, with your payment contract reading from it.

The [Ethereum Attestation Service](https://docs.attest.org/) is one widely used option. In its contracts, each attestation records a schema, the attester's address, a recipient, a timestamp, an optional expiry, a reference to another attestation and the encoded data, such as a milestone ID, evidence version and manifest hash. An attestation marked revocable can be revoked later, and in the EAS contract only the original attester can revoke it. Schemas can have a resolver contract that runs on each attestation and revocation and can reject them, which is where you would check that the attester is an authorized reviewer for that grant. EAS also supports off-chain attestations, signed but not posted, with an on-chain timestamp when needed.

[Karma GAP](https://docs.gap.karmahq.xyz/) builds grant tracking on attestations. Grantees post milestones and updates, and reviewers verify them; its documentation says the verification is recorded on-chain under the reviewer's wallet. Its documented milestone statuses include pending, past due, pending verification, verified and cancelled. Karma GAP records verification; it does not release payments.

Attestations suit programs where several funders or the public need to check decisions across many grants. A dedicated contract like the example above is simpler when one funder pays a handful of grants and wants approvals and payment rules in one place. Either way, the attestation records that a reviewer made a decision, not that the decision was right.

## Security Risks and Failure Scenarios

| Risk | What goes wrong | Control |
|---|---|---|
| Fake evidence | Fabricated reports or photos pass review | Field visits, third-party confirmation, sampling; the contract cannot catch this, reviewers must |
| Duplicated evidence | The same bundle is reused for two milestones or two grants | The grants system flags a manifest or file hash seen before; reviewers see the flag |
| Unauthorized approval | An account without the reviewer role approves | Role check on every decision function; tests for every role |
| Compromised reviewer key | An attacker approves with a stolen key | Quorum, so one key is not enough; immediate role removal; hardware or multisig keys for reviewers |
| Duplicate payment | The same milestone is paid twice | Final Released state set before the transfer |
| Wrong milestone configuration | Amounts do not add up, or the wrong grantee address | Deployment script checks totals against the agreement; a second person verifies before funding |
| Late evidence | Evidence arrives after the agreed deadline | Deadline checked by the grants system or the contract; late submissions go to the program officer, not straight to review |
| Compromised verification service | An automated checker or AI scorer returns wrong results | Automated results are advisory; a human approval is still required |
| Bad oracle or attestation input | An outside data feed reports a false value | Use only agreed sources, check freshness and bounds, and keep a reviewer in the loop for payment decisions |
| Admin abuse | An administrator changes amounts, addresses or roles | No edit functions for amounts or addresses; admin on a multisig behind a timelock; events on every role change |

## Security Checklist

- Every state-changing function has an explicit role check; no function relies on the frontend to restrict who calls it. Access control failures are first in the [OWASP Smart Contract Top 10](https://owasp.org/www-project-smart-contract-top-10/).
- The grantee cannot hold any role, and no account holds more than one of the reviewer, resolver and releaser roles.
- The default admin role and the program admin role sit on a multisig, ideally behind a timelock, not on one person's wallet. See our guide to [smart contract admin keys and multisig governance](/blogs/smart-contract-admin-keys-multisig-governance).
- Approvals are keyed to milestone ID and evidence version, so a resubmission invalidates earlier approvals.
- A milestone can be released once only; Released and Cancelled are final states.
- Partial amounts are bounded: an approved amount can never exceed the milestone amount, and the sum of milestones is checked against the deposit before the grant starts (the example contract leaves this check to the deployment script).
- State is updated before tokens are transferred, and token transfers use a safe transfer wrapper.
- If approvals are signed off-chain and submitted by a relayer, signatures use EIP-712 typed data with the chain ID, the contract address and a nonce, and support ERC-1271 for multisig reviewers. A bare signed hash can be replayed.
- Pause stops submissions, approvals and releases; cancellation and refund still work while paused.
- No function lets an administrator change a milestone amount, the grantee address or the refund address after award. Amendments cancel and re-add milestones.
- No personal data is stored on-chain, not even hashed without a salt.
- Reviewer removal takes effect at once, and someone checks role membership on a schedule.
- Keys for reviewers and the releaser are held according to a written key management policy; see [wallet key management](/process/crypto-wallet-key-management).
- The contract has an independent audit before it holds real funds. See [how a smart contract audit works](/process/smart-contract-audit-process).

## Testing Checklist

- **Happy path:** submit, reach quorum, wait out the window, release; the grantee receives the exact amount.
- **Quorum:** one approval short of quorum cannot release; the approval that reaches quorum opens the window.
- **Duplicate approval:** the same reviewer cannot approve the same version twice.
- **Unauthorized callers:** outsiders, the grantee and the wrong role are refused on every function.
- **Stale version:** an approval naming an old version is refused after resubmission; the approval count resets.
- **Double release:** a second release of the same milestone fails.
- **Dispute window:** release fails inside the window; a dispute after the window fails; a dispute inside the window blocks release even after the window would have closed.
- **Dispute outcomes:** full approval, partial approval, an amount above the milestone (refused) and rejection followed by resubmission.
- **Grantee disputes:** the grantee can dispute a rejection but not an approval.
- **Role conflicts:** granting a second operational role or any role to the grantee fails.
- **Pause:** every guarded function fails while paused; cancellation still works.
- **Cancellation:** released milestones stay released, the rest become cancelled, the exact remaining balance goes to the refund address, and the grant cannot be cancelled twice.
- **Amendments:** cancelling and re-adding milestones under an amended agreement leaves released milestones untouched and keeps totals consistent.
- **Reviewer rotation:** a removed reviewer can no longer approve, their earlier approvals stay in the record, and a replacement can complete the quorum.
- **Suspension and recovery:** unpausing restores normal behavior, and an approval or dispute window does not silently expire in a way the program did not intend while the grant is paused.
- **Invariants and transitions:** a fuzzing or invariant suite confirms that no sequence of calls reaches a transition outside the state table, and that released plus remaining balance always matches deposits minus refunds.
- **Events:** every decision emits an event with the milestone, version and actor, so an off-chain index can rebuild the history.
- **Off-chain integration:** the manifest hash computed by the grants system matches the hash on-chain for the same bundle, and a changed file produces a different hash.

The 13 tests for the example contract cover the first twelve items. Amendments, rotation, recovery and invariants need a fuller contract and test suite. Our [blockchain QA and testing strategy](/services/blockchain-qa-testing-strategy) service covers how we plan these tests, including fuzzing and invariant tests.

## When Blockchain Helps and When a Conventional Platform Is Enough

The public research on blockchain in grants management is consistent on one point: the useful part is a shared, tamper-evident record, not moving money in tokens.

- **MITRE's work with US federal agencies.** A 2019 MITRE study found the main potential benefit was reducing redundant reporting to multiple grantmakers and auditors. A later MITRE blueprint, developed with the Office of Management and Budget and the Department of Health and Human Services, describes a distributed grants ledger that does not use the ledger to transfer stored value and does not replace existing grants systems. It states that "using blockchain technology alone will not solve the grants management problem".
- **UNICEF's Digicus prototype.** UNICEF built a prototype in Kazakhstan that put each partner agreement's milestones in a smart contract, required several sign-offs and released funds through a multi-signature wallet. It ran on a test network with a token that had no value, as a prototype.
- **UNICEF Venture Fund and Karma.** In a March 2026 story, UNICEF described a 12-month pilot of Karma with seven Venture Fund startups in six countries: startups post milestones, and Venture Fund mentors and portfolio managers record an on-chain attestation when a milestone is met. UNICEF describes it as a test of accountability and reporting effort; it does not tie payments to the attestations, and results were not yet published when we checked.

In practice, a ledger adds something when several organizations need to rely on the same milestone record without trusting one party's database: several funders co-funding a program, an intermediary regranting to local partners, public funds with outside auditors, or grantees who want a portable record of verified milestones. It also helps when payments are already made in stablecoins and the payment rule should be enforced by code.

A conventional grants management system with good audit logs is usually enough when one funder runs the whole process, payments go out by bank transfer, and auditors already have access to the system. Many of the controls in this guide, such as versioned evidence, quorum approvals, separated roles and dispute windows, can be built in an ordinary database. The ledger adds independent verifiability of the record. Decide whether that is worth the extra keys, gas or node operations, and the governance work, before choosing it.

## Frequently Asked Questions

### Can a smart contract verify that a grant milestone was actually completed?

No. A smart contract can check that the required people approved, that they approved the current evidence version and that the dispute window has passed. It cannot know whether a school opened or a training happened. Real-world verification is done by reviewers, monitors and auditors, and the contract records their decisions.

### What evidence should be stored on-chain?

Store hashes, not documents: the hash of a salted manifest that lists each evidence file and its own hash, plus the reviewer decisions and reason hashes. Keep the files themselves in an access-controlled document store. Never put personal data on a ledger.

### How many reviewers should approve a milestone?

It depends on the grant's size and risk. One reviewer is simple but has no backup. A quorum such as 2 of 3 tolerates one absence; 3 of 5 still works when a reviewer recuses for a conflict of interest. Write the rule into the grant agreement and enforce it in the contract.

### How do disputes work in milestone-based grant payments?

After approval, payment waits for a dispute window during which a reviewer or program officer can challenge it. The grantee can challenge a rejection. A named resolver decides off-chain and records the outcome on-chain: approve in full, approve part of the amount, or reject so the grantee can resubmit.

### How long should a dispute window be?

There is no standard length. Set it in the grant agreement from three things: how long the slowest reviewer or field monitor needs to raise a concern, how often site visits happen, and how long the grantee can wait for cash. The 7 days in the worked example is an illustration, not a recommendation. Whatever the length, extend open windows when a grant is suspended.

### Do reviewers need their own crypto wallets?

Each reviewer needs a key that can sign, but it does not have to be a wallet they manage by hand. In the example contract, each reviewer sends their own transaction. A platform can instead have reviewers sign EIP-712 messages that a relayer submits, and the contract checks the signature, including ERC-1271 signatures from smart-contract wallets such as a Safe. Either way, the key must belong to the reviewer, not the platform, or the record no longer shows who approved.

### Who pays the transaction fees for approvals?

Whoever sends the transaction: in the example contract, the grantee for submissions, reviewers for decisions and the finance role for releases. Many platforms sponsor these fees through a relayer, or a paymaster for smart accounts, so grantees and reviewers never handle tokens. On a permissioned ledger there may be no per-transaction fee at all.

### Should grant payments be made in cryptocurrency?

Not necessarily. Verification can be recorded on a ledger while payments go out by bank transfer from the funder's normal systems. MITRE's grants blueprint and UNICEF's Venture Fund pilot both keep payment separate from the ledger. Stablecoin payments make sense mainly when the grantee can receive and use them, and when the funder's compliance team has approved them.

## Where ClickMasters Fits

We build milestone verification and payment systems for foundations, nonprofits and impact funds: evidence manifests generated from your grants system, reviewer workflows with versioned approvals, dispute and partial release rules, payment contracts with separated roles, and the dashboards funders and auditors use to check the record. We connect to the grants and accounting software you already run, and we recommend an independent audit before any contract holds real funds. You own the code, the keys and the data.

Related reading:

- [Blockchain grant management for nonprofits](/services/blockchain-nonprofit-grant-management) for tranche payments, restricted funds and funder reporting.
- [Blockchain for nonprofit donor engagement](/services/blockchain-nonprofit-donor-engagement) for showing donors verified milestones and impact updates.
- [Blockchain QA and testing strategy](/services/blockchain-qa-testing-strategy) for test plans covering contracts, integrations and failure cases.
- [Smart contract development](/services/smart-contract-development) for the payment and registry contracts themselves.
- [Nonprofit grant cost allocation](/blogs/nonprofit-grant-cost-allocation) for splitting shared costs across grants and reconciling them.
- [Construction milestones and subcontractor payments](/blogs/blockchain-construction-project-management) for building projects with retainage and change orders.
- [Blockchain oracle integration](/process/blockchain-oracle-integration) if a milestone depends on data from an outside source.

## Plan Your Milestone Verification Workflow

Tell us how many grants you run, how milestones are defined in your agreements, who reviews them today and where the evidence lives. In a free strategy call, a solution architect will help you decide which approval rules, dispute rules and records you need, and whether a shared ledger would add anything for your funders and auditors. **[See how we build blockchain grant management systems](/services/blockchain-nonprofit-grant-management)**

## Sources

- UNICEF Office of Innovation: [Transparent, efficient progress tracking with blockchain](https://www.unicef.org/innovation/stories/transparent-efficient-progress-tracking-blockchain) (Venture Fund pilot with Karma) and [Digicus](https://www.unicef.org/innovation/blockchain/digicus).
- MITRE: [Assessing the potential to improve grants management using blockchain technology](https://www.mitre.org/news-insights/publication/assessing-potential-improve-grants-management-using-blockchain-technology) (2019), [Demonstrating the future of grants management](https://www.mitre.org/news-insights/publication/demonstrating-future-grants-management) and [Blueprint for the future of grants management](https://www.mitre.org/news-insights/publication/blueprint-future-grants-management).
- Karma GAP documentation: [overview](https://docs.gap.karmahq.xyz/) and [milestone reviewer guide](https://docs.gap.karmahq.xyz/how-to-guides/for-reviewers/milestone-reviewer-guide.md).
- Ethereum Attestation Service: [documentation](https://docs.attest.org/) and [contracts source](https://github.com/ethereum-attestation-service/eas-contracts).
- OpenZeppelin Contracts 5.x: [access control](https://docs.openzeppelin.com/contracts/5.x/access-control), [utilities](https://docs.openzeppelin.com/contracts/5.x/api/utils) and [cryptography](https://docs.openzeppelin.com/contracts/5.x/api/utils/cryptography).
- Safe: [what is Safe](https://docs.safe.global/home/what-is-safe).
- OWASP: [Smart Contract Top 10](https://owasp.org/www-project-smart-contract-top-10/).
