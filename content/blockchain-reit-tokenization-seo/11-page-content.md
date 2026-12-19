<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research in 01–07; fact-check in 06)
Page type: service depth page under /services/asset-tokenization-platform (no nav item). Owns tokenized shares of REITs (private, Regulation A and non-traded): REIT ownership tests in the token, transfer agent records, NAV, distributions and redemptions. Property-level tokenization stays on /services/real-estate-tokenization-platform.
SEO title: REIT Tokenization: Tokenized REIT Shares | ClickMasters
Meta description: REIT tokenization for private and non-traded REITs: share tokens with transfer agent records, 5/50 and 100-holder checks, NAV, distributions, redemptions.
URL: /services/blockchain-reit-tokenization
Breadcrumb: Home › Services › REIT Tokenization
Primary keyword: REIT tokenization (secondary: tokenized REIT, tokenized REIT shares, blockchain REIT, private REIT tokenization, non-traded REIT tokenization, tokenized real estate fund shares, REIT transfer agent blockchain, REIT ownership limit smart contract)
Not targeted (owned elsewhere): "real estate tokenization platform" / "property tokenization" (/services/real-estate-tokenization-platform), "asset tokenization platform" (/services/asset-tokenization-platform, pillar), "blockchain for real estate" / "real estate tokenization" what-is (/industries/blockchain-development-real-estate), "how to tokenize real estate" (/howto/how-to-tokenize-real-estate), "multi-tranche tokenization" (/services/asset-tokenization-multi-tranche-architecture), "asset tokenization cost" / "real estate tokenization cost" (/cost/asset-tokenization-cost), "Reg D vs Reg A+ vs Reg CF" (/comparison/regulation-d-vs-regulation-a-plus-vs-cf), "asset tokenization legal structure" (/process/asset-tokenization-legal-structure), "real estate crowdfunding" (/services/blockchain-real-estate-crowdfunding), "blockchain for real estate agents" (/services/blockchain-development-real-estate-agents), "hire security token developer" (/hire/hire-security-token-developer).
Company claims: approved "since 2022", "1,000+ projects", US focus, one project lead, client owns code/keys/data/accounts, independent audit of a frozen commit before launch, four ways to work, written scope and estimate after a first call. No REIT clients claimed; Aspen Digital and BREIT are dated public examples with no relationship. Price: labelled starting points copied from /cost/asset-tokenization-cost. Not used: client names, NDA, fixed price, 24/7, uptime, awards, partnerships, "compliant". Not legal, tax or investment advice; we are not a transfer agent, broker-dealer, fund administrator, valuation firm or law firm. External facts are dated and sourced (file 06).
-->

# REIT Tokenization: Tokenized Shares for Private and Non-Traded REITs

**REIT tokenization means issuing and recording the shares of a real estate investment trust as tokens, so that ownership, transfers, distributions and redemptions run on a shared ledger that the transfer agent keeps in step with the official register. We build that software for US sponsors of private REITs, Regulation A REITs and non-traded REITs: a share token that enforces the charter's ownership limits, a register a transfer agent can control, NAV and distribution records, and a redemption queue. Your tax and securities counsel decide the structure; nothing on this page is legal or tax advice.**

**[Book a Free Strategy Call](/contact)** · [See the REIT rules the token has to respect](#reit-rules-the-token-has-to-respect)

- Founded in 2022
- 1,000+ projects delivered
- You own the code, contracts, keys and investor data

> - **Who this is for:** sponsors, CFOs, general counsel and operations leads at private and non-traded REITs, the fund administrators and transfer agents that serve them, and platforms that offer REIT shares to investors.
> - **The short version:** a token does not change REIT tax status, but it can break it. The shares still have to be held by 100 or more persons, five or fewer individuals still cannot own more than half by value, and distributions still have to reach 90% of REIT taxable income. The token's job is to make those rules hard to break by accident, and to keep the chain and the transfer agent's register in agreement.
> - **What this page is not:** tokenizing a single building through an LLC or trust is covered on our [real estate tokenization platform](/services/real-estate-tokenization-platform) page. Senior and junior classes are on [multi-tranche tokenization contracts](/services/asset-tokenization-multi-tranche-architecture).

---

## What REIT Tokenization Covers, and What It Does Not

A REIT is a corporation or trust that elects special tax treatment under Internal Revenue Code section 856. Investors hold shares in the REIT, not in any one property. Tokenizing a REIT therefore means tokenizing those shares: the asset on the ledger is a share of an entity that holds many properties or mortgages, priced from a net asset value (NAV), and paid out through declared distributions.

That makes it a different build from property tokenization:

| | Property tokenization | REIT tokenization (this page) |
|---|---|---|
| What the token represents | An interest in an LLC, series or trust that owns one property | A share in an entity that elected REIT status |
| Who keeps the official record | The issuer, sometimes a transfer agent | Usually a registered transfer agent, often required |
| Ownership rules in the token | Holder caps for securities and partnership tax rules | The REIT 100-holder test and the 5/50 test, enforced through charter ownership limits |
| Pricing | The property's value and cash flow | A per-share NAV across the portfolio |
| Payouts | Rent less expenses and reserves | Declared distributions per share, at least 90% of REIT taxable income each year |
| Exit | Sale of the property | Share repurchase programs, a listing, a merger or a liquidation |

A public example shows the model is not new. In 2018 Elevated Returns sold about $18 million of tokens representing shares of Aspen Digital, a single-asset REIT tied to the St. Regis Aspen Resort, in a Rule 506(c) offering to accredited investors, with the offering and secondary trading on Templum's platform ([Commercial Observer, October 2018](https://commercialobserver.com/2018/10/aspen-st-regis-blockchain-deal/); [Templum announcement, August 2018](https://businesswire.com/news/home/20180808005549/en/Templum-Markets-Launches-Digital-Security-Offering-St)). We have no relationship with any party named on this page.

The SEC staff's position on tokenized securities, issued on 28 January 2026, sets the frame: the recording format "does not affect application of the federal securities laws" ([SEC staff statement](https://www.sec.gov/newsroom/speeches-statements/corp-fin-statement-tokenized-securities-012826-statement-tokenized-securities)). A tokenized REIT share is a REIT share, with every securities and tax rule that applies to one.

## REIT Rules the Token Has to Respect

These are the federal rules that touch the token and the register directly. Checked on 9 December 2026 against the statute and regulations; your tax counsel confirms how each applies to your REIT.

| Rule | What it says | What the software must do |
|---|---|---|
| Transferable shares, [IRC 856(a)(2)](https://www.law.cornell.edu/uscode/text/26/856) | Beneficial ownership must be evidenced by transferable shares or certificates | Transfers stay possible. Restrictions come from the charter and securities law, and each one is written down with its source |
| 100 or more persons, IRC 856(a)(5) and 856(b) | Beneficial ownership held by 100 or more persons for at least 335 days of a 12-month taxable year | A live holder count across all share classes, with alerts well before it nears 100, and a record of the count for each day |
| Not closely held (the 5/50 test), IRC 856(a)(6) and 856(h), using [IRC 542(a)(2)](https://www.law.cornell.edu/uscode/text/26/542) | At no time in the last half of the taxable year may five or fewer individuals own, directly or indirectly, more than 50% of the shares by value | Ownership counted per investor across all wallets, with the charter's ownership limit enforced on every issue and transfer; attribution between related holders is reviewed off-chain |
| First REIT year, IRC 856(h)(2) | The 100-holder and 5/50 tests do not apply to the first taxable year the REIT election is made | A limit setting that can start wide during seeding and tighten on a planned date |
| Distributions, [IRC 857(a)(1)](https://www.law.cornell.edu/uscode/text/26/857) | Dividends paid must be at least 90% of REIT taxable income (with adjustments) | Declarations, record dates and payments recorded per share and per class, with totals the accountants can reconcile to the tax return |
| Year-end dividends, IRC 857(b)(9) | A dividend declared in October, November or December and paid in January counts as paid on 31 December | Declaration date, record date and payment date stored separately, so a January payment can be tied to the earlier year |
| Shareholder records, IRC 857(f) and [Treas. Reg. 1.857-8](https://www.law.cornell.edu/cfr/text/26/1.857-8) | The REIT must keep records of the actual owners of its shares and send written demands within 30 days after year-end to record holders above 5%, 1% or 0.5% (depending on the number of record holders). Penalty $25,000, or $50,000 for intentional disregard | Wallets mapped to actual owners, nominee and custodian holdings flagged, and the demand-letter list generated from the register |
| Preferential dividends, [IRC 562(c)](https://www.law.cornell.edu/uscode/text/26/562) | A REIT that does not file periodic reports with the SEC must pay distributions pro rata, with no preference between shares of the same class | One per-share rate for every share in a class. Different fees or rates go in separate classes that the charter creates, never in per-wallet exceptions |
| Asset and income tests, IRC 856(c) | At least 75% of assets in real estate assets; 75% and 95% gross income tests; taxable REIT subsidiary securities up to 25% of assets for taxable years beginning after 31 December 2025 (up from 20%) | Not the token's job. The fund accountants test these; the platform only reports what it holds |

Two consequences shape everything below. First, the token cannot know who an investor's relatives, partnerships or trusts are, so the 5/50 test is enforced in two layers: a hard per-investor limit on-chain, and attribution review by the transfer agent and counsel. Second, a REIT that is not publicly offered cannot quietly give some holders a better distribution, so fee discounts and bonus shares go through share classes approved in the charter.

## Ownership Limits and the 100-Holder Test in the Token

REIT charters typically protect the 5/50 test with an ownership limit. A June 2016 Goodwin Procter REIT alert describes the typical provision: no person may own, actually or constructively, more than 9.8% of the value of the REIT's outstanding stock, which makes it impossible for any five holders to exceed 50%; shares that would breach the limit are automatically transferred to a trust for a charity, and the holder loses their distributions and gains from that date ([Goodwin Procter, "Waivers of Ownership Limitation Provisions in REIT Charters"](https://www.goodwinlaw.com/-/media/files/viewpoints/alerts/2016/reit-alert_ownership-limits.pdf)). The limit may be set lower if a founder already owns more, and the board can grant waivers.

On a ledger, the limit has to be counted per investor, not per wallet: one person with three wallets is still one person. We build it like this:

1. **Register first.** Every wallet that can hold shares is linked by the transfer agent to an investor ID. A wallet with no investor ID cannot receive shares.
2. **Count per investor.** The contract keeps a running total per investor ID across all of that investor's wallets.
3. **Check on every issue and transfer.** A transfer that would take the receiving investor above the limit fails before it settles, instead of being unwound after the fact.
4. **Waivers are explicit.** A board-approved waiver is a recorded setting for one investor ID, with the board resolution stored off-chain and referenced by hash.
5. **Attribution off-chain.** Family, trust and entity relationships are reviewed by the transfer agent and counsel. Where they combine holdings, the investor ID covers the group.
6. **Passive breaches.** If redemptions shrink the share count and push a holder over the limit, the contract does not take shares on its own. It flags the breach, and the charter's trust mechanism is carried out by the transfer agent with a logged forced transfer.

The 100-holder test runs the other way: the REIT needs at least 100 holders for 335 days of the year, counted across all classes. Private REITs often meet it with a separate class of preferred shares held by more than 100 investors; RSM's guide gives the example of one common holder and 125 preferred holders passing the test ([RSM, "Ownership requirements of REITs"](https://rsmus.com/insights/industries/real-estate/ownership-requirements-of-reits.html)). The platform tracks the count for every day, warns when it approaches 100, and keeps the daily history the accountants will ask for.

### An ownership limit counted per investor

Tokenized REIT contracts we review often fail to compile, have no transfer restrictions, and let any holder claim the same dividend again and again, or move shares to a second wallet and claim twice. This sketch shows the ownership limit enforced per investor across wallets:

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {AccessControl} from "@openzeppelin/contracts/access/AccessControl.sol";

/// Illustrative sketch, not tested or audited. REIT shares as a token whose
/// transfers are checked against the transfer agent's investor register and
/// the charter's ownership limit, counted per investor across all wallets.
contract REITShareToken is ERC20, AccessControl {
    bytes32 public constant TRANSFER_AGENT_ROLE = keccak256("TRANSFER_AGENT_ROLE");

    uint16 public ownershipLimitBps; // e.g. 980 = 9.8% of shares outstanding

    mapping(address => bytes32) public investorOf;    // wallet -> investor ID (0 = not on register)
    mapping(bytes32 => uint256) public investorShares; // investor ID -> shares across wallets
    mapping(bytes32 => bool) public limitWaived;       // board-approved waivers only

    event WalletRegistered(address indexed wallet, bytes32 indexed investorId);
    event OwnershipLimitChanged(uint16 bps);

    constructor(address board, address transferAgent, uint16 limitBps)
        ERC20("Example REIT Common Shares", "XREIT")
    {
        require(limitBps > 0 && limitBps <= 10_000, "bad limit");
        ownershipLimitBps = limitBps;
        _grantRole(DEFAULT_ADMIN_ROLE, board);
        _grantRole(TRANSFER_AGENT_ROLE, transferAgent);
    }

    function decimals() public pure override returns (uint8) {
        return 0; // whole shares, matching the register
    }

    /// Only a wallet with no shares can be moved to a different investor ID.
    function registerWallet(address wallet, bytes32 investorId) external onlyRole(TRANSFER_AGENT_ROLE) {
        require(balanceOf(wallet) == 0, "wallet holds shares");
        investorOf[wallet] = investorId;
        emit WalletRegistered(wallet, investorId);
    }

    function setOwnershipLimit(uint16 bps) external onlyRole(DEFAULT_ADMIN_ROLE) {
        require(bps > 0 && bps <= 10_000, "bad limit");
        ownershipLimitBps = bps;
        emit OwnershipLimitChanged(bps);
    }

    function setLimitWaiver(bytes32 investorId, bool waived) external onlyRole(DEFAULT_ADMIN_ROLE) {
        limitWaived[investorId] = waived;
    }

    function issue(address to, uint256 shares) external onlyRole(TRANSFER_AGENT_ROLE) {
        _mint(to, shares);
    }

    /// Redemptions and repurchases are approved off-chain, then recorded here.
    function cancel(address from, uint256 shares) external onlyRole(TRANSFER_AGENT_ROLE) {
        _burn(from, shares);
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
        }

        super._update(from, to, value);

        if (fromId != bytes32(0)) investorShares[fromId] -= value;
        if (toId != bytes32(0)) {
            investorShares[toId] += value;
            if (!limitWaived[toId]) {
                require(
                    investorShares[toId] * 10_000 <= uint256(ownershipLimitBps) * totalSupply(),
                    "ownership limit"
                );
            }
        }
    }
}
```

What it leaves out on purpose: the charter's limit is usually measured by value across all classes, so a REIT with several classes tests the limit in the transfer agent's system and uses the on-chain check as a guard. Accredited-investor, lock-up and jurisdiction rules would sit in a compliance module such as the one in [ERC-3643](https://eips.ethereum.org/EIPS/eip-3643) (a final standard with an identity registry, freezes, forced transfers and wallet recovery). Distributions are paid from a record-date snapshot, not from balances at claim time. The sketch compiles with Solidity 0.8.28 and OpenZeppelin Contracts 5.4.0; it is illustrative, not tested or audited.

## Offering Routes: Private, Regulation A and Non-Traded REITs

How the shares are offered changes who can hold them, who must keep the register and what the platform has to show. Your securities counsel chooses the route; our [Reg D vs Reg A+ vs Reg CF comparison](/comparison/regulation-d-vs-regulation-a-plus-vs-cf) covers the exemptions in general.

| Route | Main rules (checked 9 December 2026) | What changes in the platform |
|---|---|---|
| **Private REIT, Regulation D** | Rule 506(b): accredited investors plus up to 35 non-accredited, no general solicitation. Rule 506(c): accredited investors only, verified, general solicitation allowed ([17 CFR 230.506](https://www.law.cornell.edu/cfr/text/17/230.506)) | Accreditation evidence per investor, resale restrictions, the preferred accommodation class for the 100-holder test |
| **Regulation A Tier 2 REIT** | Up to $75 million in 12 months; a non-accredited investor may buy no more than 10% of the greater of annual income or net worth when the shares are not listed ([17 CFR 230.251](https://www.law.cornell.edu/cfr/text/17/230.251)). Investment companies cannot use Regulation A | Per-investor purchase limits across offerings, semiannual and annual reporting data |
| **Tier 2 holders and SEC registration** | Tier 2 shares are left out of the Section 12(g) holder count only if the issuer is current in its Regulation A reports, uses a transfer agent registered under Exchange Act Section 17A(c), and has a public float under $75 million (or revenue under $50 million if float is zero) ([17 CFR 240.12g5-1(a)(7)](https://www.law.cornell.edu/cfr/text/17/240.12g5-1)) | A registered transfer agent is part of the design from day one, not added later |
| **Non-traded REIT, registered offering** | Shares registered with the SEC; the REIT files periodic reports. Broker-dealers must show a per-share estimated value on customer statements and say the shares are not listed and generally illiquid ([FINRA Rule 2231](https://www.finra.org/rules-guidance/rulebooks/finra-rules/2231)) | NAV per share published with its date and method, statement feeds for broker-dealers, a share repurchase program |
| **Listed REIT** | Shares already trade on an exchange through the existing clearing system | A different project: tokenized versions of listed shares run through the transfer agent and market structure, not an issuer platform |

One more structural rule sits under every route. Many REITs rely on an Investment Company Act exclusion for companies primarily engaged in acquiring mortgages and interests in real estate, and that exclusion is not available to an issuer of redeemable securities ([15 U.S.C. 80a-3(c)(5)](https://www.law.cornell.edu/uscode/text/15/80a-3)). A redeemable security is one whose holder is entitled to receive about their share of net assets on demand ([15 U.S.C. 80a-2(a)(32)](https://www.law.cornell.edu/uscode/text/15/80a-2)). That is why redemption in a REIT is a limited program the board controls, not a button the token offers. Counsel decides how your program is worded.

## Transfer Agent Records and the On-Chain Register

A transfer agent records changes of ownership, keeps the issuer's securityholder records and distributes dividends. Under Exchange Act Section 17A(c), a transfer agent for a security registered under Section 12 must register with the SEC on Form TA-1 ([SEC, Transfer Agents](https://www.sec.gov/divisions/marketreg/mrtransfer.shtml)). A REIT whose shares are registered under Section 12 needs a registered agent, and so does a Regulation A Tier 2 REIT that wants its holders left out of the Section 12(g) count, so most tokenized REITs will work with one.

The January 2026 SEC staff statement describes two ways a token can relate to that register:

- **Issuer-integrated:** the issuer or its agent builds the ledger into the securityholder records, so "a transfer of the crypto asset on the crypto network results in a transfer of the security".
- **Not integrated:** the off-chain register stays official, and a token transfer is an instruction the agent then records.

On 1 September 2026 the SEC proposed modernized transfer agent rules under which a distributed ledger could hold all or part of the master securityholder file, provided the recordkeeping transfer agent keeps exclusive control; comments closed on 3 November 2026 ([SEC Commissioner Uyeda statement](https://www.sec.gov/newsroom/speeches-statements/uyeda-statement-transfer-agent-rules-090126-statement-proposed-amendments-secs-transfer-agent-rules); [WilmerHale summary](https://www.wilmerhale.com/en/insights/client-alerts/20260930-the-secs-transfer-agent-modernization-proposal-implications-for-onchain-recordkeeping)). It is a proposal, not a rule. We design the register so the agent controls it under either model:

| Register piece | What we build | Who controls it |
|---|---|---|
| Investor register | Investor IDs, wallets, share classes, accreditation and tax forms, with personal data off-chain and encrypted | Transfer agent |
| Chain indexer | Reads every issue, transfer, freeze, forced transfer and cancellation | Our software, read-only |
| Reconciliation | A daily job that compares chain balances with the register and stops dealing on any difference until it is cleared | Transfer agent signs off |
| Record dates | Snapshots of holders per class for distributions, votes and the 100-holder history | Transfer agent |
| Actual-owner records | Nominee and custodian flags, the year-end demand-letter list under Treas. Reg. 1.857-8, and responses received | REIT with the transfer agent |
| Corrections | Lost wallets, deaths, divorces and court orders handled as logged forced transfers with the document referenced by hash | Transfer agent, on instruction |

Keys matter as much as code. The transfer agent's role on the contract sits behind a multi-signature or hardware-backed signing policy, and the REIT's board role is separate from it, so no single key can issue shares, change the limit and move holdings.

## NAV, Distributions and Redemptions

These three cycles are where tokenized REITs differ most from tokenized buildings. Each has a person who decides and a system that records.

**NAV.** The valuation advisor and fund administrator set NAV per share on the schedule the offering documents set. The platform records each NAV with its effective date, the method and the approval, and refuses to price subscriptions or redemptions off a NAV older than the limit the offering documents set. For broker-sold shares, the per-share estimated value and its date go to the broker-dealers' statements under FINRA Rule 2231.

**Distributions.** The board declares a rate per share for each class with a record date and a payment date. The platform takes a snapshot at the record date, calculates each holder's amount, pays in cash or stablecoin where the documents allow it, and handles reinvestment for holders in a distribution reinvestment plan. Because a non-reporting REIT cannot pay preferential dividends, the rate is the same for every share in a class, and differences live only in classes the charter defines. The record keeps the declaration, record and payment dates apart so that a January payment of a December declaration is assigned to the right year. Year-end tax forms, typically Form 1099-DIV, are prepared by your accountants from that record.

**Redemptions.** Non-traded REITs cap repurchases, and the caps get used. In December 2022 Blackstone Real Estate Income Trust (BREIT), whose plan allowed repurchases of up to 2% of NAV a month and 5% a quarter, said requests had exceeded both limits and that it would fulfil repurchases only up to them ([WealthManagement.com, December 2022](https://www.wealthmanagement.com/investment/blackstone-s-69-billion-real-estate-giant-hits-redemption-limit)). Share repurchase programs have historically run under SEC staff relief from the issuer tender offer rule and Regulation M, for example the [CNL Income Properties letter of March 2004](https://www.sec.gov/divisions/corpfin/cf-noaction/cnl031104.htm). The platform implements whatever program counsel writes:

1. **Request:** the holder asks to redeem; the shares are locked, not burned, and the request is time-stamped. [ERC-7540](https://eips.ethereum.org/EIPS/eip-7540), a final standard for asynchronous vault requests, models this pending, claimable and claimed lifecycle.
2. **Window close:** requests are totalled against the monthly and quarterly caps; early-redemption discounts and hardship exceptions are applied as the documents say.
3. **Proration:** if requests exceed the cap, each one is filled pro rata, and unfilled shares are returned or carried forward, as the program states.
4. **Pricing and payment:** filled shares are priced at the NAV the documents name, cancelled on-chain, and paid; the register and the 100-holder count update the same day.
5. **Suspension:** the board can suspend or change the program; the platform records the decision and tells every holder with a pending request.

A secondary market between eligible investors can sit beside the program, through a registered broker-dealer or alternative trading system. It is a separate regulatory decision, and a REIT that relies on staff relief for its repurchase program needs counsel to check how the two interact. For single-property tokens, where there is no REIT repurchase program, see [why property tokens rarely trade and how to design the exits](/blogs/tokenized-real-estate-liquidity).

## Mistakes We Correct

These come up when we review tokenized REIT designs:

- **Dividends claimed from live balances.** A holder claims, moves the shares to another wallet and claims again. Pay from a record-date snapshot and mark each payment as made.
- **Ownership counted per wallet.** One investor with several wallets can pass the 9.8% limit. Count per investor ID, with attribution reviewed off-chain.
- **"Instant liquidity" promises.** Redemption on demand can make the shares redeemable securities and cost the REIT its Investment Company Act exclusion. Use a capped, board-controlled program.
- **Per-investor fee or rate tweaks.** A non-reporting REIT that pays some holders more per share risks the preferential dividend rule. Use share classes.
- **No plan for the 100-holder test.** A private REIT with 60 token holders fails the test from its second year. Plan the holder base, or the preferred class, before launch.
- **A chain that disagrees with the transfer agent.** Two records and no reconciliation means no one can say who is owed a distribution. Decide which record is official and reconcile daily.
- **Personal data on-chain.** Names, tax IDs and accreditation documents stay in the transfer agent's systems; the chain holds investor IDs and hashes.

## Who Does What

| Task | Us | You and your providers |
|---|---|---|
| Share token, ownership limits, compliance module, redemption queue, distribution engine | We build them | Your counsel approves the rules |
| REIT qualification, 5/50 attribution, distribution planning, tax forms | We supply the data | Your tax counsel and accountants |
| Official register, transfers, demand letters | We build the tools and the reconciliation | Your transfer agent |
| NAV per share | We record and publish it with its date and method | Your valuation advisor and fund administrator |
| Offering documents, exemptions, repurchase program terms | We build to what counsel decides | Your securities counsel |
| Selling shares, secondary trading | We integrate | A registered broker-dealer or ATS |
| Custody of cash and stablecoins | We integrate | Your bank or qualified custodian |

We are an engineering firm, not a transfer agent, broker-dealer, fund administrator, valuation firm or law firm.

## How We Build It

You work with one project lead from discovery to launch and after. We work in four ways:

- **Full build:** share token, register tools, NAV and distribution records and the redemption queue, integrated with your transfer agent, administrator and payment provider.
- **Team extension:** our engineers join your team or your transfer agent's team on the contracts and integrations.
- **Architecture only:** a written design of the token, the register model and each cycle for your team to build.
- **Takeover or rescue:** we review a tokenized REIT or real estate fund platform that is stuck (a vendor closing, a register that does not reconcile, distributions that went wrong) and fix or migrate it. Inherited code starts with a [blockchain technical due diligence](/tools/blockchain-technical-due-diligence) review.

How an engagement runs:

1. **Discovery:** the REIT's structure and classes, the offering route, the transfer agent and administrator, the register model, and what tax and securities counsel have decided.
2. **Specification:** every rule written down with its source and owner: ownership limit and waivers, holder count alerts, transfer restrictions, NAV age, distribution and redemption terms.
3. **Build and integration:** contracts, register and reconciliation, investor portal, and the links to the transfer agent, administrator, bank and broker-dealers.
4. **Testing:** a full year in a test environment: seeding in the first REIT year, a December declaration paid in January, an oversubscribed redemption window, a passive limit breach, a lost wallet and a court-ordered transfer.
5. **Launch:** contracts are independently audited on a frozen commit before launch; see our [smart contract audit process](/process/smart-contract-audit-process).
6. **After launch:** new classes, offerings and rule changes go through the same review; see [blockchain maintenance and support](/services/blockchain-post-launch-support).

You own the code, the contracts and admin keys, and the investor data throughout.

## Cost

Our [asset tokenization cost guide](/cost/asset-tokenization-cost) lists a single-asset platform from $110,000 (published range $110,000–$230,000) and a multi-asset platform for up to 10 assets from $205,000 (published range $205,000–$405,000). Both figures include development, audit and an estimate for legal work. A single-asset private REIT sits near the first; a non-traded REIT with NAV dealing, a repurchase program and broker-dealer feeds sits near or above the second. These are starting points, not quotes, and they do not include transfer agent, fund administrator, valuation or broker-dealer fees. You get a written scope and estimate after a first call.

## Related

- [Real estate tokenization platform](/services/real-estate-tokenization-platform) for tokenizing a single property through an LLC, series or trust.
- [Asset tokenization platform](/services/asset-tokenization-platform) for the same stack across funds, credit and other assets.
- [Multi-tranche tokenization contracts](/services/asset-tokenization-multi-tranche-architecture) for senior and junior classes and their waterfalls.
- [Blockchain for real estate](/industries/blockchain-development-real-estate) for the wider sector.
- [How to tokenize real estate](/howto/how-to-tokenize-real-estate) for the step-by-step guide.
- [Asset tokenization legal structure](/process/asset-tokenization-legal-structure) for how the entity and the token fit together.
- [Hire a security token developer](/hire/hire-security-token-developer) if you need engineers on your own team.
- [Private equity and venture capital fund tokenization](/services/blockchain-private-equity-venture-capital) for LP interests, feeder vehicles and transfer rules in closed-end funds.

## FAQ

### What is REIT tokenization?

Issuing and recording the shares of a real estate investment trust as tokens on a ledger, with the transfer agent's register kept in step. Investors hold the same REIT shares with the same rights; the token changes how ownership, transfers, distributions and redemptions are recorded, not the REIT's legal or tax position.

### Does a tokenized REIT keep its REIT tax status?

The token does not change the tests. The REIT still needs 100 or more holders for 335 days of the year, no five individuals owning more than half by value in the last half of the year, the asset and income tests, and distributions of at least 90% of REIT taxable income. A badly designed token can make those tests harder to pass. Tax counsel confirms qualification.

### How does a token enforce the 5/50 rule?

Through the charter's ownership limit, often 9.8% of the shares' value. The contract counts shares per investor across all their wallets and blocks any issue or transfer that would take an investor over the limit. Family and entity attribution is reviewed off-chain by the transfer agent and counsel, and board waivers are recorded per investor.

### Does a tokenized REIT need a transfer agent?

Often, yes. A transfer agent for securities registered under Exchange Act Section 12 must itself be registered with the SEC, and a Regulation A Tier 2 REIT needs a registered transfer agent to keep its shares out of the Section 12(g) holder count. Even where one is not required, someone must keep the official register and the actual-owner records the tax rules call for.

### Can a tokenized REIT offer daily redemptions?

Not as an on-demand right. Shares that holders can redeem on demand for their share of net assets can be redeemable securities, and an issuer of those cannot use the Investment Company Act exclusion most REITs rely on. Non-traded REITs run capped repurchase programs that the board controls; the platform queues, prorates, prices and records requests under those terms.

### How are distributions paid on tokenized REIT shares?

The board declares a rate per share and class with a record date. The platform snapshots holders at the record date, calculates each amount, pays in cash or stablecoin where the documents allow, and handles reinvestment. For a REIT that does not report to the SEC, every share in a class must get the same rate.

### Can tokenized REIT shares trade on a secondary market?

Yes, between eligible investors and within the offering's resale rules, through a registered broker-dealer or an alternative trading system. Lock-ups, accreditation and the ownership limit still apply to every trade. If the REIT also runs a repurchase program under SEC staff relief, counsel checks how trading and the program interact.

### What is the difference between REIT tokenization and real estate tokenization?

Real estate tokenization usually means tokens for an entity that owns one property, paid from that property's rent. REIT tokenization means tokens for shares of an entity that elected REIT status and holds a portfolio, priced from a per-share NAV, with REIT ownership tests, distribution rules and redemption programs built in.

### Which token standard is used for REIT shares?

A permissioned security token, for example one built on ERC-3643, a final standard that adds an identity registry, transfer compliance checks, freezes, forced transfers and wallet recovery to ERC-20. The REIT-specific rules, such as per-investor ownership limits and holder counts, sit in the compliance module and the transfer agent's systems.

### How much does it cost to tokenize a REIT?

Our asset tokenization cost guide lists a single-asset platform from $110,000 (published range $110,000–$230,000) and a multi-asset platform from $205,000 ($205,000–$405,000), including development, audit and a legal estimate. These are starting points, not quotes, and exclude transfer agent and administrator fees. You get a written scope and estimate after a first call.

## Plan Your Tokenized REIT

Tell us how your REIT is structured, how the shares are or will be offered, who your transfer agent and administrator are, and what your counsel has decided so far. A solution architect will show you which rules the token must enforce, which stay with your providers, and where a ledger adds nothing.

**[Book a Free Strategy Call](/contact)**
