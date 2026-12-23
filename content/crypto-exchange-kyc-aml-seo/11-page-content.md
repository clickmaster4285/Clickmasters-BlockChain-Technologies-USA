<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research in 01–07; fact-check in 06)
Page type: service depth page under /services/crypto-exchange-development (no nav item; not a pillar child). Sibling of /services/crypto-exchange-aml-compliance: this page owns onboarding (identity verification, CIP-style checks, KYB and beneficial owners, risk tiers, deepfake and document-fraud controls, biometric data handling, evidence retention); the AML page owns everything after the customer is verified (transaction monitoring, address and counterparty screening, Travel Rule, SAR case management).
SEO title: Crypto Exchange KYC and Identity Verification | ClickMasters
Meta description: Crypto exchange KYC built into onboarding: ID and liveness checks, deepfake defenses, KYB beneficial owners and risk tiers your compliance team sets.
URL: /services/crypto-exchange-kyc-aml
Breadcrumb: Home › Services › Crypto Exchange KYC
Primary keyword: crypto exchange KYC (secondary: crypto exchange KYC integration, identity verification for crypto exchanges, KYC tiers / verification levels, KYB for crypto exchanges, crypto KYC deepfake detection, KYC selfie BIPA)
Not targeted (owned elsewhere): "crypto exchange AML compliance" / transaction monitoring / KYT / Travel Rule / sanctions and address screening / SAR (/services/crypto-exchange-aml-compliance), "crypto exchange license" / MSB registration / BitLicense roadmap (/services/crypto-exchange-regulatory-strategy), "crypto exchange development" (/services/crypto-exchange-development), "crypto exchange development cost" (/cost/crypto-exchange-development-cost), "biometric wallet authentication" / passkeys (/services/biometric-wallet-authentication), "how to start a crypto exchange" (/howto/how-to-start-crypto-exchange).
Company claims: approved "since 2022", "1,000+ projects", US focus, one project lead, client owns code/keys/accounts, independent audit of a frozen commit before launch (for any smart contract code), four ways to work. Identity providers named as examples only, not as past integrations. Price: one labelled starting point copied from /cost/crypto-exchange-development-cost. Not used: client names, partnerships with identity vendors, NDA, fixed price, SLAs, 24/7, uptime. ClickMasters is an engineering firm, not a law firm or compliance provider; stated in the answer, the "Who Does What" section and an FAQ. Not legal advice. External facts are dated and sourced (file 06).
-->

# Crypto Exchange KYC Integration: Identity Verification and Onboarding

**Crypto exchange KYC is how an exchange confirms who a customer is before that customer can deposit, trade or withdraw: collecting identity data, checking an ID document and a live selfie, screening the name, identifying the people behind business accounts, and keeping the evidence. We build and integrate those onboarding systems for US-facing exchanges. Your compliance officer and counsel own the program, the risk tiers and every decision on a customer; we are an engineering firm, not a law firm or a compliance provider, and nothing on this page is legal advice.**

**[Book a Free Strategy Call](/contact)** · [See what the rules require at onboarding](#what-us-rules-require-at-onboarding)

- Founded in 2022
- 1,000+ projects delivered
- You own the code, data and provider accounts

> - **Who this is for:** founders, CTOs and compliance officers at US-facing centralized exchanges, brokers and on/off-ramps that need identity verification built, replaced or connected to their exchange.
> - **The short version:** the rules say an exchange must verify who its customers are and keep the records. The engineering decides whether a forged ID or a deepfake selfie gets through, whether a provider outage stops sign-ups or quietly approves them, and whether your team can show an examiner why each customer was accepted.
> - **After onboarding:** transaction monitoring, address screening, the Travel Rule and SAR case management are covered on our [crypto exchange AML compliance](/services/crypto-exchange-aml-compliance) page. This page ends when the verified customer is handed to monitoring.

---

## What US Rules Require at Onboarding

FinCEN treats a business that accepts and transmits convertible virtual currency as a money transmitter ([FinCEN guidance FIN-2019-G001](https://www.fincen.gov/resources/statutes-regulations/guidance/application-fincens-regulations-certain-business-models), May 2019), which makes most centralized exchanges money services businesses (MSBs). MSBs register with FinCEN; states license money transmission separately. For onboarding, the duties translate into system requirements like these:

| Obligation | Rule | What the onboarding system must do |
|---|---|---|
| Verify customer identification as part of the written AML program | [31 CFR 1022.210(d)(1)(i)(A)](https://www.ecfr.gov/current/title-31/subtitle-B/chapter-X/part-1022/subpart-B/section-1022.210) | Collect and verify identity by the methods your program sets. Unlike banks, MSBs have no stand-alone customer identification program (CIP) rule, so the method is a risk-based program choice your compliance officer documents |
| Build compliance into automated systems | Same section, (d)(1)(ii): MSBs with automated systems "should integrate their compliance procedures with such systems" | Verification rules live in the product, versioned and testable, not in a spreadsheet beside it |
| Keep records | [31 CFR 1010.430(d)](https://www.ecfr.gov/current/title-31/subtitle-B/chapter-X/part-1010/subpart-D/section-1010.430): records required by the BSA rules are kept five years and must be accessible within a reasonable time | An evidence store with retention per record type, legal holds and fast retrieval |
| Identify beneficial owners of business customers | [31 CFR 1010.230](https://www.ecfr.gov/current/title-31/section-1010.230) applies to "covered financial institutions", which [31 CFR 1010.605(e)(1)](https://www.ecfr.gov/current/title-31/section-1010.605) defines as banks, broker-dealers, futures commission merchants and introducing brokers, and mutual funds. MSBs are not on that list | Many exchanges collect beneficial ownership anyway as part of risk-based KYB, and an exchange with a bank or broker-dealer affiliate may be in scope. Confirm your position with counsel |
| New York licensees (BitLicense) | [23 NYCRR 200.15(h)](https://www.law.cornell.edu/regulations/new-york/23-NYCRR-200.15): verify identity "to the extent reasonable and practicable", keep the records used, check customers against OFAC's SDN list, enhanced due diligence for higher-risk accounts, and verify the identity of any accountholder initiating a transaction over $3,000. [200.12](https://www.law.cornell.edu/regulations/new-york/23-NYCRR-200.12) keeps books and records, including identification and verification documents, for seven years | State-specific rules and retention switched on per customer jurisdiction |
| Global context | FATF's [updated guidance for virtual assets and VASPs](https://www.fatf-gafi.org/en/publications/Fatfrecommendations/Guidance-rba-virtual-assets-2021.html) (October 2021) applies customer due diligence to virtual asset service providers | Data model that can carry other jurisdictions' requirements. Travel Rule data exchange is covered on the [AML page](/services/crypto-exchange-aml-compliance) |

Which of these apply to you, and in which states, is a question for your counsel. Our [crypto exchange regulatory strategy](/services/crypto-exchange-regulatory-strategy) page covers registration and licensing sequence. Rules on this page are current to 8 December 2026.

## Onboarding Rule Changes in 2025 and 2026

Several changes affect how business accounts are verified and what an onboarding system should expect next:

| Date | Change | What it means for onboarding |
|---|---|---|
| 26 March 2025 | FinCEN's interim final rule removed beneficial ownership reporting for US companies under the Corporate Transparency Act | You cannot expect a US company's owners to be on file with FinCEN; collect and verify ownership from the customer and public registries |
| July 2025 | NIST published the final [Digital Identity Guidelines, SP 800-63-4](https://csrc.nist.gov/pubs/sp/800/63/4/final), superseding SP 800-63-3 | A useful reference for identity proofing assurance levels and remote proofing controls, even though it is written for federal systems |
| 13 February 2026 | FinCEN order [FIN-2026-R001](https://www.fincen.gov/system/files/2026-02/FinCEN-Order-CCDExceptiveRelief.pdf) lets covered financial institutions identify and verify a business customer's beneficial owners at the first account opening, when facts call the information into question, and as their risk-based procedures require, rather than at every new account | If you follow the CDD rule's model, store ownership once per entity and trigger re-verification on events, not on every account |
| 14 August 2026 | FinCEN's [final rule](https://www.federalregister.gov/documents/2026/08/14/2026-16576/beneficial-ownership-information-reporting-requirement-revision) made the US-company exemption from beneficial ownership reporting permanent | Same as above: KYB evidence comes from the customer and registries |
| 19 November 2026 | FinCEN [proposed changes to the CDD rule](https://www.federalregister.gov/documents/2026/11/19/2026-23614/customer-due-diligence-requirements-for-covered-financial-institutions) for covered financial institutions; comments close 19 January 2027 | A proposal only. Keep the beneficial ownership data model flexible enough to add fields |

We re-check this list before each engagement.

## The Onboarding Flow, Step by Step

A typical exchange onboarding flow has eight stages. Your compliance officer decides which ones apply to which customers; the system enforces the order and records every result.

1. **Account and consent.** Email or phone, device and network signals, and the notices your counsel requires, including consent before any selfie or face data is captured.
2. **Identity data.** Name, date of birth, address and identification number, as your program requires.
3. **Document check.** Capture of a government ID, with authenticity checks on the document's layout, security features and machine-readable zone, and a chip read where the document and device support it.
4. **Selfie and liveness.** A face match between the selfie and the document photo, plus liveness checks designed to detect printed photos, masks, screen replays and injected video. ISO/IEC 30107-3 is the common test standard for presentation attack detection; ask providers for their independent test results.
5. **Data checks.** Non-documentary verification against databases and registries, where your program uses them.
6. **Name screening.** The customer's name is screened against OFAC's sanctions lists and, if your program includes it, politically exposed person (PEP) lists. A fuzzy match is a question for an analyst, not a verdict. Ongoing rescreening, address screening and list updates are covered on the [AML page](/services/crypto-exchange-aml-compliance#screening-deposits-and-withdrawals).
7. **Risk rating and decision.** Automatic approval only inside rules your compliance officer has approved; everything else goes to a review queue. Declines carry reason codes, and retries are limited so a rejected applicant cannot keep trying new documents.
8. **Hand-off to monitoring.** The approved profile, risk rating and expected activity pass to transaction monitoring, where they set the baseline that monitoring compares against.

Re-verification is part of the flow, not an afterthought: a name or address change, an expired document, a new withdrawal method or a monitoring alert can send a customer back to an earlier stage.

## Verification Tiers Your Compliance Officer Sets

Most exchanges unlock features in steps, so a new customer can start with limited access while higher-risk activity needs more evidence. No federal rule sets standard tier limits; the dollar figures, if any, come from your own risk assessment. We do not ship default limits.

| Tier (example pattern) | Typical evidence | What it might unlock | Step-up triggers |
|---|---|---|---|
| Registered | Email or phone, device signals, accepted terms | Explore the platform; no deposits | Any attempt to deposit |
| Verified individual | Identity data, document, selfie and liveness, name screening | Deposits, trading and withdrawals within limits your officer sets | Limits reached, new withdrawal method, profile change |
| Enhanced | Proof of address, source of funds or wealth, occupation, expected activity | Higher limits, fiat rails, more products | Monitoring alert, high-risk geography, adverse media |
| Business (KYB) | Entity documents, owners and controllers, authorized users | Business account features | Ownership or control change, new authorized user |

Two design rules matter more than the tier names. First, limits are configuration owned by compliance, with a change history, not constants in code. Second, a step-up request pauses the action that triggered it; it does not let the action through and ask for documents afterwards.

New York sets one rule here: identity verification of any accountholder initiating a transaction over $3,000 ([23 NYCRR 200.15(h)(4)](https://www.law.cornell.edu/regulations/new-york/23-NYCRR-200.15)).

## KYB: Business Accounts and Beneficial Owners

Business customers are where onboarding systems most often fall short, because the customer is a set of people and documents rather than one person:

- **Entity checks:** formation documents, registry status, registered address and business activity.
- **Owners and controllers:** the CDD rule's model, which many exchanges adopt even where it does not strictly apply, identifies each individual owning 25% or more of the equity and one individual with significant control, such as a chief executive or chief financial officer ([31 CFR 1010.230(d)](https://www.ecfr.gov/current/title-31/section-1010.230)). Your program may use a lower ownership threshold.
- **Each person verified:** every owner, controller and authorized user goes through the same identity flow as an individual customer, linked to the entity record.
- **Layered ownership:** when an owner is itself a company, the system records the chain so reviewers can see who sits at the top.
- **Changes over time:** ownership, control or authorized-user changes trigger re-verification. With the US company exemption from FinCEN reporting now permanent, the exchange has to ask the customer.

## Deepfakes, Synthetic Identities and Document Fraud

FinCEN's [alert FIN-2024-Alert004](https://www.fincen.gov/news/news-releases/fincen-issues-alert-fraud-schemes-involving-deepfake-media-targeting-financial) (13 November 2024) reported an increase in suspicious activity reports describing deepfake media, especially fraudulent identity documents used to get past identity verification. Its red flags map directly to onboarding controls:

| FinCEN red flag ([alert PDF](https://www.fincen.gov/system/files/shared/FinCEN-Alert-DeepFakes-Alert508FINAL.pdf)) | Control in the onboarding system |
|---|---|
| Photo shows signs of alteration, or does not fit the customer's stated age | Document and face forensics, age estimation compared with date of birth, manual review on mismatch |
| Multiple identity documents inconsistent with each other | Cross-document consistency checks before approval |
| Third-party webcam plugin during a live check, or repeated "technical glitches" and requests to switch channels | Virtual camera and injected-video detection; the check stays in the same channel and fails closed |
| Customer declines multifactor authentication | MFA required before withdrawals, with phishing-resistant options such as [passkeys](/services/biometric-wallet-authentication) |
| Reverse image search matches a gallery of AI-generated faces | Image similarity and deepfake detection from your provider, logged with the case |
| Geographic or device data inconsistent with the documents | Device, IP and location signals compared with the declared address |
| New account with rapid transactions soon after opening | Handed to [transaction monitoring](/services/crypto-exchange-aml-compliance#transaction-monitoring-rules-for-crypto-exchanges) with the onboarding risk signals attached |

FinCEN notes that institutions often find deepfake documents by re-reviewing account opening documents later, so the system keeps the original images and check results in a form that can be re-examined. Synthetic identities (real and invented details combined) and account farms (many accounts on one device or address) are caught the same way: by linking signals across applications, not by judging each one alone. If your compliance officer decides to file a SAR, FinCEN asks for the key term "FIN-2024-DEEPFAKEFRAUD"; the case tool can tag the record, but the decision stays with your team.

## Selfies, Face Data and State Biometric Laws

A KYC selfie is different from Face ID on a phone. Device biometrics stay on the device (see [biometric wallet authentication](/services/biometric-wallet-authentication)); a KYC selfie and the face template made from it are collected and stored by the exchange or its provider. Several state laws apply to that kind of data:

| Law | What it requires (summary) |
|---|---|
| Illinois Biometric Information Privacy Act ([740 ILCS 14](https://www.ilga.gov/legislation/ilcs/ilcs3.asp?ActID=3004&ChapterID=57)) | A public written retention and destruction policy; destruction when the purpose is satisfied or within three years of the person's last interaction, whichever comes first; informed written consent before collection; a private right of action. A 2024 amendment (Public Act 103-0769) treats repeated collection from the same person by the same method as a single violation. Section 25(c) exempts financial institutions subject to Title V of the Gramm-Leach-Bliley Act; whether that covers a particular exchange is a question for counsel |
| Texas Capture or Use of Biometric Identifier Act ([Bus. & Com. Code 503.001](https://statutes.capitol.texas.gov/Docs/BC/htm/BC.503.htm)) | Inform the person and get consent before capture; destroy within a reasonable time and no later than one year after the purpose expires; attorney general enforcement with civil penalties of up to $25,000 per violation |
| Washington ([RCW 19.375](https://app.leg.wa.gov/RCW/default.aspx?cite=19.375.020)) | Notice and consent before enrolling a biometric identifier in a database for a commercial purpose; retention no longer than reasonably necessary; attorney general enforcement |

BSA record retention and biometric destruction rules can pull in different directions. Counsel decides which records are kept, in what form and for how long; the system enforces it per data class:

- **Separate data classes:** document images, selfie images, face templates, verification results and decision logs each get their own retention rule and access policy.
- **Keep what the program needs:** the verification result, the reviewer's decision and the evidence your counsel says must be kept, with the date and the rule that required it.
- **Delete on schedule:** templates and images outside that scope are deleted when the retention clock ends, at the provider as well as in your systems, with a deletion log.
- **Provider terms:** data processing terms that match your retention policy, and the ability to export your evidence if you switch providers.

## How the KYC Integration Is Built

We integrate established identity verification providers rather than building document and face analysis from scratch. Jumio, Onfido, Sumsub, Persona and Veriff are examples of such providers. These are integration options, not endorsements: you choose and contract the providers, and the accounts are in your name.

| Component | What it does | Design choice that matters |
|---|---|---|
| Verification orchestrator | A provider-neutral state machine for each applicant: started, pending, needs review, approved, declined, expired | Your rules and states, not the provider's, decide account status |
| Provider adapters | Translate each provider's sessions and results into one internal format | You can add a second provider or switch without rebuilding the flow |
| Webhook receiver | Accepts provider callbacks | Verifies the signature, rejects replays, processes each event once, and confirms the result through the provider's API before changing account status |
| Decision rules | Approve, review or decline from check results, screening and risk signals | Versioned rules approved by your compliance officer, tested against sample cases |
| Review console | Analyst queue with documents, check results and linked accounts | Overrides need a reason; high-risk approvals need a second reviewer |
| Evidence store | Keeps documents, results, decisions and list versions | Append-only logs, encryption, retention per data class, legal holds and examiner exports |
| Customer profile service | Holds verified identity, risk rating and expected activity | The single source that monitoring, limits and support tools read |

Two failure cases get designed up front. When a provider is down, applications queue and wait; nothing is approved by default. When you change providers, stored results and evidence stay valid in your own systems, so existing customers are re-verified only when your policy says so, not because a contract ended.

## Who Does What: Onboarding Software vs. Your Compliance Program

Software supports your compliance program; it does not replace it. The exchange operator is responsible for compliance.

| Responsibility | ClickMasters (engineering) | You, the exchange operator, with qualified counsel |
|---|---|---|
| Onboarding flow, integrations, review console and evidence store | We design, build, test and document them | You own and operate them |
| Identity provider selection and contracts | We compare technical fit and integrate | You choose and contract, in your name |
| Verification methods, tiers, limits and risk ratings | We implement, test and report on them | Your compliance officer sets and approves them |
| Decisions on individual customers | No role | Your analysts and compliance officer |
| Biometric notices, consent wording and retention periods | We build the consent capture and retention controls | Your counsel writes and approves them |
| SAR decisions, OFAC reports and other filings | No role | Yours |
| FinCEN registration and state licenses | No role | Yours |

## Onboarding Mistakes We Correct

These come up when we review existing exchange onboarding:

- **Filing a SAR automatically on a sanctions match.** A confirmed match to a blocked person generally means blocking or rejecting and reporting to OFAC, with reports of blocked property due within 10 business days ([31 CFR 501.603](https://www.ecfr.gov/current/title-31/section-501.603)). Whether a SAR is also filed is your compliance officer's decision. Code raises the case; people decide.
- **Using $10,000 as a SAR trigger.** $10,000 is the currency transaction report threshold for cash. The MSB SAR threshold is $2,000 ([31 CFR 1022.320](https://www.ecfr.gov/current/title-31/subtitle-B/chapter-X/part-1022/subpart-C/section-1022.320)); SAR detection belongs to [transaction monitoring](/services/crypto-exchange-aml-compliance#sar-case-management-from-alert-to-filing).
- **Tier limits copied from someone else.** Dollar limits presented as an industry standard do not exist; yours come from your risk assessment.
- **Unsigned webhooks.** A callback that is not verified lets anyone who finds the endpoint mark an account as verified.
- **Name screening sent to an address-screening service.** Screening a person's name and screening a blockchain address are different checks with different data and providers.
- **Selfies kept forever "just in case".** Retention without a written policy creates exposure under state biometric laws without helping the AML program.

## How We Build It

You talk to one project lead from discovery to launch and after. We work in four ways:

- **Full build:** onboarding and KYB as part of a new exchange, or as a replacement for an existing flow.
- **Team extension:** our engineers join your team to build or extend specific services.
- **Architecture only:** a design for your team to build, with the state machine, data classes, provider interfaces and evidence requirements.
- **Takeover or rescue:** we review an onboarding setup that is failing (review backlogs, provider lock-in, fraud getting through, missing evidence) and fix it. Inherited systems start with a [blockchain technical due diligence](/tools/blockchain-technical-due-diligence) review.

How an engagement runs:

1. **Discovery with your compliance officer and counsel:** products, states, customer types, risk assessment, current providers and retention policy.
2. **Specification:** each control traced to the rule or policy it serves, including consent and retention per data class.
3. **Build and integration:** orchestrator, provider adapters, review console, evidence store and the hand-off to monitoring.
4. **Validation:** test applicants covering approvals, declines, fuzzy name matches, forged documents, replayed selfies, provider outages and webhook replays.
5. **Parallel run and launch:** new decisions compared with the old flow before cut-over. Any smart contract code in the exchange is independently audited on a frozen commit before launch; see our [smart contract audit process](/process/smart-contract-audit-process).
6. **After launch:** rule, provider and retention changes go through the same review; see [blockchain maintenance and support](/services/blockchain-post-launch-support).

You own the code, the infrastructure and provider accounts, the customer data and the keys throughout.

## Cost

Our [crypto exchange development cost guide](/cost/crypto-exchange-development-cost) lists KYC/AML integration as a component of a custom exchange from $20,000 (published range $20,000–$50,000). That is a starting point, not a quote, and it does not include your identity provider's per-verification fees. KYB depth, the number of providers and jurisdictions, and whether you are replacing a live flow move the figure most. You get a written scope and estimate after a first call.

## Related

- [Crypto exchange development](/services/crypto-exchange-development) for the full exchange architecture.
- [Crypto exchange AML compliance](/services/crypto-exchange-aml-compliance) for monitoring, screening, the Travel Rule and SAR case management.
- [Crypto exchange regulatory strategy](/services/crypto-exchange-regulatory-strategy) for registration and licensing planning.
- [Red flags in customer behavior](/blogs/crypto-aml-red-flags): how FATF and FinCEN indicators become monitoring rules after onboarding.
- [Customer risk rating](/blogs/crypto-exchange-customer-risk-rating): how onboarding data, wallet exposure and later activity set and update each customer's rating.
- [Biometric wallet authentication](/services/biometric-wallet-authentication) for passkeys and device biometrics at login.
- [Blockchain customer identity management](/comparison/blockchain-customer-identity-management) for reusable, user-held identity credentials.
- [How to start a crypto exchange](/howto/how-to-start-crypto-exchange) for the launch sequence.
- [Blockchain regulatory glossary](/glossary/regulatory-glossary) for terms such as MSB, CDD and VASP.
- [Crypto Travel Rule implementation](/blogs/crypto-travel-rule-implementation): how exchanges share originator and beneficiary data with other VASPs.

## FAQ

### What is KYC for a crypto exchange?

Know your customer (KYC) is the process an exchange uses to confirm who a customer is before the account can move money: collecting identity data, checking an ID document and a live selfie, screening the name against sanctions lists, identifying the people behind business accounts and keeping the records. It is one part of the exchange's AML program.

### Do US crypto exchanges have to verify customer identity?

Generally yes. Most exchanges are money services businesses, and the MSB AML program rule requires procedures for verifying customer identification (31 CFR 1022.210). MSBs have no separate CIP rule like banks, so the program sets the method. New York licensees also follow the BitLicense identification rules. Confirm your position with counsel.

### Does the beneficial ownership (CDD) rule apply to crypto exchanges?

The rule at 31 CFR 1010.230 applies to covered financial institutions: banks, broker-dealers, futures commission merchants and introducing brokers, and mutual funds. MSBs are not on that list. Many exchanges still identify owners and controllers of business customers as part of risk-based KYB, and affiliates may be in scope. Ask counsel how it applies to you.

### What KYC tiers should our exchange use?

There is no standard set. Most exchanges use a few steps, such as registered, verified, enhanced and business, with limits and features your compliance officer sets from your risk assessment. We build tiers as configuration with a change history, and step-up checks pause the action that triggered them.

### How long must an exchange keep KYC records?

Records required by the Bank Secrecy Act rules are kept for five years (31 CFR 1010.430). New York BitLicense holders keep books and records, including identification and verification documents, for seven years. State biometric laws may require deleting face data sooner, so counsel sets retention for each type of record.

### How do you detect deepfakes during crypto KYC?

With layered checks: liveness and presentation attack detection, virtual camera and injected-video detection, document forensics, consistency checks between documents, photo and date of birth, device and location signals, and later re-review of stored images. These follow the red flags in FinCEN's November 2024 deepfake alert.

### Does a KYC selfie fall under BIPA?

It can. A selfie used for face matching produces face geometry, which Illinois BIPA regulates, with consent, retention and destruction rules. Texas and Washington have their own biometric laws. BIPA exempts financial institutions subject to Title V of the Gramm-Leach-Bliley Act; whether that covers your exchange is a question for counsel.

### What happens if a new customer matches a sanctions list?

The account is not opened while the match is reviewed. An analyst checks whether it is a true match; if it is, your compliance officer decides on rejecting or blocking and on reports to OFAC, which are due within 10 business days for blocked property. A SAR is a separate decision. The software never files anything on its own.

### Can we switch KYC providers without re-verifying every customer?

Usually, if the integration was built for it. When verification results and evidence are stored in your own systems in a provider-neutral format, a new provider handles new applicants and re-verification follows your policy. If everything lives only in the old provider's dashboard, a switch is much harder.

### How much does crypto exchange KYC integration cost?

Our cost guide lists KYC/AML integration as a component of a custom exchange from $20,000 (published range $20,000–$50,000), not including identity provider fees. It is a starting point, not a quote. You get a written scope and estimate after a first call.

## Plan Your Exchange's Onboarding

Tell us what you are launching or already run, which customer types and states you serve, and which identity provider you use today. A solution architect will show you where verification, tiers and evidence should sit in your architecture, and what your compliance officer and counsel will need to decide before the build.

**[Book a Free Strategy Call](/contact)**
