<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research in 01–07; fact-check in 06)
Page type: service depth page under /services/asset-tokenization-platform (no nav item). Owns fund-side tokenization for private equity and venture capital managers: tokenized LP interests and feeder vehicles, transfer rules (eligibility, Investment Company Act holder counts, partnership tax trading limits, ERISA), LP onboarding and the fund register, custody and keys. Generic asset tokenization stays on the pillar; investor-side commitment records stay on the West Palm Beach page.
SEO title: Private Equity and VC Fund Tokenization | ClickMasters
Meta description: Private equity fund tokenization for PE and VC managers: feeder-fund tokens, an LP register your administrator keeps, holder caps and transfer rules.
URL: /services/blockchain-private-equity-venture-capital
Breadcrumb: Home › Services › PE and VC Fund Tokenization
Primary keyword: private equity fund tokenization (secondary: tokenized LP interests, blockchain for private equity, blockchain for venture capital funds, venture capital fund tokenization, tokenized feeder fund, tokenized private equity fund, LP register blockchain, fund interest transfer restrictions)
Not targeted (owned elsewhere): "asset tokenization platform" / "tokenized fund platform" / "fund tokenization platform" (/services/asset-tokenization-platform, pillar), "tokenized funds" / tokenized money market funds and treasuries for asset managers (/industries/blockchain-development-finance), "multi-tranche tokenization" / "waterfall distribution smart contract" (/services/asset-tokenization-multi-tranche-architecture), "REIT tokenization" (/services/blockchain-reit-tokenization), "real estate tokenization platform" (/services/real-estate-tokenization-platform), "ESOP tokenization" / "on-chain cap table" (/services/employee-stock-option-tokenization-esop), capital call records and family office commitment records (/services/blockchain-development-company-west-palm-beach), "private credit tokenization" (/services/private-credit-tokenization, legacy, not linked), "asset tokenization cost" (/cost/asset-tokenization-cost), "Reg D vs Reg A+ vs Reg CF" (/comparison/regulation-d-vs-regulation-a-plus-vs-cf), "asset tokenization legal structure" (/process/asset-tokenization-legal-structure), "hire security token developer" (/hire/hire-security-token-developer).
Company claims: approved "since 2022", "1,000+ projects", US focus, one project lead, client owns code/keys/data/accounts, independent audit of a frozen commit before launch, four ways to work, written scope and estimate after a first call. No fund, GP, administrator or platform clients claimed; Hamilton Lane and Securitize are a dated public example with no relationship. Price: labelled starting points copied from /cost/asset-tokenization-cost. Not used: client names, NDA, fixed price, 24/7, uptime, awards, partnerships, "compliant". Not legal, tax or investment advice; we are not an investment adviser, broker-dealer, transfer agent, fund administrator, custodian or law firm. External facts are dated and sourced (file 06).
-->

# Private Equity and Venture Capital Fund Tokenization: LP Interests

**Private equity fund tokenization means recording the limited partner interests in a fund, or in a feeder vehicle that invests in it, as tokens on a ledger, so that who holds what, who may buy and every transfer are checked by software that the fund administrator keeps in step with the official register. We build that software for US private equity and venture capital managers: the fund interest token, the transfer rules your counsel writes, LP onboarding and the register tools. The token changes how interests are recorded, not what they are; nothing on this page is legal, tax or investment advice.**

**[Book a Free Strategy Call](/contact)** · [See the US rules the fund token has to respect](#us-rules-the-fund-token-has-to-respect)

- Building blockchain systems since 2022
- 1,000+ projects delivered
- You own the code, contracts, keys and investor data

> - **Who this is for:** general partners, CFOs, COOs, general counsel and investor relations leads at private equity and venture capital firms, the fund administrators that keep their registers, and platforms that offer feeder access to private funds.
> - **The short version:** an LP interest is a restricted security in a fund that usually relies on an Investment Company Act exception, is usually taxed as a partnership, and can only change hands with the GP's consent. A token makes those rules checkable on every transfer. It does not make the interest liquid, and it can put the fund at risk if it lets interests move more freely than the fund documents allow.
> - **What this page is not:** the general tokenization stack for any asset is on our [asset tokenization platform](/services/asset-tokenization-platform) page; tokenized money market funds and treasuries for asset managers are on [blockchain for financial services](/industries/blockchain-development-finance); senior and junior classes and their payment waterfalls are on [multi-tranche tokenization](/services/asset-tokenization-multi-tranche-architecture).

---

## What PE and VC Fund Tokenization Covers, and What It Does Not

A private equity or venture capital fund is usually a limited partnership. Investors commit capital, the GP calls it over several years, invests it in private companies, and returns it through distributions as those companies are sold. The investor holds an LP interest: a share of the partnership's capital and profits, governed by a limited partnership agreement that says who may hold it and how it may be transferred.

Tokenizing the fund means putting that interest, or an interest in a vehicle that holds it, on a ledger. That makes it a different build from other tokenization work:

| | Generic asset tokenization | PE and VC fund tokenization (this page) |
|---|---|---|
| What the token represents | A share of an entity that owns one asset or a pool | An LP interest in a fund or in a feeder vehicle that invests in the fund |
| Who may hold it | Investors eligible under the offering exemption | The same, plus the fund's Investment Company Act exception: accredited investors, qualified purchasers, holder caps |
| How it moves | Within the offering's resale rules | Only with GP consent, and within the partnership tax limits on trading |
| Who keeps the official record | The issuer or a transfer agent | The fund administrator, or a transfer agent the GP appoints |
| What the holder receives | Income from the asset | Distributions as portfolio companies are sold, with quarterly reports and a Schedule K-1 each year |

A public example shows the model in use. On 5 October 2022 Hamilton Lane announced that Securitize would offer qualified US investors access to three Hamilton Lane funds through new tokenized feeder funds, with Securitize's digital transfer agency tokenizing them, Securitize Capital managing them and Securitize Markets, an SEC-registered broker-dealer, making them available ([Hamilton Lane announcement](https://www.hamiltonlane.com/en-us/news/securitize-tokenize-funds)). We have no relationship with any firm named on this page.

Other widely cited launches follow the same pattern:

| Date | Fund | Structure | Source |
|---|---|---|---|
| 13 September 2022 | KKR Health Care Strategic Growth Fund II | A Securitize-managed feeder fund on Avalanche holding an interest in the KKR fund, offered under Rule 506(c) | [Ledger Insights](https://www.ledgerinsights.com/kkr-fund-tokenized-avalanche-public-blockchain/) |
| 30 January 2025 | Apollo Diversified Credit Fund (token: ACRED) | A tokenized feeder that invests substantially all its assets in Apollo's fund; Securitize acts as transfer agent and fund administrator; issued on several public chains | [Apollo and Securitize announcement](https://www.nasdaq.com/press-release/apollo-and-securitize-announce-partnership-and-launch-tokenized-access-credit-fund) |

In all three, the manager's main fund did not change. A separate feeder vehicle was tokenized, and a regulated platform kept the register. That is the structure most first projects should start from.

The SEC staff set the frame on 28 January 2026: the format in which a security is issued "does not affect application of the federal securities laws" ([SEC staff statement on tokenized securities](https://www.sec.gov/newsroom/speeches-statements/corp-fin-statement-tokenized-securities-012826-statement-tokenized-securities)). A tokenized LP interest is an LP interest, with every rule that applies to one.

## Fund Structures: Feeder Vehicle, Share Class or Direct Interests

Where the token sits decides how much of the main fund changes. Your fund counsel chooses the structure; these are the three we see, and what each asks of the software:

| Structure | How it works | What changes in the build |
|---|---|---|
| **Tokenized feeder vehicle** | A separate feeder fund invests in the main fund; the feeder's interests are tokens. The main fund sees one investor | The main fund's documents and administrator stay as they are. The feeder needs its own register, eligibility rules, holder count and tax reporting |
| **Tokenized class of the main fund** | One class of interests in the main fund is issued as tokens, beside conventional classes | One register for two record formats, reconciled daily; class-level fees and rights recorded separately |
| **Direct tokenization of all interests** | Every LP interest in the fund is a token from the first close | The ledger becomes part of the fund's main record from day one; every LP needs a wallet or a custodian that holds one for them |

The feeder is the common starting point. A January 2026 Skadden note on tokenized fund structures calls a master-feeder structure, with the feeder's interests tokenized, ideal, and adds that the tokens must be identical in rights and obligations, which means the feeder's commitment to the main fund should be fully contributed before tokens are issued, because re-drawdowns are hard when holders keep changing ([Skadden, "Tokenization Is Coming to a Fund Near You"](https://www.skadden.com/insights/publications/2026/2026-insights/sector-spotlights/tokenization-is-coming-to-a-fund-near-you)).

That point shapes the whole build. A token works cleanly for a fully funded interest. For a drawdown commitment, unfunded amounts and capital calls stay in the administrator's system, and the token records only what has been paid in, or the fund does not tokenize until the commitment is funded. A token that silently carries an unfunded obligation to whoever holds it next is the wrong design.

## US Rules the Fund Token Has to Respect

These are the federal rules that touch the token and the register directly. Checked on 10 December 2026 against the statute, regulation or SEC page linked; your fund counsel and tax advisers confirm how each applies to your fund.

| Rule | What it says | What the software must do |
|---|---|---|
| Rule 506(b), [17 CFR 230.506](https://www.law.cornell.edu/cfr/text/17/230.506) | Accredited investors plus up to 35 non-accredited purchasers; no general solicitation | Accreditation evidence per investor; no public listing of the offering |
| Rule 506(c) and the [March 2025 staff letter](https://www.sec.gov/rules-regulations/no-action-interpretive-exemptive-letters/division-corporation-finance-no-action/latham-watkins-503c-031225) | General solicitation allowed if every purchaser is accredited and the issuer takes reasonable steps to verify. Staff accepted written representations plus a minimum investment of at least $200,000 for natural persons and $1,000,000 for entities, including binding commitments paid in installments as called, if the issuer knows of nothing to the contrary | Minimum investment per investor enforced at subscription; representations and their dates stored with the investor record |
| Digital attestations, [SEC Securities Act Rules interpretation 260.40](https://www.sec.gov/rules-regulations/staff-guidance/corporation-finance-interpretations/securities-act-rules) (21 July 2026) | Staff view: in a 506(c) tokenized offering, the issuer may collect those representations programmatically through a digital attestation, provided it keeps sufficient records of the process | The attestation, its wording, the wallet, the time and the investor ID kept as a record the administrator can produce |
| Section 3(c)(1), [15 U.S.C. 80a-3](https://www.law.cornell.edu/uscode/text/15/80a-3) | Not more than 100 beneficial owners (250 for a qualifying venture capital fund) and no public offering. A company holding 10% or more of the voting securities can be looked through to its own holders | A live count of investors, not wallets, across every class and feeder; look-through holders flagged by counsel |
| Qualifying venture capital fund, [17 CFR 270.3c-7](https://www.law.cornell.edu/cfr/text/17/270.3c-7) | The 250-holder limit applies only up to $12,000,000 of aggregate capital contributions and uncalled committed capital; next adjustment on or about 1 November 2029 | Holder cap and capital total checked together on every issue |
| Section 3(c)(7) and [15 U.S.C. 80a-2(a)(51)](https://www.law.cornell.edu/uscode/text/15/80a-2) | Owned only by qualified purchasers at the time they acquire: for example individuals with at least $5,000,000 in investments, or entities investing at least $25,000,000 on a discretionary basis; no public offering | A qualified purchaser check for every new holder, including buyers in a transfer |
| Publicly traded partnerships, [26 U.S.C. 7704](https://www.law.cornell.edu/uscode/text/26/7704) and [Treas. Reg. 1.7704-1](https://www.law.cornell.edu/cfr/text/26/1.7704-1) | A partnership whose interests are readily tradable on a secondary market is taxed as a corporation unless 90% of its gross income is qualifying income. Safe harbors include private placements with no more than 100 partners and a 2% annual limit on transfers, with transfers at death, between family members and certain block transfers disregarded | An annual transfer budget, excluded transfers recorded with their reason, and no open order book unless tax counsel has cleared it |
| Plan assets, [29 CFR 2510.3-101(f)](https://www.law.cornell.edu/cfr/text/29/2510.3-101) | If benefit plan investors hold 25% or more of the value of any class, immediately after any acquisition, the fund can hold plan assets; GP and affiliate holdings are disregarded | Benefit plan status per investor and the 25% test run on every issue and transfer |
| Transfer agents, [SEC transfer agent page](https://www.sec.gov/divisions/marketreg/mrtransfer.shtml) | Registration is required for agents of securities registered under Exchange Act Section 12; private fund interests usually are not | The administrator may keep the register; if a registered transfer agent is appointed, the design follows its rules |

Two things are not rules yet, and one is a rule that does not reach private funds:

- **Transfer agent modernization.** On 1 September 2026 the SEC proposed updates to the transfer agent rules covering blockchain-based recordkeeping, under which a transfer agent could use a blockchain or other distributed ledger as its master securityholder file, or part of it ([SEC proposing release 34-106246](https://www.sec.gov/files/rules/proposed/2026/34-106246.pdf); [SEC fact sheet](https://www.sec.gov/files/34-106246-fact-sheet.pdf)). It is a proposal, not a rule.
- **Custody.** On 1 October 2026 the SEC proposed new custody rules for advisers and regulated funds, including crypto custody; comments were due 7 December 2026 ([SEC proposal S7-2026-35](https://www.sec.gov/rules-regulations/2026/10/s7-2026-35)). Until anything is adopted, the current rule applies (see below).
- **The "innovation exemption".** The SEC's 17 September 2026 order is a five-year exemption for trading tokenized exchange-listed stocks on qualifying venues. It covers tokenized NMS stock only, permits no primary offerings and gives no Investment Company Act relief ([SEC order, Release 34-106402](https://www.sec.gov/files/rules/exorders/2026/34-106402.pdf); [Mayer Brown summary](https://www.mayerbrown.com/en/insights/publications/2026/09/sec-innovation-exemption)). It does not cover private fund interests.

## Transfer Rules in the Token: Eligibility, Holder Counts and PTP Limits

LP interests have always been hard to transfer on purpose: the GP must consent, the buyer must qualify, and the fund must stay inside its holder count and its tax safe harbor. A token cannot remove those limits; it can check them every time, before the transfer settles, instead of after a lawyer notices.

We build the transfer path as request, approve, execute:

1. **Register first.** The administrator links every wallet to an investor ID. A wallet with no investor ID cannot hold the token.
2. **Eligibility on the investor, with a date.** Accredited investor or qualified purchaser status, benefit plan status and jurisdiction are stored per investor with an expiry, and a transfer to an investor whose check has lapsed fails.
3. **The seller asks; the GP approves.** A transfer between two different investors starts as a request. It moves only after the GP approves it under the partnership agreement (right of first refusal, consent conditions, the buyer's subscription documents).
4. **Count investors, not wallets.** One investor with three wallets is one holder. The contract keeps a running count and rejects an issue or transfer that would take it over the cap counsel set for the fund's exception.
5. **A transfer budget per tax year.** Transfers that count toward the 2% safe harbor are totalled per tax year and stopped at the cap; transfers counsel treats as disregarded (at death, between family members, block transfers) are recorded as excluded, with the supporting document referenced by hash.
6. **Off-chain checks stay off-chain.** The 10% look-through under Section 3(c)(1), the partner count under the private placement safe harbor (which has its own look-through rule) and the 25% plan asset test across classes are run by the administrator with counsel, and their results set the on-chain limits.

The standard we usually start from is [ERC-3643](https://eips.ethereum.org/EIPS/eip-3643), a final Ethereum standard for permissioned securities with an identity registry, modular compliance checks, freezes, forced transfers by an agent and wallet recovery. The fund-specific rules sit in its compliance module or in a contract like the sketch below.

### A fund interest token with GP approval, a holder cap and a transfer budget

"DAO" fund structures are often described with Regulation D as the whole regulatory answer. This sketch shows the transfer rules above in one contract:

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {AccessControl} from "@openzeppelin/contracts/access/AccessControl.sol";

/// Illustrative sketch, not tested or audited. Interests in a fully funded
/// feeder vehicle as a token: holders must be on the administrator's register
/// with a current eligibility check, transfers between investors need GP
/// approval, investors (not wallets) are counted against a holder cap, and
/// counted transfers are capped per tax year.
contract FundInterestToken is ERC20, AccessControl {
    bytes32 public constant GP_ROLE = keccak256("GP_ROLE");
    bytes32 public constant ADMINISTRATOR_ROLE = keccak256("ADMINISTRATOR_ROLE");

    struct TransferRequest {
        address from;
        address to;
        uint256 units;
        bool gpApproved;
        bool done;
    }

    uint32 public maxHolders;        // set from counsel's holder-count analysis
    uint32 public holderCount;       // investors with a balance, not wallets
    uint16 public annualTransferBps; // e.g. 200 = 2% of interests per tax year
    uint256 public taxYear;
    uint256 public countedThisYear;  // units moved this tax year that count toward the cap

    mapping(address => bytes32) public investorOf;     // wallet -> investor ID
    mapping(bytes32 => uint256) public investorUnits;  // investor ID -> units across wallets
    mapping(bytes32 => uint64) public eligibleUntil;   // accreditation / QP check expiry
    TransferRequest[] public requests;

    bool private _approvedMove;

    event WalletRegistered(address indexed wallet, bytes32 indexed investorId, uint64 eligibleUntil);
    event TransferRequested(uint256 indexed id, address indexed from, address indexed to, uint256 units);
    event TransferApproved(uint256 indexed id);
    event TransferExecuted(uint256 indexed id, bool excludedFromCap, bytes32 reasonHash);

    constructor(address gp, address administrator, uint32 maxHolders_, uint16 transferBps)
        ERC20("Example Feeder Fund LP Interests", "XFEED")
    {
        require(maxHolders_ > 0 && transferBps <= 10_000, "bad settings");
        _grantRole(DEFAULT_ADMIN_ROLE, gp);
        _grantRole(GP_ROLE, gp);
        _grantRole(ADMINISTRATOR_ROLE, administrator);
        maxHolders = maxHolders_;
        annualTransferBps = transferBps;
    }

    function decimals() public pure override returns (uint8) {
        return 0; // whole units, matching the register
    }

    function registerWallet(address wallet, bytes32 investorId, uint64 eligibleUntil_)
        external
        onlyRole(ADMINISTRATOR_ROLE)
    {
        require(investorId != bytes32(0), "no investor ID");
        require(balanceOf(wallet) == 0, "wallet holds units");
        investorOf[wallet] = investorId;
        eligibleUntil[investorId] = eligibleUntil_;
        emit WalletRegistered(wallet, investorId, eligibleUntil_);
    }

    function startTaxYear(uint256 year) external onlyRole(ADMINISTRATOR_ROLE) {
        require(year > taxYear, "year must increase");
        taxYear = year;
        countedThisYear = 0;
    }

    function issue(address to, uint256 units) external onlyRole(ADMINISTRATOR_ROLE) {
        _mint(to, units);
    }

    function cancel(address from, uint256 units) external onlyRole(ADMINISTRATOR_ROLE) {
        _burn(from, units);
    }

    function requestTransfer(address to, uint256 units) external returns (uint256 id) {
        require(balanceOf(msg.sender) >= units, "balance");
        requests.push(TransferRequest(msg.sender, to, units, false, false));
        id = requests.length - 1;
        emit TransferRequested(id, msg.sender, to, units);
    }

    function approveTransfer(uint256 id) external onlyRole(GP_ROLE) {
        TransferRequest storage r = requests[id];
        require(!r.done, "already done");
        r.gpApproved = true;
        emit TransferApproved(id);
    }

    /// excludedFromCap: a transfer counsel treats as outside the annual cap,
    /// with the supporting document referenced by hash.
    function executeTransfer(uint256 id, bool excludedFromCap, bytes32 reasonHash)
        external
        onlyRole(ADMINISTRATOR_ROLE)
    {
        TransferRequest storage r = requests[id];
        require(r.gpApproved && !r.done, "not approved");
        r.done = true;
        if (!excludedFromCap) {
            countedThisYear += r.units;
            require(
                countedThisYear * 10_000 <= uint256(annualTransferBps) * totalSupply(),
                "annual transfer cap"
            );
        }
        _approvedMove = true;
        _transfer(r.from, r.to, r.units);
        _approvedMove = false;
        emit TransferExecuted(id, excludedFromCap, reasonHash);
    }

    function _update(address from, address to, uint256 value) internal override {
        bytes32 fromId;
        bytes32 toId;
        if (from != address(0)) {
            fromId = investorOf[from];
            require(fromId != bytes32(0), "sender not on register");
        }
        if (to != address(0)) {
            toId = investorOf[to];
            require(toId != bytes32(0), "receiver not on register");
            require(eligibleUntil[toId] >= block.timestamp, "eligibility expired");
        }
        if (from != address(0) && to != address(0) && fromId != toId) {
            require(_approvedMove, "needs GP approval");
        }

        super._update(from, to, value);

        if (value == 0 || fromId == toId) return;
        if (fromId != bytes32(0)) {
            investorUnits[fromId] -= value;
            if (investorUnits[fromId] == 0) holderCount -= 1;
        }
        if (toId != bytes32(0)) {
            if (investorUnits[toId] == 0) holderCount += 1;
            investorUnits[toId] += value;
            require(holderCount <= maxHolders, "holder cap");
        }
    }
}
```

What it leaves out on purpose: the 2% safe harbor is measured against interests in partnership capital or profits, not token supply, so the administrator sets the budget from the fund's own numbers and the on-chain cap is a guard. Block transfers over a 30-day window, the plan asset test and the look-through counts are checked off-chain. A production build would also add freezes, wallet recovery and forced transfers on court orders, as ERC-3643 provides, and time-limit or cancel stale requests. The sketch compiles with Solidity 0.8.28 and OpenZeppelin Contracts 5.4.0; it is illustrative, not tested or audited.

## LP Onboarding and the Fund Register

Most of the work in a tokenized fund is not the token. It is the investor file behind it, and the register that says who owns what on any given day.

| Step | What we build | Who decides or signs |
|---|---|---|
| Subscription | Digital subscription documents, the investor questionnaire, side letter flags, tax forms (W-9 or W-8) | Your counsel writes them; the investor signs |
| KYC and AML | Integration with the administrator's or your identity provider; sanctions screening on onboarding and on a schedule | Your administrator or compliance team |
| Eligibility | Accredited investor or qualified purchaser evidence, or the 506(c) minimum-investment representation and attestation, with dates and expiry | Your counsel sets the method |
| Wallet linking | Self-custody wallet proved by signature, or a qualified custodian's wallet held for the investor | Administrator approves the link |
| Issue | Units issued to the investor's wallet after funds clear, at the price the documents set | Administrator, on the GP's closing instruction |
| Register | Investor IDs, classes, units, eligibility and tax data; personal data encrypted off-chain, the chain holds IDs and hashes | Administrator or appointed transfer agent |
| Reconciliation | A daily job compares chain balances with the register and stops transfers on any difference until it is cleared | Administrator signs off |
| Record dates | Snapshots of holders for distributions, consents, LPAC votes and the year's K-1 allocations | Administrator, with your fund accountants |

The January 2026 SEC staff statement describes two ways a token can relate to the official record: integrated into the master securityholder file, so that moving the token transfers the security, or not integrated, so that the off-chain register stays official and a token transfer is an instruction to update it. A feeder vehicle can start with the second model and move to the first when the administrator and counsel are ready. Under either model, one record is official and everybody knows which.

Distributions follow the same discipline. The administrator calculates each distribution under the partnership agreement; the platform takes a record-date snapshot, pays in cash or stablecoin where the documents allow, and records each payment once. If you want the waterfall itself in code, the patterns are on our [multi-tranche tokenization](/services/asset-tokenization-multi-tranche-architecture) page; for most funds, the administrator's calculation stays the source and the contract records its result.

## Venture Capital Funds and SPVs: What Changes

Venture funds and single-deal SPVs raise three points that a buyout fund rarely does:

- **The 250-holder limit is narrow.** A qualifying venture capital fund may have up to 250 beneficial owners, but only while aggregate capital contributions and uncalled committed capital stay at or below $12,000,000. The platform checks both numbers on every issue, and counsel decides what happens if a later close would cross either.
- **Many small vehicles.** A firm running a dozen SPVs needs one investor file and many registers. We build the investor record once and let each vehicle apply its own eligibility, holder cap and transfer budget.
- **Plan assets and VCOCs.** A fund that holds plan assets becomes subject to ERISA unless an exception applies. One is the venture capital operating company, which must hold at least half its assets, at cost, in operating companies where it has management rights it actually uses (29 CFR 2510.3-101(d)). That is a counsel decision; the platform tracks benefit plan investors either way.

Cap tables of the portfolio companies themselves are a separate project; see [ESOP tokenization](/services/employee-stock-option-tokenization-esop) for on-chain equity records inside a company.

## Custody, Keys and the Adviser

The custody rule defines custody to include acting in any capacity, such as general partner of a limited partnership, that gives the adviser or a supervised person legal ownership of or access to client funds or securities. So a registered adviser whose affiliate is the fund's GP usually has custody, and the rule as it stands on 10 December 2026, [17 CFR 275.206(4)-2](https://www.law.cornell.edu/cfr/text/17/275.206%284%29-2), applies:

- **Qualified custodian.** Client funds and securities are held with a qualified custodian, unless an exception applies.
- **Audited pooled funds.** For a fund that is audited annually by a PCAOB-registered accountant and distributes audited financial statements to investors within 120 days of year-end, the adviser does not have to meet the custodian-statement requirements and is treated as meeting the surprise examination requirement.
- **Privately offered securities.** Securities acquired from the issuer in a non-public offering, uncertificated, recorded only on the books of the issuer or its transfer agent, and transferable only with the issuer's or holders' consent can be outside the qualified custodian requirement, and for a pooled fund only if the fund is audited. Whether a security recorded on a public ledger still meets "recorded only on the books of the issuer or its transfer agent" is a question for counsel, and it matters when the fund itself holds tokenized portfolio interests.

The October 2026 proposal would change these rules, including how advisers may custody crypto assets; until anything is adopted, design to the current rule and keep the custody model easy to change.

Keys matter as much as code. The GP's approval role, the administrator's register role and any upgrade or recovery role are held by separate parties, each behind multi-signature or hardware-backed signing, so no single key can issue units, approve a transfer and move holdings. We are not a custodian; a qualified custodian holds wallets for investors who do not self-custody.

## Mistakes We Correct

These are the errors we look for in any tokenized fund design:

- **"Blockchain-native funds" with Regulation D as the only rule.** An offering exemption is one of at least four questions: the Investment Company Act exception, the adviser's status, partnership tax and ERISA all apply too.
- **Holder counts per wallet.** A 3(c)(1) fund that counts wallets can pass 100 investors without anyone noticing. Count investor IDs, with look-through reviewed by counsel.
- **Free transfers between whitelisted wallets.** Whitelisting covers eligibility, not GP consent or the partnership's trading limits. Every transfer between investors needs an approval and counts against the annual budget unless it is excluded.
- **Tokens on unfunded commitments.** A token that changes hands with an unfunded capital obligation attached makes the next holder liable for calls they may not see. Tokenize funded interests, or keep commitments off the token.
- **"Lower minimums" as the selling point.** Under the March 2025 staff letter, a minimum investment is part of how some 506(c) funds verify accredited status, and 3(c)(7) funds need qualified purchasers whatever the ticket size.
- **A ledger that disagrees with the administrator.** Two records and no reconciliation means no one can say who is owed a distribution. Decide which record is official and reconcile daily.
- **Investor data on-chain.** Names, tax IDs, accreditation documents and side letters stay in the administrator's systems; the chain holds investor IDs and hashes.

## Who Does What

| Task | Us | You and your providers |
|---|---|---|
| Fund interest token, compliance rules, transfer request flow, register tools, reconciliation, investor portal | We build them | Your counsel approves the rules |
| Fund structure, offering exemption, Investment Company Act exception, partnership agreement transfer terms | We build to what counsel decides | Your fund counsel |
| Partnership tax, PTP safe harbor, K-1s | We supply the transfer and holder data | Your tax advisers and fund accountants |
| Official register, investor onboarding, KYC and AML | We build the tools and integrations | Your fund administrator or transfer agent |
| Distributions and NAV | We record and pay from the administrator's figures | Your administrator and valuation process |
| Selling interests, secondary trading | We integrate | A registered broker-dealer or ATS |
| Custody of cash, stablecoins and investor wallets | We integrate | Your bank or qualified custodian |

We are an engineering firm, not an investment adviser, broker-dealer, transfer agent, fund administrator, custodian or law firm.

## How We Build It

You work with one project lead from discovery to launch and after. We work in four ways:

- **Full build:** fund interest token, transfer rules, onboarding, register and reconciliation, investor portal, integrated with your administrator, custodian and payment provider.
- **Team extension:** our engineers join your team, or your administrator's, on the contracts and integrations.
- **Architecture only:** a written design of the structure's token, the register model and each rule, for your team or vendor to build.
- **Takeover or rescue:** we review a tokenized fund or feeder platform that is stuck (a vendor closing, a register that does not reconcile, transfers that broke a holder cap) and fix or migrate it. Inherited code starts with a [blockchain technical due diligence](/tools/blockchain-technical-due-diligence) review.

How an engagement runs:

1. **Discovery:** the fund and feeder structure, the offering exemption, the Investment Company Act exception, the administrator and custodian, the register model and what counsel has decided.
2. **Specification:** every rule written down with its source and owner: eligibility, holder cap, GP consent, transfer budget and exclusions, plan asset test, record dates.
3. **Build and integration:** contracts, register and reconciliation, onboarding and investor portal, and the links to the administrator, KYC provider, custodian and bank.
4. **Testing:** a full fund year in a test environment: a first and second close, a transfer that would breach the holder cap, a transfer at death excluded from the budget, an investor whose accreditation lapses, a lost wallet and a distribution on a record date.
5. **Launch:** contracts are independently audited on a frozen commit before launch; see our [smart contract audit process](/process/smart-contract-audit-process).
6. **After launch:** new vehicles, classes and rule changes go through the same review; see [blockchain maintenance and support](/services/blockchain-post-launch-support).

You own the code, the contracts and admin keys, and the investor data throughout.

## Cost

Our [asset tokenization cost guide](/cost/asset-tokenization-cost) lists a single-asset platform from $110,000 (published range $110,000–$230,000) and a multi-asset platform for up to 10 assets from $205,000 (published range $205,000–$405,000). Both figures include development, audit and an estimate for legal work. One tokenized feeder vehicle sits near the first; a firm running several feeders or SPVs on one register sits near or above the second. These are starting points, not quotes, and they do not include administrator, transfer agent, custodian or broker-dealer fees. You get a written scope and estimate after a first call.

## Related

- [Asset tokenization platform](/services/asset-tokenization-platform) for the same stack across real estate, credit and other assets.
- [Multi-tranche tokenization](/services/asset-tokenization-multi-tranche-architecture) for senior and junior classes and payment waterfalls in code.
- [Tokenized fund distribution waterfalls](/blogs/tokenized-fund-distribution-waterfall) for whole-fund vs deal-by-deal carry, clawback reserves and paying token holders on the record date.
- [Tokenized private equity architecture](/blogs/tokenized-private-equity-architecture) for how fund, SPV and portfolio company records fit together, from investor rights to an exit.
- [Tokenized equity administration](/blogs/tokenized-equity-administration) for portfolio companies' employee equity: grants, leavers, splits and cap table reconciliation.
- [REIT tokenization](/services/blockchain-reit-tokenization) for tokenized shares of private and non-traded REITs.
- [Blockchain for financial services](/industries/blockchain-development-finance) for tokenized funds, settlement and bank use cases.
- [Asset tokenization legal structure](/process/asset-tokenization-legal-structure) for how the entity and the token fit together.
- [Reg D vs Reg A+ vs Reg CF](/comparison/regulation-d-vs-regulation-a-plus-vs-cf) for the offering exemptions in general.
- [Hire a security token developer](/hire/hire-security-token-developer) if you need engineers on your own team.

## FAQ

### What is private equity fund tokenization?

Recording the LP interests in a private equity or venture capital fund, or in a feeder vehicle that invests in it, as tokens on a ledger that the fund administrator keeps in step with the official register. The interest keeps the same rights and restrictions; the token makes eligibility, holder counts and GP consent checkable on every transfer.

### Does tokenizing LP interests make a fund liquid?

No. The interests stay restricted securities, transfers still need GP consent and an eligible buyer, and a partnership that lets interests trade too freely risks being taxed as a corporation. A token can make permitted transfers faster and better recorded, and a registered broker-dealer or ATS can match buyers and sellers within those limits.

### How does a tokenized fund stay within the 3(c)(1) 100-holder limit?

By counting investors, not wallets. Every wallet is linked to an investor ID by the administrator, the contract keeps a running count of investors with a balance, and any issue or transfer that would take the count over the cap counsel set fails before it settles. Look-through of 10% holders is reviewed off-chain.

### Can a tokenized fund use Rule 506(c) with on-chain accreditation?

SEC staff said in a March 2025 letter that written representations plus a minimum investment of at least $200,000 for individuals or $1,000,000 for entities can be reasonable steps to verify accredited status, and in a July 2026 interpretation that a tokenized 506(c) offering may collect those representations through a digital attestation if the issuer keeps records of the process. These are staff views; counsel decides whether they fit your fund.

### Why do tokenized funds usually use a feeder vehicle?

It leaves the main fund, its documents and its administrator unchanged; the main fund sees one investor. The feeder can be fully funded before tokens are issued, so every token carries the same rights and no holder inherits unfunded capital calls. Hamilton Lane's 2022 tokenized feeders with Securitize are a public example.

### Does a tokenized private fund need a registered transfer agent?

Usually not by law: SEC registration is required for agents of securities registered under Exchange Act Section 12, and private fund interests usually are not. Many funds keep the register with their administrator; some appoint a registered transfer agent. The SEC's September 2026 transfer agent proposal, which covers blockchain-based records, is still a proposal.

### How do partnership tax rules limit token transfers?

A partnership whose interests are readily tradable on a secondary market can be taxed as a corporation unless 90% of its income is qualifying income. Funds usually stay inside a safe harbor, such as the private placement safe harbor of no more than 100 partners or the 2% annual limit on transfers. The token keeps a transfer budget per tax year and records excluded transfers with their reason.

### What is different for venture capital funds?

A qualifying venture capital fund may have up to 250 beneficial owners instead of 100, but only while capital contributions and uncalled commitments stay at or below $12,000,000. Venture firms also tend to run many SPVs, so the build keeps one investor file and a separate register and rule set per vehicle.

### Does the SEC's 2026 innovation exemption cover tokenized fund interests?

No. The September 2026 order covers trading of tokenized exchange-listed stocks on qualifying venues for five years. It does not permit primary offerings, gives no Investment Company Act relief and does not reach private fund interests, which still trade only within their offering and partnership limits.

### Can tokenized fund interests be used as collateral for a loan?

Possibly, but the fund documents decide it, not the token. Most limited partnership agreements require GP consent to pledge an interest, the lender must itself be an eligible holder if it may end up owning the interest after a default, and a fund interest with no active secondary market is hard to value. If lending is part of the plan, the pledge, the GP consent and the lender's eligibility checks should be built into the transfer rules from the start, and the terms reviewed by fund counsel.

### Can non-US investors hold the fund tokens?

Yes, usually through an offering made under Regulation S, which covers offers and sales outside the United States, often alongside a Regulation D offering for US investors. The token's transfer rules then have to stop interests sold offshore from moving back to US persons in ways the offering does not allow, and the investor's local rules also apply. Fund counsel decides the structure; the contract enforces the restrictions they set.

### How much does it cost to tokenize a PE or VC fund?

Our asset tokenization cost guide lists a single-asset platform from $110,000 (published range $110,000–$230,000) and a multi-asset platform from $205,000 ($205,000–$405,000), including development, audit and a legal estimate. These are starting points, not quotes, and exclude administrator and custodian fees. You get a written scope and estimate after a first call.

## Plan Your Tokenized Fund

Tell us how your fund or feeder is structured, which exemption and Investment Company Act exception it relies on, who your administrator and custodian are, and what your counsel has decided so far. A solution architect will show you which rules the token must enforce, which stay with your providers, and where a ledger adds nothing.

**[Book a Free Strategy Call](/contact)**
