<!--
PAGE METADATA (for implementation — not visible copy)
Source: research in 00-research-report.md (overlap, keywords, SERP, competitors); fact-check in 06-fact-check-and-evidence.md
Page type: blog post (process and architecture guide for foundations, NGOs, grantmaking programs and their technology leads), category Guides
SEO title: Blockchain Grant Management Process: Budgets to Closeout (override: "Grant Management Process on Blockchain | ClickMasters")
Meta description: The grant management process on blockchain: restricted budgets, awards, approvals, disbursement, reconciliation, closeout and what to keep human.
URL: /blogs/blockchain-grant-management-process
Breadcrumb: Home › Blog › Grant Management Process on Blockchain
Primary keyword: grant management process; secondary: grant lifecycle, grant management process flow chart, grant disbursement process, grant tracking system, smart contract grant disbursement, transparent grant distribution, blockchain fund tracking, restricted grant funds, grant closeout
Supports: /services/blockchain-nonprofit-grant-management (keeps "blockchain grant management", restricted funds tracking, milestone-based grant payments, grant audit trail), /services/blockchain-nonprofit-donor-engagement (keeps donor engagement, crypto donations, receipts), /services/blockchain-political-campaign-finance (keeps "blockchain campaign finance")
Not targeted (owned elsewhere): milestone evidence, reviewer quorums and disputes (/blogs/blockchain-grant-milestone-verification), shared-cost allocation (/blogs/nonprofit-grant-cost-allocation), "blockchain for nonprofits" (/comparison/blockchain-nonprofit-solutions), "blockchain grants" for builders (/resources/blockchain-grant-funding)
Example: "Larkspur Education Fund" and its grantees are fictional; amounts and rules are illustrative. Code: content/blog-blockchain-grant-management-process-seo/code/ (10 Hardhat tests passing, OpenZeppelin Contracts 5.6.1, Solidity 0.8.28).
No legal or accounting conclusions. Author: ClickMasters Blockchain Team · Published 22 December 2026
-->

# The Grant Management Process on Blockchain: Allocation, Disbursement, Reconciliation and Closeout

**The grant management process runs from program design through application, review, award, milestones, payment, reporting and closeout. A blockchain can carry the parts of that process that are rules and records:**

- **budgets** that cannot be over-committed;
- **awards** that cannot be overpaid;
- **payments** that need the right approvals;
- **an event log** that funders and auditors can check without asking for a spreadsheet.

**It cannot decide whether an applicant is eligible, whether a milestone was really met or whether money was spent well. Those remain human judgements backed by documents, and a public payment record does not prove a project succeeded.**

This guide is for foundations, NGOs, institutional and government funding programs, and the technology teams that support them. It covers:

- each stage of the process and whether it should be automated, recorded or left alone;
- a tested program-level contract;
- the choice of payment rail;
- reconciliation with your accounting system;
- closeout and unused funds;
- governance of the admin keys.

Two neighbouring topics have their own guides: how milestone evidence is reviewed and disputed is in [grant milestone verification](/blogs/blockchain-grant-milestone-verification), and splitting shared costs across grants is in [grant cost allocation](/blogs/nonprofit-grant-cost-allocation).

> - **Automate rules, record judgements.** Budget ceilings, approval thresholds and payment limits can be enforced in code. Eligibility, evidence review and disputes are decided by people, and the ledger records who decided what.
> - **Proof of payment is not proof of impact.** On-chain records show that funds moved to an address, not what the recipient did with them.
> - **No applicant or beneficiary data on-chain.** The ledger holds amounts, roles, hashes and decisions.
> - **Accounting stays in your accounting system.** On-chain events feed it; they do not replace it.

*Educational content, not legal, tax or accounting advice. Grant, charity, privacy and sanctions rules differ by country and by funder. Regulations cited are as of December 2026.*

## Why Grant Management Is Hard to Get Right

Most grant problems are not caused by missing software. They come from records spread across systems that do not agree:

- applications in a portal;
- decisions in board minutes;
- budgets in spreadsheets;
- payments in a bank;
- reports in email.

The typical failure points:

| Problem | How it shows up | What helps |
|---|---|---|
| Over-commitment | Awards approved that together exceed the restricted funds actually held | A budget check at the moment of award, not at month-end |
| Payments without a clear approval trail | Finance pays on an email; nobody can later show who approved which tranche against which evidence | Payment requests linked to the approval and the evidence reviewed |
| Restricted money used for the wrong purpose | A restricted gift pays for an unrestricted cost because the books tag it late | Restriction attached to the budget line from the start |
| Late or inconsistent funder reports | Each funder's report is rebuilt by hand from different sources | One record of awards and payments that every report reads from |
| Closeout drift | Unspent balances sit for months; nobody returns or reallocates them | A closeout step with a deadline and a recorded decision on unused funds |

A conventional grants management system with a good audit log solves much of this. A shared or public ledger adds something specific: records that several organisations can rely on without trusting one party's database, and payment rules that execute only as written. That matters most when there are several funders, intermediaries or sub-grantees, or when funders want to verify payments themselves. For a single foundation paying a few dozen domestic grants, it often adds cost without enough benefit.

## The Grant Management Process, Stage by Stage

The table below follows the grant lifecycle from program design to closeout. For each stage it shows what the ledger records, what a contract can enforce, and what must stay a human decision.

| Stage | Off-chain work | Recorded on the ledger | Automated by the contract | Human decision |
|---|---|---|---|---|
| 1. Program design | Terms, eligibility criteria, budget, donor restrictions | Hash of the program terms; budget lines | Budget lines cannot exceed funds held | Program strategy and restrictions |
| 2. Applicant registration and due diligence | Identity, registration and tax status, sanctions screening, bank or wallet details | Nothing personal; optionally a pass/fail attestation reference | None | Eligibility and risk |
| 3. Application and review | Proposals, scores, conflict-of-interest declarations | Optionally a hash of the final decision record | None | Scoring and selection |
| 4. Approval and award | Board or committee approval | Award: recipient address, budget line, amount, agreement hash | Award cannot exceed the line's remaining budget; staff with roles cannot be recipients | Who is funded and how much |
| 5. Grant agreement | Signed agreement and budget | Agreement hash on the award | None | Terms, conditions, reporting duties |
| 6. Milestones | Milestone schedule, evidence requirements | Milestone amounts (in a milestone contract, if used) | Tranches cannot exceed the award | What counts as done |
| 7. Evidence review | Reports, photos, invoices, site visits | Evidence hash and reviewer decisions | None; contracts cannot judge evidence | Accept, reject or partially accept |
| 8. Payment | Bank or stablecoin payout operations | Request, approvals, execution | Approval thresholds, no self-approval, award ceiling, pause | Approving each payment |
| 9. Reporting and reconciliation | Accounting entries, funder reports | Event log the reports read from | None | Classification and narrative |
| 10. Closeout | Final financial and narrative reports | Award closed, unpaid amount released or returned | Closed awards cannot be paid; only unbudgeted funds can leave | Reallocation or return of unused funds |

### Applicant registration and due diligence

Due diligence is where most fraud is stopped, and none of it belongs on a ledger. Before an award, programs typically check:

- the organisation's legal registration and tax status;
- who controls it and who controls the bank account or wallet;
- conflicts of interest with reviewers or staff;
- sanctions lists.

In the US, OFAC asks charities to take a risk-based approach to their grantees. Private foundations making certain grants also have expenditure responsibility duties under [26 CFR 53.4945-5](https://www.ecfr.gov/current/title-26/section-53.4945-5). Our [grant management service page](/services/blockchain-nonprofit-grant-management#international-grants-and-sanctions-screening) lists the US rules a grants system has to support. Record the outcome of these checks, and who made it, in your grants system. If a contract needs to know that a recipient passed, give it a yes/no flag or an attestation reference, never the underlying documents.

### Application, review and approval

Review needs judgement and confidentiality: reviewers' scores and comments are rarely suitable for a shared ledger. What helps accountability is recording the *decision*:

- which award was approved, by which body and on what date;
- a hash of the decision record, so the minutes can later be shown to match.

Conflicts of interest should be enforced in the review tool: a reviewer linked to an applicant is excluded from that application. On-chain, the contract can enforce a related rule: people who hold program, approval or treasury roles cannot be award recipients.

### Allocation and restricted budgets

Allocation is where a contract earns its place. A program contract holds the program's funds and divides them into **budget lines**, one per restriction or purpose. It enforces three things:

- the unpaid budget never exceeds the funds actually held;
- awards never exceed their line's remaining budget;
- a line's budget cannot be cut below what has already been awarded from it.

This turns "we must not over-commit restricted money" from a month-end check into a rule that runs on every award.

Two cautions. First, a budget line on a ledger is not the same as a restriction in your books. Whether a gift is restricted, conditional or both is an accounting judgement under the agreement and the applicable standards ([ASU 2018-08](https://storage.fasb.org/ASU_2018-08.pdf) in US GAAP). The ledger should mirror that decision, not make it. Second, budget changes are normal: no-cost extensions, rebudgeting between lines, funder-approved revisions. Federal awards, for example, require prior approval for certain changes under [2 CFR 200.308](https://www.ecfr.gov/current/title-2/section-200.308). Design an approved path for revisions instead of making budgets immutable.

### Milestones, evidence and conditional disbursement

Milestones turn an award into tranches, each released when agreed evidence is accepted. The contract can hold the amounts and refuse to pay more than the award. It cannot tell whether a classroom was built or a training was delivered. That decision comes from reviewers, site visits, auditors or trusted data sources, and the ledger records it. Evidence packages, reviewer quorums, dispute windows and partial releases are covered in depth in our [milestone verification guide](/blogs/blockchain-grant-milestone-verification).

For US federal funds, timing matters as well. The Congressional Research Service [notes](https://www.everycrsreport.com/reports/IF12924.html) that "most federal grants are distributed based on a reimbursement process": recipients spend first and draw funds down through agency payment systems. [2 CFR 200.305](https://www.ecfr.gov/current/title-2/section-200.305) limits advances to "the minimum amounts needed and be timed with actual, immediate cash requirements". An escrow design that pre-funds a whole federal award into a contract can conflict with both, so size tranches to near-term needs or record approved reimbursement requests instead.

## Smart Contract Disbursement: A Program-Level Contract

The milestone guide shows a contract for one grant's milestones. One level up sits the **program contract**: it holds a program's restricted pool and pays awards from it under explicit rules. The design below separates four roles:

| Role | Holder (typically) | Can | Cannot |
|---|---|---|---|
| Admin | The funder's or board's multisig wallet | Grant and revoke roles, unpause, return unbudgeted funds | Approve or execute individual payments (unless also given those roles, which you should avoid) |
| Program | Program officers | Set budget lines, create awards, request payments, cancel requests, close awards | Approve their own requests, or receive awards |
| Approver | Finance or grants committee members | Approve payment requests | Execute payments, or approve a request they made |
| Treasury | Finance operations wallet | Execute fully approved payments | Pay anything unapproved, or above the award |
| Guardian | Security or compliance lead | Pause payments in an incident | Unpause, or move funds |

Payments at or above a set amount need two approvals from different approvers. Every step emits an event, and those events become the audit trail and the feed for dashboards and accounting.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {AccessControl} from "@openzeppelin/contracts/access/AccessControl.sol";
import {Pausable} from "@openzeppelin/contracts/utils/Pausable.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/// Illustrative only: tested, not audited. One contract per funding program,
/// holding a standard ERC-20 (for example a fiat-backed stablecoin).
/// It enforces budget lines, award ceilings and payment approvals. It does
/// not judge evidence: reviewers do that off-chain and the program team
/// records the hash of what was reviewed with each payment request.
contract GrantProgram is AccessControl, Pausable, ReentrancyGuard {
    using SafeERC20 for IERC20;

    bytes32 public constant PROGRAM_ROLE = keccak256("PROGRAM_ROLE"); // budgets, awards, requests
    bytes32 public constant APPROVER_ROLE = keccak256("APPROVER_ROLE"); // finance or board approvers
    bytes32 public constant TREASURY_ROLE = keccak256("TREASURY_ROLE"); // executes approved payments
    bytes32 public constant GUARDIAN_ROLE = keccak256("GUARDIAN_ROLE"); // can pause, cannot unpause

    IERC20 public immutable token;
    bytes32 public immutable termsHash; // hash of the program terms and donor restrictions
    uint256 public immutable largePayment; // at or above this, two approvals are required

    struct Line { uint256 budget; uint256 committed; }
    struct Award { address recipient; bytes32 line; uint256 amount; uint256 paid; uint256 pending; bytes32 agreementHash; bool closed; }
    struct Payment { uint256 awardId; uint256 amount; bytes32 evidenceHash; address requester; uint8 approvals; bool done; }

    mapping(bytes32 => Line) public lines;
    mapping(uint256 => Award) public awards;
    mapping(uint256 => Payment) public payments;
    mapping(uint256 => mapping(address => bool)) public approvedBy;
    uint256 public totalBudgeted;
    uint256 public totalPaid;
    uint256 public nextAwardId;
    uint256 public nextPaymentId;

    event BudgetSet(bytes32 indexed line, uint256 budget);
    event AwardCreated(uint256 indexed awardId, address indexed recipient, bytes32 indexed line, uint256 amount, bytes32 agreementHash);
    event PaymentRequested(uint256 indexed paymentId, uint256 indexed awardId, uint256 amount, bytes32 evidenceHash);
    event PaymentApproved(uint256 indexed paymentId, address indexed approver, uint8 approvals);
    event PaymentCancelled(uint256 indexed paymentId, bytes32 reasonHash);
    event PaymentExecuted(uint256 indexed paymentId, uint256 indexed awardId, address recipient, uint256 amount, bytes32 evidenceHash);
    event AwardClosed(uint256 indexed awardId, uint256 paid, uint256 released, bytes32 reasonHash);
    event FundsReturned(address indexed to, uint256 amount, bytes32 reasonHash);

    error Unfunded();
    error OverBudget();
    error OverAward();
    error BadRecipient();
    error BadState();
    error SelfApproval();
    error NotEnoughApprovals();

    constructor(IERC20 token_, bytes32 termsHash_, uint256 largePayment_, address admin) {
        token = token_;
        termsHash = termsHash_;
        largePayment = largePayment_;
        _grantRole(DEFAULT_ADMIN_ROLE, admin); // the funder's or board's multisig
    }

    // Unpaid budget must always be covered by tokens actually held.
    function _requireCovered() private view {
        if (totalBudgeted - totalPaid > token.balanceOf(address(this))) revert Unfunded();
    }

    function setBudget(bytes32 line, uint256 budget) external onlyRole(PROGRAM_ROLE) {
        Line storage l = lines[line];
        if (budget < l.committed) revert OverBudget();
        totalBudgeted = totalBudgeted - l.budget + budget;
        l.budget = budget;
        _requireCovered();
        emit BudgetSet(line, budget);
    }

    function createAward(address recipient, bytes32 line, uint256 amount, bytes32 agreementHash)
        external onlyRole(PROGRAM_ROLE) whenNotPaused returns (uint256 id)
    {
        // Staff who can create, approve or pay cannot also receive.
        if (recipient == address(0) || hasRole(PROGRAM_ROLE, recipient) || hasRole(APPROVER_ROLE, recipient)
            || hasRole(TREASURY_ROLE, recipient) || hasRole(DEFAULT_ADMIN_ROLE, recipient)) revert BadRecipient();
        Line storage l = lines[line];
        if (amount == 0 || l.committed + amount > l.budget) revert OverBudget();
        l.committed += amount;
        id = nextAwardId++;
        awards[id] = Award(recipient, line, amount, 0, 0, agreementHash, false);
        emit AwardCreated(id, recipient, line, amount, agreementHash);
    }

    function requestPayment(uint256 awardId, uint256 amount, bytes32 evidenceHash)
        external onlyRole(PROGRAM_ROLE) whenNotPaused returns (uint256 id)
    {
        Award storage a = awards[awardId];
        if (a.recipient == address(0) || a.closed) revert BadState();
        if (amount == 0 || a.paid + a.pending + amount > a.amount) revert OverAward();
        a.pending += amount;
        id = nextPaymentId++;
        payments[id] = Payment(awardId, amount, evidenceHash, msg.sender, 0, false);
        emit PaymentRequested(id, awardId, amount, evidenceHash);
    }

    function approvePayment(uint256 id) external onlyRole(APPROVER_ROLE) whenNotPaused {
        Payment storage p = payments[id];
        if (p.requester == address(0) || p.done || approvedBy[id][msg.sender]) revert BadState();
        if (msg.sender == p.requester) revert SelfApproval();
        approvedBy[id][msg.sender] = true;
        p.approvals += 1;
        emit PaymentApproved(id, msg.sender, p.approvals);
    }

    function executePayment(uint256 id) external onlyRole(TREASURY_ROLE) whenNotPaused nonReentrant {
        Payment storage p = payments[id];
        if (p.requester == address(0) || p.done) revert BadState();
        if (p.approvals < (p.amount >= largePayment ? 2 : 1)) revert NotEnoughApprovals();
        Award storage a = awards[p.awardId];
        p.done = true;
        a.pending -= p.amount;
        a.paid += p.amount;
        totalPaid += p.amount;
        token.safeTransfer(a.recipient, p.amount);
        emit PaymentExecuted(id, p.awardId, a.recipient, p.amount, p.evidenceHash);
    }

    function cancelPayment(uint256 id, bytes32 reasonHash) external onlyRole(PROGRAM_ROLE) {
        Payment storage p = payments[id];
        if (p.requester == address(0) || p.done) revert BadState();
        p.done = true;
        awards[p.awardId].pending -= p.amount;
        emit PaymentCancelled(id, reasonHash);
    }

    // Closeout: the unpaid part of the award goes back to its budget line.
    function closeAward(uint256 awardId, bytes32 reasonHash) external onlyRole(PROGRAM_ROLE) {
        Award storage a = awards[awardId];
        if (a.recipient == address(0) || a.closed || a.pending != 0) revert BadState();
        a.closed = true;
        uint256 released = a.amount - a.paid;
        lines[a.line].committed -= released;
        emit AwardClosed(awardId, a.paid, released, reasonHash);
    }

    // Only funds no longer budgeted can leave, and only on the admin's decision
    // (for example a return to the donor under the grant agreement).
    function returnFunds(address to, uint256 amount, bytes32 reasonHash) external onlyRole(DEFAULT_ADMIN_ROLE) nonReentrant {
        if (token.balanceOf(address(this)) < amount + (totalBudgeted - totalPaid)) revert Unfunded();
        token.safeTransfer(to, amount);
        emit FundsReturned(to, amount, reasonHash);
    }

    function pause() external onlyRole(GUARDIAN_ROLE) { _pause(); }
    function unpause() external onlyRole(DEFAULT_ADMIN_ROLE) { _unpause(); }
}
```

We tested it with ten Hardhat tests on OpenZeppelin Contracts 5.6.1 and Solidity 0.8.28, and all passed. They cover:

- budgets the program cannot pay for;
- awards above their budget line;
- awards to staff who hold a role;
- the one-approval and two-approval paths;
- self-approval and double approval;
- pending requests counting against the award;
- role restrictions;
- pause and unpause;
- closing an award and reusing the freed budget;
- returning only unbudgeted funds.

What the sketch leaves out, deliberately:

- **No upgradeability.** A program contract that holds funds for a year or two can be deployed fresh for each program. If you need upgrades, put them behind a timelocked multisig and tell funders in advance.
- **No fee-on-transfer or rebasing tokens.** It assumes a standard ERC-20 such as a fiat-backed stablecoin. Check whether your token issuer can freeze addresses, because that affects both recovery and risk.
- **No milestone logic.** Pair it with a milestone or evidence contract, or keep milestone review entirely off-chain and record the evidence hash with each request.
- **Role hygiene is still yours.** The contract stops staff with roles from becoming recipients. It cannot stop someone being given a role *after* receiving an award, and it cannot detect related parties. Both belong in your access-review process.

Have any contract that will hold real funds independently audited before deployment.

### Multisig, pause and administration

The admin role is the most powerful key in the system. Hold it in a multisig wallet such as [Safe](https://docs.safe.global/), where a transaction needs a threshold of owners (for example 3 of 5) to sign, rather than in one person's wallet. Write down:

- who the signers are and how they are replaced;
- what the guardian may pause and when;
- who can unpause, and how quickly;
- how a lost or compromised key is rotated.

OpenZeppelin's [AccessControl](https://docs.openzeppelin.com/contracts/5.x/access-control) and [Pausable](https://docs.openzeppelin.com/contracts/5.x/api/utils#Pausable) modules used above are widely reviewed building blocks. Using them does not make your own logic safe.

## Paying Recipients: Stablecoins, Banks or Both

The contract above pays in a token. That suits some programs and not others:

| Payment rail | How it works | Fits when | Trade-offs |
|---|---|---|---|
| Stablecoin to the recipient's wallet | The contract transfers the token directly | Recipients can hold and convert digital dollars; cross-border speed matters | Recipients need wallets and off-ramps; issuer freeze powers; local legal status varies by country |
| Bank payment, recorded on-chain | The contract records an approved payment instruction; finance pays by bank and records the bank reference | Recipients expect bank transfers; funds must stay in regulated accounts | The ledger shows authorisation and a reference, not settlement; reconciliation matters more |
| Payment partner | A licensed partner converts and pays locally | Recipients in many countries without crypto access | Partner due diligence and fees; another party in the trust chain |

Many programs start with the second option: the ledger carries approvals and payment records, while money moves through existing bank accounts. The approval logic is the same; the treasury step records a payment reference instead of transferring a token.

## What Goes On-Chain and What Stays Off-Chain

| Information | Where | Why |
|---|---|---|
| Applications, proposals, attachments | Grants portal and document store | Personal and commercially sensitive; needs editing and deletion |
| Due diligence and sanctions results | Grants system | Personal data; the ledger at most holds a pass/fail reference |
| Reviewer scores and comments | Review workspace | Confidential deliberation |
| Program terms and grant agreements | Document store, **hash on-chain** | The hash proves the document has not changed |
| Budget lines, awards, approvals, payments | **On-chain** | These are the commitments funders want to verify |
| Milestone evidence | Document store, **hash on-chain** | Evidence can contain personal data and images |
| Beneficiary lists and individual payments to people | Off-chain only | Personal data; a public address paid repeatedly can identify a person |
| Accounting entries | Accounting system | Your books of record; the ledger feeds them |

The World Food Programme's [Building Blocks](https://innovation.wfp.org/project/building-blocks), a blockchain network run jointly by participating humanitarian organisations to coordinate assistance, follows the same split: WFP states that "no sensitive information, such as names, dates of birth, or biometrics, are stored anywhere on Building Blocks", and it uses anonymous identifiers instead.

Publishing personal data on a public blockchain is generally a bad idea. In the EU, the European Data Protection Board's [blockchain guidelines](https://www.edpb.europa.eu/system/files/2026-07/edpb_guidelines_202502_blockchain_v2_en.pdf) advise against recording personal data on a blockchain in clear, encrypted or hashed form. On public chains, also consider what amounts and addresses reveal. A small grantee paid to a reused address can be identified, and its later transactions followed. A permissioned ledger, or one address per award, reduces this.

## Reporting, Donor Visibility and Reconciliation

On-chain events are a good **feed**, not a finished report. An indexer reads the events and builds three things:

- **Funder dashboards** showing budgets, awards, payments and remaining balances per program. Each funder can see its own programs, and anyone with a block explorer can check a payment's transaction hash.
- **Donor-facing updates** that show how restricted gifts were allocated and paid, without naming individual beneficiaries. Our [donor engagement service](/services/blockchain-nonprofit-donor-engagement#impact-updates-donors-can-check) covers donor-facing impact updates and receipts.
- **Accounting entries** in your general ledger, mapped from events.

A typical mapping, to be confirmed by your accountants:

| Event | Accounting meaning (US GAAP terms, for a grantmaker) |
|---|---|
| Funds received for the program | Contribution revenue, with donor restrictions if the donor restricted it |
| `AwardCreated` | An unconditional award may be a grant expense and payable now; a conditional award (barrier plus right of release) is not recognised until the condition is met, per ASU 2018-08 |
| Milestone accepted (in the milestone record) | The condition is met: grant expense and payable |
| `PaymentExecuted` | Payable settled, cash or stablecoin reduced; restriction released if the purpose is met |
| `AwardClosed` with a released amount | Any recorded payable reversed or adjusted; the budget is available again |
| `FundsReturned` | Refund to the donor or transfer, as the agreement requires |

For US federal awards, [2 CFR 200.302](https://www.ecfr.gov/current/title-2/section-200.302) already requires records that "sufficiently identify the amount, source, and expenditure of Federal funds" and a "comparison of expenditures with budget amounts for each Federal award". A program contract's events can supply part of that record, but the obligation sits with your financial management system.

Reconcile on a schedule:

- **Contract totals against the books:** paid, committed and held amounts.
- **Wallet balances against the treasury report.**
- **Bank references against recorded payment instructions**, if you pay by bank.

Differences go to an exceptions list with an owner, the same way a bank reconciliation does. Shared costs split across several grants need their own documented method; see [grant cost allocation](/blogs/nonprofit-grant-cost-allocation).

## Exceptions, Disputes and Corrections

Real programs generate exceptions, and a design that ignores them pushes people into workarounds:

- **Wrong amount or duplicate request.** Cancel the pending request with a reason hash and raise a correct one. Executed payments are never edited, only offset by new recorded entries.
- **Recipient's wallet lost or compromised.** Pause the award's payments. Verify the change of address through the same due-diligence channel used at onboarding, never by email alone, and record the decision. The sketch above fixes the recipient address per award; production systems need an approved change-of-address path.
- **Overpayment or misuse.** On-chain payments cannot be pulled back. Recovery is a matter for the agreement and the law; for federal awards, see [2 CFR 200.346](https://www.ecfr.gov/current/title-2/section-200.346) on collecting amounts due. Record the repayment when it arrives.
- **Disputed milestone decisions.** Handle these through a dispute window and an independent resolver, as described in the [milestone verification guide](/blogs/blockchain-grant-milestone-verification).
- **Emergency payments.** Disaster grants may need faster release than the normal quorum allows. Define a separate, capped emergency line with its own approvers instead of bypassing controls.

## A Hypothetical Grant Program, Step by Step

*Hypothetical example. "Larkspur Education Fund" and its grantees are fictional; amounts, thresholds and rules are illustrative assumptions.*

Larkspur raises $240,000 from donors, restricted to school-meal programs. It pays grantees in a dollar stablecoin because its partner schools already receive payments through a licensed local payment partner that converts on arrival.

1. **Create the program.** Larkspur deploys a program contract with the hash of the program terms. The admin role sits with its board's 3-of-5 multisig, and the two-approval threshold is $25,000. Finance deposits $240,000. The program team sets two budget lines: meals ($200,000) and kitchen equipment ($40,000).
2. **Applicants apply.** Twelve schools submit proposals in the grant portal. Larkspur checks their registration, bank and wallet control, conflicts of interest and sanctions screening off-chain.
3. **Review and approval.** Three reviewers score each proposal. The grants committee approves four schools at $50,000 each from the meals line, and the minutes are hashed.
4. **Record the awards.** The program officer creates four awards, each with the school's address and the hash of its signed agreement. A fifth award is refused by the contract because the meals line has only $0 left to commit.
5. **Define milestones.** Each agreement has three milestones: $20,000 at launch, $20,000 at mid-year and $10,000 on the final report.
6. **Submit evidence.** A school uploads its launch report, menus and supplier invoices to the portal. The evidence is hashed.
7. **Review the evidence.** Two reviewers accept it in the review workspace. A second school's evidence is rejected, with reasons, and resubmitted a week later.
8. **Release the tranche.** The program officer requests $20,000 with the evidence hash. One approver signs (it is under $25,000) and the treasury executes the payment. The school's payment partner converts it on arrival.
9. **Audit and report.** The indexer feeds Larkspur's accounting system and a donor dashboard showing totals per school and per milestone. The external auditor samples transaction hashes against approvals, evidence files and bank statements.
10. **Handle unused funds.** One school closes its kitchen mid-year after two milestones. Larkspur closes that award, which releases $10,000 back to the meals line. The donor agreement allows reallocation to another approved school, so the committee approves a new award from the freed budget. Had the agreement required a refund, the program team would reduce the line's budget and the board multisig would return the funds to the donor.

**What the ledger proved, and what it did not.** It proved that awards stayed within the restricted budget and that every payment had the required approvals and referenced reviewed evidence. It also gave the auditor a fixed record to sample. It did not prove that meals were served. The reports, invoices and site visits did that, and the auditor still had to check them.

## Security, Governance and Compliance Risks

| Risk | What it looks like | Controls |
|---|---|---|
| Unauthorised allocation | An award created without committee approval | Award creation tied to recorded approval; regular reconciliation of awards against minutes |
| Compromised admin or officer key | Attacker grants themselves roles or redirects payments | Multisig admin, hardware keys, the guardian's pause, role review, alerts on role changes |
| Fraudulent applicant | A shell organisation passes review | Due diligence, beneficial-owner checks, site visits; the ledger cannot detect this |
| Wrong milestone decision | Evidence accepted that should not have been | Two-reviewer rule, sampling, dispute windows, independent audit |
| Smart contract bug | Funds locked or paid incorrectly | Small, tested contracts; audit; per-program deployment; payment caps |
| Restricted-fund misuse | Money used outside its purpose after payment | Agreement terms, grantee reporting, audit. The ledger sees only the transfer to the grantee |
| Privacy exposure | Recipients identifiable from public payments | Off-chain personal data, address hygiene, permissioned ledgers where needed |
| Reconciliation gaps | Books and ledger disagree | Scheduled reconciliation with exception owners |
| Sanctions breach | A payment to a listed person or address | Screening at onboarding and before each payment, including wallet addresses |
| Weak governance | Nobody can decide disputes or unpause | Written governance: signers, quorum, dispute resolver, escalation |

Rules differ by jurisdiction and funder, and the controls depend on them:

- **US:** federal awards follow 2 CFR 200 and private foundations have excise-tax rules.
- **UK:** the Charity Commission's [reserves guidance](https://www.gov.uk/government/publications/charities-and-reserves-cc19/charities-and-reserves) states that "restricted funds can only be used for particular purposes of a charity", and charities report restricted and unrestricted funds under the Charities SORP.
- **EU:** GDPR governs personal data.
- **Everywhere:** FATF Recommendation 8, revised in November 2023, asks countries to "apply focused and proportionate measures, in line with the risk-based approach" to non-profit organisations ([as summarised by South Africa's revenue service](https://www.sars.gov.za/businesses-and-employers/tax-exempt-institutions/fatf-recommendations-on-npo-sector/)).

Map your own obligations with counsel and auditors before choosing what the system enforces. Political campaigns raise a separate set of contribution rules, covered on our [campaign finance page](/services/blockchain-political-campaign-finance).

## When a Ledger Is Worth It

| Situation | Conventional grants system | Add a ledger |
|---|---|---|
| One foundation, domestic grants, bank payments | Usually enough | Rarely worth the cost |
| Several funders pooling restricted money | Works with shared reports | Useful: shared, verifiable commitments and payments |
| Intermediaries and sub-grantees across organisations | Reconciliation-heavy | Useful: each party signs its own entries |
| Cross-border payouts where banking is slow or costly | Payment partners | Useful if recipients can use stablecoins legally and practically |
| Donors who want to verify allocation themselves | Published reports | Useful: public transaction references |
| Programs paying individuals directly | Case management system | Only with strong privacy design; avoid public addresses per person |

Be realistic about maturity. A US Treasury and National Science Foundation prototype of blockchain grant tracking "was not used to facilitate any 'real' grant payments", and the team [reported](https://fiscal.treasury.gov/financial-management-solutions/financial-innovation-transformation-fit/blog/another-link-in-the-chain) "legal, technical, and governance challenges". Most programs today are pilots or single-network deployments, so plan for integration with existing grants and finance systems from the start.

The campaign finance case is similar in one way: a ledger can make the money trail verifiable, but the legal questions are about contributors and limits, not technology.

## Recommendations

- Map every stage of your process and mark it as a rule, a recorded decision or an off-chain task before you write any code.
- Put budgets, award ceilings, approval thresholds and payment records on-chain. Keep applications, evidence, scores and personal data off-chain, with hashes where integrity matters.
- Hold the admin role in a multisig, separate requesters from approvers, and keep the pause power narrow.
- Choose the payment rail from your recipients' reality, not from the technology.
- Map events to your chart of accounts with your accountants, and reconcile on a schedule.
- Write the closeout rule for unused funds into every agreement, and make the system follow it.
- Start with one program, audit the contract, and compare the reporting effort against your current process before scaling.

## Frequently Asked Questions

### What is the grant management process?

It is the full cycle of running a grant program:

- design the program and budget;
- register and vet applicants;
- review and approve applications;
- issue awards and agreements;
- monitor milestones;
- release payments;
- report to funders;
- close each grant, including what happens to unused funds.

### How can blockchain improve grant management?

It can enforce budget and approval rules in code and give funders and auditors a shared, tamper-evident record of awards and payments. It is most useful when several organisations need to rely on the same record. It does not replace due diligence, evidence review or accounting.

### Can smart contracts release grant funds automatically?

They can release funds automatically once defined conditions are recorded, such as the required approvals. They cannot verify on their own that real-world work was done. That evidence comes from people, documents or trusted data sources, and the contract acts on the recorded decision.

### How are restricted grant funds tracked on a blockchain?

Each restriction becomes a budget line in the program contract. Awards are drawn from a line and cannot exceed it, and the contract refuses to commit more than the funds it holds. Your accounting system still classifies the funds and records releases from restriction.

### Does a public blockchain make grant spending transparent?

It makes payments to addresses visible. It does not show what a grantee spent the money on afterwards, or whether the project succeeded. That still depends on reports, receipts, site visits and audits.

### Should grant recipients' information be stored on-chain?

No. Applicant details, due-diligence results, evidence files and beneficiary data belong in your grants and document systems. The ledger should hold amounts, roles, decisions and document hashes.

### What happens to unused grant funds?

Whatever the grant agreement says. Typically the funds are reallocated within the same restriction with donor approval, returned to the donor, or for federal awards handled under the closeout rules. In the design above, closing an award releases its unpaid balance to the budget line, and only unbudgeted funds can be returned.

### Do grant recipients need crypto wallets?

Only if they are paid in tokens. Many programs record approvals and payments on a ledger but pay through banks or licensed payment partners, so recipients never handle crypto.

## Sources

- eCFR, [2 CFR 200.302](https://www.ecfr.gov/current/title-2/section-200.302), [200.305](https://www.ecfr.gov/current/title-2/section-200.305), [200.308](https://www.ecfr.gov/current/title-2/section-200.308), [200.344](https://www.ecfr.gov/current/title-2/section-200.344) and [200.346](https://www.ecfr.gov/current/title-2/section-200.346); [26 CFR 53.4945-5](https://www.ecfr.gov/current/title-26/section-53.4945-5).
- FASB, [ASU 2018-08](https://storage.fasb.org/ASU_2018-08.pdf), contributions received and made.
- Congressional Research Service, [Understanding Federal Agency Grant Disbursement, Payment Processes, and "Freezes"](https://www.everycrsreport.com/reports/IF12924.html) (IF12924); US Treasury Fiscal Service, [Another Link in the Chain](https://fiscal.treasury.gov/financial-management-solutions/financial-innovation-transformation-fit/blog/another-link-in-the-chain).
- World Food Programme, [Building Blocks](https://innovation.wfp.org/project/building-blocks).
- Charity Commission for England and Wales, [Charities and reserves (CC19)](https://www.gov.uk/government/publications/charities-and-reserves-cc19/charities-and-reserves); SARS, [FATF recommendations on the NPO sector](https://www.sars.gov.za/businesses-and-employers/tax-exempt-institutions/fatf-recommendations-on-npo-sector/).
- EDPB, [Guidelines 02/2025 on blockchain, version 2.0](https://www.edpb.europa.eu/system/files/2026-07/edpb_guidelines_202502_blockchain_v2_en.pdf).
- OpenZeppelin Contracts 5.x, [Access Control](https://docs.openzeppelin.com/contracts/5.x/access-control) and [Utilities](https://docs.openzeppelin.com/contracts/5.x/api/utils); [Safe documentation](https://docs.safe.global/).

## Related Guides and Services

- [Blockchain grant management](/services/blockchain-nonprofit-grant-management): tranche releases, restricted-fund registers and funder reporting
- [Blockchain nonprofit donor engagement](/services/blockchain-nonprofit-donor-engagement): crypto donations, receipts and donor impact updates
- [Blockchain campaign finance](/services/blockchain-political-campaign-finance): contribution limits, contributor records and reporting
- [Grant milestone verification](/blogs/blockchain-grant-milestone-verification): evidence, reviewer quorums and disputes
- [Allocating shared costs across grants](/blogs/nonprofit-grant-cost-allocation): cost bases, duplicate checks and reconciliation

## Plan Your Grant Program

If you are deciding whether a ledger belongs in your grant process, or need a program contract, indexer and accounting integration designed and built, we can work through it with you. We build the software; eligibility, restriction and accounting decisions stay with you, your auditors and your advisers.

**[Book a Free Strategy Call](/contact)**
