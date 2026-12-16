# Crypto Travel Rule Implementation: How Exchanges Share Originator and Beneficiary Data Before On-Chain Transfers

Verifying who your customer is answers one question. When that customer withdraws crypto to an account at another exchange, a second question follows: what information about the sender and the recipient has to travel with that transfer, to whom, and how? That second question is the Travel Rule, and it is an engineering problem as much as a compliance one.

This guide explains how a centralized exchange implements Travel Rule information exchange inside real deposit and withdrawal flows: deciding which rules apply, identifying the counterparty, collecting and sending the data, handling failures, and linking the compliance record to the on-chain transaction. It is written for exchange engineers, product managers and compliance technology teams. Regulatory statements are current as of 16 December 2026 and are linked to their sources. This is technical guidance, not legal advice: which rules apply to your business, and how, is a question for your counsel and compliance officer.

## What Is the Crypto Travel Rule?

"Travel Rule" is shorthand for a family of requirements, not one law. It is worth separating the layers before designing anything.

### The FATF standard

The Financial Action Task Force (FATF) sets international standards; it does not make law in any country. Its Recommendation 16 covers wire transfers, and its Interpretive Note to Recommendation 15 applies those requirements to virtual asset transfers. Under that standard, virtual asset service providers (VASPs) are expected to obtain, hold and transmit required originator and beneficiary information immediately and securely, and make it available to authorities on request. FATF has explained "immediately" as before, at the same time as, or concurrently with the transfer.

FATF lets countries adopt a de minimis threshold of USD/EUR 1,000. Below it, the standard still expects the names of the originator and beneficiary and either their wallet addresses or a unique transaction reference, without verification unless there is a suspicion of money laundering or terrorist financing.

FATF revised Recommendation 16 in June 2025, with countries expected to implement the changes by the end of 2030. FATF has said further guidance will explain how the revised framework applies to virtual assets. Treat your data model as something that will change.

### How countries implement it

Domestic law is what binds an exchange, and it differs:

| Framework | Status | Threshold | Notes |
|---|---|---|---|
| FATF Recommendations 15 and 16 | International standard | Optional de minimis of USD/EUR 1,000 | Countries choose how to implement |
| United States: 31 CFR 1010.410(f), the "Travel Rule" | Regulation | Transmittals of funds of $3,000 or more | FinCEN guidance (FIN-2019-G001) explains that convertible virtual currency transmittals can fall under it |
| European Union: Regulation (EU) 2023/1113 | Directly applicable regulation, from 30 December 2024 | No minimum for transfers between crypto-asset service providers (CASPs) | EBA Travel Rule Guidelines (EBA/GL/2024/11) set out how to apply it |
| Industry protocols (IVMS101, TRISA, TRP and commercial networks) | Technical standards | n/a | Ways to meet the rules; not themselves laws |

Two US developments matter for anyone reading older guides. On 9 November 2026, FinCEN and the Federal Reserve Board withdrew their 2020 proposal to cut the threshold to $250 for cross-border transfers and to spell out that the rules cover convertible virtual currency. The $3,000 threshold continues to apply. On 6 October 2026, FinCEN also withdrew its 2020 proposal on reporting and recordkeeping for transactions with unhosted wallets.

Adoption is uneven. FATF's July 2026 update found that 91 of 109 responding jurisdictions (83%) had passed Travel Rule legislation, and that 55 of those 91 had not yet taken any supervisory or enforcement action on it. Your counterparties will include exchanges in places where the rule is not yet in force, which is often called the "sunrise" problem. Which jurisdictions you are licensed in, and so which rules bind you, is a [regulatory strategy](/service/crypto-exchange-regulatory-strategy) decision made before any of this is built.

## How the Travel Rule Fits Into a Crypto Exchange Compliance Architecture

The Travel Rule sits between systems an exchange already has. It uses their outputs but does not replace any of them.

| System | What it provides to Travel Rule handling | What the Travel Rule does not replace |
|---|---|---|
| Onboarding, KYC and KYB | Verified originator data: names, addresses, identifiers | Customer due diligence itself |
| Customer risk rating | Risk tier that can change review thresholds | Ongoing risk assessment |
| Wallet and address screening | Whether a destination belongs to a known service or carries risk | Blockchain analytics and exposure checks |
| Sanctions screening | Checks on beneficiary names, counterparties and addresses | The sanctions program |
| Deposit and withdrawal processing | The transfer to hold, release or return | Ledger and custody controls |
| Transaction monitoring | Travel Rule data as an input, such as inconsistent counterparty data | Monitoring rules and alert review |
| Case management | A queue for held transfers and data gaps | Investigations and reporting decisions |
| Recordkeeping | The record of what was sent, received and decided | The wider retention program |

If your onboarding data is incomplete, the Travel Rule exposes it on every outbound transfer. Our [crypto exchange KYC and onboarding pipeline](/service/crypto-exchange-kyc-aml) page covers how that customer data is collected and verified in the first place.

## The Travel Rule Transfer Lifecycle

The sequence below is a representative implementation for an outbound withdrawal at a centralized exchange. Your sequence will depend on your jurisdictions, your policies and the type of transfer.

1. **The customer initiates a withdrawal.** The request includes the destination address, the asset, the network and the amount.
2. **The exchange classifies the destination.** Is it another VASP, a self-hosted wallet, or unknown? Blockchain analytics, the customer's own declaration, and directories or discovery features of messaging networks all feed this decision.
3. **The policy engine decides what applies.** It considers the originating and receiving jurisdictions, the amount converted at the time of the transfer, the counterparty type and the customer's risk rating.
4. **Counterparty identification.** Where the destination is another VASP, identify which one, and check its status and your due diligence on it.
5. **Data collection.** Pull the originator data from your customer records. Collect the beneficiary data from the customer, such as the beneficiary's name and, where required, other fields.
6. **Validation and screening.** Check the data is complete and well formed, and screen the beneficiary name, the counterparty and the address.
7. **Secure transmission.** Send the data to the counterparty through the selected messaging channel and track its status.
8. **Decision.** Approve, hold, reject or escalate according to policy. A policy may wait for the counterparty's acknowledgement, or proceed in defined cases.
9. **On-chain submission.** Sign and broadcast only when the transfer is authorised. In the EU, the EBA expects the information to be sent no later than the moment the blockchain transaction is initiated.
10. **Reconciliation.** Link the compliance record to the on-chain transaction hash once it exists, and confirm that every broadcast transfer has a matching record.
11. **Retention and retrieval.** Keep the record, the messages and the decision so that authorised staff, auditors and regulators can retrieve them.

Inbound deposits mirror this. The beneficiary exchange receives the message, matches it to an incoming transaction, checks it for missing or inconsistent information, and decides whether to credit, hold or return the funds.

The Travel Rule message and the blockchain transaction are separate. US guidance says the parties do not need to use the same system for the value and for the required information. The EBA guidelines allow information to travel either with the on-chain transfer or through separate channels such as APIs. In practice exchanges exchange it off-chain, and personal data should never be written to a public blockchain. Your internal record joins the two together.

The record below is illustrative only. It is not any provider's schema.

```text
// Illustrative internal record, not a provider or protocol schema
transfer_id            internal UUID for the withdrawal
customer_id            link to the verified customer record (not copied PII)
direction              outbound | inbound
asset, network, amount
destination_address
destination_type       vasp | self_hosted | unknown
counterparty_vasp_id   your directory or due-diligence record, if any
policy_decision        approve | hold | reject | escalate, with rule version and reason
message_id             ID of the Travel Rule message on the chosen network
message_status         created | sent | acknowledged | accepted | rejected | failed
tx_hash                set after broadcast; null until then
reconciled_at          when tx_hash and message_id were matched
```

A transaction hash shows that value moved. It does not prove that the right information was collected, sent or received. That evidence lives in the record and the message log.

## What Information Must Be Exchanged?

The exact fields depend on the rule that applies. Build a data model that can hold the widest set you need, and let policy decide what is sent in each case.

| Requirement | Originator information | Beneficiary information |
|---|---|---|
| US, 31 CFR 1010.410(f) (transmittor's institution, $3,000 or more) | Name; account number if ordered from an account; address; amount; execution date; the recipient's financial institution | As many of the following as are received: name and address, account number, other specific identifier |
| EU, Regulation (EU) 2023/1113, Article 14 | Name; distributed ledger address; crypto-asset account number where used; address including country, official personal document number, customer identification number, or date and place of birth; LEI or equivalent where it exists | Name; distributed ledger address; crypto-asset account number where used; LEI or equivalent where it exists |
| FATF standard, below an adopted de minimis | Name; wallet address or unique transaction reference | Name; wallet address or unique transaction reference |

Some practical points follow from the sources:

- **Accuracy is the sender's job.** The originator's data comes from your verified customer records, not from a form the customer fills in at withdrawal time. The beneficiary's data usually comes from your customer and cannot be verified by you in the same way.
- **Do not replace names with codes.** FinCEN guidance states that replacing the identity of a sender or recipient with a pseudonym or code the receiving institution cannot decode does not meet the US rule.
- **Format matters.** The EBA guidelines specify how names and addresses should be given, for example full names as they appear on the identity document, and addresses in a set order starting with the country.
- **Keep it retrievable.** US Bank Secrecy Act records must be kept for five years (31 CFR 1010.430). Store the data so that authorised staff can find it by transfer, customer or counterparty.
- **Limit who can see it.** Travel Rule data is personal data. Restrict access by role, encrypt it at rest and in transit, and log every access.

## How to Identify and Verify the Counterparty VASP

An address is not an identity. A blockchain address can belong to an exchange, to a customer of that exchange, to a self-hosted wallet, or to a service nobody has labelled. Analytics can suggest who controls an address; they cannot prove it on their own.

A counterparty identification step usually combines:

- **Attribution data** from blockchain analytics or other providers that cluster and label addresses.
- **Network discovery,** where your messaging network can confirm that a counterparty controls an address or will accept a message for it.
- **The customer's declaration** of where they are sending funds. The EBA guidelines say that where technical means cannot tell whether the other side is a CASP or a self-hosted address, the exchange should ask its customer.
- **Your own due diligence record** on the counterparty: its legal entity, jurisdiction, licence or registration where relevant, and your assessment of its controls.

Each source can be wrong or missing. The policy engine needs explicit rules for low-confidence results: for example, route the transfer to review, ask the customer, or treat the counterparty as unknown until identified.

Counterparty due diligence is a separate, slower process from real-time identification. Decide whether an exchange is an acceptable counterparty in advance, record the decision, and review it when something changes, such as a sanctions action, a licence change or a pattern of failed messages.

## Travel Rule Messaging Protocols and API Integration

### Data model and transport are different things

IVMS101 is a data model: a common way to describe originator and beneficiary information. It is maintained by the interVASP Standards Working Group, which GBBC Digital Finance, OpenVASP and VASPnet have run since April 2023; its latest update was released on 4 June 2024. It does not move data by itself.

Transport is handled by messaging protocols and networks. Examples include:

- **TRISA,** an open-source, peer-to-peer protocol defined as a gRPC API with Protocol Buffers messages and defined by the TRISA Working Group.
- **TRP (Travel Rule Protocol),** an open protocol standard published by the OpenVASP Association.
- **Commercial networks** operated by compliance vendors, often with their own directories.

No protocol is legally mandated in the US or the EU. Because counterparties use different networks, many exchanges connect to more than one, directly or through a provider that bridges them. The EBA asks CASPs to weigh a system's ability to reach their counterparties, how well it detects missing information, and its data integrity and security when choosing.

### What your integration has to handle

Whatever network you use, the adapter between it and your transfer system needs these properties:

- **Authentication and authorization.** Mutual authentication with counterparties or the network, and scoped credentials for your own services.
- **Encryption** in transit and at rest, with keys managed separately from application data.
- **Integrity.** Detect any alteration of a message, and keep the original message as received.
- **Idempotency.** Every outbound message carries a stable identifier derived from your transfer ID, so a retry cannot create a second message or a second transfer.
- **Retries with limits.** Retry temporary failures with back-off, and stop at a defined limit that sends the transfer to review.
- **Timeouts.** Decide what a timeout means for each transfer type: hold, review or proceed under a documented policy.
- **Duplicates and replays.** Recognise a message you have already processed, and reject one that is reused for a different transfer.
- **Version compatibility.** Record the protocol and data-model version of each message, and test against the versions your counterparties use.
- **Status tracking.** A clear state per message (sent, acknowledged, accepted, rejected, failed) that the policy engine can read.
- **Audit logs** that cannot be edited by the people whose actions they record.

Do not build to a provider's API from a summary. Use the provider's current documentation and test environment, and keep the adapter thin, so that adding or changing a network does not change your policy logic.

## How to Handle Unhosted Wallet Transfers

Three cases need different handling:

- **VASP to VASP.** Both sides are regulated service providers. Information is exchanged between them.
- **VASP to or from an unhosted wallet.** There is no counterparty institution to send data to. Your obligations, if any, depend on your jurisdiction.
- **Unhosted wallet to unhosted wallet.** No VASP is involved. The EU Regulation does not apply to person-to-person transfers without a provider.

Treatment differs by jurisdiction:

- **European Union.** For transfers to or from a self-hosted address, the CASP collects the originator or beneficiary information from its own customer and makes sure each transfer can be individually identified, for example by its transaction hash. For amounts above EUR 1,000, valued at the time of the transfer, the CASP must assess whether the address is owned or controlled by its customer. The EBA lists methods including a signed message from the address, a small test transfer, and attended or unattended verification. A verified address can be allow-listed, with controls to detect a change in risk or ownership.
- **United States.** With the 2020 proposal withdrawn in October 2026, there is no specific federal reporting rule for unhosted-wallet transactions. Unhosted-wallet exposure remains a risk factor for monitoring and for your own policy.
- **Elsewhere,** rules vary. Some jurisdictions apply requirements similar to the EU's; others have none yet.

A control design for unhosted wallets usually includes:

- collecting information from the customer about the destination and its owner;
- risk-assessing the address and the pattern of transfers;
- screening the address;
- applying ownership verification where the law or your policy requires it;
- recording what was checked and why the decision was made;
- escalating when ownership or control is unclear, for example when the customer cannot prove control of an address they say is theirs.

An unhosted wallet is not a VASP and should not be treated as one. Equally, an address your analytics cannot label is not automatically unhosted.

## What Happens When Travel Rule Information Is Missing or Inconsistent?

Failures are normal, especially with counterparties in jurisdictions where the rule is new. The system should route each case to a defined outcome. The right outcome depends on applicable law and your approved policy, not on a single global rule.

| Case | What the system should do |
|---|---|
| Missing or incomplete originator data on an inbound transfer | Flag it, hold the funds where policy requires, request the data from the sending provider, and record the request and response |
| Missing beneficiary data on an outbound transfer | Do not send; ask the customer to complete it |
| Data that is invalid, meaningless or in the wrong format | Treat it as missing; the EBA guidelines list "meaningless information" and inadmissible characters among the things to detect |
| Counterparty VASP cannot be identified | Route to review; ask the customer; apply your policy for unknown counterparties |
| Counterparty not reachable on any network you use | Apply your fallback policy, which might be to hold, use an alternative channel, return the funds, or proceed with enhanced review |
| Sanctions or watch-list match | Stop the transfer and escalate to compliance immediately; do not retry automatically |
| Data conflicts with your customer records | Hold and investigate; this may also be a monitoring signal |
| Message delivery fails | Retry within limits, then route to review with the failure history attached |
| Transaction broadcast without a matching compliance record | Raise a high-priority alert; this is a control failure to investigate |

In the EU, a beneficiary CASP that finds missing information decides, on a risk basis, whether to reject, return, suspend or execute the transfer. The EBA guidelines set deadlines for information requests: up to three working days for transfers within the EU, five for transfers from outside the EU, and up to seven in longer chains. They also expect CASPs to define criteria for counterparties that repeatedly fail and to consider restricting those relationships.

Do not automatically reject every incomplete transfer everywhere. Do not silently accept every one either. Encode your approved policy, and make every exception visible.

## Travel Rule System Architecture: Components Developers Need to Build

| Component | Responsibility | Boundary |
|---|---|---|
| Transfer orchestration | Owns the transfer's state from request to settlement; calls other services in order | Does not decide compliance outcomes itself |
| Compliance policy engine | Applies versioned rules: jurisdiction, threshold, counterparty type, risk | Returns decisions with reasons; does not send messages |
| Customer identity service | Supplies verified originator data | Source of truth for customer data; Travel Rule code reads, never edits |
| Counterparty directory or discovery | Identifies the receiving VASP and its endpoints; stores due-diligence status | Attribution results carry a confidence level, not certainty |
| Messaging adapter | Converts to and from IVMS101 or network formats; sends, receives and tracks messages | No policy logic; one adapter per network |
| Data validation | Checks completeness, format and plausibility | Rejects bad data before it is sent |
| Sanctions screening | Screens names, entities and counterparties | Matches go to people for review, not automatic clearing |
| Transaction and address screening | Assesses address and exposure risk | Separate from identity of the counterparty |
| Case management | Queues holds, gaps and matches for review, with deadlines | Records decisions and who made them |
| Audit log | Immutable record of messages, decisions and data access | Write-once; separate access controls |
| Secure storage | Encrypted personal data with role-based access | Support staff see status, not identity data, unless authorised |
| Monitoring and alerting | Message failure rates, queue age, unreconciled transfers, counterparty failure rates | Feeds operations and compliance dashboards |

Keep the policy engine and the messaging adapter separate. Rules change faster than networks, and networks change independently of rules.

## Testing a Crypto Exchange Travel Rule Integration

Test against your provider's test environment and with recorded fixtures. Never test with real customer data.

| Scenario | Expected safe behaviour |
|---|---|
| Valid VASP-to-VASP transfer above your threshold | Message sent and acknowledged; transfer released; record reconciled to the transaction hash |
| Missing required originator field | Message not sent; transfer held; data gap logged |
| Beneficiary name does not match what the receiving VASP holds | The receiving side's response is recorded; transfer routed per policy |
| Counterparty unavailable | Retries within limits, then review; no broadcast unless policy allows |
| Message delivery timeout | Defined timeout outcome applied; no duplicate message on retry |
| Same message delivered twice | Second copy recognised and ignored; one transfer only |
| Message replayed for a different transfer | Rejected and alerted |
| Invalid authentication from a counterparty | Rejected; no data returned; logged |
| Support user opens a Travel Rule record | Access denied or masked unless the role allows it; access logged |
| Message altered in transit | Integrity check fails; message rejected |
| Temporary failure followed by success | One message, one transfer, full history recorded |
| Broadcast transaction with no matching record | Reconciliation job raises an alert |
| Sanctions match on the beneficiary name | Transfer stopped; case opened; no automatic retry |
| Withdrawal to an unhosted wallet above an applicable threshold | Customer data and any required ownership check collected and stored before release |
| Rule change, such as a new threshold for one jurisdiction | Only the policy configuration changes; earlier decisions keep their original rule version |

Include these tests in the release pipeline, and re-run them when a provider changes its API version or you add a network.

## Implementation Mistakes to Avoid

- **Treating KYC as the whole solution.** Verified customers are a precondition. The Travel Rule is about the transfer and the counterparty.
- **Treating the transaction hash as proof of compliance.** It proves a transfer happened, not that information was exchanged.
- **Putting personal data on a public blockchain.** It cannot be deleted and is visible to everyone.
- **Applying one threshold everywhere.** The US uses $3,000, the EU has no minimum for CASP transfers, and other jurisdictions differ.
- **Trusting an unverified directory entry.** Attribution data can be wrong; record its source and confidence.
- **Ignoring delivery failures.** A message that was never acknowledged is not a completed exchange.
- **Not handling duplicates.** Retries without idempotency create duplicate messages and confusing records.
- **Not keeping evidence of decisions.** Record which rule version produced each decision and who approved each exception.
- **Over-broad access.** Support teams usually need the status of a transfer, not the beneficiary's identity data.
- **Letting automation make final calls on matches.** Screening results need review by trained staff where your policy says so.

## Pre-Launch Implementation Checklist

- Jurisdictions, thresholds and counterparty rules confirmed with counsel and written into versioned policy
- Destination classification uses analytics, network discovery and customer declaration, with confidence levels
- Counterparty due-diligence records exist for the exchanges you send to most
- Data model holds the widest field set you need, mapped to IVMS101
- Originator data comes from verified customer records only
- Messaging adapter supports idempotency, retries, timeouts, duplicates and version tracking
- Fallback policy defined for unreachable counterparties and incomplete inbound data
- Unhosted-wallet flow, including ownership checks where required
- Sanctions matches route to people, not automatic clearing
- Every broadcast transaction reconciles to a compliance record, with alerts for gaps
- Records retained for the required period and retrievable by transfer, customer and counterparty
- Role-based access, encryption and access logs for Travel Rule data
- Test scenarios above pass in the provider's test environment
- Monitoring for message failure rates, queue age and repeatedly failing counterparties

## FAQ

### What is the Travel Rule in cryptocurrency?

It is the requirement for a service provider sending a crypto transfer to pass identifying information about the sender and recipient to the receiving provider. It comes from FATF Recommendation 16 as applied to virtual assets, and is implemented through national law, such as 31 CFR 1010.410(f) in the US and Regulation (EU) 2023/1113 in the EU.

### What information must crypto exchanges collect and transmit?

It depends on the rule. The US rule includes the sender's name, address and account, the amount and date, and the recipient details received. The EU rule includes names, distributed ledger addresses, account numbers where used, the originator's address or an alternative identifier, and LEIs where they exist.

### Does the Travel Rule apply to unhosted wallets?

Not in the same way as VASP-to-VASP transfers, because there is no receiving institution. In the EU, the exchange collects the information from its customer and, above EUR 1,000, assesses whether the customer owns or controls the address. In the US, a 2020 proposal for unhosted-wallet reporting was withdrawn in October 2026.

### How do crypto exchanges identify another VASP?

By combining blockchain analytics attribution, discovery features of Travel Rule networks, the customer's declaration of the destination, and their own due-diligence records. An address alone does not reliably identify its service provider.

### Is Travel Rule information stored on the blockchain?

Usually not. Exchanges normally send it through separate, secure channels and link it to the transaction internally. Personal data should not be written to a public blockchain.

### What happens when a counterparty VASP does not support a messaging protocol?

The exchange applies its fallback policy. That might mean using another network or an alternative secure channel, holding or returning the transfer, or proceeding with enhanced review where the law allows. The policy should be decided in advance, not case by case.

### Are all Travel Rule messaging protocols interchangeable?

No. Many share the IVMS101 data model, but they differ in transport, directories, authentication and reach. Exchanges often connect to several, directly or through a provider.

### How does the Travel Rule differ from KYC and AML monitoring?

KYC verifies who your customer is. AML monitoring looks for suspicious patterns across activity. The Travel Rule moves specific information between providers with each qualifying transfer. Each relies on the others but none replaces them.

## Building Travel Rule Handling Into Your Exchange

Travel Rule handling works when it is part of the transfer flow, not bolted on after it: the policy engine decides before anything is signed, the messaging layer is reliable and auditable, and every on-chain transaction reconciles to a compliance record. That depends on clean customer data from onboarding and on the monitoring and screening systems around it.

If you are building or fixing this for an exchange, start with the [KYC and identity verification layer for crypto exchanges](/service/crypto-exchange-kyc-aml), since every outbound message depends on the customer data it produces. Our [crypto exchange AML compliance](/service/crypto-exchange-aml-compliance) work covers the transaction monitoring, screening and Travel Rule messaging systems that sit on top of it, and our [crypto exchange development](/service/crypto-exchange-development) team builds the withdrawal and custody flows they plug into. For the red flags those systems should surface, see [crypto AML red flags](/blogs/crypto-aml-red-flags).

We build the software. Your compliance officer and counsel own the policy, and no software on its own makes an exchange compliant.

## Sources

- FATF, [Virtual assets topic page](https://www.fatf-gafi.org/en/topics/virtual-assets.html)
- FATF, [Updated Guidance for a Risk-Based Approach to Virtual Assets and VASPs](https://www.fatf-gafi.org/content/dam/fatf-gafi/guidance/Updated-Guidance-VA-VASP.pdf) (October 2021)
- FATF, [Best Practices on Travel Rule Supervision](https://www.fatf-gafi.org/content/dam/fatf-gafi/recommendations/Best-Practices-Travel-Rule-Supervision.pdf) (June 2025)
- FATF, [Update to Recommendation 16 on payment transparency](https://www.fatf-gafi.org/en/publications/Fatfrecommendations/update-Recommendation-16-payment-transparency-june-2025.html) (June 2025)
- FATF, [Seventh Targeted Update on Virtual Assets and VASPs](https://www.fatf-gafi.org/en/publications/Fatfrecommendations/targeted-updated-virtualassets-vasps-2026.html) (July 2026)
- US Code of Federal Regulations, [31 CFR 1010.410](https://www.ecfr.gov/current/title-31/subtitle-B/chapter-X/part-1010/subpart-D/section-1010.410) and [31 CFR 1010.430](https://www.ecfr.gov/current/title-31/subtitle-B/chapter-X/part-1010/subpart-D/section-1010.430)
- FinCEN, [FIN-2019-G001: Application of FinCEN's Regulations to Certain Business Models Involving Convertible Virtual Currencies](https://www.fincen.gov/resources/statutes-regulations/guidance/application-fincens-regulations-certain-business-models) (May 2019)
- Federal Register, [Withdrawal of the 2020 Recordkeeping and Travel Rule threshold proposal](https://www.federalregister.gov/documents/2026/11/09/2026-22809/threshold-for-the-requirement-to-collect-retain-and-transmit-information-on-funds-transfers-and) (9 November 2026)
- Federal Register, [Withdrawal of the 2020 unhosted wallet proposal](https://www.federalregister.gov/documents/2026/10/06/2026-20430/requirements-for-certain-transactions-involving-convertible-virtual-currency-or-digital-assets) (6 October 2026)
- EUR-Lex, [Regulation (EU) 2023/1113](https://eur-lex.europa.eu/eli/reg/2023/1113/oj/eng)
- European Banking Authority, [Travel Rule Guidelines, EBA/GL/2024/11](https://www.eba.europa.eu/activities/single-rulebook/regulatory-activities/anti-money-laundering-and-countering-financing-terrorism/guidelines-information-requirements-relation-transfers-funds-and-certain-crypto-assets-transfers)
- interVASP, [IVMS101 data model](https://www.intervasp.org/)
- TRISA, [developer documentation](https://trisa.dev/)
- OpenVASP, [Travel Rule Protocol](https://gitlab.com/OpenVASP/travel-rule-protocol)
