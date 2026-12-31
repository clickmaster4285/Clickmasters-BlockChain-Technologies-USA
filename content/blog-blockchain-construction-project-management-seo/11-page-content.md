<!--
PAGE METADATA (for implementation — not visible copy)
Page type: blog post (/blogs/blockchain-construction-project-management). Research in 00-research-report.md; facts in 06-fact-check-and-evidence.md; tested code in code/.
Primary keyword: blockchain in construction.
Secondary: blockchain in construction management, smart contracts in construction, blockchain construction project management, construction progress payments, retainage, construction change orders.
Not targeted (owned elsewhere): grant milestone verification (/blogs/blockchain-grant-milestone-verification); real estate tokenization, title and escrow (/industries/blockchain-development-real-estate); tender and bid records (/case-studies/case-study-blockchain-government-procurement).
Company claims: approved only. No claim of construction clients. The worked example is fictional. Not legal advice.
-->

# Blockchain in Construction Project Management: Milestones, Subcontractor Payments and Change Orders

Blockchain in construction is most useful at one narrow point: the moment when an owner, a contractor and a subcontractor must agree on what was finished and what is now owed. A shared ledger can hold the approved claim, the change orders behind it and the status of each payment. It cannot look at a wall and tell you whether it was built properly.

> - **Record three facts separately.** Work was approved, payment was authorized, and money arrived. They happen at different times and can fail separately.
> - **Claim work to date, not work this month.** Corrections, retainage and change orders then fit into one calculation.
> - **Pay the part nobody disputes.** One failed test should not hold up the whole claim.
> - **A change order counts only when both sides sign the same document.** Until then, the contract value should not move.
> - **A signed lie is still a lie.** Our test contract accepted false progress from an approved inspector.

This guide is for owners, developers, contractors, subcontractors and the software teams that support them. We wrote a progress and payment contract in Solidity 0.8.28 and the payment calculations in Node.js, then ran 24 tests. Results described as ours come from those tests. The code is for teaching and has not been audited. Facts are current to 30 December 2026, and nothing here is legal advice.

## Problems in Traditional Construction Project Management

Each company on a project keeps its own version of events. The differences show up when someone asks to be paid.

| Problem | Who feels it | Can a shared ledger help? |
|---|---|---|
| **Scattered documents and old drawings** | Site teams, project managers | Yes, by showing which version was approved |
| **Slow or unclear approvals** | Contractors, suppliers | Partly. It shows who is holding things up |
| **Different progress figures** | Owners, contractors | Partly. People must still measure the work |
| **Unrecorded changes to the work** | Everyone | Yes, if both sides must sign |
| **Late payment down the chain** | Subcontractors, suppliers | Partly. It shows the delay but cannot supply the cash |
| **Manual reconciliation** | Finance teams, developers | Yes, when records share the same reference numbers |
| **Poor planning or weak supervision** | Everyone | No. These need better management |
| **Unfair contract terms** | Usually subcontractors | No. These need negotiation or law |

### When a simpler tool is enough

If one company runs the project and everyone accepts its system, use ordinary project management software. For late payment, look at **project bank accounts** too. These protected accounts pay the main contractor and its supply chain at the same time, with no blockchain. Welsh government guidance says money typically arrives [within three to five working days](https://www.gov.wales/wppn-010-project-bank-accounts-html), and Scotland [updated its own guidance](https://www.gov.scot/publications/construction-projects-implementing-project-bank-accounts/) in December 2026.

A shared ledger is worth testing when several companies need one record and none wants another to control it.

## How Mature Is Blockchain in Construction?

| Status | Examples |
|---|---|
| **Established practice** | Schedules of values, retainage, written change orders, model and document standards |
| **Emerging** | Trials of smart contracts for progress payments |
| **Proposed** | Fully automatic payment from site sensors or drones |

The strongest trial we found processed payments to [seven subcontractors on two commercial projects](https://arxiv.org/abs/2010.15232), using drones and a ground robot to measure progress. In Australia, a 2023 central bank digital currency pilot included [milestone payments for a commercial renovation](https://dfcrc.com.au/2023/02/28/construction-supply-chain-payments/), with one builder and one customer. The money sat in digital escrow until an outside data feed confirmed each milestone. A 2026 [survey of 123 construction professionals and academics in Jordan](https://www.frontiersin.org/journals/blockchain/articles/10.3389/fbloc.2026.1832998/full) ranked progress payments and change orders as the first things to automate. The authors call their findings exploratory.

These are early results. We found no independent evidence for a general promise of lower costs or faster completion.

## Architecture of a Blockchain Construction Platform

| Part | Its job |
|---|---|
| **Participant identity** | Links each person to a company and a role |
| **Project registration** | Records the parties, contract and work packages |
| **Permissioned network** | Lets known companies share one ledger |
| **Smart contracts** | Apply agreed rules for claims, changes and payments |
| **Document service** | Stores files and checks their fingerprints |
| **API layer** | Connects project, accounting and bank systems |
| **Dashboard** | Shows approvals, disputes and overdue payments |
| **Audit reports** | Export the history for finance teams and advisers |

### What goes on-chain and what stays off-chain

| On the ledger | Off the ledger |
|---|---|
| Work package number and status | Drawings, models and photos |
| Document fingerprint and version | Contracts, invoices and test reports |
| Who approved, for which company, and when | Personal details and site notes |
| Payment status and bank reference code | Bank account numbers |

Large files are slow and costly to copy to every member, and sensitive ones should not sit in a permanent record. Keep both in controlled storage.

Prices need care as well, because subcontractors rarely want competitors to see their rates. On Hyperledger Fabric, companies can share details in a [private data collection](https://hyperledger-fabric.readthedocs.io/en/latest/private-data/private-data.html) while other members see only a hash.

**Do not hash a bare price.** We hashed a fictional steel price of $187,450. Trying every $50 step found it after 3,750 guesses, in a fraction of a second. Adding a long random value, called a salt, stops that attack. Our teaching contract shows amounts openly, so a real one would need this protection.

## Blockchain Milestone Verification in 10 Steps

| Step | Who acts | What is recorded |
|---|---|---|
| **1. Create the project** | Owner | Parties and roles |
| **2. Register the contract** | Owner and contractor | Fingerprint of the signed agreement |
| **3. Define milestones** | Owner and contractor | Work packages, values and acceptance tests |
| **4. Assign duties** | Project manager | Who submits, inspects and approves |
| **5. Submit evidence** | Contractor or site engineer | Photos, test results and delivery tickets, as fingerprints |
| **6. Check progress** | Independent inspector | Accepted value, disputed value and report |
| **7. Approve** | Owner's representative | Approval for the current drawing |
| **8. Record completion** | System | New total for work to date |
| **9. Authorize payment** | System, under agreed rules | Amount due after retainage |
| **10. Keep the audit trail** | System | Every step, including refusals and corrections |

Step 6 is the one that matters most. **The blockchain does not verify physical progress. A person does.** In our contract the inspector cannot belong to the contractor's company or to the subcontractor whose work is being checked. That rule held even when we gave a subcontractor the inspector role by mistake.

It did not stop a dishonest inspector. When an approved account signed for work that did not exist, the contract authorized payment. Site visits and second inspections are the real defense.

Grant funders face a related problem with panels and appeals, covered in our guide to [grant milestone verification](/blogs/blockchain-grant-milestone-verification).

### When the drawing changes during review

Suppose a claim is submitted against drawing revision C, and revision D is issued before the owner approves. Our contract refuses the approval. The claim is closed, and the contractor resubmits it against the new drawing using the same delivery tickets.

## Smart Contracts in Construction: How Payment Workflows Operate

Construction already has a clear payment method. The contractor lists the work in a **schedule of values** and submits a payment application. In the US this often follows the [AIA G702 and G703 forms](https://www.procore.com/library/aia-billing). The owner may hold back a percentage, called **retainage**, until the work is complete.

Smart contracts in construction should follow that method, not replace it. This fictional example is one we ran through our contract, with 10% retainage on a footings package:

| Event | Package value | Verified to date | Retainage held | Payment authorized |
|---|---|---|---|---|
| **Month 1:** $240,000 claimed, one area fails a test | $400,000 | $200,000 | $20,000 | $180,000 |
| **Change order:** deeper footings, both sides sign | $430,000 | $200,000 | $20,000 | – |
| **Month 2:** remaining work accepted | $430,000 | $430,000 | $43,000 | $207,000 |
| **Closeout:** retainage released | $430,000 | $430,000 | $0 | $43,000 |

The three payments total $430,000, which matches the changed contract value. We also ran 72 random claims, corrections and changes through the contract. It never authorized more than the accepted work allowed.

**Make retainage a setting, not a fixed rule.** A UK bill now before the House of Commons would [phase out retentions](https://www.freeths.co.uk/insights-events/legal-articles/2026/commercial-payments-bill-change-is-coming-to-payments-in-construction-and-beyond/) in construction contracts. It is not law yet.

### Why claims should be cumulative

The contract always calculates the same thing: work accepted to date, less retainage, less everything already authorized.

```solidity
uint256 held = (l.certified * retainageBps + 5000) / 10000;
return int256(l.certified - held) - int256(l.authorized);
```

This handles two awkward cases. If an inspector later lowers an approved figure, the overpayment comes out of the next claim. In our test, cutting $200,000 to $190,000 created a $9,000 credit, and the next payment was reduced by that amount.

It also avoids rounding errors. We compared it with rounding retainage separately each month, across 60 lines and 24 months. The totals differed on 49 lines, by up to three cents. That is enough to send an accountant searching.

### Authorized is not paid

Our contract never holds money. It authorizes an amount, and a finance system sends the bank instruction. The bank decides what happens next.

| Status | Meaning | Who reports it |
|---|---|---|
| **Authorized** | The amount is approved under the contract | Smart contract |
| **Sent** | The bank has the instruction | Owner's finance team |
| **Returned** | The transfer failed, and the debt remains | Owner's finance team |
| **Received** | The contractor has the funds | Contractor |
| **Passed on** | The subcontractor has its share | Subcontractor |

Bank payments can come back days later. In the US, a receiving bank generally has [two banking days](https://www.corpay.com/resources/blog/ach-return-codes) to return an electronic transfer, for example because of a wrong account number. Our contract returns that payment to "authorized", even if the contractor had already confirmed it, and refuses to reuse a bank reference.

Some platforms pay in stablecoins, which joins authorization and settlement. It also adds wallet security, currency and legal questions.

### Payments that should wait for a person

Do not pay automatically when a claim is disputed, bank details have just changed, a required lien waiver is missing, or a court order or insolvency affects one of the parties. Invoice checks belong here too. Match each invoice to an approved claim before release.

## Subcontractor and Supplier Coordination

Payment often travels through a main contractor, so the subcontractor sees only the last step. On US federal construction contracts, the owner's progress payment is normally due [14 days after a proper request](https://www.law.cornell.edu/cfr/text/48/52.232-27). The contractor must then pay subcontractors within seven days of receiving the money. Other projects follow their own contracts and state laws.

A useful subcontractor workflow covers:

1. **Onboarding:** company details, insurance, tax forms and verified bank details.
2. **Work package:** scope, value, drawing version and acceptance test.
3. **Deliveries:** each ticket or material receipt is recorded once.
4. **Completion:** the subcontractor submits evidence, and the inspector responds.
5. **Payment status:** the subcontractor can see when the main contractor was paid.
6. **Confirmation:** only the subcontractor can mark its own payment as received.

In our test, a delivery ticket used in one claim was refused in the next. A payment not confirmed by the subcontractor after seven days appeared as overdue. The contract could report the delay, not force payment.

**Conditional payment clauses need legal advice.** Some contracts say a subcontractor is paid only if the owner pays first. [US states treat these clauses differently](https://www.asce.org/publications-and-news/civil-engineering-source/civil-engineering-magazine/article/2022/06/are-pay-if-paid-clauses-fair), and some have made them void. Never copy such a clause into code before a lawyer has checked it.

## Change Orders and Contract Amendments

Each change record needs:

- **The request:** who asked, when and why.
- **The scope:** what is added, removed or replaced.
- **The effect:** cost and extra days, including zero if there is none.
- **The documents:** the exact drawing and quote, by version.
- **The approvals:** both signatures and any refusals.

In our contract, one signature changes nothing, and one company cannot sign for both sides. Both must sign the same document fingerprint, so nobody approves version 1 while the other approves version 2. Once the contractor accepts the schedule of values, new work can enter only through a signed change.

**A ledger entry does not replace a valid amendment.** Your contract decides who may change the work and how. The standard US federal clause also recognizes other written or oral orders that cause a change, [if the contractor gives proper written notice](https://www.acquisition.gov/far/52.243-4). Record those notices as "claimed, not agreed".

## Document Verification and Provenance

A fingerprint, or hash, shows whether a file matches the one that was approved. It suits drawings, engineering reports, inspection records, completion certificates, invoices, material certificates and signed amendments.

| Control | What it answers |
|---|---|
| **Hash** | Is this the same file? |
| **Digital signature** | Which account approved it? |
| **Version link** | What did it replace? |
| **Time record** | When was it registered? |

In our test, two exports of the same drawing with different creation dates had different fingerprints. Always verify the issued file, not a fresh export.

Your document system should remain the main library. Under the common data environment approach used with ISO 19650, information moves from [work in progress to shared, published and archived](https://www.thenbs.com/knowledge/common-data-environments), with approval between stages. Record the fingerprint when a document is published.

## Dispute Resolution and Auditability

| The record can help show | It cannot show |
|---|---|
| Which drawing was current on a date | Whether the drawing was correct |
| Who approved a claim, and its amount | Whether the work was sound |
| When a problem was first recorded | Who was legally at fault |
| That a payment was authorized or returned | Whether withholding it was justified |

People still settle the dispute through the process in the contract, such as adjudication, arbitration or court. Whether the record is accepted as evidence depends on local rules.

## Security, Privacy and Governance

| Risk | Control |
|---|---|
| **Fake progress evidence** | Independent inspection, repeat checks, original photo files |
| **Stolen approval account** | Hardware keys, approval limits, fast suspension |
| **Changed bank details** | Call back on a known number, with two people approving |
| **Contract flaw** | Tests, an independent audit and a pause plan |
| **One company controls the network** | Several operators and shared voting on changes |
| **Private data exposed** | Off-chain files, salted hashes, limited access |
| **Company leaves mid-project** | Agreed handover of access, records and open claims |

Before development, decide who admits members, replaces lost keys and approves software changes. Our guide to [permissioned blockchain governance](/blogs/permissioned-blockchain-governance-hyperledger-fabric) explains those decisions.

## Integrating Existing Construction Systems

| System | What to connect | Common problem |
|---|---|---|
| **Project management** | Tasks, claims and change orders | Different numbering in each company |
| **BIM** | Object numbers linked to work packages | Models change often |
| **ERP and accounting** | Cost codes, invoices and retainage | Two systems both claim to be correct |
| **Procurement** | Orders and delivery receipts | Paper tickets |
| **Document management** | Published versions | Files renamed or exported again |
| **Bank or payment provider** | Instructions, returns and confirmations | Delayed status updates |
| **Inspection apps** | Reports, photos and results | No connection when offline |

For building models, use the open [IFC standard](https://knowledge.bsigroup.com/products/industry-foundation-classes-ifc-for-data-sharing-in-the-construction-and-facility-management-industries-data-schema-1) where you can. Link a claim to object numbers in one published model, not to a file that keeps changing.

Older systems may offer only a nightly spreadsheet, which can work if each row has a stable reference. See our [enterprise blockchain integration](/blogs/enterprise-blockchain-integration) guide for handling retries and mismatches.

## Implementation Roadmap

| Stage | Main decision | Trade-off |
|---|---|---|
| **1. Stakeholders** | Who must trust the record | More companies, slower agreement |
| **2. Data model** | Packages, claims and changes | Detail against data entry |
| **3. Network** | Who runs it, or whether a database is enough | Independence costs more |
| **4. Identity** | How companies approve users | Strict checks slow onboarding |
| **5. Smart contracts** | Which rules belong in code | Fixed rules need exceptions |
| **6. Milestone workflow** | Who inspects and who approves | Independence adds a step |
| **7. Documents** | Storage, versions and retention | Control against convenience |
| **8. Payments** | Bank instruction or digital money | Speed against familiarity |
| **9. Security testing** | Which failures to rehearse | Finds problems, takes time |
| **10. Pilot** | One trade with clear quantities, such as concrete | Limited proof, limited risk |
| **11. Production** | Support, training and fallback | Two systems run for a while |
| **12. Monitoring** | Overdue items, returns, unusual approvals | A permanent budget |

At stage 9, test refusals as carefully as successes. Our guide to [smart contract testing](/blogs/smart-contract-testing-before-deployment) gives a structure, and our [smart contract development](/services/smart-contract-development) team can turn your payment terms into testable rules.

## Business Value and Limits of Blockchain in Construction

The likely value is fewer arguments about which record is right, earlier warning of late payments and less re-keying. In a pilot, measure days from claim to approval, claims returned for errors, open change orders and days until subcontractors confirm payment.

The limits are just as real:

- **Adoption.** If one key subcontractor stays on email, the record has a hole.
- **Accuracy.** Wrong information stays wrong after it is recorded.
- **Cost.** Integration and support may exceed the cost of the contract code.
- **Law.** US law says a record [may not be refused only because it is electronic](https://www.law.cornell.edu/uscode/text/15/7001). That does not make every smart contract a valid agreement.
- **Existing contracts.** Running projects may need amendments before a new process applies.
- **Change management.** Site teams need a process that works on a phone in poor weather.

## Common Questions About Blockchain in Construction

### Can blockchain verify that construction work is complete?

No. It can record who inspected the work, what they accepted and which documents they used. Inspectors and engineers still judge the work itself.

### Can smart contracts pay subcontractors automatically?

They can authorize a payment when agreed conditions are met. Actual payment depends on a bank or digital money system, available funds and the contract terms.

### Do we need cryptocurrency?

No. A permissioned network can run without a public coin, and payments can go through ordinary banks.

## Related Guides and Services

- [Enterprise blockchain solutions](/services/enterprise-blockchain-solutions): permissioned networks shared by several companies.
- [Blockchain consulting](/services/blockchain-consulting): deciding whether a shared ledger is worth its cost.
- [Blockchain for real estate](/industries/blockchain-development-real-estate): title, transactions and tokenization after the building exists.
- [All ClickMasters guides](/blogs): more on integration, testing and governance.

## Plan Your Construction Payment Pilot

Take one closed payment application that caused an argument. List the claim, the drawing version, each change, each approval and the date the subcontractor was paid. The gaps will show whether you need a clearer process, better software or a shared ledger.

ClickMasters has built blockchain systems since 2022 and delivered more than 1,000 projects. We can review that example with you and tell you plainly if a blockchain is not the right answer.

**[Book a Free Strategy Call](/contact)**

## Sources

- US federal contract clauses: [prompt payment for construction, 52.232-27](https://www.law.cornell.edu/cfr/text/48/52.232-27) and [changes, 52.243-4](https://www.acquisition.gov/far/52.243-4).
- US Code: [Electronic signatures and records, 15 USC 7001](https://www.law.cornell.edu/uscode/text/15/7001).
- Project bank accounts: [Welsh government](https://www.gov.wales/wppn-010-project-bank-accounts-html) and [Scottish government](https://www.gov.scot/publications/construction-projects-implementing-project-bank-accounts/) guidance.
- Freeths: [The Commercial Payments Bill and construction](https://www.freeths.co.uk/insights-events/legal-articles/2026/commercial-payments-bill-change-is-coming-to-payments-in-construction-and-beyond/).
- Digital Finance CRC: [Construction supply chain payments pilot](https://dfcrc.com.au/2023/02/28/construction-supply-chain-payments/).
- Hamledari and Fischer: [Construction payment automation using smart contracts and reality capture](https://arxiv.org/abs/2010.15232).
- Frontiers in Blockchain, June 2026: [Blockchain in Jordanian construction](https://www.frontiersin.org/journals/blockchain/articles/10.3389/fbloc.2026.1832998/full).
- Procore: [Guide to AIA billing](https://www.procore.com/library/aia-billing).
- American Society of Civil Engineers: [Are pay-if-paid clauses fair?](https://www.asce.org/publications-and-news/civil-engineering-source/civil-engineering-magazine/article/2022/06/are-pay-if-paid-clauses-fair)
- NBS: [Common data environments](https://www.thenbs.com/knowledge/common-data-environments), and BSI: [IFC data schema, ISO 16739-1:2024](https://knowledge.bsigroup.com/products/industry-foundation-classes-ifc-for-data-sharing-in-the-construction-and-facility-management-industries-data-schema-1).
- Hyperledger Fabric: [Private data](https://hyperledger-fabric.readthedocs.io/en/latest/private-data/private-data.html).
- Corpay: [ACH return codes](https://www.corpay.com/resources/blog/ach-return-codes).
