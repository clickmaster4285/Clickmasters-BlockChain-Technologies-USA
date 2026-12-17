# 08 — Recommended Page Draft

Metadata and body are identical to `11-page-content.md` (the build source). Edit 11, then copy here.

- **SEO title:** Crypto Exchange AML Compliance Systems | Clickmasters
- **Meta description:** Crypto exchange AML compliance systems for US operators: transaction monitoring, OFAC screening, Travel Rule messaging and SAR case management.
- **URL:** /services/crypto-exchange-aml-compliance
- **[CONFIRM] items:** none in the page. Owner confirmations are listed in file 10 §3.

---

<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research in 01–07; fact-check in 06)
Page type: service depth page under /services/crypto-exchange-development (no nav item; not a pillar child)
SEO title: Crypto Exchange AML Compliance Systems | Clickmasters
Meta description: Crypto exchange AML compliance systems for US operators: transaction monitoring, OFAC screening, Travel Rule messaging and SAR case management.
URL: /services/crypto-exchange-aml-compliance
Breadcrumb: Home › Services › Crypto Exchange AML Compliance
Primary keyword: crypto exchange AML compliance (secondary: crypto exchange transaction monitoring, AML transaction monitoring for crypto exchanges, Travel Rule compliance for crypto exchanges, crypto sanctions screening, KYT)
Not targeted (owned elsewhere): "crypto exchange KYC" / "KYC/AML integration" / identity verification (/services/crypto-exchange-kyc-aml), "crypto exchange license" / money transmitter licensing / BitLicense roadmap (/services/crypto-exchange-regulatory-strategy), "crypto exchange development" (/services/crypto-exchange-development), "crypto exchange development cost" incl. AML build cost figures (/cost/crypto-exchange-development-cost), "how to start a crypto exchange" (/howto/how-to-start-crypto-exchange), "GENIUS Act" / stablecoin law explainer (/news/us-stablecoin-legislation), "US blockchain regulations" (/listicles/us-blockchain-regulations-complete).
No [CONFIRM] items are in this file. Company claims: approved "since 2022", "1,000+ projects", one project lead, client owns code/keys/accounts, independent audit of a frozen commit before launch, four ways to work. Responsibility split matches /services/crypto-exchange-development. Not used: provider partnerships, client names, prices, SLAs, 24/7, uptime. ClickMasters is an engineering firm, not a law firm or compliance provider; stated in the answer, the "Who Does What" section and an FAQ. External facts are dated and sourced (file 06).
-->

# Crypto Exchange AML Compliance Systems: Monitoring, Screening and Travel Rule

**Crypto exchange AML compliance is the set of controls a US exchange uses to meet its Bank Secrecy Act duties: screening deposits and withdrawals against sanctions lists, monitoring transactions for suspicious activity, exchanging Travel Rule data with other providers, and giving your compliance team the case records it needs to file suspicious activity reports on time. We engineer those systems. Your compliance officer and counsel own the program, the rules and every filing decision; we are an engineering firm, not a law firm or a compliance provider, and nothing on this page is legal advice.**

**[Book a Free Strategy Call](/contact)** · [See what changed in 2025 and 2026](#what-changed-in-2025-and-2026)

- Building blockchain systems since 2022
- 1,000+ projects delivered
- You own the code, keys and vendor accounts

> - **Who this is for:** founders, CTOs and compliance officers at US-facing centralized exchanges, brokers and on/off-ramps that need monitoring, screening and Travel Rule systems built, rebuilt or connected to their exchange.
> - **The short version:** the rules say what an exchange must detect, record and report. The engineering decides whether that happens before funds move, whether each alert has an owner and a clock, and whether an examiner can trace every decision.
> - **Onboarding and identity checks** are covered on our [crypto exchange KYC/AML integration](/services/crypto-exchange-kyc-aml) page. This page starts after the customer is verified.

---

## What US Rules Require From an Exchange's Systems

FinCEN treats a business that accepts and transmits convertible virtual currency as a money transmitter ([FinCEN guidance FIN-2019-G001](https://www.fincen.gov/resources/statutes-regulations/guidance/application-fincens-regulations-certain-business-models), May 2019). That makes most centralized exchanges money services businesses (MSBs) under the Bank Secrecy Act. Each duty below turns into a system requirement:

| Obligation | Rule | What the system must do |
|---|---|---|
| Register with FinCEN as an MSB | [31 CFR 1022.380](https://www.ecfr.gov/current/title-31/subtitle-B/chapter-X/part-1022/subpart-C/section-1022.380); renewed every two years | Nothing technical, but registration is not a license: most states license money transmission separately |
| Run a written AML program: internal controls, a compliance officer, training and independent review | [31 CFR 1022.210](https://www.ecfr.gov/current/title-31/subtitle-B/chapter-X/part-1022/subpart-B/section-1022.210) | The rule says MSBs with automated systems "should integrate their compliance procedures with such systems". Controls must be in the product, not in a spreadsheet |
| File suspicious activity reports (SARs) | [31 CFR 1022.320](https://www.ecfr.gov/current/title-31/subtitle-B/chapter-X/part-1022/subpart-C/section-1022.320): at least $2,000; file within 30 calendar days of initial detection; keep records five years | Detect, assign, investigate and document every alert, with the 30-day clock visible |
| Travel Rule: record and pass on sender and recipient data | [31 CFR 1010.410(e) and (f)](https://www.ecfr.gov/current/title-31/subtitle-B/chapter-X/part-1010/subpart-D/section-1010.410): transfers of $3,000 or more | Find the counterparty provider, send and receive the data, and hold or reject transfers when it is missing |
| Sanctions | OFAC sanctions are strict liability; OFAC lists digital currency addresses on SDN entries ([OFAC guidance for the virtual currency industry](https://ofac.treasury.gov/media/913571/download?inline), October 2021) | Screen addresses, counterparties and locations before value moves, and rescreen when lists change |
| State licensing | 31 states have enacted the Money Transmission Modernization Act in full or in part ([CSBS](https://www.csbs.org/csbs-money-transmission-modernization-act-mtma)); New York (BitLicense) and California (Digital Financial Assets Law) run their own regimes | Per-state product limits, reporting exports and examiner access |

Currency transaction reports (CTRs) apply to physical cash over $10,000, so a crypto-only exchange rarely files them; an exchange that takes cash, for example through kiosks, does.

Which of these apply to you, and in which states, is a question for your counsel. Our [crypto exchange regulatory strategy](/services/crypto-exchange-regulatory-strategy) page covers licensing sequence and planning.

## What Changed in 2025 and 2026

Several rules that older guides describe as coming have since been withdrawn, and new ones have arrived:

| Date | Change | What it means for your systems |
|---|---|---|
| 21 March 2025 | Treasury removed Tornado Cash from the SDN list ([Treasury](https://home.treasury.gov/news/press-releases/sb0057); [OFAC recent actions](https://ofac.treasury.gov/recent-actions/20250321)) | Screening lists must handle removals as well as additions, with the date of each change logged |
| 18 June 2025 | FATF revised Recommendation 16, the standard behind the Travel Rule, to take effect by the end of 2030 ([FATF](https://www.fatf-gafi.org/en/publications/Fatfrecommendations/update-Recommendation-16-payment-transparency-june-2025.html)) | Plan Travel Rule data fields for change, not as a fixed schema |
| 18 July 2025 | The GENIUS Act became law ([Public Law 119-27](https://www.govinfo.gov/app/details/PLAW-119publ27)). Stablecoin issuers become BSA financial institutions; the OCC's implementing rule takes effect 18 January 2027 ([Federal Register](https://www.federalregister.gov/documents/2026/10/23/2026-21706/implementing-the-guiding-and-establishing-national-innovation-for-us-stablecoins-act-for-the)) | Exchanges listing stablecoins need to track issuer status; from July 2028 the Act bars offering US persons payment stablecoins from non-permitted issuers |
| 9 October 2025 | FinCEN SAR FAQs: continuing-activity reviews every 90 days are a suggestion, not a requirement, and decisions not to file need not be documented by law ([FinCEN](https://www.fincen.gov/system/files/2025-10/SAR-FAQs-October-2025.pdf)) | Case tools should support your own review cadence rather than hard-code 90 days |
| 10 April 2026 | FinCEN proposed a rewrite of AML program rules, replacing its 2024 proposal; separately, FinCEN and OFAC proposed AML and sanctions programs for stablecoin issuers ([program NPRM](https://www.federalregister.gov/documents/2026/04/10/2026-07033/anti-money-laundering-and-countering-the-financing-of-terrorism-programs); [issuer NPRM](https://www.federalregister.gov/documents/2026/04/10/2026-06963/permitted-payment-stablecoin-issuer-anti-money-launderingcountering-the-financing-of-terrorism)) | Both are proposals as of December 2026. Keep risk assessment and rule rationale on record; the proposal centers on "effective" programs |
| 1 July 2026 | California's Digital Financial Assets Law licensing requirement took effect ([California DFPI](https://dfpi.ca.gov/regulated-industries/digital-financial-assets/)) | State-level product controls and reporting for California users |
| 16 July 2026 | FATF's seventh targeted update: 83% of surveyed jurisdictions have passed Travel Rule laws, up from 73% in 2025, but almost half have taken no supervisory action yet ([FATF](https://www.fatf-gafi.org/en/publications/Fatfrecommendations/targeted-updated-virtualassets-vasps-2026.html)) | Expect counterparties that cannot receive Travel Rule data; you need a fallback policy |
| 6 October 2026 | FinCEN withdrew its 2020 unhosted-wallet reporting proposal and its 2023 proposal on crypto mixing ([unhosted wallets](https://www.federalregister.gov/documents/2026/10/06/2026-20430/requirements-for-certain-transactions-involving-convertible-virtual-currency-or-digital-assets); [mixing](https://www.federalregister.gov/documents/2026/10/06/2026-20429/proposal-of-special-measure-regarding-convertible-virtual-currency-mixing-as-a-class-of-transactions)) | No new federal reporting for self-hosted wallets; mixer exposure stays a risk-based monitoring rule |
| 9 November 2026 | FinCEN and the Federal Reserve withdrew the 2020 proposal to cut the cross-border Travel Rule threshold from $3,000 to $250 ([Federal Register](https://www.federalregister.gov/documents/2026/11/09/2026-22809/threshold-for-the-requirement-to-collect-retain-and-transmit-information-on-funds-transfers-and)) | The US threshold stays $3,000. Many exchanges still apply FATF's $1,000 for foreign counterparties |
| 10 December 2026 | FinCEN order prohibiting certain transmittals of funds involving the MEXC Global exchange takes effect ([Federal Register](https://www.federalregister.gov/documents/2026/11/10/2026-22962/imposition-of-special-measure-prohibiting-the-transmittal-of-funds-involving-mexc-global)) | Counterparty exchange screening is needed, not only address screening |

We re-check this list before each engagement; the rules move faster than most exchange roadmaps.

## How an Exchange AML Compliance Engine Fits Together

An exchange's compliance systems sit beside its ledger and wallet services, not after them. Every deposit, withdrawal, trade and login becomes an event that the compliance services can see before money moves.

| Component | What it does | Design choice that matters |
|---|---|---|
| Event stream | Publishes deposits, withdrawals, trades, logins and profile changes from the [matching engine](/process/crypto-exchange-matching-engine), ledger and wallet services | Compliance reads the same events as the ledger, so nothing is missed or double-counted |
| Address and counterparty screening | Checks blockchain addresses against sanctions lists and analytics risk scores; identifies the counterparty exchange | Withdrawals are screened before signing; deposits before they are credited |
| Customer risk profile | Combines KYC data, expected activity, location and history into a risk rating | Ratings change monitoring thresholds, not just a label |
| Monitoring rules (KYT) | Scenario rules and analytics alerts on transaction patterns | Each rule has a written rationale, an owner and a test set |
| Travel Rule gateway | Sends and receives originator and beneficiary data with other providers | Holds or returns transfers when data is missing, by policy |
| Case management | Turns alerts into cases with an owner, evidence and a SAR clock | Every decision is logged with who, when and why |
| Evidence store and reporting | Keeps records for five years and produces examiner and auditor exports | Append-only logs; reports regenerate from stored data |

We integrate established data providers rather than building blockchain analytics from scratch. Chainalysis, TRM Labs and Elliptic are examples of analytics providers, and several Travel Rule networks use the IVMS101 data standard. These are integration options, not endorsements: you choose and contract the providers, and the accounts are in your name.

## Screening Deposits and Withdrawals

Sanctions exposure is decided in seconds, so the order of operations matters:

1. **Withdrawals:** screen the destination address, the counterparty exchange (if any) and the customer's location before the transaction is signed. A hit stops signing and opens a case; it does not just raise a flag after the funds have left.
2. **Deposits:** screen the source before the balance is credited. Funds from a sanctioned address are held in a segregated state while your compliance team decides on blocking and reporting.
3. **List updates:** when OFAC adds or removes an entry, rescreen stored addresses and open balances, and log the list version used for every decision.
4. **Location:** OFAC's guidance points to IP and geolocation controls. We record IP, device and declared address, and flag mismatches.
5. **Counterparty exchanges:** keep a register of known exchanges and their status, including FinCEN special measures such as the MEXC Global order.

Wallet architecture affects how cleanly a deposit can be held or returned; see our page on [crypto exchange cold storage](/services/crypto-exchange-cold-storage) and our guide to [crypto wallet key management](/process/crypto-wallet-key-management).

## Transaction Monitoring Rules for Crypto Exchanges

Crypto exchange transaction monitoring (often called KYT, "know your transaction") looks at patterns, not single transfers. Typical scenarios:

| Scenario | What it looks for | Data it needs |
|---|---|---|
| Rapid in and out | Deposits withdrawn soon after, with little or no trading | Ledger events with timestamps |
| Structuring | Repeated amounts just under internal or reporting thresholds | Rolling sums per customer and per linked account |
| High-risk exposure | Funds from or to darknet markets, scams, ransomware, mixers or sanctioned entities | Analytics risk categories and exposure depth |
| Profile mismatch | Volume or asset mix far from what the customer declared at onboarding | KYC profile and expected activity |
| Linked accounts | Many accounts sharing devices, IPs, bank accounts or withdrawal addresses | Device and network data |
| Peer-to-peer and money mule patterns | Many small senders to one account, or one account fanning out | Counterparty graph |
| Account takeover | New device, password reset and full withdrawal in a short window | Login and security events |

The $2,000 SAR threshold is a filing floor, not a monitoring setting. Your compliance officer sets thresholds from your risk assessment; we build the rules so each one can be tuned, tested against historical data and explained to an examiner. False positives are measured per rule, because a queue nobody can clear is a compliance failure too.

## Travel Rule Compliance for Crypto Exchanges

The US Travel Rule applies to transfers of $3,000 or more; FATF's standard uses USD/EUR 1,000, and many exchanges apply the lower figure to foreign counterparties. The hard parts are engineering, not data fields:

- **Counterparty discovery:** working out whether a destination address belongs to another exchange, and which one, before sending.
- **Interoperability:** different exchanges use different Travel Rule networks. The gateway needs to send and receive across them, using IVMS101 for the data itself.
- **Missing data:** FATF reports that many jurisdictions have not yet enforced the rule, so some counterparties will not respond. Your policy decides whether to hold, return or proceed with enhanced review; the system enforces it.
- **Self-hosted wallets:** FinCEN withdrew its unhosted-wallet proposal in October 2026, but transfers to self-hosted wallets remain a risk factor in monitoring and in many exchanges' own policies, such as proof-of-ownership checks.

## SAR Case Management: From Alert to Filing

An alert is only useful if someone owns it and the clock is visible:

1. **Alert:** a rule, screening hit, Travel Rule failure or staff referral creates an alert with its evidence attached.
2. **Triage:** an analyst closes clear false positives with a reason, or opens a case.
3. **Investigation:** the case gathers transaction history, on-chain tracing, KYC data and linked accounts in one view.
4. **Decision:** the compliance officer decides whether to file. The system records the decision and the date of initial detection that starts the 30-day SAR deadline for MSBs.
5. **Filing:** your team files through FinCEN's BSA E-Filing system; the case tool prepares the narrative fields and supporting records.
6. **Follow-up:** continuing activity is reviewed on the cadence your program sets, and supporting records are kept for five years.

We build and maintain the tools. We never decide whether to file, and we never file on your behalf.

## Who Does What: Software vs. Your Compliance Program

Software supports compliance; it does not replace it. The exchange operator is responsible for compliance.

| Responsibility | ClickMasters (engineering) | You, the exchange operator, with qualified counsel |
|---|---|---|
| Monitoring, screening, Travel Rule and case management systems | We design, build, test and document them | You own and operate them |
| Provider selection and contracts | We compare technical fit and integrate | You choose and contract, in your name |
| Rules, thresholds and risk assessment | We implement, test and report on them | Your compliance officer sets and approves them |
| AML program, training and independent review | We provide evidence exports and system documentation | Yours |
| SAR decisions and regulatory filings | No role | Yours |
| FinCEN registration and state licenses | No role | Yours |

## Why It Matters: Recent Enforcement

| Case | What happened | Source |
|---|---|---|
| OKX | Pleaded guilty in February 2025 to operating an unlicensed money transmitting business and agreed to pay more than $504 million | [US Department of Justice](https://www.justice.gov/usao-sdny/pr/okx-pleads-guilty-violating-us-anti-money-laundering-laws-and-agrees-pay-penalties) |
| Paxful | FinCEN assessed a $3.5 million civil penalty in December 2025. Paxful admitted willfully failing to register as an MSB, maintain an effective AML program and file SARs; FinCEN said it facilitated more than $500 million in suspicious activity | [FinCEN](https://www.fincen.gov/news/news-releases/fincen-assesses-35-million-penalty-against-paxful-facilitating-suspicious) |
| MEXC Global | FinCEN found the exchange to be of primary money laundering concern and prohibited certain transmittals of funds involving it, effective 10 December 2026 | [Federal Register](https://www.federalregister.gov/documents/2026/11/10/2026-22962/imposition-of-special-measure-prohibiting-the-transmittal-of-funds-involving-mexc-global) |

The common thread is not a missing vendor; it is controls that existed on paper but not in the product. These cases are not predictions for your exchange; they show what regulators test.

## How We Build It

You talk to one project lead from discovery to launch and after. We work in four ways:

- **Full build:** monitoring, screening, Travel Rule and case management as part of a new exchange or as a new compliance layer.
- **Team extension:** our engineers join your team to build or extend specific services.
- **Architecture only:** a design for your team to build, with event flows, data model, rule framework and evidence requirements.
- **Takeover or rescue:** we review an existing setup that is failing (alert backlogs, missing screening steps, Travel Rule gaps) and fix it. Inherited systems start with a [blockchain technical due diligence](/tools/blockchain-technical-due-diligence) review.

How an engagement runs:

1. **Discovery with your compliance officer and counsel:** products, states, assets, risk assessment and existing providers.
2. **Specification:** each control traced to the rule or policy it serves, so independent reviewers can follow the logic.
3. **Build and integration:** services, provider integrations, case tools and evidence exports.
4. **Validation:** rules tested against historical and synthetic data, including known-bad addresses; false positive rates reported per rule.
5. **Parallel run and launch:** new controls run beside old ones before cut-over. Any smart contract code in the exchange is independently audited on a frozen commit before launch; see our [smart contract audit process](/process/smart-contract-audit-process).
6. **After launch:** list updates, rule changes and provider changes go through the same review; see [blockchain maintenance and support](/services/blockchain-post-launch-support).

You own the code, the infrastructure accounts, the keys and the provider contracts throughout. For budget ranges, including monitoring and SAR workflow components, see our [crypto exchange development cost guide](/cost/crypto-exchange-development-cost).

## Related

- [Crypto exchange development](/services/crypto-exchange-development) for the full exchange architecture.
- [Crypto exchange KYC/AML integration](/services/crypto-exchange-kyc-aml) for onboarding and identity verification.
- [Crypto exchange regulatory strategy](/services/crypto-exchange-regulatory-strategy) for licensing planning.
- [How to start a crypto exchange](/howto/how-to-start-crypto-exchange) for the launch sequence.
- [GENIUS Act explained](/news/us-stablecoin-legislation) for the US stablecoin law.
- [Blockchain regulatory glossary](/glossary/regulatory-glossary) for terms such as MSB, SAR and VASP.

## FAQ

### What is crypto exchange AML compliance?

The controls a crypto exchange uses to prevent and report money laundering and sanctions breaches: a written AML program, customer due diligence, sanctions screening, transaction monitoring, Travel Rule data exchange, suspicious activity reporting and record keeping. In the US these duties come mainly from the Bank Secrecy Act and OFAC sanctions rules.

### Does a US crypto exchange need to register with FinCEN?

Generally yes. FinCEN treats businesses that accept and transmit convertible virtual currency as money transmitters, which must register as money services businesses and run an AML program. FinCEN registration is not a license; most states license money transmission separately. Confirm your position with counsel.

### What is the SAR threshold for a crypto exchange?

For money services businesses, a SAR is required for suspicious transactions of at least $2,000, filed within 30 calendar days of initial detection, with records kept for five years (31 CFR 1022.320). Your program may set lower internal review thresholds.

### What is the Travel Rule threshold in the US?

$3,000. A 2020 proposal to lower it to $250 for cross-border transfers was withdrawn on 9 November 2026. FATF's international standard uses USD/EUR 1,000, and many exchanges apply that figure to foreign counterparties.

### Do crypto exchanges file currency transaction reports?

Only for physical cash. CTRs cover cash transactions over $10,000, so crypto-to-crypto and bank-funded activity does not trigger them. Exchanges that take cash, for example through kiosks, do file them.

### What is KYT, and how is it different from KYC?

KYC (know your customer) verifies who a customer is at onboarding and over time. KYT (know your transaction) monitors what the customer's transactions do, using blockchain analytics and rules. An exchange needs both; KYC data sets the expected behavior that KYT compares against.

### Should we buy AML software or build our own?

Usually both. Buy blockchain analytics and list data, because no single exchange can match a provider's coverage. Build the integration, rules, holds, case management and evidence trail around your own ledger, because those decide whether controls act before funds move.

### Does the GENIUS Act apply to crypto exchanges?

Its AML duties fall mainly on stablecoin issuers. Exchanges are affected indirectly: from July 2028 a digital asset service provider may not offer US persons payment stablecoins from issuers that are not permitted under the Act. Ask counsel how this affects your listings.

### Are you a compliance provider? Can you file SARs for us?

No. We are an engineering firm. We build and maintain the systems; your compliance officer makes every filing decision and your team files with FinCEN.

### Can you fix our existing monitoring setup?

Often, yes. We start with a review of your event flows, screening steps, rules and case backlog, then fix the gaps in order of risk, with your compliance officer approving each change.

## Plan Your Exchange's Compliance Systems

Tell us what you are launching or already run, which states you serve and which providers you use. A solution architect will show you where screening, monitoring and Travel Rule controls should sit in your architecture, and what your compliance officer will need from the system.

**[Book a Free Strategy Call](/contact)**
