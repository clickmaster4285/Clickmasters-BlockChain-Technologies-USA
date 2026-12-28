<!--
EDITOR NOTES (remove before publishing)
URL: https://clickmastersblockchaintechnologies.com/services/asset-tokenization-platform (unchanged)
SEO title: Asset Tokenization Platform Development Company | ClickMasters
Meta description: Asset tokenization platform development for real estate, funds, private credit and other RWAs: ERC-3643 tokens, investor onboarding, registers and payouts.
Primary keyword: asset tokenization platform development
Markers: [CONFIRM] comments = company must confirm; [LEGAL REVIEW] comments = securities counsel must review before publishing. Strip all HTML comments before publishing.
Regulatory statements are current as of 1 December 2026. See 05 and 12.
-->

# Asset Tokenization Platform Development Company

Tokenizing an asset doesn't mean minting a token. It means running a system that connects a legal structure, a set of verified investors, a compliance rulebook, an ownership register and a cash-flow engine, and keeps all of them in agreement for the life of the asset.

ClickMasters provides **asset tokenization platform development** and asset tokenization services for real estate, fund interests, private credit, commodities and infrastructure. We build the full software stack:
- permissioned token contracts and the identity layer behind them;
- investor onboarding and KYC integrations;
- the ownership register and its reconciliation with your transfer agent;
- distributions, redemptions and corporate actions;
- custody and wallet connections;
- issuer, investor and admin portals;
- the APIs that tie everything to the providers you already use.

We're software engineers. We build what your securities counsel and licensed partners require, and we don't take on their roles. We aren't a broker-dealer, transfer agent, trading venue, custodian or law firm. That clear division is how regulated tokenization projects get built properly.

**[Book a tokenization architecture call](/contact)** · [See what drives tokenization cost](/cost/asset-tokenization-cost)

Comparing vendors before you decide? Our guide on [how to evaluate an RWA tokenization platform provider](/blogs/how-to-evaluate-rwa-tokenization-platform-provider) lists 12 questions to ask any provider, including us.

> - **What we build:** permissioned token contracts and identity, investor onboarding and KYC, the ownership register, distributions and redemptions, custody connections, portals and APIs.
> - **Who it is for:** issuers and platforms tokenizing real estate, fund interests, private credit, commodities and infrastructure.
> - **Key trade-off:** minting the token is the easy part; the platform has to keep the legal structure, investors, compliance rules, register and cash flows in agreement for the life of the asset, alongside counsel and licensed partners whose roles we don't take on.

---

## What an Asset Tokenization Platform Actually Does

An asset tokenization platform is the software that issues digital securities, or other asset-backed tokens, representing interests in a real-world asset. It also controls who may hold them, records who owns them, pays holders what they're owed, and handles transfers and exits. All of this has to follow the rules of the offering.

The token contract is one component of seven. A platform that covers only the contract leaves your team doing the rest by hand.

| Layer | What it handles | Typical components |
|---|---|---|
| **1. Asset and legal** | The legal wrapper that actually owns the asset, and the documents that define investor rights | SPV, fund or note issuer; offering documents; valuations; title and custody agreements |
| **2. Identity and eligibility** | Who each investor is and what they're allowed to hold | KYC/KYB, AML and sanctions screening, accreditation or qualified-investor status, tax forms, on-chain eligibility claims |
| **3. Token and compliance contracts** | The security itself and the rules enforced on every transfer | Permissioned token, identity registry, compliance modules, agent roles, deployment factory |
| **4. Register and records** | The authoritative record of ownership, and reconciliation between chain and books | Cap table, transfer-agent interface, event indexer, reconciliation jobs |
| **5. Servicing** | Everything that happens after issuance | Distributions, NAV updates, subscriptions, redemptions, corporate actions, investor reporting |
| **6. Custody and wallets** | Who controls which keys | Issuer and agent keys in MPC, HSM or multisig; investor wallets (custodial, MPC or smart accounts) |
| **7. Channels and integrations** | How people and systems use the platform | Issuer, investor and admin portals; REST APIs and webhooks; payment rails; custodian, venue, fund-admin and CRM connectors |

When we scope a project we work through all seven layers, including the ones where you'll use an existing provider rather than new code.

---

## What Lives On-Chain and What Stays Off-Chain

Deciding what belongs on the blockchain is one of the first architectural decisions, and one of the hardest to reverse. Putting too much on-chain creates privacy and data-protection problems. Putting too little on-chain gives you a token that carries no real information.

| Data or function | Where it belongs | Why |
|---|---|---|
| Passport scans, proof of address, accreditation evidence, tax forms | **Off-chain**, in encrypted storage with access controls | Personal data must remain erasable and confidential. Immutable public ledgers can't provide that |
| Offering memorandum, subscription agreements, SPV documents, valuations | **Off-chain**, with a document **hash and URI on-chain** | The hash proves which version of each document applied at issuance without publishing it |
| Investor eligibility | **On-chain claim or allow-list status** linked to the investor's wallet | Contracts can check "this wallet passed KYC with provider X, valid until date Y" without seeing any personal data |
| Balances, transfers, freezes, locks | **On-chain** | This is the part a shared ledger does best |
| Distribution calculations and NAV | **Calculated off-chain**, **settled or published on-chain** | The fund administrator or servicer owns the numbers; the chain makes payment and publication verifiable |
| The official register of holders | **A legal decision**, documented up front | See the [ownership registry section](#ownership-registry-cap-table-and-transfer-agent-integration) |

**A token isn't a deed.** Creating a token doesn't, by itself, give anyone legal ownership of a building, a loan or a gold bar. In most structures the token represents shares, units or notes of a legal entity that holds the asset. Investors' rights come from that entity's documents and from securities law in the relevant jurisdiction, not from the code. The platform's job is to keep the on-chain record consistent with those legal rights. That's why features such as forced transfer and wallet recovery exist. <!-- [LEGAL REVIEW] -->

---

## The Tokenized Asset Lifecycle, End to End

Every tokenized asset goes through the same nine stages. The table shows who is normally responsible for each stage and what the platform has to do.

| # | Stage | Usually owned by | What the platform does |
|---|---|---|---|
| 1 | **Asset onboarding** | Issuer, originator, valuers | Captures asset data, due-diligence documents and valuations; runs the approval workflow; hashes documents |
| 2 | **Legal structuring** | Securities counsel, corporate services | Stores the chosen structure (entity, offering exemption, investor types, jurisdictions, lock-ups) as machine-readable configuration |
| 3 | **Token issuance** | Platform, issuer's agents | Deploys the token and its compliance stack from audited templates; sets roles, supply rules and transfer rules |
| 4 | **Investor onboarding** | KYC provider, placement agent or broker-dealer, transfer agent | Runs identity, AML and eligibility checks through integrated providers; issues on-chain eligibility claims |
| 5 | **Subscription and allocation** | Issuer, fund administrator, placement agent | Collects subscriptions, e-signatures and payments (bank or stablecoin); applies allocation rules; mints to eligible wallets |
| 6 | **Ownership records** | Transfer agent or registrar, and the platform | Indexes on-chain events, reconciles them with the official register, and flags breaks |
| 7 | **Asset servicing** | Fund administrator, servicer, issuer | Publishes NAV or valuations, investor reports and notices; runs corporate actions |
| 8 | **Distributions** | Paying agent, issuer | Calculates entitlements at a record date and pays in stablecoin or fiat, with an audit trail |
| 9 | **Transfers, redemption or maturity** | Investors, venues, issuer | Enforces transfer rules on every movement; processes redemptions and maturities; burns tokens and makes final payments |

Most projects start with stages 3–5 and find out in production that stages 6–9 cause most of the operational work. We design all nine before writing any contract code.

**[Map your asset's lifecycle with our engineers →](/contact)**

---

## Asset Classes We Build Tokenization Platforms For

Our asset tokenization services use the same core architecture across asset classes. The servicing logic, data sources and rules change a lot.

### Real Estate

Real estate tokenization usually uses **one special-purpose vehicle per property**, or one series per property within a series LLC. The token represents equity or debt in that vehicle.

The platform needs:
- per-property token deployment from a factory, so adding the tenth property doesn't need new contract development;
- a property document set: title report, appraisal, leases, insurance, each hashed on-chain;
- rent or profit distributions **net of reserves, fees and capital expenditure**;
- valuation updates that reflect periodic appraisals rather than a live price.

Lock-ups and investor-type rules mirror the offering exemption. In the US, for example, Regulation D securities are restricted securities, so transfer restrictions must apply.

Remember that a token can't fix problems with the building itself. Property management, title and local code compliance still decide investor outcomes.

Platforms for REIT structures and crowdfunded property offerings have their own variants; see [REIT tokenization](/services/blockchain-reit-tokenization) and [real estate crowdfunding on blockchain](/services/blockchain-real-estate-crowdfunding). For property-specific architecture, see our [real estate tokenization platform](/services/real-estate-tokenization-platform) page, and for the investment workflow of a public property raise, our guide on [how to build a real estate crowdfunding platform](/blogs/how-to-build-a-real-estate-crowdfunding-platform).

### Private Equity, Venture and Fund Interests

Fund tokenization involves workflows that real estate doesn't have:
- **Commitments vs paid-in capital.** Investors commit an amount and fund it through **capital calls**. The platform tracks both and handles late payments and defaults.
- **Subscription and redemption windows.** Requests sit in a queue until the fund administrator strikes NAV. The asynchronous vault standard **ERC-7540** (Final) models this directly: a request goes from pending to claimable, and the price is set when the request is fulfilled, not when it's made.
- **Transfers that need GP consent.** These are modelled as request-then-approve, enforced by a compliance module or an agent-executed transfer.
- **Holder-count and investor-type limits.** In the US these come from Investment Company Act exemptions such as the 100-holder limit under section 3(c)(1) or the qualified-purchaser requirement under 3(c)(7). A transferable token that ignores them can push a fund over the limit. <!-- [LEGAL REVIEW] -->
- **NAV publication** from the fund administrator, through a signed update or an oracle feed, with sanity bounds.

Equity in operating companies, including employee equity, follows similar cap-table logic. See [ESOP tokenization](/services/employee-stock-option-tokenization-esop), and our guide to [running equity administration on a tokenized register](/blogs/tokenized-equity-administration) for terminations, splits and reconciliation.

### Private Credit and Debt

A debt token is defined by its cash-flow schedule. The platform needs:
- a **coupon and amortisation engine** with explicit day-count conventions, payment dates and rounding rules;
- **maturity and early redemption**: burn on repayment, call and put features, and final payment;
- **default and acceleration states** that freeze transfers or change waterfall priority;
- **tranches.** Senior, mezzanine and junior interests are modelled either as partitions of one token or as separate tokens, with waterfall payments calculated off-chain and paid by a distribution contract;
- **servicer data feeds** for loan performance, from a data room or oracle.

For credit-specific architecture, see [private credit tokenization](/services/private-credit-tokenization). For tranche contract design, see our [multi-tranche tokenization architecture](/services/asset-tokenization-multi-tranche-architecture).

### Commodities and Precious Metals

A commodity token is credible only if its supply matches the reserve. The platform:
- integrates with the **custodian or vault operator** for bar lists or warehouse receipts;
- **blocks minting unless proof of reserve allows it**: a reserve attestation feed, such as Chainlink Proof of Reserve, is checked before supply increases;
- runs a **physical redemption workflow**: eligibility check, minimum quantity, tokens locked in escrow, delivery instruction, burn once delivery is confirmed;
- handles storage and custody fees as on-chain fees or periodic adjustments.

Whether a commodity token is a security, a commodity or a payment instrument depends on its structure and jurisdiction. That's for counsel to decide before the token is designed. <!-- [LEGAL REVIEW] --> See [commodity tokenization](/services/commodity-tokenization) for gold and environmental-asset architectures, and our guide to [reconciling warehouse receipts, inventory and token supply](/blogs/commodity-tokenization-warehouse-reconciliation) for keeping reserves matched after launch.

### Infrastructure and Renewable Energy

Project-finance tokenization funds a project SPV through revenue-share, equity or debt tokens. The platform links **distributions to project revenue**, such as power-purchase agreement income. It takes **production data from meters, SCADA or IoT systems** through an oracle, and reports performance to investors.

Keep the **financial claim** (a security in the project) separate from **environmental attributes** such as renewable energy certificates and carbon credits. Those are instruments in separate registries with their own rules, and counting the same attribute twice is a real risk. Our guide to [tokenized carbon credits](/blogs/tokenized-carbon-credits) shows how to keep tokens matched to registry serial numbers and retirements.

---

## Asset Onboarding and Document Management

A multi-asset platform needs a repeatable intake process. Without one, every new asset turns into a custom engineering project.

**What we build:**
- **An asset intake workflow.** Structured forms per asset type, document checklists, reviewer roles and approval gates before anything reaches the chain.
- **A document vault.** Encrypted storage with versioning. Each approved document is hashed and the hash is recorded against the token, so anyone can confirm that the document they hold is the one that applied.
- **Asset data model.** The legal entity, jurisdiction, offering type, investor rules, cash-flow schedule and valuation history are stored as structured data. That data then drives token deployment and compliance configuration.
- **Valuation and data-source records.** Who produced each valuation, when, and on which method, ready for investor reporting.

**Connects to:** data rooms, e-signature providers, valuation or servicer systems, and the token factory.

**Implementation considerations:**
- Decide which documents investors can see and which only the issuer and agents can see.
- Decide how amendments are recorded. A new hash and a version event work better than overwriting the old record.

---

## Token Issuance Architecture

Issuance turns the approved asset configuration into deployed, audited contracts. For a security token platform, we use a **factory pattern**: audited templates are deployed per asset with parameters, not rewritten each time.

**What gets deployed (for an ERC-3643 implementation):**

- **Token contract.** It's ERC-20 compatible, so wallets, custodians and explorers can read it. It calls the identity registry and compliance contract before every transfer.
- **Identity registry and its storage.** These map each wallet to an on-chain identity. Storage is separate, so several tokens can share one investor registry, and an investor verified once can hold multiple assets.
- **Trusted issuers registry and claim topics registry.** These define which KYC providers or agents may sign which claims (KYC passed, accredited, jurisdiction), and which claims each token requires.
- **Modular compliance contract.** It holds the offering's rules as pluggable modules: country restrictions, maximum balance, holder caps, lock-ups, transfer limits.
- **Roles.**
  - An *owner* configures the token.
  - *Agents* perform operational actions: mint, burn, freeze, forced transfer, recovery, pause.
  - We separate these roles and put configuration changes behind a timelock.

**Implementation considerations:**
- **Attach compliance modules before the first mint.** Time-based and balance-based modules only track activity after they are attached. Attaching them later silently miscounts. This is documented in the ERC-3643 docs and is a common configuration error.
- **Decide on upgradeability early.** Proxies let you fix bugs and adapt to rule changes, but they add administrative risk. We document the trade-off with you; see [upgradeable vs immutable smart contracts](/comparison/upgradeable-vs-immutable-smart-contracts).
- **Supply rules.** Supply may be fixed per offering, minted against subscriptions, or capped by proof of reserve.

Contract work follows our [smart contract development](/services/smart-contract-development) practice.

---

## Choosing a Token Standard: ERC-3643, ERC-1400, ERC-20 and Newer Options

Several standards could work. The right one depends on the asset, the rules and the systems the token has to work with.

| Standard | Status (Dec 2026) | What it provides | Best fit | Watch out for |
|---|---|---|---|---|
| **ERC-3643** (T-REX) | **Final** ERC | Permissioned ERC-20 with identity registry, trusted claim issuers, modular compliance, freeze, forced transfer, wallet recovery, batch operations | Regulated securities: equity, fund units, notes, where every holder must be verified | More contracts to deploy and operate; investors need an on-chain identity |
| **ERC-1400 family** (1594/1410/1643/1644) | **Never finalized.** A 2018 proposal closed as stale in 2022; used as an industry pattern | Partitions (tranches, share classes, locked vs unlocked), document references, controller operations | Assets needing partitions within one token, or compatibility with platforms that already use it | Implementations differ (status codes, argument order). Treat it as a design pattern, not a guarantee of interoperability |
| **ERC-20** (plain) | Final | Fungible balances and transfers, no restrictions | Settlement assets (stablecoins), non-security tokens | No identity, no transfer rules, no recovery. Not suitable on its own for securities |
| **ERC-7943** (uRWA) | **Final** (2026) | A minimal interface: `canSend`, `canReceive`, `canTransfer`, freezing, forced transfer, for ERC-20, 721 and 1155 tokens | A common interface that DeFi protocols and venues can query, alongside a full compliance stack | An interface only; it doesn't define identity or rules |
| **ERC-7540** | **Final** | Asynchronous deposit and redemption requests on top of ERC-4626 vaults | Fund units with dealing cycles, NAV strikes and redemption queues | Fulfilment logic and NAV source are yours to design and secure |
| **ERC-721 / ERC-1155** | Final | Unique items; multiple classes in one contract | Single indivisible assets, per-property series, receipts | No compliance built in. Pair with allow-lists or the ERC-7943 interface |

**Our default recommendation:** for regulated securities on EVM chains, use **ERC-3643**, with ERC-7540 vaults for fund dealing and the ERC-7943 interface where DeFi integration matters. We change that when an asset's structure calls for something else. ERC-7518, a partition-based proposal built on ERC-1155, is still in review, so we don't use it as a default.

**Chain-native alternatives.** Some networks build permission controls into the protocol rather than into a contract:
- **Stellar:** asset authorization and clawback flags.
- **Hedera Token Service:** KYC, freeze, wipe and pause keys.
- **Solana Token-2022:** transfer hooks, default-frozen accounts, permanent delegate.
- **XRPL:** Multi-Purpose Tokens with authorization and clawback flags.
- **Polymesh:** native identity, compliance rules and corporate actions.

These can simplify a build, at the cost of EVM tooling and portability. We weigh them in the [blockchain selection](#blockchain-selection-for-tokenized-assets) step.

<!-- [CONFIRM]: standard statuses re-checked on eips.ethereum.org on the publishing date. -->

---

## Investor Onboarding, KYC/AML and Eligibility

Investor onboarding decides who may hold the token. Every later transfer check depends on it.

**How it works:**
1. The investor registers in the investor portal and goes through **identity verification (KYC)**, or **KYB** for entities, including beneficial owners.
2. The platform runs **AML and sanctions screening** through an integrated provider, and optionally **wallet screening** against blockchain-analytics data.
3. **Eligibility checks** follow the offering:
   - accredited-investor verification, where the offering requires it;
   - qualified-purchaser or professional-investor status;
   - jurisdiction checks;
   - investment limits.
4. Tax and suitability forms are collected where required.
5. On approval, an authorised **claim issuer** writes a claim to the investor's on-chain identity, or adds the wallet to an allow-list. The claim says *that* a check passed and *until when*. No personal data goes on-chain.
6. Expiry and re-verification are scheduled. When a claim lapses or is revoked, transfers to that investor stop automatically.

**Connects to:**
- KYC/KYB providers;
- accreditation-verification services;
- sanctions and wallet-screening tools;
- e-signature;
- your broker-dealer's or transfer agent's onboarding where they perform the checks.

We integrate the providers you or your licensed partners choose; we don't pick them for you.

**Implementation considerations:**
- **Responsibility.** Customer due diligence, sanctions screening and Travel Rule obligations belong to the licensed operator of the offering or venue. Software automates and records the checks; it doesn't take on the obligation. <!-- [LEGAL REVIEW] -->
- **Reuse.** Shared identity registries let a verified investor hold multiple assets without repeating KYC, subject to each offering's rules.
- **Data protection.** Store personal data in a region and system that meets your data-protection obligations, and keep it off-chain.

We have built a similar compliance architecture for trading platforms; see [KYC/AML pipeline design](/services/crypto-exchange-kyc-aml).

---

## Permissioned Transfers and Compliance Rules

A permissioned token checks every transfer against the offering's rules **inside the contract**. Restrictions hold wherever the token moves: a wallet, a custodian or a trading venue.

**How a transfer is checked (ERC-3643 pattern):**
1. The sender calls `transfer` (or a venue or agent initiates it).
2. The token asks the identity registry `isVerified(receiver)`, which checks that the receiver's on-chain identity holds every required claim, signed by a trusted issuer and not expired.
3. The token asks the compliance contract `canTransfer(from, to, amount)`, which runs each attached rule module.
4. If any check fails, the transfer reverts. If all pass, balances update and the compliance contract records the transfer, so counters such as holder counts and monthly limits stay accurate.

**Examples of rules we implement:**

| Rule | Typical purpose |
|---|---|
| Country allow-list or block-list | Keeping an offering inside the jurisdictions it was structured for |
| Investor-type requirement (accredited, professional, qualified purchaser) | Matching the offering exemption |
| Lock-up / holding period | Resale restrictions, vesting, issuer lock-ups |
| Maximum holders | Fund exemptions, registration thresholds |
| Maximum balance or ownership percentage | Concentration limits |
| Transfer volume limits per period | Risk or liquidity controls |
| Issuer approval required | GP consent, right of first refusal |
| Partial freeze | Collateral, disputes, pending redemptions |

**Agent controls:**
- **Freezing**, of a whole wallet or a specific amount.
- **Forced transfer**, for court orders, inheritance and error correction.
- **Recovery**, which moves the balance from a lost wallet to a new wallet tied to the same verified identity.
- **Pausing the token.**

Each action is logged, permission-scoped and, for sensitive actions, requires multiple approvals.

**Implementation consideration:** *what* the rules are is a legal question; *how* they are enforced is an engineering question. We turn your counsel's rule set into a written specification and tests before implementation, so you can see exactly what the code enforces.

---

## Ownership Registry, Cap Table and Transfer-Agent Integration

Someone has to keep the **authoritative record** of who owns the security. A tokenization platform must state that record's location clearly.

**The two models:**
1. **The official register stays off-chain.** It's usually kept by a transfer agent or registrar, and the chain mirrors it. Tokenized fund share classes commonly work this way. In one published fund prospectus, for example, the transfer agent maintains the official record of ownership through a blockchain-integrated system.
2. **The ledger is the register, or part of it.** Some jurisdictions recognise ledger-based securities in law (Switzerland's DLT legislation, for example). In the US, the SEC staff statement of 28 January 2026 describes both options for issuer-sponsored tokens. The issuer or its agent can integrate a distributed ledger into the master securityholder file, so an on-chain transfer is a transfer of the security. Or the master file stays off-chain and the token only tells the issuer to update its records. On 1 September 2026 the SEC proposed modernised transfer-agent rules that would let a registered transfer agent use a blockchain as all or part of its master securityholder file. The comment period closed on 3 November 2026, and **the rules were still a proposal, not final, as of December 2026**. <!-- [LEGAL REVIEW] -->

**What we build in either model:**
- An **event indexer** that reads every mint, transfer, burn, freeze and forced transfer.
- A **cap-table service**: holders, classes, partitions, lock-ups, cost basis where needed, historical positions at any record date.
- **Reconciliation jobs** that compare the on-chain state with the official register and flag every difference for review. Common differences are a failed off-chain update, an unprocessed forced transfer, or a corporate action applied on one side only.
- **Transfer-agent interfaces:** file or API exchange of holder records, instructions and confirmations.
- **Registers and reports for regulators and auditors**, exported from the same data.

**Implementation consideration:** decide early whether on-chain transfers *are* legal transfers or *trigger* them. That decision changes the reconciliation design, the agent workflow and the investor terms.

---

## Distributions, Corporate Actions and Redemptions

Servicing is where a tokenization platform saves the most operational effort, and where calculation mistakes cost the most.

### Distributions

**What it does:** pays dividends, rent, interest or profit shares to the correct holders at a record date, in stablecoin or fiat.

**How it works:**
- **Record-date snapshot.** Balances are captured at a specific block or timestamp. We use checkpointed balances or an indexer snapshot. The older OpenZeppelin `ERC20Snapshot` module was removed in Contracts 5.0 and isn't used in new builds.
- **Calculation off-chain.** Amounts are calculated net of fees, withholding and reserves, then approved by the issuer or administrator.
- **Payment method:**
  - *Push:* the contract pays each holder in batches. This suits small holder bases. One failing recipient can stall a batch, so batches need retry and skip handling.
  - *Pull (claim):* a Merkle root of entitlements is published and holders claim with a proof. This scales to large holder bases and moves gas costs to claimants. Eligibility is re-checked at claim time.
  - *Reinvestment:* new tokens are minted instead of paying cash. Some tokenized money-market funds use this.
  - *Fiat:* paid through the paying agent's bank rails, with the platform providing the entitlement file and reconciliation.

**Watch out for:** stablecoin issuer blacklists, frozen wallets, rounding dust, and withholding-tax rules by investor jurisdiction.

For private funds, where carry, catch-up and clawback decide each holder's amount, see our guide to [tokenized fund distribution waterfalls](/blogs/tokenized-fund-distribution-waterfall).

### Corporate actions

Splits, consolidations, share-class conversions, tender offers, votes and notices are carried out as agent-executed mints and burns, partition moves or, in rare cases, migration to a new contract. Each action is recorded so the cap table and the register stay aligned.

### Subscriptions, redemptions and maturity

- **Open-ended funds:** redemption requests are queued (ERC-7540 pattern), NAV is struck off-chain, then the platform marks requests as claimable, burns the tokens and pays. Gates, notice periods and lock-ups are enforced by compliance rules.
- **Debt:** tokens are burned against principal repayment at maturity or on a call.
- **Closed-end vehicles and liquidations:** final distribution, then the contract is paused and the wind-down is recorded.

---

## Wallets, Custody and Key Management

Two separate key problems need separate answers: **the issuer's administrative keys** and **investors' wallets**.

**Issuer and agent keys** control minting, freezing and forced transfers. If these keys are compromised, the whole token is compromised. We design them with:
- **MPC (multi-party computation).** The key is never assembled in one place; signing needs a threshold of parties, governed by a policy engine.
- **HSM (hardware security modules).** Keys live in certified hardware. Many banks prefer this.
- **On-chain multisig**, such as Safe smart accounts, for owner and upgrade roles. Approvals are visible and auditable on-chain.
- **Separation of duties:** an owner behind a timelock, operational agents with per-action limits, and an emergency pauser with no other powers.

**Investor wallets** depend on who your investors are:
- **Custodial or omnibus accounts** through a qualified custodian, for institutional investors and for regulated funds and advisers with custody obligations.
- **MPC wallets** embedded in the investor portal, for retail and wealth channels that need simple sign-in and recovery.
- **Smart-contract accounts** (ERC-4337, or EIP-7702 delegation since Ethereum's 2025 Pectra upgrade), with gas sponsorship so investors don't need to hold ETH, and guardian recovery.
- **Self-custody** for sophisticated holders. Each wallet address must still be linked to the investor's verified identity.

**Connects to:** institutional custody and wallet-infrastructure platforms, qualified custodians and banks, MPC wallet SDKs.

**Implementation considerations:**
- Holding assets on behalf of investors is a regulated activity in most jurisdictions. We integrate with custodians; ClickMasters doesn't take custody. <!-- [LEGAL REVIEW] -->
- If investors use smart accounts, the identity registry must register each smart-account address.

Related reading: [crypto wallet key management](/process/crypto-wallet-key-management) · [multisig vs MPC wallets](/comparison/multisig-vs-hardware-vs-mpc-wallet) · [crypto wallet development](/services/crypto-wallet-development).

---

## Secondary-Market Infrastructure

Being able to transfer a token doesn't make it liquid. Tokenized securities stay subject to resale restrictions, and organised secondary trading of securities generally needs a licensed venue.

**Venue models a platform can connect to:**

| Model | How it works | Regulatory note |
|---|---|---|
| **Licensed trading venue** | Order book or request-for-quote on a regulated venue. In the US this is typically an alternative trading system (ATS) operated by an SEC-registered broker-dealer that is a FINRA member; in the EU, an MTF or a DLT market infrastructure; or a recognised market operator elsewhere | The venue and its operator hold the licences |
| **Bulletin board / matching of interest** | Investors post interest; matched parties settle a peer-to-peer transfer that passes the token's rules | Whether this needs a licence depends on the design and the jurisdiction |
| **Private negotiated transfers** | Transfers between eligible investors under a resale exemption | Holding periods and investor-type rules still apply |
| **Permissioned liquidity pools** | Pools restricted to verified participants | Emerging; needs case-by-case legal analysis |

<!-- [LEGAL REVIEW] -->

**What we build:**
- **Venue connectivity:** order and settlement messages, holder eligibility sync, and corporate-action notices to the venue.
- **Atomic delivery-versus-payment (DvP):** the security and the payment (stablecoin or tokenized cash) move together in one transaction or not at all. Both legs pass compliance checks.
- **Rules enforced at token level as well as venue level:** the venue applies market-conduct rules, and the token still checks every holder. The venue's own contracts must be allow-listed holders.
- Issuer-controlled **transfer-request workflows** for assets that need approval before a transfer.

We don't operate trading venues and can't promise liquidity. For exchange-grade matching and settlement engineering, see [crypto exchange development](/services/crypto-exchange-development).

---

## Issuer, Investor and Admin Dashboards

Three groups of users need three different interfaces.

**Issuer dashboard:**
- asset onboarding and document status;
- offering setup and subscription pipeline;
- cap table and holder analytics;
- distribution runs with approval steps;
- investor communications;
- reporting exports.

**Investor portal:**
- onboarding and KYC status;
- documents to review and sign;
- subscriptions and payments;
- holdings with valuation history;
- distribution and tax records;
- transfer and redemption requests;
- wallet connection or embedded wallet.

**Admin / agent console:**
- compliance rule configuration (with approval workflow);
- claim issuance and revocation;
- freeze, forced transfer and recovery, each requiring a reason code and multiple approvals;
- reconciliation breaks;
- role and key management;
- a full audit log.

**Implementation considerations:**
- Role-based access control mapped to real job functions.
- A four-eyes principle on any action that changes ownership.
- Accessibility for investor-facing screens.
- Exportable audit trails for auditors and regulators.

---

## APIs and Third-Party Integrations

Most tokenization platforms add little value if they can't connect to existing systems. We build the platform API-first, so your other systems, and later your partners, can use the same functions as the dashboards.

| Integration | What flows | Why it matters |
|---|---|---|
| **KYC/KYB, accreditation, sanctions, wallet screening** | Verification results, expiries, alerts | Feeds on-chain eligibility claims |
| **Transfer agent / registrar** | Holder records, transfer instructions, confirmations | Keeps the official record and the chain aligned |
| **Fund administrator** | NAV, capital calls, subscription and redemption files | Drives pricing, dealing and reporting |
| **Custodians and wallet infrastructure** | Wallet provisioning, transaction signing, policy approvals | Secure key management for issuers and investors |
| **Banking and payment rails; stablecoin issuers** | Subscription payments, distributions, redemptions | Cash leg of every lifecycle event |
| **Oracles** | Proof-of-reserve attestations, NAV feeds, production data | Off-chain facts that contracts can rely on |
| **Trading venues / brokers** | Orders, settlement, eligibility | Regulated secondary trading |
| **E-signature, data room** | Signed agreements, document versions | Subscription and onboarding evidence |
| **CRM, ERP, accounting** | Investor records, journal entries | Avoids double entry |
| **Tokenization vendors' APIs** | Token and investor operations on an existing SaaS platform | Hybrid builds on a platform you already license |

**What you get:**
- documented REST APIs with OpenAPI specifications;
- webhooks for lifecycle events (claim issued, transfer completed, distribution paid, reconciliation break);
- idempotent operations;
- sandbox environments.

For on-chain data we use indexers rather than direct node queries, so dashboards stay fast and complete.

<!-- [CONFIRM]: name specific vendors only where ClickMasters has completed an integration with them. -->

---

## Security and Smart Contract Audits

A permissioned token concentrates power in a few administrative roles, so its threat model differs from that of a DeFi protocol.

**Risks specific to tokenization platforms, and how we address them:**

| Risk | Example | Control |
|---|---|---|
| **Agent or owner key compromise** | An attacker mints supply or force-transfers holdings | MPC/HSM or multisig, per-action limits, timelocks on configuration, alerts on every privileged call |
| **Role misconfiguration** | The deployer's key is still an agent after launch | Scripted role handover, automated post-deployment role checks |
| **Compliance bypass paths** | Mint, batch, recovery or cross-chain functions that skip compliance hooks | Specification-driven tests that every path calls the registry and compliance checks; invariant testing |
| **Configuration-order errors** | Compliance modules attached after minting, so counters are wrong | Deployment scripts that enforce order; pre-mint checks |
| **Claim-issuer compromise or stale claims** | Ineligible investors are approved | Narrowly scoped trusted issuers, claim expiry, revocation monitoring |
| **Upgrade risk** | A malicious or broken implementation upgrade | Timelocked, multisig-controlled upgrades; storage-layout checks |
| **Vault and pricing risk** | NAV feed manipulation, rounding, the ERC-4626 inflation attack | Bounded NAV updates, staleness checks, virtual-share offsets |
| **Distribution bugs** | Double claims, wrong Merkle roots, blacklisted payment tokens | Claim bitmaps, independent root verification, recipient fallbacks |
| **Bridge and multi-chain supply** | Minting on a second chain outside the global supply limit or eligibility rules | Global supply accounting, rate limits, identical compliance state on every chain |

**Our process:**
- threat modelling and written specifications;
- audited base libraries (OpenZeppelin, the ERC-3643 reference implementation);
- unit, fuzz and invariant tests;
- internal review;
- an **independent third-party audit** before mainnet, with re-audits after significant changes;
- monitoring and incident runbooks (pause, freeze, key rotation) at launch.

See our [smart contract audit process](/process/smart-contract-audit-process) and [audit preparation checklist](/resources/smart-contract-audit-preparation).

---

## Blockchain Selection for Tokenized Assets

The right network depends on regulators, custodians and investors as much as on throughput. We compare networks against your requirements during discovery.

| Network type | Strengths for tokenized assets | Trade-offs |
|---|---|---|
| **Ethereum mainnet** | Deepest custody, audit and institutional support; widest standard support (ERC-3643, ERC-7540) | Higher fees per transaction |
| **Ethereum layer-2s** (Arbitrum, Base, Optimism) and **Polygon PoS** | EVM tooling at lower cost; widely supported by custodians | Bridge and sequencer assumptions; supply must be managed across chains |
| **Avalanche** (C-Chain and permissioned L1s) | EVM compatibility; optional permissioned networks with validator and user allow-lists | Permissioned L1s trade composability for control |
| **Solana** (Token-2022) | High throughput; transfer hooks and default-frozen accounts for permissioned assets | Non-EVM tooling; some extension combinations are restricted |
| **Stellar, Hedera, XRPL** | Native authorization, freeze and clawback controls | Smaller smart-contract ecosystems; network-specific tooling |
| **Canton, Polymesh** | Privacy between parties (Canton); compliance and corporate actions built in (Polymesh) | Specialised stacks; less interoperability with public DeFi |
| **Private or consortium EVM** (Hyperledger Besu) | Full control of validators and data visibility | Liquidity and composability depend on bridges or venue support |

**Multi-chain:** many tokenized fund share classes now run on several networks. If you need that, every chain must hold the same identity and compliance state, supply limits must be global, and freeze and forced-transfer powers must exist everywhere. Cross-chain token frameworks with rate limits help, but they add a dependency.

**Excluded:** Polygon zkEVM was sunset in 2026, so we don't recommend it for new deployments.

Our core delivery stack is Ethereum and EVM networks, Solana and enterprise ledgers. <!-- [CONFIRM]: delivery capability on Stellar, Hedera, XRPL, Canton and Polymesh before listing them as build targets rather than evaluation options. --> For permissioned networks see [enterprise blockchain solutions](/services/enterprise-blockchain-solutions).

---

## Regulation: What Software Can and Cannot Do

**Tokenized securities are still securities.** On 28 January 2026, staff of three SEC divisions (Corporation Finance, Investment Management, and Trading and Markets) published a [statement on tokenized securities](https://www.sec.gov/newsroom/speeches-statements/corp-fin-statement-tokenized-securities-012826-statement-tokenized-securities). It says the format of a security, and whether its ownership record is kept on-chain or off-chain, doesn't affect how the federal securities laws apply. Regulators in other jurisdictions take a similarly technology-neutral approach. The platform has to enforce rules that come from the law and from the offering documents. It can't make an offering compliant by itself. <!-- [LEGAL REVIEW] -->

The statement also separates two kinds of tokenization, and the platform design differs for each:
- **Issued by or for the issuer.** The token is the security, or the issuer's records follow it.
- **Issued by an unaffiliated third party.** Either a *custodial* token that represents an entitlement to a security held in custody, or a *synthetic* product, such as a linked security or security-based swap, that gives exposure without rights against the issuer.

Most of the platforms we build are issuer-sponsored. If yours is a third-party model, counsel needs to settle which category applies before the token is designed. The statement is staff guidance with no legal force, but it's a useful map of how regulators read these structures.

### Who does what

| Function | Who performs it | ClickMasters' role |
|---|---|---|
| Choosing the legal structure and offering exemption | Securities counsel | We implement the resulting rules |
| Issuing and offering the securities | The issuer, often with a placement agent | We build the issuance software |
| Soliciting investors and effecting transactions | A registered broker-dealer (or funding portal for Reg CF in the US) | We integrate their workflows |
| Investor verification (KYC/AML, accreditation) | The licensed operator, issuer or verification provider | We integrate the providers and record results |
| Keeping the official securityholder record | A transfer agent or registrar, or the issuer where permitted | We build the register software and the interfaces |
| Custody of investors' assets | A qualified custodian, broker-dealer, bank or trust company | We integrate custody platforms |
| Operating organised secondary trading | A licensed venue (ATS, MTF, recognised market operator) | We build venue connectivity |
| Building and maintaining the platform | **ClickMasters** | Our service |

### How common US offering types shape the platform

The offering type, chosen by your counsel, determines the rules the platform enforces. As of December 2026: <!-- [LEGAL REVIEW]; verify figures on eCFR on the publishing date -->

| Offering type | Who can invest | What the platform typically enforces |
|---|---|---|
| **Regulation D 506(b)** | Accredited investors plus up to 35 sophisticated non-accredited purchasers; no general solicitation | Investor-type claims, non-accredited count limits, restricted-security lock-ups |
| **Regulation D 506(c)** | Accredited investors only, with reasonable steps taken to verify status; general solicitation allowed | Accreditation-verification evidence, accredited-only transfer rule, restricted-security lock-ups |
| **Regulation A** | Tier 1 up to $20M and Tier 2 up to $75M in 12 months, after the SEC qualifies the offering statement. In Tier 2, non-accredited investors can invest no more than 10% of the greater of annual income or net worth, unless the securities are listed on a national exchange | Investment-limit checks, ongoing reporting workflows |
| **Regulation Crowdfunding** | Up to $5M in 12 months via a registered funding portal or broker-dealer; investor limits | Investment-limit checks, one-year transfer restriction with permitted exceptions |
| **Regulation S** | Offshore offers and sales | Jurisdiction rules, distribution-compliance periods |

Two details change what the platform records:
- **Verification under 506(c).** In a March 2025 no-action letter, SEC staff accepted a high minimum investment, $200,000 for individuals and $1 million for entities, plus written representations, as one way to take reasonable steps. Third-party verification letters are another. Either way, the platform should store the evidence against the investor's record.
- **Resale of Regulation D securities.** These are restricted securities, so a holder needs an exemption to resell. A common one is Rule 144: the holding period is six months for an issuer that reports to the SEC and one year for one that doesn't. The token's lock-up and transfer rules should mirror what counsel allows.

For a side-by-side of the US exemptions, see [Reg D vs Reg A+ vs Reg CF](/comparison/regulation-d-vs-regulation-a-plus-vs-cf). The SPV and exemption groundwork is covered in [asset tokenization legal structure](/process/asset-tokenization-legal-structure), and our [asset tokenization FAQ](/faqs/asset-tokenization-faq) answers common questions about ownership, investors and costs.

### Other jurisdictions (orientation only)

| Jurisdiction | Key framework (as of December 2026) |
|---|---|
| **European Union** | MiCA excludes crypto-assets that qualify as financial instruments. Tokenized securities fall under MiFID II, the Prospectus Regulation, CSDR and the DLT Pilot Regime. Proposed changes to the DLT Pilot Regime were still in the legislative process |
| **United Kingdom** | Tokens that are specified investments fall within the existing financial services regime. The Bank of England and FCA run a Digital Securities Sandbox for DLT-based market infrastructure |
| **Singapore** | Tokens that are capital markets products are regulated under the Securities and Futures Act; MAS has published guidance on tokenising capital markets products |
| **Switzerland** | The DLT Act recognises ledger-based securities and created a DLT trading facility licence |
| **AML (FATF)** | Customer due diligence and Travel Rule obligations sit with licensed operators; software supports them |

<!-- [LEGAL REVIEW]: whole section. -->

**What we won't do:** call a platform "SEC-compliant", promise regulatory approval, unrestricted trading, liquidity or investment returns, or give legal, tax or investment advice. We'll work alongside your counsel, and we can introduce the technical questions they'll need to answer.

---

## Custom Build, White-Label or Hybrid?

Our asset tokenization services cover all three options, and there's no single right answer. Here is how we'd give it to you.

| | White-label / SaaS platform | Custom build | Hybrid |
|---|---|---|---|
| **Time to first issuance** | Fastest | Longest | In between |
| **Upfront cost** | Lowest; recurring fees | Highest; no per-asset or per-investor licence fees | Moderate |
| **Workflow fit** | Standard flows; customisation often limited to higher tiers | Built around your waterfalls, capital calls, redemptions and approvals | Vendor core plus custom servicing, portals or integrations |
| **Integration with your systems** | Through the vendor's API, if offered | Designed for your transfer agent, fund admin, bank and CRM | Custom connectors around the vendor |
| **Chain choice** | Vendor's supported list | Your choice | Vendor's list for the token; anything for the rest |
| **Code and data ownership** | Vendor-controlled | Yours | Split |
| **Best when** | One or a few standard offerings; speed matters most | Tokenization is your product, or your assets don't fit templates | A vendor already handles issuance, but servicing, UX or integrations fall short |

**When we'd advise against a custom build:**
- you have a single, standard offering;
- you have no plans for more;
- a licensed full-stack provider already covers your jurisdiction.

When a custom platform is justified, we build on open standards. You're not tied to ClickMasters, and you can move to another developer or vendor later.

Whichever route you take, ask every provider the same questions: who holds the licences, who controls the admin keys, what happens to your data and contracts if you leave, and which parts are really built versus resold. Our guide to [evaluating an RWA tokenization platform provider](/blogs/how-to-evaluate-rwa-tokenization-platform-provider) turns these into 12 questions with the evidence to ask for.

**[Not sure which route fits? Ask our engineers for a straight answer →](/contact)**

---

## How We Develop Your Tokenization Platform

Our asset tokenization services run in phases. Each phase produces something you can review and use, even if you stop there. Our [process library](/process) covers individual steps, such as audits and key management, in more detail.

| Phase | What happens | What you receive |
|---|---|---|
| **1. Discovery and architecture** | Workshops on asset, structure, investors, jurisdictions, providers and lifecycle; build-vs-buy assessment | Architecture document, lifecycle map, on-chain/off-chain data map, chain and standard recommendation, scoped plan |
| **2. Rules specification** | We turn your counsel's requirements into a written compliance specification and test cases | Compliance rule specification signed off by you and your counsel |
| **3. Contract development** | Token, registry, compliance, servicing and payout contracts built from audited bases, with unit, fuzz and invariant tests | Contract source, test suite, deployment scripts |
| **4. Platform and integration build** | Issuer, investor and admin interfaces; API; indexer; reconciliation; KYC, custody, payment and transfer-agent integrations | Working applications in staging; API documentation |
| **5. Security review and audit** | Internal review, independent audit, fixes, re-verification | Audit report and remediation record |
| **6. Pilot and launch** | Testnet or limited pilot with real workflows, then mainnet deployment with role handover | Deployed contracts, runbooks, monitoring dashboards |
| **7. Operate and evolve** | Monitoring, incident response, new assets and rule changes | Support under agreed terms <!-- [CONFIRM] support terms --> |

**How long will it take?** It depends on scope. A single-asset token takes far less time than a multi-asset platform with secondary-market connectivity. Our [asset tokenization cost guide](/cost/asset-tokenization-cost) gives indicative ranges, and discovery ends with a scope and plan for your project. <!-- [CONFIRM]: the cost guide's ranges are current; the old "Build 3–8 weeks" template text conflicts with them. -->

---

## What You Receive

- **Source code** for contracts, back-end services and front-ends, in your repositories <!-- [CONFIRM] IP assignment terms -->
- **Deployed contracts**, with ownership and agent roles handed over to keys you control
- **Architecture and data-flow documentation**, including the on-chain/off-chain map and authoritative-record design
- **Compliance rule specification** and the test suite that proves each rule
- **Independent audit report** and remediation notes
- **API documentation** (OpenAPI) and webhook catalogue
- **Deployment scripts and infrastructure-as-code**
- **Operational runbooks:** onboarding assets, running distributions, handling forced transfers and recovery, pausing, rotating keys, responding to incidents
- **Monitoring and alerting** for privileged actions, reconciliation breaks and service health

---

## Why Work With ClickMasters

- **We design the whole system.** We start from your asset and lifecycle, and the token follows from them.
- **Standards first.** ERC-3643, ERC-7540 and ERC-7943 where they fit; chain-native controls where they're simpler. That keeps you portable.
- **Clear about responsibilities.** We show exactly what the software enforces and which licensed parties you still need.
- **Security built for permissioned tokens:** separated roles, timelocks, MPC/HSM key design, independent audits.
- **Integration as a core skill.** Transfer agents, fund administrators, custodians, KYC providers and payment rails are part of the build from the first day.
- **You own the outcome:** code, keys, documentation and runbooks.
- **Clear engagement terms:**
  - a free strategy call;
  - confidentiality terms agreed before you share sensitive details, if you need them;
  - a written scope and estimate after discovery;
  - one accountable project lead;
  - support after launch.

  <!-- [CONFIRM] all five terms are current (homepage, 30 Nov 2026). -->

We also provide [blockchain consulting](/services/blockchain-consulting) for teams that need an architecture and feasibility assessment before committing to a build. To compare tokenization approaches with other options, see our [comparison guides](/comparison). If you already have a platform team and need specialists to join it, you can [hire security token developers](/hire/hire-security-token-developer).

---

## Frequently Asked Questions

### What is an asset tokenization platform?
Software that issues digital tokens representing interests in a real-world asset, such as shares in a property SPV, fund units or notes. It also verifies investors, enforces transfer rules, keeps the ownership record and handles distributions, redemptions and transfers. The token contract is only one part of it.

### Does a token give investors legal ownership of the underlying asset?
Not by itself. In most structures the token represents an interest in a legal entity, such as an SPV, fund or note issuer, that owns the asset. Investors' rights come from that entity's documents and the applicable law. The platform keeps the on-chain record consistent with those rights. <!-- [LEGAL REVIEW] -->

### Will the platform you build be "SEC-compliant"?
No software is compliant on its own. Compliance depends on the offering structure, the issuer's conduct and the licensed parties involved. We build software that enforces the rules your counsel defines, such as investor eligibility, lock-ups and holder limits, and that records the evidence. ClickMasters isn't a broker-dealer, transfer agent, ATS, custodian or law firm, and doesn't give legal advice. <!-- [LEGAL REVIEW] -->

### Which token standard should we use?
For regulated securities on EVM networks, we usually recommend ERC-3643, a finalized standard with identity-based transfer checks, freezing, forced transfer and wallet recovery. ERC-7540 adds asynchronous subscriptions and redemptions for funds. ERC-1400-style partitions suit tranches or share classes. Plain ERC-20 suits settlement tokens but not securities on its own.

### Can tokenized securities trade on secondary markets or decentralized exchanges?
They stay subject to securities law and resale restrictions. In the US, organised secondary trading typically happens on an alternative trading system operated by an SEC-registered, FINRA-member broker-dealer, or on another regulated venue. Some private transfers between eligible investors are possible under exemptions. Open, permissionless DEX pools generally can't enforce investor eligibility. We build venue connectivity and transfer workflows. We can't guarantee liquidity. <!-- [LEGAL REVIEW] -->

### Can you integrate our existing KYC provider, transfer agent, custodian or fund administrator?
Yes. Integration is a core part of the build. We connect the providers you or your licensed partners have chosen through their APIs or file interfaces, and design the platform so the official record, the investor data and the chain stay reconciled. <!-- [CONFIRM] any vendor-specific integration experience before naming vendors in sales materials -->

### How are distributions paid to token holders?
Entitlements are calculated at a record date from a snapshot of balances. Payment is then pushed to holders in batches, claimed by holders against a published Merkle root, reinvested as new tokens, or paid in fiat through a paying agent using a file the platform generates. Each method has trade-offs in cost, scale and investor experience.

### What happens if an investor loses access to their wallet?
With ERC-3643, an authorised agent can move the balance from the lost wallet to a new wallet linked to the same verified identity, following your documented recovery procedure. Embedded MPC wallets and smart-account wallets can also offer recovery, so losing a device doesn't mean losing access.

### Should we build a custom platform or use a white-label tokenization platform?
For a single standard offering, a white-label platform or a licensed full-stack provider is usually faster and cheaper. A custom or hybrid build makes sense when you'll issue repeatedly, when your workflows don't fit templates, when you need deep integration with your existing systems, or when tokenization is your product. We'll tell you which route fits.

### Which blockchain is best for asset tokenization?
There's no universal best. Ethereum and its layer-2 networks offer the broadest custody and standards support. Solana, Stellar, Hedera and XRPL have native permission controls. Canton and private EVM networks offer privacy and control. We recommend a network based on your regulators, custodians, investors, privacy needs and integration targets.

### What do your asset tokenization services include?
Our asset tokenization services cover the software side end to end: permissioned token contracts, investor onboarding and KYC integrations, the ownership register, distributions and redemptions, custody connections, issuer and investor portals, and APIs to your existing providers. Legal structuring, broker-dealer, transfer-agent and custody roles stay with your counsel and licensed partners.

### How long does it take and what does it cost?
It depends on scope: the number of assets, the asset classes, the integrations, secondary-market needs and the audit scope. Our [asset tokenization cost guide](/cost/asset-tokenization-cost) gives indicative ranges, and discovery ends with a scoped plan.

### Who owns the code and controls the admin keys after launch?
You do. We deploy to your infrastructure and repositories, hand ownership and agent roles to keys you control (typically MPC, HSM or multisig), and document every privileged function in runbooks. <!-- [CONFIRM] contractual IP and handover terms -->

---

## Plan Your Tokenization Platform

Tell us about your asset and we'll show you how our asset tokenization services would apply and how the platform should work: what goes on-chain, which standard and network fit, which providers you'll need, and what to build versus buy.

**To make the first call productive, send us:**
1. **The asset**: type, number of assets planned, cash flows.
2. **The structure**: jurisdiction, offering type or exemption under consideration, and whether counsel is engaged.
3. **The investors**: institutional, accredited, retail; where they're located.
4. **Your providers**: transfer agent, fund administrator, custodian, KYC vendor, or "none yet".

**[Book a tokenization architecture call](/contact)** · [Review tokenization cost drivers](/cost/asset-tokenization-cost)

---

<small>ClickMasters is a software development company. We are not a broker-dealer, funding portal, transfer agent, alternative trading system, investment adviser, custodian, crypto-asset service provider or law firm, and we don't provide legal, tax or investment advice. Tokenized securities are subject to securities laws in each jurisdiction; engage qualified legal counsel and appropriately licensed service providers. Regulatory information on this page is current as of December 2026 and may change.</small>
