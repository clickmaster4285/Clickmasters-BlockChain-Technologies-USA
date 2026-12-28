<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research in 01–07; fact-check in 06)
Page type: service depth page under /services/asset-tokenization-platform (no nav item). Owns real estate crowdfunding on blockchain: Regulation Crowdfunding and Regulation A+ property offerings to the public, the funding portal or broker-dealer that runs them, investment limits, the Rule 501 one-year resale restriction in the token, the qualified third party that holds funds, and investor records after the raise (Form C annual reports, registered transfer agent, Rule 12g-6). Property tokenization in general stays on /services/real-estate-tokenization-platform; REIT shares (including Regulation A REITs) stay on /services/blockchain-reit-tokenization.
SEO title: Blockchain Real Estate Crowdfunding Platform | ClickMasters
Meta description: Blockchain real estate crowdfunding for Reg CF and Reg A+ raises: investment limits, a one-year resale lock in the token and on-chain investor records.
URL: /services/blockchain-real-estate-crowdfunding
Breadcrumb: Home › Services › Real Estate Crowdfunding on Blockchain
Primary keyword: blockchain real estate crowdfunding (secondary: real estate crowdfunding blockchain, real estate crowdfunding platform development, tokenized real estate crowdfunding, Reg CF real estate offering, Regulation Crowdfunding real estate, Reg A+ real estate crowdfunding, funding portal software, Reg CF investment limits, Reg CF resale restriction token)
Not targeted (owned elsewhere): "real estate tokenization platform" / "property tokenization platform" / "fractional real estate tokens" (/services/real-estate-tokenization-platform), "asset tokenization platform" (/services/asset-tokenization-platform, pillar), "blockchain for real estate" / "real estate tokenization" what-is and is-it-legal (/industries/blockchain-development-real-estate), "how to tokenize real estate" (/howto/how-to-tokenize-real-estate), "REIT tokenization" and Regulation A REITs (/services/blockchain-reit-tokenization), "multi-tranche tokenization" / waterfalls (/services/asset-tokenization-multi-tranche-architecture), "private equity fund tokenization" (/services/blockchain-private-equity-venture-capital), "blockchain for real estate agents" (/services/blockchain-development-real-estate-agents), "asset tokenization cost" / "real estate tokenization cost" (/cost/asset-tokenization-cost), "Reg D vs Reg A+ vs Reg CF" (/comparison/regulation-d-vs-regulation-a-plus-vs-cf), "asset tokenization legal structure" (/process/asset-tokenization-legal-structure), "hire security token developer" (/hire/hire-security-token-developer).
Company claims: approved "since 2022", "1,000+ projects", US focus, one project lead, client owns code/keys/data/accounts, independent audit of a frozen commit before launch, four ways to work, written scope and estimate after a first call. No sponsor, portal, broker-dealer or transfer agent clients claimed; no platform is named. Price: labelled starting points copied from /cost/asset-tokenization-cost. Not used: client names, NDA, fixed price, 24/7, uptime, awards, partnerships, "compliant". Not legal, tax or investment advice; we are not a funding portal, broker-dealer, transfer agent, investment adviser, custodian or law firm. External facts are dated and sourced (file 06).
-->

# Blockchain Real Estate Crowdfunding: Reg CF and Reg A+ Platforms

**Blockchain real estate crowdfunding means raising money for a property from the public, under Regulation Crowdfunding or Regulation A+, and recording the investors' interests as tokens on a ledger that the issuer or its transfer agent keeps in step with the official register. We build that software for US real estate sponsors, funding portals and broker-dealers: the offering and commitment flow, investment limit checks, a token that enforces the one-year resale restriction, and the investor records an issuer needs for years after the raise. We are an engineering firm, not a funding portal, broker-dealer or transfer agent, and nothing on this page is legal or investment advice.**

**[Book a Free Strategy Call](/contact)** · [See how the one-year resale restriction works in the token](#the-one-year-resale-restriction-in-the-token)

- Building blockchain systems since 2022
- 1,000+ projects delivered
- You own the code, contracts, keys and investor data

> - **Who this is for:** real estate sponsors raising from non-accredited investors under Regulation Crowdfunding or Regulation A+, funding portals and broker-dealers that list property offerings, and teams building a crowdfunding platform of their own.
> - **The short version:** a crowdfunding raise is a securities offering with fixed rules: a $5,000,000 cap in 12 months under Regulation CF, investment limits per investor, one intermediary, money held by a bank or broker-dealer until the close, and a one-year resale restriction. A ledger can enforce the parts that happen after the close and keep a clean record of the rest. It does not replace the intermediary, and it does not make property interests liquid.
> - **What this page is not:** the general property tokenization stack (SPVs, rent payouts, transfer rules for any exemption) is on our [real estate tokenization platform](/services/real-estate-tokenization-platform) page; tokenized REIT shares, including Regulation A REITs, are on [REIT tokenization](/services/blockchain-reit-tokenization); the step-by-step legal route is in [how to tokenize real estate](/howto/how-to-tokenize-real-estate).

---

## What Blockchain Real Estate Crowdfunding Covers, and What It Does Not

"Real estate crowdfunding" is used loosely. Many platforms that call themselves crowdfunding sell only to accredited investors under Regulation D. This page uses the term in its regulatory sense: offerings that non-accredited members of the public can buy, under the Regulation Crowdfunding exemption in Securities Act Section 4(a)(6) or under Regulation A. That makes it a different build from other property tokenization:

| | Property tokenization in general | Real estate crowdfunding (this page) |
|---|---|---|
| Who can invest | Usually accredited investors under Rule 506 | The public, within investment limits |
| How much can be raised | No cap under Rule 506 | $5,000,000 in 12 months under Reg CF; $20,000,000 or $75,000,000 under Reg A Tier 1 or Tier 2 |
| Who sells | The sponsor, often with a broker-dealer | Under Reg CF, exactly one registered funding portal or broker-dealer |
| Where the money waits | Agreed in the offering documents | Under Reg CF, with a qualified third party (a bank, credit union or broker-dealer) until the close |
| Resale | Restricted securities under Rule 144 | One-year restriction under Rule 501 of Reg CF; Reg A securities are not restricted securities |
| Reporting after the raise | Usually none to the SEC | Annual report on Form C (Reg CF); annual, semiannual and current reports (Reg A Tier 2) |

The SEC staff set the frame for tokens on 28 January 2026: the format in which a security is issued, including whether its records are on-chain or off-chain, "does not affect application of the federal securities laws" ([SEC staff statement on tokenized securities](https://www.sec.gov/newsroom/speeches-statements/corp-fin-statement-tokenized-securities-012826-statement-tokenized-securities)). A tokenized Reg CF interest is a Reg CF security, with every rule that applies to one.

## Regulation CF and Regulation A+ Rules the Platform Has to Enforce

These are the federal rules that shape the software. Checked on 10 December 2026 against the regulation linked; your securities counsel confirms how each applies to your offering, and state rules apply as well.

| Rule | What it says | What the software must do |
|---|---|---|
| Offering cap, [17 CFR 227.100(a)(1)](https://www.law.cornell.edu/cfr/text/17/227.100) | No more than $5,000,000 sold under Reg CF in 12 months, counting the issuer and entities it controls or is under common control with | Total every Reg CF sale by the issuer group over a rolling 12 months |
| Investment limits, 227.100(a)(2) | For investors who are not accredited: the greater of $2,500 or 5% of the greater of annual income or net worth if either is below $124,000; otherwise 10% of the greater, capped at $124,000. Measured across all Reg CF issuers in 12 months. No limit for accredited investors | A limit per investor, from their representations, checked before each commitment |
| One intermediary, 227.100(a)(3) | An offering, and any concurrent Reg CF offering, uses one intermediary only | One portal or broker-dealer of record per offering; no second sales channel |
| Ineligible issuers, 227.100(b) | Excludes non-US issuers, Exchange Act reporting companies, investment companies and companies excluded from that definition by Investment Company Act Section 3(b) or 3(c), bad actors, and issuers behind on Reg CF annual reports | Eligibility recorded per issuer and per property vehicle before a listing goes live |
| Advertising, [17 CFR 227.204](https://www.law.cornell.edu/cfr/text/17/227.204) | Outside the platform, the issuer may publish only a notice limited to the offering terms and basic issuer details, directing investors to the intermediary's platform | Offering terms, updates and investor questions live on the platform; the issuer is labelled as the issuer in every post |
| Funds, [17 CFR 227.303(e)](https://www.law.cornell.edu/cfr/text/17/227.303) | A funding portal has investors send money directly to a qualified third party: a registered broker-dealer, bank or credit union. Funds go to the issuer only when the target is met, the cancellation period has passed and at least 21 days after the offering information was made public | Commitments recorded on the platform; money moves through the qualified third party's account, not the portal's or ours |
| Cancellation, [17 CFR 227.304](https://www.law.cornell.edu/cfr/text/17/227.304) | Investors may cancel for any reason until 48 hours before the deadline; a material change needs reconfirmation within five business days or the commitment is cancelled and refunded | Commitment states (open, cancelled, reconfirmed, refunded) with timestamps |
| Resale, [17 CFR 227.501](https://www.law.cornell.edu/cfr/text/17/227.501) | For one year from issuance, the securities may be transferred only to the issuer, an accredited investor, in a registered offering, or to a family member or trust, or on death or divorce | A one-year lock in the token, with recorded exceptions (see below) |
| Annual report, [17 CFR 227.202](https://www.law.cornell.edu/cfr/text/17/227.202) | Filed and posted on the issuer's website within 120 days after each fiscal year end, until a condition ends the duty (for example fewer than 300 holders of record after at least one report) | Holder-of-record counts and year-end data exported from the register |
| Holder count, [17 CFR 240.12g-6](https://www.law.cornell.edu/cfr/text/17/240.12g-6) | Reg CF securities are left out of the Section 12(g) holder count only if the issuer is current in its annual reports, has total assets of $25 million or less, and uses a transfer agent registered under Exchange Act Section 17A(c) | Register kept by, or reconciled with, a registered transfer agent; total assets watched every year |
| Reg A tiers, [17 CFR 230.251](https://www.law.cornell.edu/cfr/text/17/230.251) | Tier 1: up to $20,000,000 in 12 months. Tier 2: up to $75,000,000. In a Tier 2 offering not listed on an exchange, a non-accredited natural person may buy no more than 10% of the greater of annual income or net worth | Tier and limits per offering; the 10% check at subscription |
| Reg A reports, [17 CFR 230.257](https://www.law.cornell.edu/cfr/text/17/230.257) | Tier 1: an exit report on Form 1-Z within 30 days after the offering ends. Tier 2: annual (1-K), semiannual (1-SA) and current (1-U) reports | Data for each report from the register and the distribution records |

Two points matter more for property than for other issuers:

- **The investment company exclusion.** Regulation CF is closed to companies that are investment companies or that rely on an exclusion in Section 3(c) of the Investment Company Act. A vehicle that owns and operates a building is usually an operating company. A vehicle that holds mortgages or interests in other real estate entities may rely on Section 3(c)(5)(C), and then it cannot use Regulation CF. Regulation A excludes only investment companies registered or required to be registered, and business development companies ([17 CFR 230.251(b)(4)](https://www.law.cornell.edu/cfr/text/17/230.251)). Counsel decides which side of the line each vehicle sits on, before the platform lists it.
- **The $25 million asset test.** A property vehicle can pass $25 million in total assets with one building. Above that, the Reg CF holders start counting toward Section 12(g) registration after a transition period. The register has to say how many holders of record there are on any day.

## Who Runs the Offering: Funding Portal, Broker-Dealer or Issuer

A Regulation CF offering must run through one intermediary: a registered broker-dealer or a funding portal. A funding portal registers with the SEC on Form Funding Portal and becomes a member of FINRA; registration takes effect on the later of 30 days after the SEC receives it or the date FINRA approves membership ([17 CFR 227.400](https://www.law.cornell.edu/cfr/text/17/227.400); [FINRA, Funding Portals](https://www.finra.org/registration/funding-portals)). The registration is with the SEC and the membership is with FINRA; a portal does not register with FINRA.

By statute a funding portal may not offer investment advice or recommendations, solicit purchases of the securities on its platform, pay for that solicitation, or "hold, manage, possess, or otherwise handle investor funds or securities" ([Exchange Act Section 3(a)(80), 15 U.S.C. 78c](https://www.law.cornell.edu/uscode/text/15/78c)). That one sentence decides much of the architecture. A portal cannot run custodial wallets for investors, cannot hold the stablecoin that pays for a subscription, and cannot be the party that moves tokens between investors.

What we build depends on which of three positions you are in:

| You are | What the software covers | What stays with others |
|---|---|---|
| **A sponsor raising on an existing portal** | The property vehicle's token and register, the link to the portal's investor and commitment data, the record after the close, distributions and annual report data | The portal runs the offering; the qualified third party holds funds; counsel writes the Form C |
| **A funding portal or broker-dealer listing property offerings** | Listing pages, issuer onboarding, investor accounts and limit checks, commitment and cancellation flows, communication channels, the hand-off to the qualified third party and to each issuer's record keeper | Your registration, FINRA membership, compliance program and supervisory procedures |
| **A sponsor using Regulation A+** | Offering pages, subscription and limit checks, the token and register, report data for Form 1-K, 1-SA and 1-U or the Tier 1 exit report | SEC qualification of the offering statement; state registration for Tier 1; any broker-dealer you engage |

Regulation A does not have Regulation CF's one-intermediary condition; whether you need a broker-dealer for the way you sell is a question for counsel. Tier 2 investors are treated as "qualified purchasers" for state law ([17 CFR 230.256](https://www.law.cornell.edu/cfr/text/17/230.256)), which preempts state registration of the offering; Tier 1 offerings still register with each state where they are sold.

## The Offering Flow on a Ledger: Commitments, Escrow and Closing

A Reg CF offering has a fixed shape: a target, a deadline, commitments that can be cancelled, and money that waits with a third party. We keep that shape and put the ledger where it helps, after the money has moved:

1. **Listing.** The issuer's Form C information is published on the platform. The 21-day clock for releasing funds starts when that information is public.
2. **Investor account and limit.** The investor gives income, net worth, accredited status and other Reg CF investments in the last 12 months. The intermediary may rely on those representations unless it has reason to question them, and must have a reasonable basis for believing each commitment is within the limit.
3. **Commitment.** The investor commits an amount and sends funds directly to the qualified third party. The commitment is recorded with its time; it can be cancelled until 48 hours before the deadline.
4. **Material change.** If the terms change materially, every committed investor is told and must reconfirm within five business days, or the commitment is cancelled and refunded.
5. **Close.** When the target is met, the cancellation period has passed and the 21 days have run, the qualified third party releases funds to the issuer. If the target is missed, everyone is refunded and the listing stops taking commitments.
6. **Issue.** Only now are tokens issued, to wallets linked to each investor on the register, each with the date its one-year restriction ends.

Before the close, the ledger adds little: commitments are cancellable, money sits in a bank or broker-dealer account, and the rules about who may handle funds are strict. A design that takes stablecoin into a smart contract "escrow" before the close puts the funds outside the qualified third party the rule requires, unless that party controls the account. After the close, the ledger earns its place: one record of who owns what, the resale lock enforced on every transfer, and record-date snapshots for distributions.

## Investment Limits: What the Platform Checks

The limit belongs to the investor, not the offering. It covers everything they bought under Regulation CF from any issuer in the last 12 months, so the platform needs the investor's own figure for Reg CF purchases elsewhere, not only its own records. Worked examples under the limits in 17 CFR 227.100(a)(2), checked 10 December 2026:

| Investor (not accredited) | Rule that applies | 12-month Reg CF limit |
|---|---|---|
| Income $40,000, net worth $30,000 | Either figure below $124,000: greater of $2,500 or 5% of $40,000 ($2,000) | $2,500 |
| Income $80,000, net worth $60,000 | Either figure below $124,000: greater of $2,500 or 5% of $80,000 | $4,000 |
| Income $150,000, net worth $200,000 | Both at or above $124,000: 10% of $200,000 | $20,000 |
| Any accredited investor | No Reg CF investment limit | None |

The platform stores the representations with their dates, recalculates when an investor updates them, subtracts what that investor has committed on the platform in the last 12 months, and blocks a commitment above what is left. Income and net worth are calculated as they are for accredited investor status under Rule 501 (which leaves out the primary residence from net worth), and may be calculated jointly with a spouse, in which case the spouses' combined purchases stay within one limit; your counsel confirms the questionnaire wording. Under Regulation A Tier 2, the check is different: one offering at a time, 10% of the greater of income or net worth, and no cap at all if the securities are listed on an exchange.

## The One-Year Resale Restriction in the Token

Rule 501 says Reg CF securities "may not be transferred by any purchaser" for one year from issuance, with four exceptions: to the issuer, to an accredited investor, as part of a registered offering, or to a member of the purchaser's family or a trust the purchaser controls, or in connection with death, divorce or a similar circumstance. "Member of the family" is defined broadly, including in-laws, step-relatives and a spousal equivalent ([17 CFR 227.501](https://www.law.cornell.edu/cfr/text/17/227.501)).

That is a rule a token can enforce exactly. We build it as:

1. **Register first.** The record keeper links every wallet to an investor ID. A wallet with no investor ID cannot hold the token.
2. **A restriction date with the units.** Each issue records when the one-year period ends. Before that date, an ordinary transfer from the holder fails.
3. **Exceptions through the record keeper.** A transfer inside the year goes through the issuer's record keeper, who checks the exception off-chain (accredited status of the buyer, a death certificate, a court order) and records the reason with the evidence referenced by hash.
4. **After the year.** Transfers between registered investors are allowed by the token. Whether anyone can match buyers and sellers is a separate question: a funding portal may not run that market, and a registered broker-dealer or ATS must. Our guide to [tokenized real estate liquidity](/blogs/tokenized-real-estate-liquidity) compares the exit routes investors actually use.

### A Reg CF interest token with a one-year lock and recorded exceptions

Reg CF interests are often described as tradable "only on registered ATSs or between qualifying investors". That is not the rule. This sketch shows the actual Rule 501 restriction in one contract:

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {AccessControl} from "@openzeppelin/contracts/access/AccessControl.sol";

/// Illustrative sketch, not tested or audited. Membership interests sold in a
/// Regulation Crowdfunding offering, recorded as tokens. Only wallets on the
/// recordkeeper's register can hold units; for one year from issuance a holder
/// cannot transfer except through the recordkeeper, with one of the Rule 501
/// exceptions recorded and the evidence referenced by hash.
contract RegCFInterestToken is ERC20, AccessControl {
    bytes32 public constant RECORDKEEPER_ROLE = keccak256("RECORDKEEPER_ROLE");

    enum Exception { None, ToIssuer, ToAccreditedInvestor, RegisteredOffering, FamilyOrTrust, DeathOrDivorce }

    uint64 public constant RESTRICTED_PERIOD = 365 days; // counsel sets the exact period end

    mapping(address => bytes32) public investorOf;      // wallet -> investor ID on the register
    mapping(address => uint64) public restrictedUntil;  // latest restriction end for units held

    bool private _recordkeeperMove;

    event WalletRegistered(address indexed wallet, bytes32 indexed investorId);
    event Issued(address indexed to, uint256 units, uint64 restrictedUntil);
    event ExceptionTransfer(address indexed from, address indexed to, uint256 units, Exception reason, bytes32 evidenceHash);

    constructor(address issuer, address recordkeeper) ERC20("Example Property LLC Reg CF Interests", "XPROP") {
        _grantRole(DEFAULT_ADMIN_ROLE, issuer);
        _grantRole(RECORDKEEPER_ROLE, recordkeeper);
    }

    function decimals() public pure override returns (uint8) {
        return 0; // whole units, matching the register
    }

    function registerWallet(address wallet, bytes32 investorId) external onlyRole(RECORDKEEPER_ROLE) {
        require(investorId != bytes32(0), "no investor ID");
        require(balanceOf(wallet) == 0, "wallet holds units");
        investorOf[wallet] = investorId;
        emit WalletRegistered(wallet, investorId);
    }

    /// Called after the offering closes and funds have moved from the
    /// qualified third party to the issuer.
    function issue(address to, uint256 units) external onlyRole(RECORDKEEPER_ROLE) {
        uint64 until = uint64(block.timestamp) + RESTRICTED_PERIOD;
        if (until > restrictedUntil[to]) restrictedUntil[to] = until;
        _mint(to, units);
        emit Issued(to, units, until);
    }

    /// A transfer inside the restricted period, under one of the Rule 501
    /// exceptions, checked off-chain and recorded here.
    function exceptionTransfer(address from, address to, uint256 units, Exception reason, bytes32 evidenceHash)
        external
        onlyRole(RECORDKEEPER_ROLE)
    {
        require(reason != Exception.None, "no exception");
        require(evidenceHash != bytes32(0), "no evidence");
        _recordkeeperMove = true;
        _transfer(from, to, units);
        _recordkeeperMove = false;
        emit ExceptionTransfer(from, to, units, reason, evidenceHash);
    }

    function _update(address from, address to, uint256 value) internal override {
        if (to != address(0)) {
            require(investorOf[to] != bytes32(0), "receiver not on register");
        }
        if (from != address(0) && to != address(0)) {
            require(investorOf[from] != bytes32(0), "sender not on register");
            if (block.timestamp < restrictedUntil[from]) {
                require(_recordkeeperMove, "restricted: one-year period");
            }
            // units keep their restriction in the receiver's hands
            if (restrictedUntil[from] > restrictedUntil[to]) restrictedUntil[to] = restrictedUntil[from];
        }
        super._update(from, to, value);
    }
}
```

What it leaves out on purpose: the restriction date is kept per wallet, so a wallet that receives units from a later close is locked until the later date; a production build tracks dates per lot. Carrying the restriction to the receiver is a conservative choice; counsel decides how it applies to an exception buyer. A production build would also add freezes, wallet recovery and forced transfers on court orders, as the [ERC-3643](https://eips.ethereum.org/EIPS/eip-3643) permissioned token standard provides, and a holder-of-record count by investor ID. The sketch compiles with Solidity 0.8.28 and OpenZeppelin Contracts 5.4.0; it is illustrative, not tested or audited.

## Platform Modules: Investor Portal, Sponsor Portal and Compliance Console

The rules above have to live inside software that investors, sponsors and compliance staff use every day. A complete platform usually has these modules; which of them you build, license or leave to your intermediary depends on who runs the offering.

| Module | Who uses it | What it does |
|---|---|---|
| Property listings | Investors | Offering pages with the Form C or offering circular, financials, risks, funding progress, deadline and minimum |
| Onboarding | Investors | Account, identity and AML checks, accreditation where the exemption needs it, investment-limit questions, linked bank account and, if used, wallet |
| Investment flow | Investors | Commitment, e-signature of subscription documents, payment by ACH or wire (or stablecoin where counsel approves), cancellation before the deadline |
| Investor dashboard | Investors | Holdings, committed and settled amounts, distributions received, documents, annual reports, tax forms, transfer requests |
| Sponsor portal | Sponsors and issuers | Offering setup, document upload, investor updates, capital and distribution schedules, progress reports |
| Compliance console | The intermediary's or platform's compliance staff | Review queues for KYC and limits, offering status, cancellations and reconfirmations, material changes, audit trail |
| Distributions | Sponsors and administrators | Calculates each holder's share from the register, pays by ACH or stablecoin, records every payment against the token record |
| Register and reconciliation | Transfer agent or administrator | Keeps the official record and checks it against the token ledger every day |
| Notifications | Everyone | Email and in-app messages for commitments, closings, material changes, distributions and reports |

A mobile app is optional at launch. A responsive web dashboard with good notifications covers the investor journey, and a native app can follow once the platform has proved itself.

## Investor Records After the Raise: Register, Annual Reports and the 12(g) Count

A crowdfunding raise can leave a property vehicle with hundreds of small investors for ten years. Most of the work is keeping their record right for that long.

| Record | What we build | Who decides or signs |
|---|---|---|
| Register | Investor IDs, units, restriction dates and tax data; personal data encrypted off-chain, the chain holds IDs and hashes | The issuer, or a registered transfer agent it appoints |
| Reconciliation | A daily job that compares chain balances with the register and stops transfers on any difference until it is cleared | The record keeper signs off |
| Holder-of-record count | Counted by investor, not by wallet, for the 300-holder test that can end annual reports and for the Section 12(g) count | Counsel interprets; the register supplies the numbers |
| Annual report data | Year-end holders, units issued and transferred, distributions paid, for the Form C annual report due within 120 days after year end | The issuer files and posts it |
| Distributions | Record-date snapshots; payments in dollars through a bank, or in a stablecoin where the documents allow, each recorded once | The sponsor calculates under the operating agreement; the bank or custodian pays |
| Investor changes | Lost wallets, deaths, divorces and court orders handled as recorded exceptions with evidence | The record keeper, on documents counsel accepts |

The January 2026 SEC staff statement describes two ways a token can relate to the official record. In one, the issuer or its agent keeps the master securityholder file on the blockchain, so moving the token moves the security. In the other, the token sits beside an off-chain record and "does not convey any rights, obligations, or benefits of the security". Either can work for a crowdfunding vehicle; what cannot work is two records and no decision about which one counts.

The transfer agent question is practical, not only legal. Rule 12g-6 keeps Reg CF holders out of the Section 12(g) count only if the issuer uses a registered transfer agent. On 1 September 2026 the SEC proposed modernized transfer agent rules that would reflect electronic and blockchain-based recordkeeping ([SEC fact sheet, Release 34-106246](https://www.sec.gov/files/34-106246-fact-sheet.pdf)). It is a proposal, not a rule; we design so that a registered transfer agent can take over or reconcile the register either way.

## Regulation A+ Real Estate Offerings: What Changes

A sponsor who outgrows $5,000,000, or wants to raise a fund-sized amount from the public, usually looks at Regulation A. The platform changes in five places:

- **Size and tier.** Tier 1 allows up to $20,000,000 in 12 months and Tier 2 up to $75,000,000, with smaller sub-limits for selling securityholders who are affiliates ($6,000,000 and $22,500,000).
- **Investor limits.** Tier 1 has no federal investment limit. Tier 2 limits non-accredited natural persons to 10% of the greater of annual income or net worth, per offering, unless the securities are listed on an exchange.
- **No federal resale lock.** Reg A securities are not "restricted securities" under Rule 144 ([17 CFR 230.144(a)(3)](https://www.law.cornell.edu/cfr/text/17/230.144)), so the token has no one-year lock. State rules on resales and the offering documents can still limit transfers, and a market still needs a registered broker-dealer or ATS.
- **Reporting.** Tier 2 issuers file annual, semiannual and current reports; Tier 1 issuers file an exit report on Form 1-Z within 30 days after the offering ends. The register and distribution records supply the data.
- **Eligibility.** Real estate vehicles relying on Section 3(c)(5)(C) can use Regulation A, which only excludes registered investment companies and business development companies.

If the vehicle is a REIT, the share-level rules (5/50, 100 holders, NAV, redemptions) are on our [REIT tokenization](/services/blockchain-reit-tokenization) page. For how sponsors choose among exemptions in general, see our [Reg D vs Reg A+ vs Reg CF comparison](/comparison/regulation-d-vs-regulation-a-plus-vs-cf).

## What Changed in 2025 and 2026, and What Did Not

Checked on 10 December 2026:

- **The Reg CF cap is still $5,000,000.** A petition dated 13 July 2026 (File No. 4-914) asks the SEC to raise it to $20 million with inflation indexing, and notes an earlier petition (File No. 4-889) with the same aim ([Crowdfund Capital Advisors petition](https://www.sec.gov/files/rules/petitions/2026/petn4-914.pdf)). A petition is a request, not a rule. The investment limits are the ones in the current text of 17 CFR 227.100.
- **Regulation A limits are unchanged** at $20,000,000 (Tier 1) and $75,000,000 (Tier 2), as set in the 2020 amendments effective 15 March 2021 ([SEC compliance guide](https://www.sec.gov/resources-small-businesses/small-business-compliance-guides/facilitating-capital-formation-expanding-investment-opportunities-improving-access-capital-private)).
- **Tokenized securities guidance.** The SEC staff statement of 28 January 2026 confirms that a tokenized security is a security, and describes integrated and non-integrated records (see above).
- **Regulation Crypto Assets (proposed).** Published in the Federal Register on 21 August 2026, with comments due 20 October 2026, it proposes exemptions for certain investment contracts involving crypto assets: up to $5 million over four years, and up to $75 million in each 12 months ([SEC Release 33-11434](https://www.sec.gov/files/rules/proposed/2026/33-11434.pdf)). It is a proposal, it does not amend Regulation CF or Regulation A, and counsel decides whether it has any bearing on a property offering.
- **Transfer agent modernization (proposed).** 1 September 2026, as above.

## Mistakes We Correct

These are the errors we look for in any crowdfunding platform design:

- **Funding portal registration described wrongly.** A funding portal registers with the SEC and becomes a FINRA member; it does not register with FINRA. The difference matters when you check who you are dealing with.
- **"Compliance" as a product feature.** Software can record and enforce rules; it cannot make an offering compliant. Counsel, the intermediary and the issuer own that.
- **Smart contract escrow before the close.** Reg CF funds go to a qualified third party until the close. A contract holding investor stablecoins, controlled by the portal or the developer, is not that.
- **Limits checked per platform only.** The investment limit covers all Reg CF purchases in 12 months, from any issuer. Ask for and record the investor's purchases elsewhere.
- **"Tradeable on an ATS" during the first year.** Inside the year, Reg CF securities move only under a Rule 501 exception. After it, trading still needs a registered broker-dealer or ATS, and a buyer.
- **A Reg CF listing for a vehicle that relies on Section 3(c).** Mortgage and fund-of-property vehicles may be excluded from Regulation CF; check before listing.
- **Holder counts per wallet.** The 300-holder test and Section 12(g) count holders, not wallets. Count investor IDs.
- **Investor data on-chain.** Names, tax IDs and questionnaires stay in the record keeper's systems; the chain holds IDs and hashes.

## Who Does What

| Task | Us | You and your providers |
|---|---|---|
| Offering pages, investor accounts, limit checks, commitment and cancellation flows | We build them | The funding portal or broker-dealer runs them under its own procedures |
| Property token, resale lock, register tools, reconciliation, distribution records | We build them | The issuer or its registered transfer agent keeps the official record |
| Offering exemption, Form C or offering statement, operating agreement, Section 3(c) analysis | We build to what counsel decides | Your securities counsel |
| Holding investor funds before the close | We integrate | A qualified third party: bank, credit union or registered broker-dealer |
| Annual reports, Form C-AR, 1-K, 1-SA, 1-U | We supply the data | The issuer and its accountants |
| Secondary trading after the restricted period | We integrate | A registered broker-dealer or ATS |
| Custody of investor wallets | We integrate | The investor, or a qualified custodian |

We are an engineering firm, not a funding portal, broker-dealer, transfer agent, investment adviser, custodian or law firm. We do not offer, recommend or sell any security.

## How We Build It

You work with one project lead from discovery to launch and after. We work in four ways:

- **Full build:** offering and investor flows, limit checks, the property token and register, reconciliation, distributions and report data, integrated with your intermediary, qualified third party, transfer agent and KYC provider.
- **Team extension:** our engineers join your portal's or sponsor's team on the contracts and integrations.
- **Architecture only:** a written design of the offering flow, the record model and each rule, for your team or vendor to build.
- **Takeover or rescue:** we review a crowdfunding or property token platform that is stuck (a register that does not reconcile, a token that ignores the one-year restriction, a vendor that has closed) and fix or migrate it. Inherited code starts with a [blockchain technical due diligence](/tools/blockchain-technical-due-diligence) review.

How an engagement runs:

1. **Discovery:** which exemption, which intermediary, who holds funds, who keeps the register, which vehicles and how many investors you expect, and what counsel has decided.
2. **Specification:** every rule written down with its source and owner: offering cap, investment limits, cancellation and reconfirmation, resale lock and exceptions, holder counts, report data.
3. **Build and integration:** platform, contracts, register and reconciliation, and the links to the intermediary, qualified third party, transfer agent, KYC provider and bank.
4. **Testing:** a full offering in a test environment: a commitment over the limit, a cancellation 49 hours before the deadline, a material change with reconfirmations, a missed target and refunds, a close, a transfer to an accredited buyer inside the year, a lost wallet and a distribution on a record date.
5. **Launch:** contracts are independently audited on a frozen commit before launch; see our [smart contract audit process](/process/smart-contract-audit-process).
6. **After launch:** new offerings, vehicles and rule changes go through the same review; see [blockchain maintenance and support](/services/blockchain-post-launch-support).

You own the code, the contracts and admin keys, and the investor data throughout.

## Cost

Our [asset tokenization cost guide](/cost/asset-tokenization-cost) lists a single-asset platform from $110,000 (published range $110,000–$230,000) and a multi-asset platform for up to 10 assets from $205,000 (published range $205,000–$405,000). Both figures include development, audit and an estimate for legal work. A sponsor tokenizing one Reg CF or Reg A property vehicle sits near the first; a portal or sponsor running many offerings on one platform sits near or above the second. These are starting points, not quotes, and they do not include funding portal, broker-dealer, transfer agent, escrow or custodian fees. You get a written scope and estimate after a first call.

## Related

- [Real estate tokenization platform](/services/real-estate-tokenization-platform) for property SPVs, rent payouts and transfer rules under any exemption.
- [REIT tokenization](/services/blockchain-reit-tokenization) for tokenized shares of private, Regulation A and non-traded REITs.
- [How to tokenize real estate](/howto/how-to-tokenize-real-estate) for the legal and technical steps in order.
- [Blockchain development for real estate](/industries/blockchain-development-real-estate) for title, closings and the wider industry.
- [Reg D vs Reg A+ vs Reg CF](/comparison/regulation-d-vs-regulation-a-plus-vs-cf) for the offering exemptions side by side.
- [Asset tokenization legal structure](/process/asset-tokenization-legal-structure) for how the entity and the token fit together.
- [How to build a real estate crowdfunding platform](/blogs/how-to-build-a-real-estate-crowdfunding-platform) for the subscription states, escrow payments, ACH returns and oversubscribed closes behind these rules.
- [Hire a security token developer](/hire/hire-security-token-developer) if you need engineers on your own team.

## FAQ

### What is blockchain real estate crowdfunding?

Raising money for a property from the public under Regulation Crowdfunding or Regulation A, and recording the investors' interests as tokens on a ledger that the issuer or its transfer agent keeps in step with the official register. The offering rules stay the same; the token enforces the resale restriction and keeps one record of who owns what.

### How much can a real estate project raise under Regulation CF?

Up to $5,000,000 in any 12 months, counting all Reg CF sales by the issuer and entities it controls or is under common control with, as of 10 December 2026. A July 2026 petition asks the SEC to raise the cap to $20 million, but no change has been adopted. Larger raises from the public use Regulation A, up to $75,000,000 under Tier 2.

### How much can a non-accredited investor put into Reg CF offerings?

If annual income or net worth is below $124,000, the greater of $2,500 or 5% of the greater of the two; if both are at least $124,000, 10% of the greater, capped at $124,000. The limit covers all Reg CF offerings in 12 months. Accredited investors have no Reg CF limit.

### Does a real estate crowdfunding platform have to be a funding portal?

A Regulation CF offering must run through one intermediary: a registered broker-dealer or a funding portal that has registered with the SEC and become a FINRA member. A sponsor can raise on an existing portal; a company that wants to run the offerings itself has to become one. Software alone is neither.

### Can Reg CF real estate tokens be sold in the first year?

Only under a Rule 501 exception: to the issuer, to an accredited investor, in a registered offering, or to a family member or trust, or on death or divorce. The token can block every other transfer for a year from issuance and record the exceptions with their evidence.

### Can a funding portal hold investors' stablecoins or tokens?

No. By statute a funding portal may not hold, manage, possess or otherwise handle investor funds or securities. Investors send funds to a qualified third party (a bank, credit union or registered broker-dealer), and the tokens sit in investors' own wallets or with a custodian.

### Do Reg CF issuers need a registered transfer agent?

Not to use the exemption, but Rule 12g-6 leaves Reg CF holders out of the Section 12(g) holder count only if the issuer uses a registered transfer agent, is current in its annual reports and has total assets of $25 million or less. For a property vehicle with many small investors, that usually makes a registered transfer agent worth having.

### Can a real estate fund use Regulation CF?

Often not. Regulation CF excludes investment companies and companies that rely on an Investment Company Act Section 3(c) exclusion, such as 3(c)(5)(C) for some mortgage and real estate vehicles. A company that owns and operates a property is usually eligible; counsel decides. Regulation A excludes only registered investment companies and business development companies.

### Are Regulation A+ real estate tokens restricted for a year?

No federal one-year restriction applies: Reg A securities are not restricted securities under Rule 144. State resale rules and the offering documents can still limit transfers, and trading needs a registered broker-dealer or ATS. Tier 2 investors who are not accredited are limited to 10% of the greater of income or net worth per offering.

### What tax forms do investors in a tokenized real estate offering receive?

It depends on the vehicle, not the token. An LLC taxed as a partnership usually sends each investor a Schedule K-1; a REIT or corporation usually sends Form 1099-DIV for dividends; a debt offering usually sends Form 1099-INT for interest. The platform has to hold the tax ID and address of every holder on the register, including anyone who acquired the interest through a permitted transfer, so the right form reaches the right person. The sponsor's tax adviser decides the structure.

### Can we start with white-label crowdfunding software instead of a custom build?

Often, yes. White-label portal software covers listings, onboarding and investor dashboards quickly. What to check before choosing it: whether it supports your exemption and intermediary, whether it can enforce the investment limits and cancellation rules, whether it can keep a register that reconciles with a token record, and whether you can export all investor data if you leave. We can add the token, register and distribution layer to an existing portal rather than rebuilding it.

### How much does a blockchain real estate crowdfunding platform cost?

Our asset tokenization cost guide lists a single-asset platform from $110,000 (published range $110,000–$230,000) and a multi-asset platform from $205,000 ($205,000–$405,000), including development, audit and a legal estimate. These are starting points, not quotes, and exclude portal, broker-dealer, transfer agent and escrow fees. You get a written scope and estimate after a first call.

## Plan Your Crowdfunding Platform

Tell us whether you are raising on a portal, running one or using Regulation A, who holds funds and keeps the register, and what your counsel has decided so far. A solution architect will show you which rules the software must enforce, which stay with your intermediary and transfer agent, and where a ledger adds nothing.

**[Book a Free Strategy Call](/contact)**
