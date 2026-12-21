<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research in 01–07; fact-check in 06)
Page type: service depth page under /services/asset-tokenization-platform (no nav item; not a pillar child). The pillar covers tranches in one bullet and links here "for tranche contract design"; this page owns the tranche and waterfall mechanics and how they map to contracts, across asset classes.
SEO title: Multi-Tranche Tokenization and Waterfalls | ClickMasters
Meta description: Multi-tranche tokenization built as contracts: senior and junior tranche tokens, waterfalls, arrears, bottom-up losses, OC/IC triggers and pull payouts.
URL: /services/asset-tokenization-multi-tranche-architecture
Breadcrumb: Home › Services › Multi-Tranche Tokenization
Primary keyword: multi-tranche tokenization (secondary: tokenized tranches, tranche tokenization smart contract, waterfall distribution smart contract, senior / mezzanine / junior tranche tokens, tokenized structured credit, sequential vs pro-rata waterfall, ERC-7540 tranche vault)
Not targeted (owned elsewhere): "asset tokenization platform" / "asset tokenization company" (/services/asset-tokenization-platform, pillar), "real estate tokenization platform" / "property tokenization platform" (/services/real-estate-tokenization-platform), "private credit tokenization" (/services/private-credit-tokenization, pending its own audit; not linked), "REIT tokenization" (/services/blockchain-reit-tokenization), "asset tokenization cost" (/cost/asset-tokenization-cost), "asset tokenization legal structure" (/process/asset-tokenization-legal-structure), "Reg D vs Reg A+ vs Reg CF" (/comparison/regulation-d-vs-regulation-a-plus-vs-cf).
Company claims: approved "since 2022", "1,000+ projects", US primary market, one project lead, client owns code/keys/accounts, independent audit of a frozen commit before launch, four ways to work. No prices on the page (cost page linked). Centrifuge is a dated public example read from its own repositories, not a client or partner. Not used: client names, return figures, NDA, fixed price, SLAs, 24/7, uptime, awards, "compliant" as a software property. Not legal, tax or investment advice; we are not a broker-dealer, transfer agent, trustee or law firm.
-->

# Multi-Tranche Tokenization: Waterfall Smart Contract Architecture

**Multi-tranche tokenization splits one pool of assets into several classes of tokens with a set order of payment and loss: senior tranches are paid first and lose last, junior tranches are paid last and lose first. We design and build the contracts and services behind it: one token per tranche, a payment waterfall with arrears and triggers, loss write-downs from the bottom up, and stablecoin payouts holders claim themselves. The waterfall is calculated off-chain by the administrator or calculation agent and checked and paid on-chain. Your counsel, trustee and servicer keep their roles; nothing on this page is legal or investment advice.**

**[Book a Free Strategy Call](/contact)** · [See how a payment waterfall works](#how-a-payment-waterfall-works)

- Building blockchain systems since 2022
- 1,000+ projects delivered
- You own the code, keys and accounts

> - **Who this is for:** issuers, credit fund managers, structurers and fund administrators putting senior and junior (or A/B note) interests on-chain, and teams that inherited a tranche contract they no longer trust.
> - **The short version:** a tranche is a place in a payment queue, not a promised return. The hard part is not minting the tokens; it is making sure a shortfall is carried forward, principal is never paid twice, losses hit the right class, and a trigger can switch the waterfall when the deal documents say so.
> - **Platform-wide questions** such as investor onboarding, custody, registers and dashboards are covered on our [asset tokenization platform](/services/asset-tokenization-platform) page. This page is the tranche and waterfall layer.

---

## What a Tranche Is (and What It Is Not)

A tranche is one class of claim on the same pool of cash flows. The deal documents rank the classes:

| Class | Paid | Absorbs losses | Typical holders |
|---|---|---|---|
| **Senior** (Class A, "DROP" in Centrifuge's older Tinlake pools) | First, after fees | Last | Investors who want priority and protection |
| **Mezzanine** (Class B, C …) | After senior | After junior | Investors taking more risk for a higher coupon |
| **Junior / first-loss / equity** (TIN in Tinlake) | Last; often receives the residual | First | Originators, sponsors, specialist investors |

Three points shape everything that follows:

1. **Priority, not a promised return.** A senior coupon is a rate the documents set; whether it is paid depends on collections. This page shows no target returns: returns depend on the assets, the structure and the market, and any figure belongs in your offering documents with counsel's review.
2. **Subordination is the protection.** The junior balance is the buffer that absorbs losses before the senior class is touched. Many deals test that buffer as a ratio (overcollateralization, or a minimum junior share), and a breach changes how cash is paid.
3. **Every tranche interest is a security.** Different tranches can have different investors, exemptions and transfer rules. The software enforces the rules your counsel sets; it does not decide them.

Tranching is mostly a structured-credit pattern (loan pools, receivables, trade finance, private credit funds). Property funds use it too; single-property offerings usually do not. For those, see our [real estate tokenization platform](/services/real-estate-tokenization-platform) page.

## How a Payment Waterfall Works

The waterfall is the ordered list of who gets paid from each period's collections. A common shape, which your deal documents will define precisely:

1. **Senior fees and expenses:** trustee, servicer, administrator, calculation agent.
2. **Senior interest,** including any senior interest arrears from earlier periods.
3. **Mezzanine interest,** in order of class, including arrears where the documents allow deferral.
4. **Reserve account top-up** to its target balance, if the deal has one.
5. **Principal,** paid sequentially or pro rata (below), or redirected by a trigger.
6. **Junior or residual payments,** only after everything above is satisfied.

Many deals run two waterfalls: an **interest (revenue) waterfall** for interest collections and a **principal waterfall** for repayments, prepayments and recoveries. The contracts must keep the two pots separate, or interest cash ends up repaying principal by accident.

| Principal mode | How principal is paid | What the code must track |
|---|---|---|
| **Sequential** | All principal to the most senior class until its balance is zero, then the next | Outstanding balance per class; the "current paying class" |
| **Pro rata** | Principal split across classes in proportion to outstanding balances | Balance ratios at each payment date; rounding per class |
| **Pro rata switching to sequential** | Pro rata while tests pass; sequential once a trigger is breached | Trigger state, the test inputs, and whether a breach is curable |

**Arrears:** when collections cannot cover a class's interest, the shortfall is recorded and paid first in a later period, as the documents set (with or without interest on the arrears). A contract that pays "whatever is there" each month silently loses the senior holders' unpaid coupon. Whether a senior shortfall is an event of default, and whether junior interest may be deferred, are deal terms.

**Reserve accounts:** a cash reserve, funded at closing or from excess spread, covers shortfalls in senior fees and interest. It is a separate balance with its own target, draw and replenishment rules, not "whatever the contract holds".

## Losses, Write-Downs and Triggers

**Losses run bottom-up.** When a loan defaults and recoveries fall short, the loss reduces the junior balance first. Only when the junior class is written down to zero does the next class up take losses. Write-downs reduce the outstanding balance, so later interest accrues on the reduced balance, and they are recorded per period so recoveries can be handled as the documents say (some deals write balances back up on recovery; many do not).

**Triggers change the waterfall.** Common ones, each defined in the documents with exact inputs:

| Trigger | Tests | Typical effect |
|---|---|---|
| **Overcollateralization (OC) test** | Collateral balance ÷ balance of the class and all classes above it | On a breach, cash that would go to junior classes pays down senior principal until the test is cured |
| **Interest coverage (IC) test** | Interest collections ÷ interest due on the class and all classes above it | Same diversion as the OC test |
| **Cumulative loss or delinquency trigger** | Losses or late loans above a set level | Switches pro rata principal to sequential, often permanently |
| **Minimum junior share** (subordination ratio) | Junior balance ÷ pool value | Blocks new senior subscriptions or junior redemptions that would breach it |
| **Event of default / acceleration** | Missed senior payment, insolvency, covenant breach | All cash to senior principal; transfers or redemptions may be frozen |

On-chain, each trigger needs three things: the **inputs** (from the servicer's tape or the NAV), the **calculation** (off-chain, reproducible), and the **state** (recorded on-chain with the period it applies from, so anyone can see why the waterfall changed).

## Where the Waterfall Math Runs

We calculate the waterfall off-chain and pay it on-chain. That matches how our platform page describes tranches (linked above), and it is the split we recommend for most deals:

| | Off-chain calculation, on-chain distribution (our default) | Fully on-chain waterfall |
|---|---|---|
| **Who calculates** | Administrator or calculation agent, from the servicer's loan tape, in a reproducible model | The contract, from on-chain inputs |
| **What the contract does** | Checks the posted figures against its own state (no principal beyond the balance, losses bottom-up, totals match the cash funded), holds the cash, lets holders claim | Computes every class's interest, principal, arrears and triggers itself |
| **Inputs** | Loan-level data that is off-chain anyway (payments, delinquencies, recoveries) | Must be brought on-chain by an oracle or signed feed, so the off-chain source is still trusted |
| **Day counts, fees, tax** | Handled in the model, where they are easy to test and change | Hard to express and expensive to change after deployment |
| **Disputes and corrections** | The model and its inputs are re-run; a correction is a new, approved posting | Requires an upgrade or an admin override, which is harder to explain |
| **Audit trail** | Every posting has a hash of the figures, a proposer, an approver and an event log | The code is the trail; inputs are only as good as the feed |
| **When it fits** | Loan pools, receivables, private credit, most funds | Simple, fully on-chain collateral with few classes and on-chain prices |

The **two-key pattern** we use: the calculation agent proposes a period's figures (a hash of the per-class amounts and the holder entitlement list); the trustee or administrator approves and funds the exact same figures; the contract rejects anything that does not match the proposal or breaks its invariants. Neither key alone can move cash.

Neither key can tell whether the servicer's numbers are right, so the loan tape is checked before the model runs. Our guide to [loan tape data validation](/blogs/loan-tape-data-validation) covers reconciliation, cross-field and cross-time checks, and how a validated, versioned package feeds each period's posting.

## Representing Tranches On-Chain: Separate Tokens or Partitions

| Option | Standard and status (checked 8 Dec 2026) | How tranches are represented | Fits when | Watch out for |
|---|---|---|---|---|
| **One permissioned token per tranche** | [ERC-3643](https://eips.ethereum.org/EIPS/eip-3643): **Final** | A separate ERC-3643 token per class, each with its own identity registry checks and compliance rules | Classes have different investors, exemptions or transfer rules; most deals | More contracts to deploy; class-level reporting is assembled across tokens |
| **One token with partitions** | ERC-1400 family: **never finalized** ([GitHub issue #1411](https://github.com/ethereum/EIPs/issues/1411), opened Sep 2018, closed Jun 2022) | `bytes32` partitions inside one contract (for example "Class A", "Class B") | An existing platform already uses partitions | Implementations differ; many wallets and custodians see one ERC-20 balance and miss the class |
| **One vault per tranche for subscriptions and redemptions** | [ERC-7540](https://eips.ethereum.org/EIPS/eip-7540): **Final** (requires ERC-4626 and ERC-7575) | Each class has its own asynchronous vault and share token | Open-ended or evergreen pools with dealing windows | Fulfilment logic and the price source are yours to design and secure |

**Our default:** one ERC-3643 token per tranche, with ERC-7540 vaults per tranche where investors subscribe and redeem over time. Separate tokens make each class's eligibility rules, holder count and register simple to reason about, and they match how Centrifuge's EVM deployments structure tranches (below). We use partitions when a platform you already run requires them.

ERC-3643 gives each tranche token an identity registry (`isVerified`), a compliance contract checked on every transfer (`canTransfer`), agent roles for minting, burning and freezing, forced transfers and wallet recovery ([EIP-3643](https://eips.ethereum.org/EIPS/eip-3643)). Those are the hooks per-tranche transfer rules plug into.

## Subscriptions and Redemptions With ERC-7540

Tranche subscriptions and redemptions rarely settle instantly: the administrator needs a price for each class, and seniority can decide whose redemptions are met first. [ERC-7540](https://eips.ethereum.org/EIPS/eip-7540) models this as a request lifecycle:

1. **Pending:** `requestDeposit` takes the investor's assets (or `requestRedeem` takes their shares) and returns a request ID.
2. **Claimable:** the vault operator fulfils the request after the class price is set.
3. **Claimed:** the investor calls `deposit`/`mint` or `redeem`/`withdraw` to collect. The standard says requests "MUST NOT skip or otherwise short-circuit the Claim state" and that users must pull the tokens via the claim function.

The standard leaves the exchange rate to the vault implementation, so the price is normally set at fulfilment, not when the request is made. For tranches, the fulfilment step is where you enforce the structure: senior redemptions before junior ones, no junior redemption that would breach the minimum junior share, and no new senior subscriptions beyond the ratio the documents allow.

## Paying Holders: Stablecoin Distributions and Pull Claims

1. **Record date per period.** Balances per class are captured at a set block or timestamp (checkpointed balances or an indexer snapshot), so transfers during the calculation window do not change who is owed.
2. **Entitlement list.** The calculation agent turns each class's amount into per-holder amounts, rounded down, and builds a Merkle tree of `(holder, class, amount)`.
3. **Approve and fund.** The trustee approves the posted figures and funds the stablecoin in one transaction (the two-key pattern above).
4. **Holders pull.** Each holder claims with a proof. Pull claims avoid one failing recipient stalling a batch, move gas to claimants and let the contract re-check eligibility at claim time.
5. **Dust and unclaimed cash.** Rounding leftovers and unclaimed amounts stay in the contract and are handled by a logged, approved sweep the documents allow (carried into the next period, or held for escheat rules your counsel sets), never by an admin withdrawal.

Stablecoin issuers can freeze addresses, so a frozen holder or a frozen contract is a real case: plan a fallback (fiat through the paying agent, or a re-directed claim to a verified replacement wallet) before launch. Fiat payouts run through the paying agent's bank rails with the platform supplying the entitlement file and reconciliation.

## Transfer Rules per Tranche

Each class can carry its own rules. Your counsel chooses the exemption and resale path; the token is configured to enforce them. Common US building blocks, read on eCFR on 8 December 2026:

| Rule | What it says | What the tranche token enforces |
|---|---|---|
| [Rule 506(b)](https://www.ecfr.gov/current/title-17/section-230.506) | No more than 35 non-accredited purchasers in any 90-calendar-day period, each meeting a sophistication test; no general solicitation | Investor-type claims; non-accredited count per class |
| [Rule 506(c)](https://www.ecfr.gov/current/title-17/section-230.506) | All purchasers accredited; the issuer takes reasonable steps to verify status | Accreditation evidence as an identity claim; accredited-only transfers |
| [Rule 502(d)](https://www.ecfr.gov/current/title-17/section-230.502) | Regulation D securities cannot be resold without registration or an exemption | Transfers off by default; enabled only to eligible, verified holders |
| [Rule 144(d)](https://www.ecfr.gov/current/title-17/section-230.144) | Holding period before resale under Rule 144: six months if the issuer has been an Exchange Act reporting company for at least 90 days, otherwise one year | A lock-up per holder from the acquisition date, not one date for the whole class |
| [Regulation S, Category 3](https://www.ecfr.gov/current/title-17/section-230.903) | Debt: 40-day distribution compliance period; equity: one year (six months for a reporting issuer), with no offers or sales to US persons in that period | Country and US-person claims; a class-specific compliance period |

A senior note sold under Regulation S offshore and a junior interest sold under 506(c) to US accredited investors are different securities with different rules, which is one more reason to use one token per class. Registered asset-backed securities bring [Regulation AB](https://www.ecfr.gov/current/title-17/section-229.1100) disclosure; tokenized deals are usually private, but that is counsel's call. See our [Reg D vs Reg A+ vs Reg CF comparison](/comparison/regulation-d-vs-regulation-a-plus-vs-cf) and [asset tokenization legal structure](/process/asset-tokenization-legal-structure) page for the wider picture.

## Who Stays Off-Chain

Putting tranches on-chain changes the records and the payment rails. It does not remove the people the deal relies on:

| Role | What they keep doing | What the system gives them |
|---|---|---|
| **Servicer** | Collects payments, works out delinquencies and recoveries, produces the loan tape | A signed tape upload with versioning |
| **Calculation agent / administrator** | Runs the waterfall model, prices each class, tests triggers | The proposal step; a reproducible link from tape to posting |
| **Trustee** | Holds the security for noteholders, approves payments, acts on defaults | The approval key; freeze and acceleration controls |
| **Transfer agent / registrar** | Keeps the legal register where the structure requires one | Reconciled holder lists per class and record date |
| **Paying agent** | Pays fiat holders | Entitlement files and claim status |
| **Auditors** | Audit the vehicle's financial statements | Event logs and postings that tie to the model |
| **Counsel** | Structure, exemptions, disclosures, transfer rules | Configuration they can review rule by rule |

We are an engineering firm, not a trustee, transfer agent, broker-dealer or law firm.

## A Live Example: Centrifuge's Tranches

Centrifuge is a public example of tokenized tranching in private credit. What its own code shows (repositories read on 8 December 2026; ClickMasters has no relationship with Centrifuge):

- **Tinlake (older design, [contracts repository](https://github.com/centrifuge/tinlake)):** each pool had a senior token (DROP) and a junior token (TIN). The pool's assessor contract prices the senior token from the senior asset value, capped at the pool's total assets (NAV plus reserve), and prices the junior token at zero once total assets fall below the senior asset value: losses reach junior holders first. A coordinator executes investment and redemption orders at the close of each epoch, within minimum and maximum senior-ratio bounds.
- **Liquidity Pools (EVM deployments, [repository](https://github.com/centrifuge/liquidity-pools)):** "Each of these tranches is a separate deployment of an ERC-7540 Vault and a Tranche Token". The tranche token is an ERC-20 linked to a restriction manager for transfer rules, and prices are computed on Centrifuge rather than in the vault.
- **Current protocol ([repository](https://github.com/centrifuge/protocol)):** uses "share classes" with ERC-20 share tokens that carry transfer hooks for compliance, ERC-4626 and ERC-7540 vaults, and ERC-7575 so one share class can accept several payment assets.

**What it shows:** separate tokens per class, asynchronous subscriptions and redemptions, prices set off the vault, and a ratio that limits orders. It also shows that the design evolves: a tranche system needs a migration path, not only a launch. Centrifuge's documentation site describes the design in more detail at [docs.centrifuge.io](https://docs.centrifuge.io/).

## Failure Modes We Design Against

| Failure | How it happens | Control |
|---|---|---|
| **Paying principal twice** | A refinance repays principal, then a sale "repays" it again because the balance was never reduced | Outstanding balance per class reduced on every payment; the contract rejects principal above it |
| **Missed arrears** | A short month pays what is there and forgets the rest | Arrears per class stored on-chain each period; the model pays arrears before current interest |
| **Losses in the wrong order** | Write-downs applied pro rata, or senior first | On-chain check that a class is written down only when every junior class is at zero |
| **Interest paid on written-down balances** | Coupon calculated on the original face value | Accrual on the outstanding balance after write-downs |
| **Rounding dust** | Per-holder amounts rounded up, so the last claimant cannot be paid | Round down; cap total claims at the funded amount; sweep dust by an approved, logged step |
| **Stale NAV or tape** | Subscriptions or redemptions priced off an old valuation | A timestamp and maximum age on every price; fulfilment blocked when stale |
| **Wrong record date** | Tokens move during the calculation window | Snapshot at a set block; entitlements built from the snapshot only |
| **One key controls the cash** | A single "manager" address posts and pays | Proposer and approver roles, multisig, timelock on role changes, pause |
| **Ineligible claimant** | A holder becomes ineligible between record date and claim | Eligibility re-checked at claim; held amounts released by the documented process |
| **Trigger never fires** | Test inputs not fed in, or a breach not recorded | Trigger state posted each period with its inputs; tested with breach and cure scenarios |

Contracts we review for multi-tranche deals often show several of these problems at once: no arrears tracking, principal that is never reduced, no loss allocation, or a modifier that is never defined.

## A Corrected Contract Sketch (Illustrative, Not Audited)

The sketch below shows the distribution side only: the calculation agent proposes a period's figures, the trustee approves and funds the same figures, the contract checks its invariants and holders pull their share. It compiles with Solidity 0.8.28 and OpenZeppelin Contracts 5.x. It is **illustrative and not audited**: it leaves out eligibility checks at claim, dust sweeps, pause, upgrades and the vaults.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {AccessControl} from "@openzeppelin/contracts/access/AccessControl.sol";
import {MerkleProof} from "@openzeppelin/contracts/utils/cryptography/MerkleProof.sol";

/// ILLUSTRATIVE SKETCH: not audited, not production code.
/// The waterfall is calculated off-chain by the calculation agent. This contract
/// checks the figures against tranche state, holds the cash and lets holders pull.
contract TrancheDistributor is AccessControl {
    using SafeERC20 for IERC20;

    bytes32 public constant CALC_AGENT = keccak256("CALC_AGENT"); // proposes figures
    bytes32 public constant TRUSTEE = keccak256("TRUSTEE");       // approves and funds

    struct Tranche { uint256 principal; uint256 arrears; }        // index 0 = most senior
    struct Alloc { uint256 interestPaid; uint256 principalPaid; uint256 writeDown; uint256 arrearsAfter; }
    struct Period { bytes32 root; uint256 total; uint256 claimed; }

    IERC20 public immutable cash;                                 // e.g. a stablecoin
    Tranche[] public tranches;
    mapping(uint256 => bytes32) public proposed;                  // periodId => hash(root, allocs)
    mapping(uint256 => Period) public periods;
    mapping(uint256 => mapping(bytes32 => bool)) public claimed;  // periodId => leaf

    event Proposed(uint256 indexed periodId, bytes32 figuresHash);
    event Funded(uint256 indexed periodId, uint256 total);
    event Claimed(uint256 indexed periodId, address indexed holder, uint256 trancheId, uint256 amount);

    constructor(IERC20 cash_, uint256[] memory principals, address admin) {
        cash = cash_;
        for (uint256 i; i < principals.length; ++i) tranches.push(Tranche(principals[i], 0));
        _grantRole(DEFAULT_ADMIN_ROLE, admin); // in practice a multisig behind a timelock
    }

    function propose(uint256 periodId, bytes32 figuresHash) external onlyRole(CALC_AGENT) {
        require(periods[periodId].root == bytes32(0), "period closed");
        proposed[periodId] = figuresHash;
        emit Proposed(periodId, figuresHash);
    }

    function approveAndFund(uint256 periodId, bytes32 root, Alloc[] calldata a) external onlyRole(TRUSTEE) {
        require(root != bytes32(0) && periods[periodId].root == bytes32(0), "bad period");
        require(proposed[periodId] == keccak256(abi.encode(root, a)), "differs from proposal");
        require(a.length == tranches.length, "tranche count");

        uint256 total;
        for (uint256 i; i < a.length; ++i) {
            Tranche storage t = tranches[i];
            // Principal is never repaid or written down beyond what is outstanding.
            require(a[i].principalPaid + a[i].writeDown <= t.principal, "exceeds principal");
            t.principal -= a[i].principalPaid + a[i].writeDown;
            t.arrears = a[i].arrearsAfter; // a shortfall is carried forward, not dropped
            total += a[i].interestPaid + a[i].principalPaid;
        }
        // Losses run bottom-up: a tranche is written down only once every junior tranche is at zero.
        for (uint256 i; i + 1 < a.length; ++i) {
            if (a[i].writeDown > 0) {
                for (uint256 j = i + 1; j < a.length; ++j) require(tranches[j].principal == 0, "loss order");
            }
        }
        periods[periodId] = Period(root, total, 0);
        cash.safeTransferFrom(msg.sender, address(this), total);
        emit Funded(periodId, total);
    }

    function claim(uint256 periodId, uint256 trancheId, uint256 amount, bytes32[] calldata proof) external {
        Period storage p = periods[periodId];
        bytes32 leaf = keccak256(bytes.concat(keccak256(abi.encode(msg.sender, trancheId, amount))));
        require(!claimed[periodId][leaf], "already claimed");
        require(MerkleProof.verifyCalldata(proof, p.root, leaf), "bad proof");
        require(p.claimed + amount <= p.total, "exceeds period total");
        claimed[periodId][leaf] = true;
        p.claimed += amount;
        // Production: re-check eligibility here (e.g. the ERC-3643 identity registry) and handle frozen wallets.
        cash.safeTransfer(msg.sender, amount);
        emit Claimed(periodId, msg.sender, trancheId, amount);
    }
}
```

What the sketch guarantees, whatever the model posts: principal never goes below zero for any class, a write-down cannot reach a class while a more junior class still has a balance, arrears are stored rather than dropped, and holders can never claim more than was funded for the period. What it cannot guarantee is that the model's figures are right; that is what the proposal and approval steps, the reconciliation and the independent audit are for. Before launch, contracts like this are tested against the deal documents' own worked examples and edge cases, then audited on a frozen commit; see our [smart contract security checklist](/tools/smart-contract-security-checklist).

## How We Build It

You talk to one project lead from discovery to launch and after. Our primary market is the United States. We work in four ways:

- **Full build:** tranche tokens, vaults, the distribution contract, the calculation pipeline and the issuer and investor views, as part of a new deal or platform.
- **Team extension:** our engineers join your team to build specific parts, such as the waterfall service or the ERC-7540 vaults.
- **Architecture only:** a design your team builds from, with the class structure, contract interfaces, roles, trigger inputs and test cases taken from your documents.
- **Takeover or rescue:** we review an existing tranche contract or distribution process (missed arrears, unexplained balances, single-key control) and fix it. Inherited code starts with a [blockchain technical due diligence](/tools/blockchain-technical-due-diligence) review.

How an engagement runs:

1. **Discovery with your counsel, administrator and trustee:** the term sheet or indenture, the waterfall as written, triggers, exemptions per class, and who holds which key.
2. **Waterfall specification:** each payment step and trigger traced to the clause that defines it, with the documents' worked examples turned into test cases.
3. **Build:** per-class tokens and transfer rules, vaults if needed, the calculation service, the proposal and approval flow and the distribution contract. Built with [smart contract development](/services/smart-contract-development) practices we use across projects.
4. **Validation:** parallel runs of the model against the administrator's existing spreadsheet, plus shortfall, default, recovery, trigger breach and cure, and rounding scenarios.
5. **Audit and launch:** an independent audit of a frozen commit before launch; see our [smart contract audit process](/process/smart-contract-audit-process).
6. **After launch:** period postings, trigger changes and upgrades go through the same review; see [blockchain maintenance and support](/services/blockchain-post-launch-support).

You own the code, the keys and the accounts throughout.

## Cost

Our [asset tokenization cost guide](/cost/asset-tokenization-cost) explains what drives the cost of a tokenization build. For a tranche structure, the number of classes, the triggers, whether you need ERC-7540 vaults for ongoing dealing, and the integrations with your servicer, administrator and transfer agent move the figure most. You get a written scope and estimate after a first call.

## Related

- [Asset tokenization platform](/services/asset-tokenization-platform) for onboarding, custody, registers and dashboards around the tranches.
- [Real estate tokenization platform](/services/real-estate-tokenization-platform) for property SPVs and rent distributions.
- [REIT tokenization](/services/blockchain-reit-tokenization) for fund-level property structures.
- [Tokenized fund distribution waterfalls](/blogs/tokenized-fund-distribution-waterfall) for the equity side: preferred return, GP catch-up, carried interest and clawback in private funds.
- [Tokenized private credit platform design](/blogs/tokenized-private-credit-platform-design) for the lending side: origination, loan-level repayment accounting and the rights each tranche carries.
- [Tokenized private equity architecture](/blogs/tokenized-private-equity-architecture) for multi-class equity across fund, SPV and company layers.
- [Asset tokenization legal structure](/process/asset-tokenization-legal-structure) for how the legal wrapper and the token fit together.
- [Hire a security token developer](/hire/hire-security-token-developer) if you are building the team yourself.
- [Blockchain regulatory glossary](/glossary/regulatory-glossary) for terms such as accredited investor and Regulation S.

## FAQ

### What is multi-tranche tokenization?

It is issuing several classes of tokens against the same pool of assets, each with a different place in the payment and loss order. Senior tokens are paid first and lose last; junior tokens are paid last and absorb losses first. The waterfall that sets that order is enforced by the contracts and the calculation process behind them.

### What is the difference between sequential and pro-rata waterfalls?

In a sequential waterfall, all principal goes to the most senior class until it is repaid, then to the next. In a pro-rata waterfall, principal is shared across classes in proportion to their balances. Many deals pay pro rata while performance tests pass and switch to sequential when a trigger is breached.

### Should each tranche be its own token?

Usually, yes. One permissioned token per class (for example ERC-3643) keeps each class's investors, exemption and transfer rules separate and visible to wallets and custodians. Partitions inside one token (the ERC-1400 pattern, never finalized as a standard) work when an existing platform requires them.

### Can the whole waterfall run on-chain?

It can for simple structures with on-chain collateral, but most deals rely on off-chain loan data, day-count conventions and fees. We calculate the waterfall off-chain in a reproducible model and have the contract check the figures, hold the cash and pay holders, with separate proposal and approval keys.

### How are losses allocated to tranche tokens?

Bottom-up. A loss first reduces the junior class's outstanding balance; the next class up is written down only once the junior balance is zero. The contract records each write-down, and later interest accrues on the reduced balance.

### What happens when there is not enough cash to pay interest?

The shortfall is recorded as arrears for that class and paid in a later period before current interest, as the deal documents set. Whether a senior shortfall is an event of default, and whether junior interest can be deferred, are deal terms your counsel defines.

### How do investors receive payments from tranche tokens?

Usually in a stablecoin. Each period the calculation agent builds per-holder entitlements from a record-date snapshot, the trustee approves and funds them, and holders claim with a proof. Fiat holders are paid through the paying agent with the same entitlement file.

### Can different tranches have different investor rules?

Yes, and that is common. A senior class sold offshore under Regulation S and a junior class sold to US accredited investors under Rule 506(c) need different eligibility claims, lock-ups and transfer rules. Your counsel decides them; each tranche token is configured to enforce them.

### Do tranche tokens use ERC-7540?

When investors subscribe and redeem over time, yes: ERC-7540 (a final standard) handles asynchronous requests, so the class price can be set at fulfilment and senior redemptions can be met before junior ones. Centrifuge's EVM deployments use one ERC-7540 vault per tranche.

### How much does a multi-tranche tokenization build cost?

It depends on the number of classes, triggers, vaults and integrations. Our [asset tokenization cost guide](/cost/asset-tokenization-cost) explains the drivers, and you get a written scope and estimate after a first call.

## Plan Your Tranche Structure

Send us the term sheet or a description of the classes, the waterfall as your documents define it, and who services and administers the pool today. A solution architect will show you how the classes, triggers and payouts map to contracts, what stays with your administrator and trustee, and what your counsel will need to decide before the build.

**[Book a Free Strategy Call](/contact)**
