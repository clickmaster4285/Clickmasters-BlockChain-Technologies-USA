<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research in docs/aml-blog-keyword-research-2026-12-11.md and files 01–07; fact-check in 06)
Page type: blog post (professional guide), category Guides
SEO title: Crypto AML Red Flags: How Exchanges Detect Them | Clickmasters
Meta description: Crypto AML red flags from FATF and FinCEN, mapped to the data, monitoring rule and review step an exchange needs, plus the US SAR rules for MSBs.
URL: /blogs/crypto-aml-red-flags
Breadcrumb: Home › Blog › Crypto AML Red Flags
Primary keyword: crypto AML red flags (secondary: cryptocurrency money laundering red flags, virtual asset red flag indicators, crypto suspicious activity indicators, crypto transaction monitoring rules)
Supports: /services/crypto-exchange-aml-compliance (keeps "crypto exchange AML compliance" and "crypto exchange transaction monitoring"); /services/crypto-exchange-kyc-aml keeps KYC terms.
Author: Clickmasters Blockchain Team · Published 11 December 2026
No [CONFIRM] items are in this file. Company claims are limited to the approved "since 2022" and "1,000+ projects". No thresholds are invented: rule parameters are shown as settings the compliance officer chooses. ClickMasters is an engineering firm, not a law firm or compliance provider.
-->

# Crypto AML Red Flags: How Exchanges Turn FATF and FinCEN Indicators Into Monitoring Rules

**Crypto AML red flags are signs that a customer, wallet or transaction may be linked to money laundering, sanctions evasion, fraud or other crime: a deposit withdrawn minutes later with no trading, funds that passed through a mixer, accounts sharing one device, or transfers to an exchange in a high-risk jurisdiction. A single red flag is a reason to look, not proof. An exchange's job is to detect each flag reliably, review it, and decide whether the facts add up to a suspicious activity report.**

Regulators publish red flags as lists. They do not tell you what data a flag needs, how a rule should catch it or what an analyst should check first. This guide does that. It maps the main FATF and FinCEN crypto red flags to the data, the detection logic and the first review question for each, shows how one flag becomes a tested monitoring rule, and follows an alert through to the US SAR deadline. It is written for compliance officers, MLROs and the engineers who build [crypto exchange AML compliance systems](/services/crypto-exchange-aml-compliance).

> - **The sources:** FATF's 2020 virtual asset red flag report (six categories), FinCEN's 2019 crypto advisory (30 red flags) and later FinCEN alerts, plus OFAC's sanctions guidance.
> - **The rule of thumb:** a red flag becomes useful only when it has data behind it, a written rule, an owner and a test set.
> - **The US deadline:** money services businesses file a SAR for suspicious transactions of $2,000 or more within 30 calendar days of initial detection.
> - **Not legal advice:** your compliance officer and counsel decide what is suspicious and what gets filed.

---

## What Is a Crypto AML Red Flag?

A red flag is a fact pattern that regulators have seen in real cases of money laundering or terrorist financing. It is a prompt for review. The Financial Action Task Force (FATF) built its virtual asset indicators from more than 100 case studies submitted by member jurisdictions between 2017 and 2020, and stresses that the indicators are not exhaustive and should be read in context: an indicator alone does not prove wrongdoing ([FATF, September 2020](https://www.fatf-gafi.org/en/publications/Methodsandtrends/Virtual-assets-red-flag-indicators.html)).

In the US, the legal test that a red flag feeds into is set by the suspicious activity rule for money services businesses (MSBs), which covers most centralized exchanges. An MSB must report a transaction of at least $2,000 when it "knows, suspects, or has reason to suspect" that the transaction ([31 CFR 1022.320](https://www.law.cornell.edu/cfr/text/31/1022.320)):

1. involves funds from illegal activity, or is meant to hide them;
2. is designed to evade Bank Secrecy Act requirements, for example by structuring;
3. has no business or apparent lawful purpose, and the MSB knows of no reasonable explanation after examining the facts; or
4. uses the MSB to facilitate criminal activity.

So the useful question for each red flag is not "is this bad?" but "which of those four tests might this point to, and what would we need to check to find out?" Unusual is not the same as suspicious. A customer who withdraws everything after a market crash is unusual; the same withdrawal right after a password reset from a new country may be account takeover.

## Where Crypto Red Flags Come From

Most exchange red flag libraries draw on four kinds of source. Each is written for a different purpose, so they overlap and use different words for the same pattern.

| Source | What it gives you | Limits |
|---|---|---|
| [FATF virtual asset red flag indicators](https://www.fatf-gafi.org/en/publications/Methodsandtrends/Virtual-assets-red-flag-indicators.html) (September 2020) | Six categories of indicators drawn from real cases: transaction size and frequency, transaction patterns, anonymity, senders or recipients, source of funds or wealth, and geography | International, not US law; written before the growth of bridges, stablecoin rails and industrial-scale scams |
| FinCEN advisory FIN-2019-A003 on illicit activity involving convertible virtual currency (May 2019) | 30 red flags across darknet markets, unregistered peer-to-peer exchangers, unregistered foreign-located MSBs and crypto kiosks; for example addresses linked to darknet marketplaces and structuring just under a kiosk's daily limit ([FinCEN](https://www.fincen.gov/news/news-releases/new-fincen-guidance-affirms-its-longstanding-regulatory-framework-virtual); [summary](https://manatt.com/Insights/Newsletters/Financial-Services-Law/FinCEN-Provides-Guidance-On-Cryptocurrency)) | Several flags are not specific to crypto; FinCEN asks firms to weigh them against the surrounding facts |
| Later FinCEN alerts | Typology-specific flags, such as the September 2023 alert on "pig butchering" investment scams, which groups its red flags into behavioral, financial and technical indicators ([FinCEN](https://www.fincen.gov/news/news-releases/fincen-issues-alert-prevalent-virtual-currency-investment-scam-commonly-known)) | Each covers one threat; you need to merge them into one library |
| [OFAC guidance and FAQs](https://ofac.treasury.gov/faqs/topic/1626) | How sanctions apply to virtual currency, how SDN entries list digital currency addresses, and that those address listings "are not likely to be exhaustive" | Sanctions are a separate, strict-liability duty, not a judgement call like a SAR |

Your own data is the fifth source. Every confirmed case your team closes is a red flag pattern that fits your customers, assets and products better than any public list.

## Crypto AML Red Flags Mapped to Monitoring Rules

The tables below follow FATF's six categories and add the FinCEN flags that fit each one. For every red flag they show the data the rule needs, the detection logic and the first question an analyst should answer. Thresholds, time windows and hop counts are deliberately left as settings: your compliance officer sets them from your risk assessment and back-tests them on your own history. Copying another firm's numbers is how monitoring ends up either silent or flooded.

### Transaction size and frequency

| Red flag | Data needed | Detection logic | First review question |
|---|---|---|---|
| Several high-value transactions in a short period (FATF cites transactions made within 24 hours) | Ledger events with timestamps and USD values | Rolling sum and count per customer over a set window, compared with the customer's expected activity | Does the customer's declared income, business or history explain this volume? |
| Structuring: repeated amounts just under a reporting, verification or internal limit | Deposit and withdrawal amounts per customer and per linked account | Count of transactions within a set band below each known limit, over a lookback window | Is the customer splitting one larger amount across days or accounts? |
| Structuring at kiosks just under a daily limit (FinCEN 2019) | Kiosk transaction logs, operator limits, customer identifiers | Repeat transactions near the kiosk limit across days or locations | Are several people or cards being used for one customer? |
| Large initial deposit that does not fit a new customer's profile | Onboarding profile, first-funding amount | First deposit compared with declared expected activity for the customer segment | Is the source of funds documented? |

### Transaction patterns

| Red flag | Data needed | Detection logic | First review question |
|---|---|---|---|
| Deposit followed by withdrawal with little or no trading ("rapid in and out") | Ledger events, trade history | Deposit and withdrawal by the same customer within a set window, with trading volume below a set share of the deposit | Is the account being used as a pass-through? |
| New user moves their entire balance off the platform | Account age, balance history | Withdrawal of nearly all balance within a set period after opening | Was the account opened to receive one payment and move it on? |
| Conversions with no business logic, or at a clear loss | Trade history, fees, prices at execution | Repeated conversions across assets where fees or spreads outweigh any plausible gain | Is the customer paying to break the trail? |
| Funds sent on immediately to several other exchanges, especially abroad | Withdrawal destinations, counterparty attribution | Fan-out to multiple attributed exchanges within a set window | Do the destinations match the customer's country and stated purpose? |
| Dormant account suddenly active with large flows | Last activity date, volume history | Inactivity longer than a set period followed by volume above the customer's past range | Is the original customer still in control of the account? |

### Anonymity

| Red flag | Data needed | Detection logic | First review question |
|---|---|---|---|
| Funds received from, or sent to, mixing or tumbling services | Blockchain analytics exposure by category | Direct exposure above a set share, or indirect exposure within a set number of hops | How much of the deposit traces to the mixer, and how recently? |
| Privacy coins used in ways that break the trail | Asset of each deposit and withdrawal, conversion sequence | Conversion into or out of a privacy coin shortly before a withdrawal or after a deposit | Does the customer have a stated reason for using this asset? |
| Chain-hopping: moving value across several chains or through cross-chain bridges in quick succession | Multi-chain analytics, bridge attribution, deposit asset history | Deposits whose recent history includes bridge or swap hops within a set window | Can the funds be traced back across the bridge to a known source? |
| Peel chains: a large balance moved through many wallets, shedding small amounts at each step | Transaction graph from analytics | Analytics pattern flags or a hop pattern above a set length before reaching the exchange | Where did the original balance come from? |
| Logins from Tor, anonymizing VPNs or IP addresses linked to darknet activity | Login IP, device and network data, IP reputation feed | Login or transaction from an anonymizing network, especially at withdrawal | Does the customer's location data contradict their KYC address? |

### Senders and recipients

| Red flag | Data needed | Detection logic | First review question |
|---|---|---|---|
| Several accounts sharing one device, IP address, bank account or withdrawal address | Device fingerprint, IP, payment instruments, withdrawal addresses | Graph links between accounts above a set count | Is one person running several accounts to get around limits? |
| Incomplete, inconsistent or falsified KYC information | Onboarding records, document checks, later profile changes | Verification failures, document edits or repeated attempts with different details | Is the identity genuine? See our [crypto exchange KYC/AML integration](/services/crypto-exchange-kyc-aml) guide for onboarding checks |
| Customer profile that does not fit the activity, for example an older or inexperienced user suddenly sending large amounts to a new wallet | KYC profile, account age, behavior history | Outbound volume to a never-seen address far above the customer's past range | Could the customer be a scam victim or a money mule rather than a launderer? |
| Many unrelated senders paying one account, or one account paying many recipients | Counterparty graph, deposit sources | Number of distinct senders or recipients per account above a set level | Is this a peer-to-peer trading business operating without registration? |

### Source of funds or wealth

| Red flag | Data needed | Detection logic | First review question |
|---|---|---|---|
| Direct or indirect exposure to darknet markets, ransomware, scams, theft or other illicit sources | Analytics risk categories, exposure share and hop distance | Exposure by category above set levels, with severity by category and distance | Is exposure direct (one hop) or several hops away, and how large a share is it? |
| Funds from addresses or bank cards already linked to criminal activity | Internal blocklist, analytics attribution, law enforcement requests | Match against internal and provider lists before crediting | Has this address appeared in an earlier case or request? |
| Source of wealth mostly from crypto that cannot be traced to a legitimate origin | Source-of-wealth answers, on-chain history | Enhanced due diligence trigger when large balances arrive with no documented origin | Can the customer show where the original funds came from? |
| Funds sent to an address linked to an investment scam | Analytics scam categories, withdrawal destination | Outbound exposure to scam-attributed addresses, especially from a long-standing retail customer | Is our customer the victim? Victims need a different response than launderers |

### Geography

| Red flag | Data needed | Detection logic | First review question |
|---|---|---|---|
| Transfers to or from exchanges in jurisdictions with weak AML rules | Counterparty attribution, your jurisdiction risk list | Transfers to attributed exchanges on your high-risk list | Does the customer have any link to that jurisdiction? |
| Transfers involving an exchange that is not registered where it serves customers, or one subject to a US special measure | Counterparty exchange register | Match counterparty exchanges against your register, including FinCEN special measures such as the MEXC Global order effective 10 December 2026 ([Federal Register](https://www.federalregister.gov/documents/2026/11/10/2026-22962/imposition-of-special-measure-prohibiting-the-transmittal-of-funds-involving-mexc-global)) | Is the transfer prohibited, not just risky? |
| Location data that contradicts the customer's declared country | IP, device locale, KYC address, Travel Rule data | Mismatch between login country and KYC country, especially in sanctioned regions | Is the customer in a sanctioned jurisdiction? This becomes a sanctions question, not only a SAR question |

Travel Rule data adds one more red flag that FATF's 2020 list predates: counterparty exchanges that send incomplete or inconsistent originator data, or none at all. FATF's July 2026 update found 83% of surveyed jurisdictions have Travel Rule laws, but almost half had taken no supervisory action ([FATF](https://www.fatf-gafi.org/en/publications/Fatfrecommendations/targeted-updated-virtualassets-vasps-2026.html)), so missing data is common. Treat repeated gaps from one counterparty as a risk signal in its own right.

## How to Turn a Red Flag Into a Monitoring Rule

A red flag written in a regulator's words is not something a system can run. A monitoring rule is. Every rule in your library should have the same parts, written down before it goes live:

| Part | What it says | Example: rapid in and out |
|---|---|---|
| Red flag and source | The pattern and where it comes from | Deposit withdrawn with little trading (FATF 2020, transaction patterns) |
| Risk it addresses | Which of the four SAR tests it may point to | Layering: the exchange is used as a pass-through |
| Trigger | The event that starts an evaluation | Any withdrawal request |
| Lookback window | How far back the rule looks | Deposits in the past *N* hours, set by compliance |
| Condition | The logic that must be true | Withdrawal is at least a set share of recent deposits, and trading volume in the window is below a set share |
| Segmentation | Which customers it applies to, and with what settings | Different settings for retail, high-risk and business accounts |
| Exclusions | Known legitimate patterns to skip, each with a reason | Customer's own verified wallet returning funds after a failed trade |
| Severity and action | What happens when it fires | Medium: alert for review; high-risk segment: hold withdrawal pending review |
| Owner | Who reviews alerts and who maintains the rule | Named analyst queue; rule owner in compliance |
| Test set | Data that must and must not trigger it | Past confirmed cases, synthetic pass-through patterns, and normal trading accounts |
| Review date | When the settings are re-checked | Set by your program, for example after each back-test |

Written as configuration, the same rule might look like this. Values in angle brackets are settings for your compliance officer, not recommendations:

```yaml
rule: rapid-in-and-out
source: FATF 2020 red flags (transaction patterns)
trigger: withdrawal_requested
lookback: <hours, set by compliance>
condition:
  withdrawal_vs_recent_deposits: ">= <share>"
  trading_volume_vs_deposits: "< <share>"
segments:
  retail:        { action: alert }
  high_risk:     { action: hold_and_alert }
exclusions:
  - returning_to_verified_own_wallet
severity: medium
owner: aml-analyst-queue
tests:
  must_fire:     [case-2026-031, synthetic-pass-through-01]
  must_not_fire: [normal-active-trader-01]
```

Two design choices decide whether a rule like this works in production. First, **when** it runs: a rule that evaluates withdrawals after they are signed can only report, while one that runs before signing can also hold. Second, **what it remembers**: the rule needs rolling sums and linked-account data ready in milliseconds, which means the compliance service reads the same event stream as the ledger. Our [crypto exchange AML compliance](/services/crypto-exchange-aml-compliance#how-an-exchange-aml-compliance-engine-fits-together) page shows how that engine fits beside the [matching engine](/process/crypto-exchange-matching-engine) and wallet services.

## The Data Each Red Flag Needs

Most monitoring gaps are data gaps. A rule cannot detect shared devices if device data never reaches the compliance service, and it cannot score indirect mixer exposure without an analytics provider. Five data sources cover nearly every red flag above:

| Data source | Red flags it supports | Common gap |
|---|---|---|
| Internal ledger and trade history | Size and frequency, rapid in and out, conversions at a loss, dormant accounts | Compliance reads a nightly copy, so rules run after funds have left |
| Blockchain analytics (exposure, attribution, risk categories) | Mixers, darknet, ransomware, scams, peel chains, counterparty exchanges, sanctions exposure | Only direct exposure is checked, or only deposits are screened |
| KYC and customer profile | Profile mismatch, expected activity, source of wealth, vulnerable customers | Expected activity is collected at onboarding but never used by a rule |
| Device, IP and login data | Linked accounts, Tor and VPN use, location mismatch, account takeover | Security and compliance keep separate logs that are never joined |
| Travel Rule messages | Missing or inconsistent originator data, counterparty identity | Messages are stored but not fed back into monitoring |

The ledger is the anchor: every other source has to join to it by customer, account and transaction. That is an architecture decision made early in [crypto exchange development](/services/crypto-exchange-development), and it is much harder to retrofit. Blockchain analytics usually comes from a provider such as Chainalysis, TRM Labs or Elliptic; these are examples, not endorsements, and no provider's risk score replaces your own rule logic and review.

## From Alert to SAR: What Happens After a Red Flag Fires

A red flag rule produces an alert. What turns an alert into a defensible decision is the process after it:

1. **Alert:** the rule fires with its evidence attached: the transactions, the exposure report, the linked accounts and the rule version.
2. **Triage:** an analyst closes clear false positives with a written reason, or escalates. Many alerts can be explained by facts the rule did not have.
3. **Investigation:** the case pulls together transaction history, on-chain tracing, KYC records, device links and any earlier cases. Other red flags found during the review are added.
4. **Decision:** the compliance officer decides whether the facts meet the reporting standard. For MSBs, the SAR is due **no later than 30 calendar days after initial detection** of facts that may require a filing, and the MSB rule contains no extension for cases where no suspect has been identified ([31 CFR 1022.320](https://www.law.cornell.edu/cfr/text/31/1022.320)). The case tool should record that detection date, because it starts the clock.
5. **Filing and records:** your team files through FinCEN's BSA E-Filing system and keeps a copy of the SAR and its supporting documents for five years from filing.
6. **Follow-up:** continuing activity is reviewed on the cadence your program sets. FinCEN's October 2025 SAR FAQs describe 90-day continuing-activity reviews as a suggestion rather than a requirement, and say a decision not to file is not required by law to be documented ([FinCEN](https://www.fincen.gov/system/files/2025-10/SAR-FAQs-October-2025.pdf)). Many programs record no-file decisions anyway, because the reasoning is what an examiner asks about.

Three things sit alongside this process:

- **Urgent cases:** where a violation needs immediate attention, such as an ongoing scheme, the MSB rule requires a phone call to law enforcement in addition to the SAR.
- **Confidentiality:** an MSB may not disclose a SAR or any information that would reveal one exists. Case tools must limit who can see SAR status, and customer-facing staff must not reveal it.
- **Sanctions are a separate duty:** if a red flag turns out to be a sanctions match, OFAC rules apply whether or not a SAR is filed. OFAC says blocked virtual currency must be reported within 10 business days and annually after that while it stays blocked, and that obligations are the same for digital and fiat currency ([OFAC FAQs](https://ofac.treasury.gov/faqs/topic/1626)).

Our service page describes how we build [SAR case management](/services/crypto-exchange-aml-compliance#sar-case-management-from-alert-to-filing) around this flow. We build and maintain the tools; your compliance officer makes every filing decision.

## Tuning Red Flag Rules Without Hiding Risk

A rule that fires on every customer gets ignored. A rule tuned until it never fires is worse, because it looks like control on paper. Tuning should be measured, documented and reversible:

- **Measure per rule, not per system.** Track alerts, escalations to cases and cases that led to a SAR for each rule. A rule that has produced no escalations in a long period needs a look in both directions: it may be redundant, or its settings may be too loose to catch anything.
- **Back-test before and after every change.** Run the old and new settings against the same history, including confirmed cases. If a change would have missed a case you filed on, it needs a written reason.
- **Segment instead of raising thresholds for everyone.** Active traders, businesses and new retail customers behave differently. Separate settings per segment usually cut noise without blinding the rule.
- **Use exclusions with an owner and an expiry.** A suppression for a known pattern ("customer's own verified wallet") is fine; a permanent, unexplained one is a gap.
- **Look for false negatives.** Sample closed cases, law enforcement requests and external tips, and ask which rule should have caught them. This is where new rules come from.
- **Keep a change log.** Every setting change records who approved it, when, why and what the back-test showed. Examiners ask for this, and it protects the analysts who tune the rules.

If your existing monitoring already has a backlog nobody can clear, start with the data checks in the previous section before touching thresholds. Our [AML compliance service](/services/crypto-exchange-aml-compliance#faq) covers how we review and fix inherited setups.

## Red Flags That Changed After 2020

FATF's 2020 list is still the backbone, but the threats and the rules around them have moved. Check these against your library:

| Date | Change | What it means for your red flags |
|---|---|---|
| 8 September 2023 | FinCEN alert on "pig butchering" investment scams, with behavioral, financial and technical red flags; FinCEN asked filers to use the key term "FIN-2023-PIGBUTCHERING" ([FinCEN](https://www.fincen.gov/news/news-releases/fincen-issues-alert-prevalent-virtual-currency-investment-scam-commonly-known)) | Add outbound rules for customers who may be victims: large, unusual transfers to new addresses or scam-attributed wallets |
| 21 March 2025 | Treasury removed Tornado Cash from the SDN list ([Treasury](https://home.treasury.gov/news/press-releases/sb0057)) | Mixer exposure stays a risk-based monitoring flag; it is no longer an automatic sanctions match for that service. Screening must handle list removals as well as additions |
| 18 June 2025 | FATF revised Recommendation 16, the standard behind the Travel Rule, with implementation expected by the end of 2030 ([FATF](https://www.fatf-gafi.org/en/publications/Fatfrecommendations/update-Recommendation-16-payment-transparency-june-2025.html)) | Plan for more originator and beneficiary data, and for flags based on its quality |
| 18 July 2025 | The GENIUS Act became law ([Public Law 119-27](https://www.govinfo.gov/app/details/PLAW-119publ27)); stablecoin issuers become BSA financial institutions | Stablecoin flows deserve their own rules, including issuer freezes and the issuer's status. See our [GENIUS Act explainer](/news/us-stablecoin-legislation) |
| 6 October 2026 | FinCEN withdrew its 2020 unhosted-wallet reporting proposal and its 2023 proposal to treat crypto mixing as a primary money laundering concern ([unhosted wallets](https://www.federalregister.gov/documents/2026/10/06/2026-20430/requirements-for-certain-transactions-involving-convertible-virtual-currency-or-digital-assets); [mixing](https://www.federalregister.gov/documents/2026/10/06/2026-20429/proposal-of-special-measure-regarding-convertible-virtual-currency-mixing-as-a-class-of-transactions)) | No new federal reports for self-hosted wallets or mixing; both remain red flags your program weighs by risk |
| 10 December 2026 | FinCEN's order prohibiting certain transmittals of funds involving the MEXC Global exchange took effect ([Federal Register](https://www.federalregister.gov/documents/2026/11/10/2026-22962/imposition-of-special-measure-prohibiting-the-transmittal-of-funds-involving-mexc-global)) | Counterparty exchange screening is a hard control, not only a risk score |

We re-check this table when we update the guide. Rules in this area change faster than most red flag libraries are reviewed.

## Common Mistakes With Crypto Red Flags

- **Copying bank rules to crypto.** Fiat scenarios miss mixers, bridges, peel chains and counterparty exchanges. Crypto monitoring needs on-chain data, not just amounts and dates.
- **Checking direct exposure only.** Funds one or two hops from a darknet market or sanctioned address are a classic layering pattern. Decide how far back you look, and write down why.
- **Screening deposits but not withdrawals.** Outbound transfers are where scam victims, mules and sanctions breaches show up.
- **Treating a vendor risk score as the rule.** A score is one input. Your rule decides what score, exposure share and customer segment lead to an alert, and the reasoning has to be yours.
- **Alerts with no owner or clock.** If nobody owns a queue, the 30-day SAR deadline passes without anyone deciding.
- **Undocumented settings.** A threshold nobody can explain looks the same to an examiner as no threshold at all.
- **Ignoring the victim side.** Some red flags point to a customer being defrauded. Treating every one as laundering misses the chance to stop a loss.

## Frequently Asked Questions

### What are the red flags of money laundering in cryptocurrency?

Common red flags include structuring deposits under limits, depositing and withdrawing with little trading, funds linked to mixers, darknet markets, ransomware or scams, privacy coin conversions, several accounts sharing devices or addresses, inconsistent KYC details, and transfers to exchanges in high-risk jurisdictions. FATF groups them into six categories; FinCEN lists 30 in its 2019 advisory.

### Is one red flag enough to file a SAR?

Not by itself. A red flag is a reason to review. A US money services business files when it knows, suspects or has reason to suspect that a transaction of $2,000 or more meets one of the tests in 31 CFR 1022.320. That decision belongs to your compliance officer, based on all the facts of the case.

### What is the SAR threshold for a crypto exchange?

For money services businesses, which include most US crypto exchanges, the threshold is $2,000, alone or in aggregate. The SAR is due within 30 calendar days of initial detection, and the SAR and supporting records are kept for five years. Your program can set lower internal review levels.

### How do crypto exchanges detect money laundering?

They combine monitoring rules on their own ledger data with blockchain analytics that trace where funds came from and went. KYC data sets each customer's expected behavior, device data links related accounts, and Travel Rule messages identify counterparties. Alerts go to analysts, and compliance decides whether to file.

### What is the difference between wallet screening and transaction monitoring?

Wallet screening checks a specific address, before a deposit is credited or a withdrawal is signed, against sanctions lists and risk categories. Transaction monitoring looks at patterns over time, such as structuring, rapid in and out or fan-out to many exchanges. An exchange needs both, run on the same event stream.

### What is chain-hopping in crypto?

Chain-hopping is moving value across several blockchains, through bridges or swaps, in quick succession to make tracing harder. Detecting it needs analytics that follow funds across chains and attribute bridges. A deposit with a recent multi-chain history and no clear purpose is a red flag to review.

### What is a peel chain?

A peel chain moves a large balance through a long series of wallets, sending a small amount to a new address at each step while the remainder moves on. It is used to break up funds gradually. Blockchain analytics can flag the pattern; your rule decides how long a chain must be to raise an alert.

### Can you search the OFAC list for a crypto address?

Yes. OFAC lists digital currency addresses on some SDN entries, in a field that begins "Digital Currency Address" followed by the asset symbol. OFAC also says those listings are not likely to be exhaustive, so exchanges combine list screening with analytics that attribute other addresses to sanctioned parties.

### How do you reduce false positives in crypto transaction monitoring?

Measure alerts and escalations per rule, segment customers so active traders and new retail users get different settings, add documented exclusions with an owner and an expiry, and back-test every change against confirmed cases. Fix missing data first: many false positives come from rules that lack context the case review later finds.

## Sources

Collected and checked 11 December 2026.

- FATF, [Virtual Assets Red Flag Indicators of Money Laundering and Terrorist Financing](https://www.fatf-gafi.org/en/publications/Methodsandtrends/Virtual-assets-red-flag-indicators.html), September 2020.
- FATF, [Targeted update on virtual assets and VASPs](https://www.fatf-gafi.org/en/publications/Fatfrecommendations/targeted-updated-virtualassets-vasps-2026.html), July 2026.
- FATF, [Revision of Recommendation 16](https://www.fatf-gafi.org/en/publications/Fatfrecommendations/update-Recommendation-16-payment-transparency-june-2025.html), June 2025.
- FinCEN, [guidance and advisory on convertible virtual currency](https://www.fincen.gov/news/news-releases/new-fincen-guidance-affirms-its-longstanding-regulatory-framework-virtual), May 2019 (advisory FIN-2019-A003).
- FinCEN, [alert on "pig butchering" virtual currency investment scams](https://www.fincen.gov/news/news-releases/fincen-issues-alert-prevalent-virtual-currency-investment-scam-commonly-known), September 2023.
- FinCEN, [SAR FAQs](https://www.fincen.gov/system/files/2025-10/SAR-FAQs-October-2025.pdf), October 2025.
- [31 CFR 1022.320](https://www.law.cornell.edu/cfr/text/31/1022.320), suspicious activity reports by money services businesses.
- OFAC, [virtual currency FAQs](https://ofac.treasury.gov/faqs/topic/1626).
- US Treasury, [Tornado Cash delisting](https://home.treasury.gov/news/press-releases/sb0057), March 2025.
- Federal Register notices on the [unhosted wallet](https://www.federalregister.gov/documents/2026/10/06/2026-20430/requirements-for-certain-transactions-involving-convertible-virtual-currency-or-digital-assets) and [mixing](https://www.federalregister.gov/documents/2026/10/06/2026-20429/proposal-of-special-measure-regarding-convertible-virtual-currency-mixing-as-a-class-of-transactions) withdrawals (October 2026) and the [MEXC Global special measure](https://www.federalregister.gov/documents/2026/11/10/2026-22962/imposition-of-special-measure-prohibiting-the-transmittal-of-funds-involving-mexc-global) (November 2026).

## Related Guides and Services

- [Crypto exchange AML compliance](/services/crypto-exchange-aml-compliance): monitoring, screening, Travel Rule and SAR case systems we build for exchanges
- [Crypto exchange KYC/AML integration](/services/crypto-exchange-kyc-aml): onboarding, identity checks and the customer data red flag rules depend on
- [Crypto exchange regulatory strategy](/services/crypto-exchange-regulatory-strategy): FinCEN registration and state licensing planning
- [Crypto exchange development](/services/crypto-exchange-development): the exchange architecture that compliance data comes from
- [Cross-chain bridge architecture](/process/cross-chain-bridge-architecture): how bridges work, and why chain-hopping is hard to trace
- [Blockchain regulatory glossary](/glossary/regulatory-glossary): MSB, SAR, VASP, OFAC and other terms
- [US blockchain regulations](/listicles/us-blockchain-regulations-complete): the wider US rulebook
- [How to start a crypto exchange](/howto/how-to-start-crypto-exchange): where compliance fits in the launch sequence

## Build Red Flag Detection Into Your Exchange

Tell us which assets, products and states you serve, which analytics and Travel Rule providers you use, and where your alert queue hurts today. A solution architect will show you where each red flag rule should sit in your architecture and what data it needs. Your compliance officer keeps every rule decision and every filing.

**[Book a Free Strategy Call](/contact)** · [See our AML compliance systems](/services/crypto-exchange-aml-compliance)

*This guide is general information, current to 11 December 2026. It is not legal advice. Clickmasters Blockchain Technologies is an engineering firm, not a law firm or compliance provider, building blockchain systems since 2022.*
