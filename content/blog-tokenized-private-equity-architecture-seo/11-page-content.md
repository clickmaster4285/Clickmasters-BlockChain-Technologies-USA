# Tokenized Private Equity Architecture: Fund Interests, Company Equity and Investor Rights

A venture firm's ownership records are spread across three places that rarely agree in real time. The fund administrator keeps the register of limited partners and their commitments. Each special purpose vehicle (SPV) the firm runs has its own register and its own investors. And each portfolio company keeps a stock ledger and a cap table, with preferred series, option pools and side agreements that decide who may sell, who votes and who gets paid first on an exit. When a company is sold, cash moves through all three, and every hand-off is a spreadsheet, an email and a reconciliation.

Tokenized private equity promises a common record across those layers. Most of what is written about it treats one layer at a time: tokenizing a fund, or tokenizing a startup's shares. In practice the hard design problems sit between them. Which register is the legal record? Which investor rights can a contract enforce, and which stay in the agreements? How does an option exercise in a portfolio company, or a secondary sale in an SPV, stay consistent with every other record?

This guide is for private equity and venture capital managers, fintech founders, investment platform operators, corporate finance teams and the blockchain architects who build for them. It covers:

- how ownership is recorded today, at fund level and company level;
- the difference between tokenized fund interests and tokenized company equity, with a comparison table;
- what a token does and does not establish in law;
- the reference architecture: registers, identity, transfer controls and the record of truth;
- onboarding and eligibility, transfer restrictions and secondary transfers;
- encoding investor rights, multi-class and multi-tranche structures, capital calls and distributions;
- cap table synchronization, employee equity, governance, reconciliation, security and upgradeability;
- a worked example of one venture investment traced across fund, SPV and company records.

Each layer has a service page with the detailed rules. Fund-level LP interests, holder limits and partnership tax limits are on [private equity and venture capital fund tokenization](/services/blockchain-private-equity-venture-capital). Option grants, vesting and the stock ledger are on [employee stock option tokenization](/services/employee-stock-option-tokenization-esop). Class and tranche structures and waterfall contracts are on [multi-tranche tokenization architecture](/services/asset-tokenization-multi-tranche-architecture). This article is about how the layers fit together. Nothing here is legal or tax advice; your counsel decides how the rules apply to your structure and jurisdiction.

## How Private Equity Ownership Is Recorded Today

At the **fund level**, a private equity or venture fund is usually a limited partnership. Investors sign subscription documents and a limited partnership agreement (LPA), commit capital, and pay it in when the general partner (GP) issues capital calls. The fund administrator keeps the register: who the partners are, what they committed, what they have paid in, their capital accounts and their tax data. Transfers of LP interests are rare, need GP consent and are papered by lawyers.

At the **company level**, a portfolio company keeps a stock ledger: the record of who holds which shares of which class. Most venture-backed companies use cap table software to maintain it, alongside the charter (which sets the classes of stock and their preferences), the investor rights agreement, a right of first refusal and co-sale agreement, a voting agreement and the equity incentive plan. Those documents, not the cap table, decide what each holder is entitled to.

Between them sit **SPVs**: single-purpose vehicles that pool investors into one holder on a company's cap table. An SPV has its own register and documents, and its investors are one step removed from the company.

The weaknesses are familiar. Records are copied between systems by hand. Each party reconciles against its own version. A transfer needs several approvals tracked by email. And an exit distribution has to be recalculated at every layer before anyone is paid.

## Tokenized Fund Interests Versus Tokenized Company Equity

Tokenization can apply at either layer. They are different builds with different rules, and confusing them is the most common early design mistake.

| | Traditional private equity records | Tokenized fund interests | Tokenized company equity |
|---|---|---|---|
| What is recorded | LP interests in the administrator's register; shares in the company's stock ledger | LP interests (often in a feeder vehicle) as tokens linked to the fund register | Shares of each class as tokens in, or linked to, the company's stock ledger |
| Who keeps the legal record | Administrator (fund); company or transfer agent (company) | Administrator or an appointed transfer agent; the token is the record only if integrated with it | The company or its transfer agent; Delaware allows the stock ledger itself on a distributed network |
| Main governing documents | LPA, subscription documents, side letters; charter and stockholder agreements | Same LPA and fund documents; token terms must match them | Same charter and stockholder agreements; token rules must match them |
| Who may hold | Investors who qualify under the offering exemption and the fund's exception | Same, enforced per transfer: eligibility, holder caps, partnership tax limits | Same, plus company transfer restrictions; holder-of-record counts matter for registration thresholds |
| How transfers happen | GP or company consent, papered off-chain | Request, GP approval, on-chain execution with automatic checks | Request, company approval and first-refusal window, on-chain execution |
| Economic flows | Capital calls and distributions computed by the administrator | Calls tracked off-chain; distributions paid to record-date holders | Dividends rare; value arrives on exit through the preference stack |
| Typical first use | — | A tokenized feeder or share class for a defined investor group | A company keeping its stock ledger on a ledger; or an SPV whose interests are tokens |

Most first projects tokenize a fund or SPV layer, not portfolio company shares. A tokenized feeder or SPV can sit on a company's cap table as a single holder, so the company's own records do not change. Tokenizing the company's shares directly is a decision for the company and its investors, made under its charter and agreements.

## What a Token Does Not Do

A token is a record. It does not create ownership, rights or compliance by existing.

- **The legal agreements govern.** The LPA, the charter and the stockholder agreements decide who owns what and on what terms. If a token's rules disagree with them, the documents prevail and the token is wrong.
- **Securities law still applies.** SEC staff said in January 2026 that the format in which a security is issued "does not affect application of the federal securities laws" ([SEC staff statement on tokenized securities](https://www.sec.gov/newsroom/speeches-statements/corp-fin-statement-tokenized-securities-012826-statement-tokenized-securities)). A tokenized LP interest is an LP interest; a tokenized share is a share.
- **The token may or may not be the official record.** The same statement distinguishes tokens integrated into the official securityholder record, where moving the token transfers the security, from tokens that are not, where the off-chain register stays official and a token movement is an instruction to update it. Every design must say which.
- **Corporate law sets conditions.** Delaware section 224 allows a corporation's records, including its stock ledger, to be kept on "1 or more distributed electronic networks or databases", provided the ledger can produce the stockholder list, record the required information and transfers, and be printed in legible form ([DGCL §224](https://delcode.delaware.gov/title8/c001/sc07/index.html)). Other states and other countries have their own rules.
- **Restrictions must be noticed to bind.** Under Delaware section 202(a), a written restriction on transfer is effective against a holder only if it is noted conspicuously on the certificate, or for uncertificated shares contained in the notice required by section 151(f), or the holder has actual knowledge of it ([DGCL §202](https://delcode.delaware.gov/title8/c001/sc06/index.html)). A smart contract that blocks transfers is an enforcement mechanism; the legal notice still has to be given.

Jurisdiction, investor eligibility, transfer restrictions and the legal structure are decided by counsel before the build. Our page on [asset tokenization legal structure](/process/asset-tokenization-legal-structure) explains how the legal entity and the token fit together. The software's job is to enforce those decisions consistently and to prove what happened.

## Reference Architecture: Registers, Identity and the Record of Truth

A tokenized private equity platform that spans fund and company layers usually has these components:

| Component | What it does | Notes |
|---|---|---|
| Investor identity registry | Links each wallet to a verified investor ID with eligibility attributes and expiry dates | One investor may have several wallets; counts and limits apply per investor, not per wallet |
| Token per instrument | One token contract (or partition) per fund class, SPV, or company share class | [ERC-3643](https://eips.ethereum.org/EIPS/eip-3643) is a final Ethereum standard for permissioned securities with identity, compliance modules, freezes and agent-forced transfers |
| Compliance modules | Rules checked on every issue and transfer: eligibility, holder caps, lockups, jurisdiction, transfer budgets | Parameters set by counsel; changes logged |
| Transfer workflow | Request, approval, waiting periods (first refusal), execution | Approvals recorded on-chain with the approver's role |
| Off-chain register and documents | The administrator's or company's legal register; LPA, charter, agreements, KYC files | Linked by hash; personal data never on a public ledger |
| Calculation engines | Capital accounts, waterfalls, preference stacks, vesting | Usually off-chain, with results recorded on-chain |
| Payment rail | Distributions and subscriptions in bank money or a permitted stablecoin | Paid to record-date holders; each payment recorded once |
| Reconciliation and reporting | Daily comparison of chain balances with the legal register; reports to investors, auditors and regulators | A mismatch pauses transfers until resolved |

Public or permissioned chain? Fund feeders have been issued on public chains with permissioned tokens, so that only verified wallets can hold them. Company stock ledgers, which expose compensation and ownership details, usually suit a permissioned ledger, or a private ledger that anchors periodic hashes to a public chain.

## Investor Onboarding and Eligibility Controls

Onboarding happens once per investor and is reused across every instrument that investor holds. The investor file holds identity verification, sanctions screening, accreditation or qualified purchaser evidence, tax forms, and the date each check expires. The identity registry exposes only what the compliance modules need: an investor ID, eligibility flags, jurisdiction and expiry.

Each instrument then applies its own rules to that file. A 3(c)(7) fund feeder accepts only qualified purchasers; an SPV relying on another exception counts holders against a cap; a company share class applies the company's transfer restrictions. The fund-level checks, including Investment Company Act holder limits and partnership tax limits, are set out on the [private equity and venture capital fund tokenization](/services/blockchain-private-equity-venture-capital) page.

## Transfer Restrictions and Secondary Transfer Workflows

Private equity interests are illiquid by design. A token cannot remove the restrictions; it can check them every time, before a transfer settles. The transfer path is request, approve, execute:

1. **Request.** The seller proposes a transfer to a named buyer, who must already be onboarded.
2. **Eligibility.** The buyer's investor record is checked against the instrument's rules: eligibility type, jurisdiction, expiry.
3. **Limits.** Holder caps, holding periods and lockups are checked. Counts are per investor across all wallets.
4. **Contractual rights.** Where the documents give the company or other holders a right of first refusal, a window opens before the buyer can be recorded. Delaware section 202(c)(1) recognises restrictions that oblige a holder to offer the corporation "a prior opportunity, to be exercised within a reasonable time, to acquire the restricted securities". Co-sale rights open a similar window for other holders to join the sale.
5. **Approval.** The GP or the company approves under its documents, and the approval is recorded with the approver's role.
6. **Execution.** The token moves, the register is updated (or the instruction is sent to it), and the record date logic picks up the new holder.

Two company-level limits deserve attention. First, holders of record: an issuer with total assets above $10,000,000 must register a class of equity under the Exchange Act once it is held of record by 2,000 persons, or by 500 persons who are not accredited investors ([15 U.S.C. 78l(g)](https://www.law.cornell.edu/uscode/text/15/78l)). Putting many investors directly on a company's register, instead of behind an SPV, moves a company toward that line; the platform should count holders of record the way counsel defines them. Second, an open order book for private interests raises broker-dealer and trading-venue questions; most platforms route secondary sales through company-run tenders or regulated intermediaries and record the result.

## Representing Investor Rights in Smart Contracts

Investor rights live in the agreements. Some can be enforced by a contract, some can only be recorded, and some should stay off-chain entirely.

| Right | Where it comes from | On-chain treatment |
|---|---|---|
| Transfer consent, first refusal, co-sale | LPA, bylaws, stockholder agreements | Enforced: transfer workflow with approval and waiting periods |
| Eligibility and holder limits | Offering exemption, fund exception | Enforced: compliance modules on every issue and transfer |
| Distribution entitlement | LPA waterfall; charter preferences | Recorded: computed off-chain, paid and recorded on-chain |
| Voting and consents | LPA (LPAC, key votes); charter and voting agreements | Recorded: snapshot of holders at a record date; votes collected and tallied with the documents' thresholds |
| Information rights | Investor rights agreement, LPA | Off-chain: reports delivered by the platform; access logged |
| Pre-emptive (pro rata) rights | Investor rights agreement | Recorded: entitlement computed per round; acceptance tracked |
| Protective provisions, board seats | Charter, voting agreement | Off-chain: decided by board and holders; outcomes recorded |
| Redemption or put rights | Fund documents, charter | Workflow: request, approval, settlement; amounts from the calculation engine |

The rule of thumb: enforce on-chain only what is mechanical and agreed, record what needs a shared history, and leave judgment to the people and documents that hold it.

## Multi-Class and Multi-Tranche Equity Structures

Private equity is rarely one class of anything. A fund may have share classes with different fees or currencies, and a feeder beside direct investors. A venture-backed company typically has common stock, several series of preferred stock with different preferences and conversion terms, and an option pool.

Two design choices recur:

- **One token per class, or partitions in one token.** Separate tokens make each class's rules and holders explicit and keep integrations simple. Partitions keep related classes together but add complexity to every integration. Most builds use one token per class, with a registry that links them to the same issuer.
- **Class rules versus class economics.** Each class token carries its own transfer rules and eligibility. The economics, such as a liquidation preference, a conversion ratio or a fund class's fee rate, stay in the calculation engine, which reads class data and writes results.

When classes are tranches of the same cash flows, ranked by seniority, the payment order itself is the product. The patterns for that, including separate tokens versus partitions and subscription and redemption queues, are on the [multi-tranche tokenization architecture](/services/asset-tokenization-multi-tranche-architecture) page.

## Capital Calls, Subscriptions and Redemptions

Drawdown funds are awkward for tokens. An LP commitment is partly unfunded, and the obligation to meet future capital calls belongs to the investor who made it. A token that silently passes an unfunded obligation to whoever holds it next is the wrong design. The usual answers:

- **Tokenize only funded interests.** A feeder that is fully funded before tokens are issued, so each token is identical in rights and obligations.
- **Keep commitments off-chain.** The administrator tracks commitments and calls; the token records only paid-in units.
- **Transfers carry obligations explicitly.** Where a transfer of a partly funded interest is allowed, the buyer's assumption of the unfunded commitment is part of the approval and the documents.

Subscriptions follow a request-and-settle pattern: the investor subscribes, funds clear, units are issued at the documented price. Redemptions, where a fund allows them, run the same way in reverse, with gates and notice periods from the documents. Evergreen and semi-liquid vehicles suit this better than closed-end drawdown funds.

## Distributions and the Exit Waterfall Across Layers

An exit is where every layer must agree. When a portfolio company is sold, proceeds are allocated across its share classes by the charter's preference stack. An SPV receives its share and allocates it to its investors under its own documents. A fund receives its share and runs its distribution waterfall: return of capital, preferred return, GP catch-up and carried interest, as the LPA sets.

In a tokenized architecture, each layer:

1. calculates its allocation off-chain from its documents and the amount received;
2. takes a record-date snapshot of holders from its register;
3. publishes the allocation, signed by the administrator or company;
4. pays holders, or lets them claim, with each payment recorded once;
5. reconciles payments to the allocation before the next layer is paid.

The fund layer's waterfall mechanics, including carry, catch-up, clawback and record dates, are covered in our guide to [tokenized fund distribution waterfalls](/blogs/tokenized-fund-distribution-waterfall).

## Cap Table Synchronization and Corporate Record Integration

When company equity is tokenized, the token ledger and the company's other records must stay in step: cap table software, board consents, the equity plan administrator, the transfer agent if there is one, and the company's lawyers' records.

- **One authoritative record.** Decide whether the token ledger is the stock ledger (integrated) or a mirror of it. If it is a mirror, every issue, transfer and cancellation is written to the authoritative system first and confirmed back.
- **Events, not balances.** Delaware's section 224 conditions require recording transfers and other information, not just current holdings. The ledger stores every issue, transfer, conversion and cancellation as an event with its authorizing document.
- **Board approvals linked.** Each issue references the board or stockholder approval that authorized it, by hash.
- **Conversions recorded as events.** A preferred-to-common conversion, a stock split or a new series is a corporate action recorded against every affected holder at once.
- **Fully diluted view computed.** Options, warrants and convertible instruments appear in a fully diluted view computed from grant and instrument records, not as tokens held by anyone until exercised.

## Employee Stock Option Plans and Tokenized Equity Incentives

Employee equity lives on the same cap table and needs the same records, with its own rules. Options are grants, not shares: they vest on a schedule and become shares only when exercised and paid for. Incentive stock options cannot be transferred except at death, and shares issued under a compensatory plan are restricted securities.

Employee holders also count differently. For the Exchange Act registration threshold, the statute excludes "securities held by persons who received the securities pursuant to an employee compensation plan in transactions exempted from the registration requirements of section 5" from holders of record ([15 U.S.C. 78l(g)(5)](https://www.law.cornell.edu/uscode/text/15/78l); [17 CFR 240.12g5-1](https://www.law.cornell.edu/cfr/text/17/240.12g5-1)). The ledger therefore has to record how each holder acquired their shares, not just how many they hold.

Vesting schedules, exercise flows, Rule 701 limits and tax deadlines are on the [employee stock option tokenization](/services/employee-stock-option-tokenization-esop) page. In this architecture, the plan records sit beside the share class tokens: a grant record drives vesting; an exercise issues shares to the employee's investor ID in the right class, with the acquisition date and a restricted-securities flag.

## Governance, Voting and Administrative Permissions

Administrative power over a securities ledger is concentrated by nature. Someone must be able to freeze a lost wallet, force a court-ordered transfer, correct an error and change compliance parameters. The design question is who, under what controls.

| Role | Can do | Controls |
|---|---|---|
| Issuer agent (administrator, company secretary, transfer agent) | Issue, cancel, force transfer, freeze, recover wallets | Multi-signature approval; each action linked to an authorizing document |
| Compliance officer | Change eligibility rules and limits | Separate key; changes delayed and notified |
| GP or company approver | Approve transfers under the documents | Cannot issue or force transfers |
| Investors | Request transfers, vote, claim distributions | Only their own holdings |
| Auditor | Read everything | No write access |

Votes follow the documents: a record date, a snapshot of eligible holders by class, collected votes and the threshold the LPA or charter sets. The contract can tally; the documents decide what the tally means.

## Audit Trails, Reconciliation and Reporting

A tokenized register is only useful if it agrees with the legal record and can prove it.

- **Daily reconciliation** of token balances against the authoritative register, per instrument. Any difference pauses transfers in that instrument until resolved.
- **Every change has a reason.** Issues, transfers, forced transfers and corrections reference the document or approval that authorized them.
- **Record-date snapshots** for distributions, votes and tax allocations, stored and reproducible.
- **Reports** for investors (holdings, distributions, statements), for auditors (registers, reconciliations, approvals) and for counsel (holder counts, transfer budgets, eligibility expiries).

## Security, Upgradeability and Operational Controls

A securities ledger is a long-lived system with powerful administrative functions. Its controls matter as much as its features:

- **Administrative keys** held in multi-signature wallets or hardware-backed signing, with no single person able to issue, force-transfer or upgrade. Our guide to [smart contract admin keys and multisig governance](/blogs/smart-contract-admin-keys-multisig-governance) covers the patterns.
- **Upgradeability with limits.** Contracts that must last for a fund's life need a way to fix bugs, but an upgrade can change anyone's holdings. Use timelocked upgrades approved by the same governance as other administrative actions; see [smart contract upgrade patterns](/services/smart-contract-upgrade-patterns).
- **Wallet recovery.** Investors lose keys. Recovery is an agent action after identity is re-verified, recorded with its evidence.
- **Independent review.** Security audits of contracts and integrations before launch, and again after significant changes.
- **Exit plan.** Data portability and a documented path to move the register if a vendor, chain or administrator changes.

## Worked Example: One Venture Investment Across Three Records

An illustrative example, not a client project.

A venture firm's fund invests in a startup's Series A alongside an SPV the firm manages for co-investors. The startup keeps its stock ledger on a permissioned ledger. The SPV's interests are tokens held by verified investors.

1. **Fund layer.** The fund's administrator calls capital from LPs. Commitments and calls stay in the administrator's system; the fund itself is not tokenized.
2. **SPV layer.** Co-investors onboard once, pass eligibility checks and subscribe. When funds clear, SPV interest tokens are issued to their investor IDs. The SPV's holder count is checked against its exception's cap.
3. **Company layer.** The startup issues Series A preferred to the fund and to the SPV. Each issue is recorded on the company's ledger as an event, linked to the board and stockholder approvals. The SPV appears as one holder.
4. **Employee equity.** The startup grants options from its pool. Grants vest on schedule. An employee exercises; common shares are issued to the employee's investor ID with an acquisition date and a restricted flag, and recorded as acquired under the plan.
5. **Secondary transfer.** An SPV investor wants to sell to another co-investor. The buyer is checked, the GP approves, and the SPV token moves. The company's ledger does not change: the SPV is still the holder.
6. **Exit.** The startup is acquired. Proceeds are allocated across common and preferred by the charter's terms; the company's paying agent pays the fund and the SPV. The SPV allocates its share to token holders at the record date and pays them. The fund runs its waterfall and pays LPs through its administrator.
7. **Reconciliation.** Each layer reconciles payments to its allocation, and the company's ledger records the cancellation of all shares on closing.

Three registers, each authoritative for its own instrument, linked by events rather than copied spreadsheets.

## Implementation and Compliance Considerations

- **Decide the legal structure first.** Which vehicle is tokenized, under which exemption, in which jurisdiction, and which record is official. Counsel decides; the build follows.
- **Start with one instrument.** A feeder, an SPV or a single company's stock ledger, not the whole firm.
- **Map every right to its treatment.** Enforce, record or leave off-chain, as in the table above.
- **Keep personal and compensation data off public ledgers.**
- **Plan the integrations.** Administrator, cap table software, equity plan administrator, transfer agent, banking and custody.
- **Test the hard paths.** A transfer that should fail, a wallet recovery, a forced transfer, a record date with a pending transfer, a full exit allocation.
- **Budget for operations.** Reconciliation, approvals and investor support continue for the life of the instrument.

Choosing between private equity tokenization platforms and a custom build is covered in our guide on [how to evaluate an RWA tokenization platform provider](/blogs/how-to-evaluate-rwa-tokenization-platform-provider).

## Frequently Asked Questions

### What is tokenized private equity?

It is recording private equity ownership, such as LP interests in a fund, interests in an SPV or shares in a private company, as tokens on a ledger, with transfer rules, eligibility checks and distributions handled by software. The legal agreements still decide who owns what; the token is the record and the enforcement mechanism.

### What is the difference between tokenizing a fund and tokenizing company equity?

A tokenized fund interest represents a share of a fund or feeder vehicle, governed by the LPA and held by investors who qualify under the fund's exemption and exception. Tokenized company equity represents shares of a company, governed by its charter and stockholder agreements. They have different records, rules and economics, and most first projects tokenize a fund or SPV layer rather than company shares.

### Does a blockchain token prove legal ownership of a private equity interest?

Not by itself. Ownership is established by the legal register and the governing documents. A token is the legal record only if the structure integrates it with the official securityholder record and the documents say so; otherwise it is a mirror of, or an instruction to, the official register.

### Can a private company keep its cap table on a blockchain?

In Delaware, yes: section 224 allows the stock ledger to be kept on distributed electronic networks if it can produce the stockholder list, record the required information and transfers, and be printed in legible form. Other jurisdictions differ, and the company's charter and agreements still apply.

### How are transfer restrictions enforced on tokenized equity?

The token checks each transfer against the buyer's verified eligibility, holder limits, holding periods and lockups, and routes it through any approval or first-refusal window the documents require. Under Delaware law the restriction must also be noted on the certificate or in the required notice, or known to the holder, to be effective against them.

### Can tokenized private equity be traded freely?

Usually not. Private equity interests carry eligibility rules, consent rights, holder limits and tax constraints that limit transfers whatever the format. Tokens make permitted transfers faster and auditable; they do not make restricted securities freely tradable.

## Where ClickMasters Fits

We design and build tokenized private equity infrastructure across fund, SPV and company layers: investor identity registries, permissioned tokens per class, transfer workflows with approvals and first-refusal windows, calculation engines that publish distributions, cap table and administrator integrations, and the reconciliation and reporting that keep the legal record and the ledger in agreement. We work with your counsel and administrator, who decide the structure and keep the official record, and we recommend independent security review before launch.

## Related Guides and Services

- [Private equity and venture capital fund tokenization](/services/blockchain-private-equity-venture-capital) for LP interests, holder limits, PTP rules and fund registers.
- [Employee stock option tokenization](/services/employee-stock-option-tokenization-esop) for grants, vesting, exercise and the stock ledger.
- [Multi-tranche tokenization architecture](/services/asset-tokenization-multi-tranche-architecture) for class and tranche tokens and waterfall contracts.
- [Tokenized fund distribution waterfalls](/blogs/tokenized-fund-distribution-waterfall) for carry, catch-up, clawback and record dates.
- [Asset tokenization platform development](/services/asset-tokenization-platform) for the full issuance platform.
- [Asset tokenization legal structure](/process/asset-tokenization-legal-structure) for the entity and offering structure behind a token.
- [How to evaluate an RWA tokenization platform provider](/blogs/how-to-evaluate-rwa-tokenization-platform-provider) for vendor selection.

## Plan Your Tokenized Equity Architecture

Tell us which vehicles you manage, which layer you want to tokenize first and who keeps your registers today. On a free strategy call we will map your instruments and investor rights to an architecture, identify which record should be authoritative, and outline what your counsel and administrator need to decide before a build starts.

## Sources

- U.S. Securities and Exchange Commission, Division of Corporation Finance: [Statement on Tokenized Securities](https://www.sec.gov/newsroom/speeches-statements/corp-fin-statement-tokenized-securities-012826-statement-tokenized-securities) (28 January 2026).
- Delaware Code, Title 8: [§224](https://delcode.delaware.gov/title8/c001/sc07/index.html) (form of records) and [§202](https://delcode.delaware.gov/title8/c001/sc06/index.html) (restrictions on transfer).
- [15 U.S.C. 78l(g)](https://www.law.cornell.edu/uscode/text/15/78l) and [17 CFR 240.12g5-1](https://www.law.cornell.edu/cfr/text/17/240.12g5-1) (Legal Information Institute).
- Ethereum Improvement Proposals: [ERC-3643](https://eips.ethereum.org/EIPS/eip-3643).
