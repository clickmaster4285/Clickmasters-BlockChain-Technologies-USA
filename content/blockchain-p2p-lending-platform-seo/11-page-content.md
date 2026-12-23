<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research in 01–07; fact-check in 06)
Page type: service page (no nav item). Build page for US peer-to-peer (marketplace) lending platforms: borrower-lender matching, loan notes, servicing and collections, with a shared loan and payment record. Sits beside /services/defi-development-company (pooled DeFi lending markets) and /industries/blockchain-development-fintech (crypto-backed loans and stablecoin features for fintechs), and does not target their keywords.
SEO title: Blockchain P2P Lending Platform Development | ClickMasters
Meta description: P2P lending platform development for US marketplace lenders: borrower-lender matching, loan notes, servicing and collections on a shared loan record.
URL: /services/blockchain-p2p-lending-platform
Breadcrumb: Home › Services › P2P Lending Platform Development
Primary keyword: P2P lending platform development (secondary: blockchain P2P lending platform, peer-to-peer lending platform development, marketplace lending platform, P2P lending software, loan notes for P2P lending, loan servicing and collections platform, P2P lending regulations US)
Not targeted (owned elsewhere): "DeFi lending protocol development" / "DeFi lending platform development company" / lending markets and money markets (/services/defi-development-company), "DeFi lending case study" (/case-studies/case-study-defi-lending-protocol, not linked), crypto-backed loans and stablecoin features for fintechs (/industries/blockchain-development-fintech), bank tokenized deposits and repo (/industries/blockchain-development-finance), private credit fund tokenization (/services/private-credit-tokenization), tranche waterfalls (/services/asset-tokenization-multi-tranche-architecture), "DeFi development cost" (/cost/defi-development-cost).
Company claims: approved "since 2022", "1,000+ projects", one project lead, client owns code/keys/data/accounts, independent audit of a frozen commit before launch, four ways to work, written scope and estimate after a first call. No lending clients, banks or platforms claimed; Prosper, LendingClub and WebBank are public examples with no relationship stated. No price: no /cost page covers P2P lending platforms. Not used: client names, NDA, fixed price, 24/7, uptime, awards, "compliant". Not legal advice; ClickMasters is an engineering firm. External facts are dated and sourced (file 06).
-->

# Blockchain P2P Lending Platform Development: Loan Notes and Servicing

**A peer-to-peer (P2P) lending platform, also called a marketplace lending platform, matches people or businesses who want to borrow with individuals and institutions who want to lend, gets each loan made (in the US usually by a partner bank), and pays lenders back as borrowers repay. We build those platforms for US lenders, fintechs and loan marketplaces: the application and matching engine, loan notes or whole-loan sales, servicing, payments and collections, with a shared, tamper-evident loan and payment record where blockchain helps. Money still moves through bank accounts, and nothing on this page is legal advice.**

**[Book a Free Strategy Call](/contact)** · [See the US rules a P2P lending platform must meet](#us-rules-that-shape-a-p2p-lending-platform)

- Building blockchain systems since 2022
- 1,000+ projects delivered
- You own the code, the loan data and the accounts

> - **Who this is for:** founders, product, credit, operations and technology leads at marketplace lenders, fintechs adding a lending marketplace, partner banks reviewing a program, and loan servicers.
> - **The short version:** in the US, the notes a P2P platform sells to lenders are securities, the loans are consumer or business credit with their own disclosure, fair lending and credit reporting rules, and most platforms lend through a partner bank. The engineering has to carry all three. Blockchain can give the bank, the platform, investors and a backup servicer one record of every loan and payment; it does not replace any of those rules.
> - **What this page is not:** pooled DeFi lending markets, where wallets supply crypto to a smart contract and borrowers post crypto collateral, are on our [DeFi development company](/services/defi-development-company) page. Crypto-backed loans offered by fintechs are on our [blockchain for fintech](/industries/blockchain-development-fintech) page.

---

## What a P2P Lending Platform Does, and How It Differs From DeFi Lending

A P2P platform lends to identified borrowers on the strength of their credit, and lenders hold a claim on specific loans. A DeFi money market lends to anonymous wallets against crypto collateral, and lenders hold a share of a pool. They solve different problems and fall under different rules:

| Question | P2P (marketplace) lending platform | Pooled DeFi lending market |
|---|---|---|
| Who borrows | Identified consumers or small businesses, after an application and identity checks | Any wallet that posts enough crypto collateral |
| How loans are priced | Credit grade from underwriting, set by the lending bank's credit policy | Pool interest rate set by utilization |
| Security for the loan | Usually unsecured; the borrower's credit and income | Crypto collateral above the loan value, liquidated if prices fall |
| What a lender holds | A note or whole loan tied to specific borrower loans | A token representing a share of the pool |
| What happens on non-payment | Reminders, hardship plans, collections, charge-off, credit reporting | Automatic liquidation of collateral |
| Main US rules | Securities law for the notes; state lending and broker licences; TILA, ECOA, FCRA and collection rules | Depends on the design; see our DeFi page |

The rest of this page is about the first column.

## What Happened to US Peer-to-Peer Lending

The two best-known US platforms show why the model looks the way it does today. These are public examples only; we have no relationship with either company.

| Event | What happened (checked 9 December 2026) |
|---|---|
| SEC order against Prosper, November 2008 | The SEC found that the loan notes Prosper sold to lenders were securities and that Prosper had sold them without registration from January 2006 to October 2008 ([Release 33-8984](https://www.sec.gov/news/digest/2008/dig112408.htm)). Prosper consented without admitting or denying the findings, and its notes were later registered with the SEC |
| Prosper today | Prosper Funding LLC still offers Borrower Payment Dependent Notes under an SEC registration ([prospectus dated 2 December 2026](https://www.sec.gov/Archives/edgar/data/0001416265/000141626526000043/prospectus-december2026.htm)). Each series is paid only from payments on one borrower loan; the loans are originated by WebBank, a Utah-chartered industrial bank, and sold to Prosper Funding; the servicing fee is 1% a year; the prospectus says no trading platform currently exists for the notes, and some states add investor suitability standards |
| LendingClub | Registered its member payment dependent notes with the SEC in 2008. After acquiring a bank, it [retired its notes platform on 31 December 2020](https://www.finextra.com/pressarticle/84439/lendingclub-sunsets-notes-platform), saying notes were not economically practical under a banking framework; existing notes are serviced until they mature |
| State securities regulators | NASAA adopted a [Statement of Policy on peer-to-peer lending](https://www.nasaa.org/wp-content/uploads/2022/09/NASAA-Peer-to-Peer-Lending-Statement-of-Policy-9-18-2022.pdf) on 18 September 2022. It treats the platform as the issuer of the debt securities and generally requires public offerings to be secured by a trust indenture |

The lesson is that "peer-to-peer" in the US now usually means a platform that sells registered notes or whole loans, often to institutions, with a bank making the loans. A platform that skips the securities and lending questions does not stay open long. We design for the model your counsel chooses.

## US Rules That Shape a P2P Lending Platform

The position as of 9 December 2026. Your counsel decides which rules apply to your program and states; this table shows what each one means for the software.

| Rule | What it says | What the platform must do |
|---|---|---|
| Securities Act of 1933 (see the SEC's [Prosper order](https://www.sec.gov/news/digest/2008/dig112408.htm)) and state securities laws ([NASAA statement of policy](https://www.nasaa.org/wp-content/uploads/2022/09/NASAA-Peer-to-Peer-Lending-Statement-of-Policy-9-18-2022.pdf)) | Notes that pay lenders from borrower payments have been treated as securities; offerings need registration or an exemption, and some states add investor standards | Investor onboarding by offering type (registered notes, accredited investors only, or institutional whole loans), state-by-state availability and suitability checks, investor limits enforced in the platform |
| SEC staff [Statement on Tokenized Securities](https://www.cooley.com/news/insight/2026/2026-02-04-statement-on-tokenized-securities) (28 January 2026) | A security recorded on a blockchain is still a security; the statement creates no new exemption | Tokenized notes, if used, follow the same registration, transfer agent and transfer restriction rules as paper notes. Transfers only between approved holders |
| State lending and broker licences (for example the [California Financing Law](https://dfpi.ca.gov/california-financing-law/about-california-financing-law/)) | Many states require a licence to make, arrange or broker consumer or commercial loans, and cap rates or fees | Product rules set per state: rate caps, fees, loan sizes and which entity is the lender; licence status checked before an application is taken in that state |
| Bank partnership model | Most platforms lend through a bank that exports its home-state rate. After [Madden v. Midland](https://www.americanbar.org/groups/business_law/resources/business-lawyer/2022-spring/fintech-regulation-how-true-lender-valid-when-made-fight-about-usury-impact-fintech-business-models) (2d Cir. 2015), the OCC and FDIC adopted "valid when made" rules in 2020 ([12 CFR 7.4001(e)](https://www.law.cornell.edu/cfr/text/12/7.4001)); the OCC's 2020 "true lender" rule was repealed by [Public Law 117-24](https://www.congress.gov/117/plaws/publ24/PLAW-117publ24.htm) on 30 June 2021; and in November 2025 the Tenth Circuit [allowed Colorado's opt-out](https://www.mayerbrown.com/en/insights/publications/2025/11/didmca-opt-out-update-tenth-circuit-reverses-colorado-preliminary-injunction) to apply to loans by out-of-state state-chartered banks to Colorado borrowers, a case still in litigation in 2026 | The bank approves the credit policy and makes the loan in its own systems; the platform records who decided what. Rate logic can change by borrower state without a rebuild |
| Bank third-party risk guidance ([final interagency guidance, June 2023](https://www.federalregister.gov/documents/2023/06/09/2023-12340/interagency-guidance-on-third-party-relationships-risk-management); a [replacement was proposed on 11 September 2026](https://www.federalregister.gov/documents/2026/09/15/2026-18859/proposed-third-party-risk-management-guidance)) | Partner banks must oversee the fintechs they work with | Reports, audit logs and data access the bank needs to oversee the program, and a plan for a backup servicer |
| Truth in Lending Act, [Regulation Z 12 CFR 1026.17](https://www.consumerfinance.gov/rules-policy/regulations/1026/17/) | Closed-end consumer credit disclosures (APR, finance charge, payment schedule) in writing, in a form the borrower can keep, before the loan is made | Disclosures generated from the same loan terms that are recorded and funded, versioned and stored, and shown before the borrower signs |
| Equal Credit Opportunity Act, [Regulation B 12 CFR 1002.9](https://www.consumerfinance.gov/rules-policy/regulations/1002/9/) | Notice of the decision within 30 days of a completed application; reasons for a denial must be specific. The CFPB [said in Circular 2023-03](https://files.consumerfinance.gov/f/documents/cfpb_adverse_action_notice_circular_2023-09.pdf) this applies to complex models too | Every decision stores the model version and the reasons it produced, mapped to plain-language reasons the borrower receives |
| Fair Credit Reporting Act, [Regulation V 12 CFR 1022.42](https://www.consumerfinance.gov/rules-policy/regulations/1022/42/) | Lenders that report to credit bureaus need written policies for the accuracy and integrity of what they report, and must handle disputes | Credit bureau reporting from the servicing record, with corrections and dispute handling. Credit data does not go on a public chain, where it cannot be corrected |
| Electronic Fund Transfer Act, [Regulation E 12 CFR 1005.10(e)](https://www.consumerfinance.gov/rules-policy/regulations/1005/10/) | A lender may not require repayment by preauthorized electronic transfers as a condition of the loan | Autopay offered, never required; other ways to pay built in |
| Fair Debt Collection Practices Act, Regulation F (12 CFR 1006, [in force since 30 November 2021](https://fdic.gov/consumer-compliance-examination-manual/vii-3-fair-debt-collection-practices-act)) | Applies to third-party collectors and to servicers of loans that were already in default when they took them on | Collection contacts, limits and validation notices handled in the collection agency's system or ours, with the history kept with the loan |
| Military Lending Act, [32 CFR 232.4](https://www.law.cornell.edu/cfr/text/32/232.4) | Caps the military annual percentage rate at 36% for covered service members and their dependents | Covered-borrower check at application and pricing that cannot exceed the cap |

Identity checks and anti-money-laundering programs apply to borrowers and lenders as well; which rules apply depends on whether the platform, the bank or a broker-dealer holds each relationship.

## Borrower-Lender Matching and Loan Notes

Matching is the part people call peer-to-peer. In the bank partnership model, a loan moves through the platform like this:

1. **Application:** the borrower applies in the platform's app. Identity, income and credit checks run under the bank's credit policy.
2. **Decision:** the model grades the loan and sets the rate within the bank's rules, or declines with specific reasons.
3. **Listing:** an approved loan is listed for lenders with its grade, term and rate, and no information that identifies the borrower.
4. **Commitments:** lenders commit amounts to the listing, or an institution buys the whole loan. The platform checks each lender's limits and state eligibility.
5. **Origination:** once the loan is fully committed, the bank makes the loan and pays the borrower.
6. **Sale and notes:** the bank sells the loan to the platform, which issues notes to the committed lenders; each note pays only from payments on that loan, less the servicing fee.

Two design choices decide much of the build. **Retail notes or whole loans:** notes sold to individuals usually need an SEC registration or an exemption; whole loans sold to institutions avoid retail note offerings but need loan sale agreements, data tapes and reporting. **Fractions:** if lenders can spread small amounts across many loans, every payment has to be split exactly across many note holders, and every cent of rounding has to land somewhere on purpose. If loans are pooled and sold to investors in classes, the payment waterfall is a separate design, covered on our [multi-tranche architecture](/services/asset-tokenization-multi-tranche-architecture) page.

## Servicing, Payments and Collections

Servicing is where most of the work in a lending platform sits, and where a shared record earns its place.

| Stage | What the platform does |
|---|---|
| Payment due | Reminders; autopay if the borrower chose it; card, bank transfer or check as alternatives |
| Payment received | Split into principal, interest and fees by the note terms, then into each lender's share after the servicing fee |
| Payment returned | A returned bank debit reverses the payment as a new entry; lenders' balances and statements follow |
| Late | Late fees within state limits, hardship and payment plans, and accurate credit bureau reporting |
| Default | Charge-off under the written policy; placement with a collection agency or debt sale, with the loan history sent along |
| Paid off or charged off | Final statements for borrowers and lenders, tax forms, and the loan closed in every system |

A **backup servicer** is the plan for the day the platform cannot service its loans. It needs the full loan file and payment history to take over, which is the part a shared ledger makes easier: the backup servicer, the bank and the trustee hold the same record as the servicer, entry by entry.

## Where Blockchain Helps in P2P Lending, and Where It Does Not

| Use | Helps | Does not help |
|---|---|---|
| Loan and payment record | One append-only record of terms, payments, reversals and status that the bank, platform, trustee, investors and backup servicer can all check | Making the record correct; the servicer still posts it |
| Notes and investor holdings | A register of who holds which notes, with transfers allowed only between approved holders | Creating a secondary market; tokenized notes are still securities |
| Payments to lenders | Stablecoin payouts where your bank and counsel approve them | Borrower payments, which come by bank transfer or card |
| Credit scoring | Nothing; see the next section | Putting credit data or scores on a public chain |
| Audit and bank oversight | Evidence of when each entry was made and by whom | Replacing the bank's own systems of record |

A database with good audit logs does much of this. A shared ledger is worth it when several independent firms (a bank, a platform, a trustee, a backup servicer, institutional buyers) need the same record and no one of them should control it alone.

### A shared loan and payment record

This sketch records loan terms by hash and each payment as an entry; a returned payment is a new entry that points at the original, never an edit. It holds no money and no personal data:

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import {AccessControl} from "@openzeppelin/contracts/access/AccessControl.sol";

/// Illustrative sketch, not tested or audited. A shared, append-only record
/// of loan terms and payment postings for a marketplace lending program.
/// Cash moves through bank accounts; this contract only records what the
/// servicer posted. No borrower names, account numbers or credit data:
/// loans are keyed by an opaque ID and documents are referenced by hash.
contract LoanRecordLedger is AccessControl {
    bytes32 public constant SERVICER_ROLE = keccak256("SERVICER_ROLE");

    enum Status { None, Current, Delinquent, ChargedOff, PaidOff }

    struct Loan {
        bytes32 termsHash;   // hash of the signed note and TILA disclosure
        Status status;
        uint32 postings;     // number of payment entries, reversals included
    }

    mapping(bytes32 => Loan) public loans;

    event LoanRegistered(bytes32 indexed loanId, bytes32 termsHash);
    event PaymentPosted(
        bytes32 indexed loanId, uint32 indexed seq, uint64 effectiveDate,
        uint128 principalCents, uint128 interestCents, uint128 feeCents, bytes32 evidenceHash
    );
    event PaymentReversed(bytes32 indexed loanId, uint32 indexed seq, uint32 reversesSeq, bytes32 reasonHash);
    event StatusChanged(bytes32 indexed loanId, Status from, Status to, bytes32 reasonHash);

    constructor(address admin, address servicer) {
        _grantRole(DEFAULT_ADMIN_ROLE, admin);   // e.g. the trustee or program owner
        _grantRole(SERVICER_ROLE, servicer);     // a backup servicer can be added later
    }

    function registerLoan(bytes32 loanId, bytes32 termsHash) external onlyRole(SERVICER_ROLE) {
        require(loans[loanId].status == Status.None, "exists");
        require(termsHash != bytes32(0), "no terms");
        loans[loanId] = Loan(termsHash, Status.Current, 0);
        emit LoanRegistered(loanId, termsHash);
    }

    function postPayment(
        bytes32 loanId, uint64 effectiveDate, uint128 principalCents,
        uint128 interestCents, uint128 feeCents, bytes32 evidenceHash
    ) external onlyRole(SERVICER_ROLE) returns (uint32 seq) {
        Loan storage l = loans[loanId];
        require(l.status != Status.None && l.status != Status.PaidOff, "not open");
        seq = ++l.postings;
        emit PaymentPosted(loanId, seq, effectiveDate, principalCents, interestCents, feeCents, evidenceHash);
    }

    /// A returned ACH debit is a new entry that points at the original,
    /// never an edit, so investors and auditors see both.
    function reversePayment(bytes32 loanId, uint32 reversesSeq, bytes32 reasonHash)
        external onlyRole(SERVICER_ROLE) returns (uint32 seq)
    {
        Loan storage l = loans[loanId];
        require(l.status != Status.None, "unknown loan");
        require(reversesSeq != 0 && reversesSeq <= l.postings, "bad seq");
        seq = ++l.postings;
        emit PaymentReversed(loanId, seq, reversesSeq, reasonHash);
    }

    function setStatus(bytes32 loanId, Status to, bytes32 reasonHash) external onlyRole(SERVICER_ROLE) {
        Loan storage l = loans[loanId];
        require(l.status != Status.None && to != Status.None && to != l.status, "bad status");
        emit StatusChanged(loanId, l.status, to, reasonHash);
        l.status = to;
    }
}
```

A production version would also stop a reversal from being reversed twice, use a private or permissioned network if the bank prefers, and let the trustee add or remove a servicer. Loan IDs must not be derived from anything that identifies the borrower. The sketch compiles with Solidity 0.8.28 and OpenZeppelin Contracts 5.4.0; it is illustrative, not tested or audited.

## Credit Data, Scoring and Adverse Action

A common proposal is an on-chain credit score: a public profile per borrower wallet, raised for on-time payments and cut for late ones. The design has deep problems:

- **Wrong numbers:** fixed-point schemes are easy to get backwards, for example a floor that resets a low score to 300 after a late payment or a default, raising it.
- **No reasons:** a score that moves by fixed points cannot give the specific reasons Regulation B requires when credit is denied.
- **No corrections:** credit reporting has to handle disputes and fix errors. A public chain keeps the wrong entry forever and shows it to anyone.
- **No identity:** a wallet is not a person. A borrower with a bad history opens a new wallet.

What works instead: underwriting runs in the platform under the bank's credit policy, using credit reports with a permissible purpose and any alternative data your counsel approves. Each decision stores the model version, the inputs used and the reasons, and declined applicants get a notice with specific reasons. Payment history is reported to credit bureaus from the servicing record, where it can be corrected. If you want a ledger here, it records that a decision was made and which model version made it, by hash, never the score or the data.

## Mistakes We Correct

These come up when we review lending platforms:

- **Credit scores on a public chain.** They cannot be corrected or kept private. Keep credit data in your systems and record only hashes and events.
- **Notes treated as "just a marketplace feature".** Notes that pay lenders from borrower payments have been treated as securities since 2008. Decide the offering model with counsel before building investor onboarding.
- **One rate for every state.** Licences, rate caps and the bank partnership analysis differ by state and are still changing; rates must be configurable per state.
- **Autopay as a condition of the loan.** Regulation E does not allow it. Offer it; do not require it.
- **Payments edited in place.** A returned payment that overwrites the original breaks lender statements and audits. Reverse with a new entry.
- **No backup servicer plan.** If the platform cannot service loans, lenders and the bank need someone who can, with the full record.

## Who Does What

| Task | Us | You and your partners |
|---|---|---|
| Borrower and lender apps, matching engine, servicing and reporting | We build them | You set the product rules |
| Credit policy and final credit decisions | We build the decision engine and its records | The lending bank, or you if you lend under your own licences |
| Securities offering, lending licences, state law and fair lending review | We build to what counsel decides | Your counsel and compliance team |
| Loan origination and funding | We integrate with the bank's systems | Your partner bank |
| Payments, bank accounts and payouts | We integrate with your payment and banking providers | Your bank and payment providers |
| Credit bureau reporting | We build the reporting files and dispute tools | You, as the furnisher, with the bureaus |
| Collections after default | We build the hand-off and history | Your collection agency or debt buyer |

## How We Build It

You talk to one project lead from discovery to launch and after. We work in four ways:

- **Full build:** borrower and lender apps, matching, servicing, investor reporting and the shared loan record, integrated with your bank, payment and credit data providers.
- **Team extension:** our engineers join your team to build servicing, notes or ledger components.
- **Architecture only:** a design your team builds: data model, money flows, the on-chain and off-chain split, and the records your bank and counsel need.
- **Takeover or rescue:** we review a lending platform that is stuck (a servicing backlog, a ledger that does not reconcile, a partner bank asking for records) and fix or migrate it. Inherited code starts with a [blockchain technical due diligence](/tools/blockchain-technical-due-diligence) review.

How an engagement runs:

1. **Discovery:** borrowers and loan types, states, the lending entity or partner bank, the investor model, and what counsel has decided.
2. **Specification:** each rule (rates by state, eligibility, investor limits, fee splits, late fees, charge-off) written down with its owner.
3. **Build and integration:** apps, decision engine, servicing, the shared record, and links to the bank, payments, credit bureaus and identity checks.
4. **Testing:** payments split to the cent across many note holders, returned payments, late and hardship cases, state rules, adverse action notices and a backup servicer taking over.
5. **Launch:** smart contracts are independently audited on a frozen commit before launch; see our [smart contract audit process](/process/smart-contract-audit-process).
6. **After launch:** new states, products and rule changes go through the same review; see [blockchain maintenance and support](/services/blockchain-post-launch-support).

You own the code, the contracts and admin keys, the loan data and the accounts throughout.

## Cost

None of our published cost guides covers a P2P lending platform, so we do not quote a starting figure here. Cost depends mostly on the investor model (registered notes, accredited investors or whole loans), the number of states, whether a bank partner's systems are already in place, how much servicing and collections you build rather than buy, and whether you add a shared ledger at all. Our [blockchain development cost guide](/cost/blockchain-development-cost) explains how we estimate projects in general. You get a written scope and estimate after a first call; licensing, legal, bank partner and data provider fees are separate.

## Related

- [DeFi development company](/services/defi-development-company) for pooled lending markets and other DeFi protocols.
- [Blockchain for fintech](/industries/blockchain-development-fintech) for crypto-backed loans, stablecoin payments and payouts.
- [Blockchain for financial services](/industries/blockchain-development-finance) for banks and asset managers.
- [Private credit tokenization](/services/private-credit-tokenization) for tokenized private credit funds and debt.
- [Multi-tranche tokenization architecture](/services/asset-tokenization-multi-tranche-architecture) for loan pools sold in classes with a payment waterfall.
- [Smart contract audit process](/process/smart-contract-audit-process) for how contracts are checked before launch.
- [P2P lending servicer migration](/blogs/p2p-lending-backup-servicer-migration) for moving active loans to a backup or new servicer without losing payment history.
- [Tokenized private credit platform design](/blogs/tokenized-private-credit-platform-design) for how lending marketplaces, tokenized credit vehicles and on-chain pools differ, and how repayments reach investors.
- [Blockchain loan management system](/blogs/blockchain-loan-management-system) for repayment schedules, payment allocation, payoff quotes, exact lender splits and ACH returns after lenders are paid.

## FAQ

### What is a P2P lending platform?

A platform that matches borrowers with individuals or institutions who lend to them, gets each loan made, usually through a partner bank in the US, and passes borrower payments back to lenders less a servicing fee. It is also called marketplace lending.

### Are P2P lending notes securities in the US?

They have been treated as securities since the SEC's November 2008 order against Prosper, which found its loan notes were securities sold without registration. Platforms sell registered notes, notes under an exemption, or whole loans to institutions. Counsel decides the model; this is not legal advice.

### How is P2P lending different from DeFi lending?

P2P lending makes credit-based loans to identified borrowers, and lenders hold claims on specific loans. DeFi lending markets lend to wallets against crypto collateral that is liquidated automatically, and lenders hold a share of a pool. The rules, risks and build are different.

### Do P2P lending platforms need a licence?

Usually, unless a partner bank makes the loans, and often even then. Many states license lenders and loan brokers and cap rates and fees, and the investor side needs securities registration or an exemption. Which licences apply depends on the model and states; counsel should confirm.

### What does blockchain add to a P2P lending platform?

A shared, append-only record of loan terms, payments, reversals and status that the bank, platform, trustee, investors and a backup servicer can all check, and optionally a register of note holders. Money still moves through bank accounts, and the rules on securities and lending still apply.

### Can credit scores be stored on a blockchain?

They should not be on a public chain. Credit reporting has to handle disputes and correct errors, decisions need specific reasons, and credit data is private. Keep scores and data in your systems and record only hashes of decisions and the model version used.

### Can lenders sell their notes to other investors?

Only if a trading venue and the right securities approvals exist. Prosper's December 2026 prospectus says no trading platform currently exists for its notes. Tokenized notes are still securities, so transfers need the same restrictions.

### Who services the loans if the platform fails?

A backup servicer named in advance, with access to the full loan file and payment history. Partner banks and investors usually ask for one. A shared ledger helps because the backup servicer already holds the same record.

### Can a P2P platform require borrowers to use autopay?

No, not for consumer loans. Regulation E bars making a loan conditional on repayment by preauthorized electronic transfers. Platforms can offer autopay, including a rate discount if counsel approves, but must allow other ways to pay.

### How much does it cost to build a P2P lending platform?

We do not publish a starting figure for P2P lending platforms. Cost depends on the investor model, the number of states, the bank partner's systems, how much servicing you build, and whether you add a shared ledger. You get a written scope and estimate after a first call.

## Plan Your Lending Platform

Tell us who borrows and who lends, which states you lend in, whether a partner bank makes the loans, and what your counsel has decided about notes or whole-loan sales. A solution architect will show you where a shared ledger helps, where a database is enough, and which records your bank and investors will ask for.

**[Book a Free Strategy Call](/contact)**
