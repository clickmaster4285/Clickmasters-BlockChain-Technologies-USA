# Tokenized Fund Distribution Waterfalls: Carry, Catch-Up, Clawback and Record Dates

A private equity fund sells its third portfolio company. Cash arrives, the fund administrator runs the distribution waterfall, and the limited partners get paid. When the fund's LP interests are tokenized, a new question appears at every step: which part of that process belongs in code, which part stays with the administrator, and who gets paid when a token changed hands the day before the distribution?

Articles on tokenized funds say smart contracts "automate distributions". Articles on waterfalls explain the tiers and stop there. This guide covers what happens when the two meet: a worked whole-fund vs deal-by-deal example, where the calculation should run, record dates, a tested payment contract, clawback reserves, rounding and testing.

It is written for fund CFOs, fund administrators, general counsel and the engineering teams building tokenized fund platforms. All figures in the example are fictional and computed by the code in this article. Nothing here is legal, tax or investment advice: the limited partnership agreement (LPA) and your counsel decide what the waterfall is.

## What a Distribution Waterfall Decides

A distribution waterfall is the order in which a fund pays out cash between its investors (the LPs) and its manager (the general partner, or GP). Each tier must be satisfied before cash flows to the next. A typical private equity waterfall has four:

| Tier | Who is paid | Typical terms |
|---|---|---|
| 1. Return of capital | LPs | 100% of what they contributed, usually including fees and expenses |
| 2. Preferred return | LPs | A hurdle on contributed capital, often between 7% and 9% IRR |
| 3. GP catch-up | GP, mostly or entirely | Until the GP holds its agreed share of all profit paid so far |
| 4. Carried interest split | Both | The agreed split, commonly 80% to LPs and 20% to the GP |

The ranges come from practice, not law. CMS notes that many alternatives funds use "a base hurdle rate of between 7% to 9% IRR", and that "100% rates of catch up are not uncommon in certain private equity and venture capital funds", while real estate funds more often use a 50/50 catch-up ([CMS, Funds and Waterfall Structures](https://cms.law/en/int/publication/cms-funds-group-back-to-basics-briefings/funds-and-waterfall-structures)).

The details that change the numbers are in the LPA: how the preferred return compounds, whether fees count as contributed capital, whether distributions can be recycled, whether the GP takes tax distributions, and what happens if the fund later underperforms. An implementation is only as correct as its reading of those clauses.

## Whole-Fund vs Deal-by-Deal: Same Exits, Different Carry

The biggest structural choice is when carry is tested.

- **Whole-fund (European).** The waterfall "is applied cumulatively in respect of contributions to, and distributions from, all investments" (CMS). LPs get all their contributed capital and the preferred return back across the whole fund before the GP receives carry.
- **Deal-by-deal (American).** The waterfall "is applied separately in respect of each investment" (CMS). The GP can receive carry on the first profitable exit, even if a later investment loses money. Investors in these funds "will often expect greater protection in the form of escrow, clawback or guarantees".

The labels describe structure, not geography. Hybrids exist, such as deal-by-deal carry that converts to whole-fund once capital and preferred return are recovered.

### A worked example

A fictional fund has $100 million paid in at the start. It buys three companies for $30 million each and spends $10 million on fees and expenses. Terms: 8% preferred return compounded annually, 100% GP catch-up, 80/20 split.

- Year 2: Company A sells for $80 million.
- Year 4: Company B sells for $15 million (a loss).
- Year 5: Company C sells for $90 million.

Total proceeds are $185 million, so the fund's profit is $85 million.

**Whole-fund waterfall.** The first two exits only return capital. By year 5, the preferred return accrued on the unreturned balance is $24,955,847.68.

| Exit | Proceeds | Return of capital | Preferred return | GP catch-up | LP 80% | GP 20% |
|---|---|---|---|---|---|---|
| A, year 2 | $80,000,000.00 | $80,000,000.00 | — | — | — | — |
| B, year 4 | $15,000,000.00 | $15,000,000.00 | — | — | — | — |
| C, year 5 | $90,000,000.00 | $5,000,000.00 | $24,955,847.68 | $6,238,961.92 | $43,044,152.32 | $10,761,038.08 |

Total GP carry: **$17,000,000.00**, exactly 20% of the $85 million profit. LPs receive $168 million.

**Deal-by-deal waterfall.** Here each deal returns its own cost plus a one-third share of fees, then pays its own preferred return, catch-up and split.

| Exit | Proceeds | GP carry on this deal | GP carry to date |
|---|---|---|---|
| A, year 2 | $80,000,000.00 | $9,333,333.33 | $9,333,333.33 |
| B, year 4 | $15,000,000.00 | $0.00 (LPs lose $18,333,333.33 of capital on B) | $9,333,333.33 |
| C, year 5 | $90,000,000.00 | $11,333,333.33 | $20,666,666.66 |

The GP receives **$20,666,666.66**, which is 24.31% of the fund's profit. Deal B's loss never reduced the carry already paid on Deal A. A clawback at the end of the fund would require the GP to return **$3,666,666.66**, the excess over the whole-fund result.

This is the "pure" form, chosen to make the gap visible. ILPA's guidance for models other than whole of fund is that distributions "should be based on return of all realized cost for a given investment with continuous makeup of partial unrealized impairments and write-offs, and return of all fees and expenses to date" ([ILPA Principles 3.0](https://ilpa.org/wp-content/uploads/2019/06/ILPA-Principles-3.0_2019.pdf)). A deal-by-deal LPA written that way pays less carry early and owes less clawback later.

| | Whole-fund (European) | Deal-by-deal (American) |
|---|---|---|
| When carry starts | After all contributed capital and preferred return are returned | After each profitable exit clears its own hurdle |
| Who it favours | LPs | GP |
| Clawback risk | Low, but not zero (interim distributions can still overpay) | Higher; usually paired with escrow, clawback or guarantees |
| State the calculation needs | Fund-level ledger of contributions, distributions and accrued pref | Per-deal ledgers plus fund-level totals for the clawback test |
| Build implication | One ledger, simpler tests | Per-deal cost and fee allocation, a clawback calculation and a reserve |

## Where the Waterfall Runs in a Tokenized Fund

Most tokenized private funds do not tokenize the main fund. They tokenize a feeder: a separate vehicle that invests in the main fund as a single LP, and whose interests are issued as tokens. KKR and Hamilton Lane both used tokenized feeders with Securitize in 2022, and our [private equity and venture capital fund tokenization](/services/blockchain-private-equity-venture-capital) page explains why the structure is common.

The feeder changes where the waterfall runs:

1. **The main fund runs the waterfall.** The administrator calculates it under the main fund's LPA, as it would without tokens. The feeder is one LP among many and receives its share of the LP tiers.
2. **The feeder applies its own costs.** Feeder expenses, and any feeder-level fee, are deducted under the feeder's documents.
3. **The token contract splits the net amount pro rata.** Because every feeder token carries the same rights, the on-chain step is a pro-rata split across record-date balances, not a waterfall.

In the example, if the feeder holds 10% of the LP interests, its share of Company C's LP tiers is $7.3 million. After $25,000 of feeder costs, $7,275,000.00 is split across the token holders on the record date.

Skadden recommends that the commitment be "fully contributed before the issuance of tokens" ([Skadden, Tokenization Is Coming to a Fund Near You](https://www.skadden.com/insights/publications/2026/2026-insights/sector-spotlights/tokenization-is-coming-to-a-fund-near-you)). Otherwise a buyer could inherit a capital call, and contributions would differ by holder.

**Tokenizing direct LP interests is harder.** LPs with side letters (different fees, carry or excuse rights) are not economically identical, so one fungible token cannot represent them all. You either issue a class per set of terms, or run the waterfall per LP in code, which makes your codebase a second source of truth that must match the administrator to the cent. Senior and junior debt classes are a different problem, covered on our [multi-tranche tokenization](/services/asset-tokenization-multi-tranche-architecture) page.

| Step | Where it runs | Why |
|---|---|---|
| Waterfall calculation | Administrator's system (with an independent shadow calculation) | The LPA is the source of truth; the administrator is accountable for it |
| Approval of the distribution | GP and administrator, two people | A wrong file paid on-chain is hard to reverse |
| Record-date snapshot | Token contract or the transfer agent's register | Must match the official register of holders |
| Allocation file per holder | Off-chain, hashed and published | Reproducible, reviewable, cheap to verify on-chain |
| Payment | On-chain claim contract, in cash or stablecoin where documents allow | Each holder is paid once, never more than the funded total |
| Clawback reserve | Escrow or holdback account, tracked off-chain and optionally on-chain | Has to exist before the carry is paid, not after |

## Record Dates, Cutoffs and Transfers Between Them

A traditional fund moves capital accounts on a clean date, often a quarter end, with GP consent. Tokens can change hands at any time, and settlement can be final within minutes. Skadden warns that unclear transfer conditions "could lead to disputes about who should be entitled to the distributions upon an 11th-hour token transfer" before the cutoff.

Write the rule down before the first distribution, and make the contract follow it:

- **The record date decides who is paid.** The holder at the record-date snapshot receives the distribution, even if they sell before the payment date. The allocation file names that holder, not the current one.
- **Transfers near the record date are frozen or clearly assigned.** Either pause transfers for a short window around the record date, or state in the transfer documents that the distribution stays with the seller.
- **The capital account moves with the interest.** The buyer takes over the seller's capital account for future allocations, so the administrator's register and the token register must reconcile on every transfer.
- **The official register wins.** If the token ledger and the transfer agent or administrator disagree, the documents should say which one is authoritative and how a break is corrected.

## Paying Holders: An Approve-Then-Claim Contract

The payment contract should not calculate the waterfall. It should check that every payment matches an approved allocation file, and that the total paid never exceeds the cash deposited. The design below does that in three steps:

1. The administrator proposes a round: a Merkle root of (round, holder, amount) leaves, the hash of the signed distribution notice and allocation file, the record date and the total.
2. A second person approves the round and deposits the exact total in the same transaction. The proposer cannot approve its own round.
3. Each record-date holder claims once with a Merkle proof. Anyone can submit a claim, but the funds always go to the holder named in the leaf.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {AccessControl} from "@openzeppelin/contracts/access/AccessControl.sol";
import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {MerkleProof} from "@openzeppelin/contracts/utils/cryptography/MerkleProof.sol";

/// Pays an approved distribution to the holders on the record date.
/// The waterfall is calculated off-chain by the fund administrator; this
/// contract only checks that each claim matches the approved file and that
/// the round never pays out more than was deposited. Illustrative, not audited.
contract DistributionClaims is AccessControl {
    using SafeERC20 for IERC20;

    bytes32 public constant ADMINISTRATOR_ROLE = keccak256("ADMINISTRATOR_ROLE");
    bytes32 public constant APPROVER_ROLE = keccak256("APPROVER_ROLE");

    struct Round {
        bytes32 merkleRoot; // leaves: (round, holder, amount)
        bytes32 reportHash; // hash of the signed distribution notice and allocation file
        uint64 recordDate; // holders as of this time are paid
        uint128 total; // sum of all leaves, deposited when the round opens
        uint128 claimed;
        address proposer;
        bool open;
    }

    IERC20 public immutable payToken;
    uint256 public roundCount;
    mapping(uint256 => Round) public rounds;
    mapping(uint256 => mapping(address => bool)) public hasClaimed;

    event RoundProposed(uint256 indexed id, bytes32 merkleRoot, bytes32 reportHash, uint64 recordDate, uint128 total);
    event RoundOpened(uint256 indexed id, address approver);
    event Claimed(uint256 indexed id, address indexed holder, uint256 amount);

    error SameApprover();
    error NotProposed();
    error AlreadyOpen();
    error RoundClosed();
    error AlreadyClaimed();
    error BadProof();
    error OverPaid();

    constructor(IERC20 token, address admin) {
        payToken = token;
        _grantRole(DEFAULT_ADMIN_ROLE, admin);
    }

    /// Step 1: the administrator posts the approved allocation.
    function propose(bytes32 merkleRoot, bytes32 reportHash, uint64 recordDate, uint128 total)
        external
        onlyRole(ADMINISTRATOR_ROLE)
        returns (uint256 id)
    {
        id = ++roundCount;
        rounds[id] = Round(merkleRoot, reportHash, recordDate, total, 0, msg.sender, false);
        emit RoundProposed(id, merkleRoot, reportHash, recordDate, total);
    }

    /// Step 2: a second person (for example the GP's CFO) checks the report hash
    /// against the signed notice and funds the round in the same transaction.
    function approveAndFund(uint256 id) external onlyRole(APPROVER_ROLE) {
        Round storage r = rounds[id];
        if (r.proposer == address(0)) revert NotProposed();
        if (r.open) revert AlreadyOpen();
        if (r.proposer == msg.sender) revert SameApprover();
        r.open = true;
        payToken.safeTransferFrom(msg.sender, address(this), r.total);
        emit RoundOpened(id, msg.sender);
    }

    /// Step 3: each record-date holder claims once. Anyone may submit the claim;
    /// funds always go to the holder named in the leaf.
    function claim(uint256 id, address holder, uint256 amount, bytes32[] calldata proof) external {
        Round storage r = rounds[id];
        if (!r.open) revert RoundClosed();
        if (hasClaimed[id][holder]) revert AlreadyClaimed();
        bytes32 leaf = keccak256(bytes.concat(keccak256(abi.encode(id, holder, amount))));
        if (!MerkleProof.verifyCalldata(proof, r.merkleRoot, leaf)) revert BadProof();
        if (r.claimed + amount > r.total) revert OverPaid();
        hasClaimed[id][holder] = true;
        r.claimed += uint128(amount);
        payToken.safeTransfer(holder, amount);
        emit Claimed(id, holder, amount);
    }
}
```

We compiled this contract with Solidity 0.8 and OpenZeppelin Contracts 5 and ran 13 checks on a local test chain. Claims before funding, self-approval, double funding, inflated amounts, other holders' proofs, replays from earlier rounds and double claims are all refused. A relayed claim pays the named holder, not the sender. Leaves that add up to more than the deposit cannot overdraw the round. The leaf format matches OpenZeppelin's standard Merkle tree library, so the allocation file can be built with existing tools.

The contract deliberately does not decide amounts, re-check investor eligibility at claim time, handle unclaimed funds, screen sanctions or withhold tax; your platform and documents cover those. Wrong files have to be caught before approval, which is why the two-person rule and the published report hash matter. The keys behind the administrator and approver roles need the same care as any privileged contract role; our guide to [admin keys, multisig and governance](/blogs/smart-contract-admin-keys-multisig-governance) covers that.

## Clawback and Reserves When Carry Is Paid Early

Tokenization does not make a clawback easier to collect. The carry was paid to the GP, often years earlier, and may already be spent or taxed. ILPA's view is that clawback situations "should be avoided whenever possible", and that "the best approach to minimize clawback liabilities is an 'all capital back' waterfall structure" (ILPA Principles 3.0). Where a clawback is possible, ILPA recommends that:

- actual and potential clawback liabilities "should be determined and clearly disclosed to the LPs as of the end of every reporting period";
- clawback is calculated gross of taxes paid, and paid back no later than two years after the liability is recognized;
- carried interest is calculated "on an after-tax basis, i.e., foreign or other taxes imposed on the fund should not be treated as distributions to the partners".

For a build, that means three things:

1. **Calculate the clawback at every distribution.** Run the whole-fund calculation alongside the deal-by-deal one and report the difference as the potential clawback.
2. **Reserve before paying carry.** If the LPA provides for escrow or a holdback, route the GP's share into escrow at distribution time; an on-chain escrow can release it through the same approval process.
3. **Keep guarantees off-chain.** A contract can record that a clawback guarantee exists; it cannot enforce it.

The SEC's 2023 private fund adviser rules, which would have required registered advisers to send standardized quarterly statements, were vacated by the Fifth Circuit on 5 June 2024 ([Morgan Lewis](https://www.morganlewis.com/pubs/2024/06/fifth-circuit-vacates-sec-private-fund-adviser-rules-in-full)). What LPs see about the waterfall therefore depends largely on the LPA and on templates such as ILPA's. A tokenized fund can choose to publish more, such as the hash of every allocation file and the running clawback figure.

## Rounding, Units and the Allocation File

Waterfalls are calculated in currency to the cent, and stablecoins usually have 6 decimals. Small rounding choices compound across tiers, distributions and holders. We found this ourselves while building the example: a version that rounded each tier separately left the GP 2 cents short of exactly 20% under an 80% catch-up. The fix was to calculate the GP's cumulative entitlement and subtract what it had already received, so rounding never drifts across distributions:

```typescript
// Tier 4, computed on cumulative profit so separately rounded
// distributions never drift. GP share rounds down; LPs get the cent.
const profit = ledger.lpProfit + ledger.gpCarry + left;
let gpResidual = (profit * terms.carryBps) / 10_000n - ledger.gpCarry;
if (gpResidual < 0n) gpResidual = 0n;
if (gpResidual > left) gpResidual = left;
```

Three rules keep the allocation file reproducible:

- **Integers only.** Store amounts as integer cents or token base units (bigint, uint256), never floating point.
- **One documented rounding rule.** For a pro-rata split, use the largest-remainder method: round everyone down, then give the leftover units one at a time to the largest remainders, with ties broken by a fixed order. Every unit is paid, and no holder receives more than one unit above their exact share.
- **Hash what you pay.** Publish the hash of the allocation file with the round, so anyone with the file can confirm it is the one that was approved.

## Testing a Waterfall Before the First Distribution

Test the calculation, the payment and the reconciliation together. The reference engine behind this article passes 11 tests (including a missed hurdle, a catch-up that runs out and rounding), and the payment contract passes 13. The core checks:

| Test | Pass condition |
|---|---|
| Conservation | Every distribution is fully allocated: the tiers add up to the cash, to the cent |
| No early carry | Nothing reaches the GP until capital and the preferred return are paid |
| Catch-up completes exactly | After a full catch-up, the GP holds exactly its share of profit, at 100% and at partial catch-up rates |
| Clawback | Whole-fund and deal-by-deal results differ by the expected amount on a known scenario |
| Allocation | Every unit is paid, each holder is within one unit of pro rata, and the result does not depend on input order |
| Record date | A transfer after the snapshot does not change who is paid |
| Payment | No double claims, no overpayment, no replay across rounds, funds go to the named holder |
| Shadow calculation | An independent recalculation agrees with the administrator's figures before approval |

Test against the LPA, not your own code: the best test data is scenarios the administrator has already calculated, including a write-off, a partial catch-up, a recycled distribution and a transfer across a record date. Our [blockchain QA and testing strategy](/services/blockchain-qa-testing-strategy) builds these suites for financial contracts. For private credit funds, the same discipline applies earlier in the pipeline: see our guide to [validating loan tapes before tokenized waterfall calculations](/blogs/loan-tape-data-validation).

## Frequently Asked Questions

### What is a distribution waterfall in a tokenized fund?

It is the same thing as in any private fund: the LPA's order for paying cash to LPs and the GP, usually return of capital, preferred return, GP catch-up and a carried interest split. Tokenization changes how the LPs' share is paid out, not how the waterfall is defined.

### Can a smart contract run the whole waterfall?

It can, but it usually should not be the calculation of record. The waterfall depends on the LPA, accounting data and judgments (valuations, write-offs, expenses) that live off-chain. A safer design keeps the calculation with the administrator, checks it with an independent shadow calculation, and uses the contract to pay the approved amounts.

### Who receives a distribution if a fund token is sold just before it is paid?

Whoever the documents say. The usual approach is a record date: the holder at the snapshot is paid, even if they sell before the payment date. The payment contract should follow that rule, and transfers near the record date should be paused or clearly assigned.

### How is a carried interest clawback handled when LP interests are tokenized?

The same way as without tokens: the LPA sets the test, the timing and any escrow or guarantee. A platform can calculate the potential clawback at every distribution and hold the GP's carry in escrow, but it cannot recover money the GP has already received without the legal obligation behind it.

## Where ClickMasters Fits

We build the platform around tokenized fund interests: investor onboarding and the token register, record-date reconciliation with the administrator or transfer agent, shadow calculation engines, distribution and escrow contracts with two-person approval, and the tests behind them. Your administrator keeps the calculation of record and your counsel decides what the documents say. You own the code and the keys.

Related reading:

- [Private equity and venture capital fund tokenization](/services/blockchain-private-equity-venture-capital) for feeder structures, transfer rules and the fund register.
- [Multi-tranche tokenization](/services/asset-tokenization-multi-tranche-architecture) for senior and junior classes and debt payment waterfalls.
- [Asset tokenization platform development](/services/asset-tokenization-platform) for issuance, distributions and corporate actions across asset classes.
- [Blockchain QA and testing strategy](/services/blockchain-qa-testing-strategy) for calculation, payment and reconciliation tests.
- [Loan tape data validation](/blogs/loan-tape-data-validation) for checking private credit data before waterfall calculations.

## Plan Your Fund's Distribution Flow

Tell us how your fund is structured, who administers it and how distributions are paid today. In a free strategy call, a solution architect will help you map where the waterfall is calculated, how it is approved and how token holders are paid. **[See how we tokenize private equity and venture capital funds](/services/blockchain-private-equity-venture-capital)**

## Sources

- CMS: [Back to Basics, Funds and Waterfall Structures](https://cms.law/en/int/publication/cms-funds-group-back-to-basics-briefings/funds-and-waterfall-structures) (23 May 2024).
- Institutional Limited Partners Association: [ILPA Principles 3.0](https://ilpa.org/wp-content/uploads/2019/06/ILPA-Principles-3.0_2019.pdf) (2019), sections on waterfall structure, calculation of carried interest and clawback.
- Skadden: [Tokenization Is Coming to a Fund Near You: Designing the Structures to Make Investment Tokens Work](https://www.skadden.com/insights/publications/2026/2026-insights/sector-spotlights/tokenization-is-coming-to-a-fund-near-you) (13 January 2026).
- Morgan Lewis: [Fifth Circuit Vacates SEC Private Fund Adviser Rules in Full](https://www.morganlewis.com/pubs/2024/06/fifth-circuit-vacates-sec-private-fund-adviser-rules-in-full) (June 2024).
- Hamilton Lane: [Hamilton Lane and Securitize to Tokenize Funds](https://www.hamiltonlane.com/en-us/news/securitize-tokenize-funds) (2022).
- OpenZeppelin: [Contracts 5 documentation](https://docs.openzeppelin.com/contracts/5.x/) and the [merkle-tree library](https://github.com/OpenZeppelin/merkle-tree).
