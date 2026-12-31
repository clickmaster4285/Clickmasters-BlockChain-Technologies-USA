<!--
PAGE METADATA (for implementation — not visible copy)
Page type: blog post (/blogs/blockchain-in-clinical-trials). Research in 00-research-report.md; facts in 06-fact-check-and-evidence.md; tested code in code/.
Primary keyword: blockchain in clinical trials.
Secondary: blockchain clinical trials, blockchain technology in clinical trials, protocol amendment, clinical trial protocol version control, consent form version, clinical data provenance, source data verification, sponsor and CRO reconciliation.
Not targeted (owned elsewhere): clinical trial data integrity, blockchain development for healthcare (/industries/blockchain-development-healthcare); clinical trial blockchain case study, 21 CFR Part 11 audit trail (/case-studies/case-study-clinical-trial-blockchain); patient consent management (/blogs/patient-consent-management-blockchain); clinical trial supply (/services/blockchain-development-pharmaceutical).
Company claims: approved only. No claim of pharmaceutical clients, trial deployments or certifications. The example trial is fictional.
-->

# Blockchain in Clinical Trials: Keeping Every Site on the Right Protocol Version

A sponsor changes a trial protocol. It adds a kidney test and a new risk to the consent form. One hospital switches in twelve days. Another needs forty. A third has approval but has not trained its staff. For weeks, the same trial runs under two sets of rules. This is one of the more practical uses of blockchain in clinical trials: a shared record of which version applied, at which site, on which day.

> - **Versions overlap for months.** In one study, the first and last ethics approvals of an amendment were an average of 215 days apart.
> - **Check the visit date, not the upload date.** Our test accepted a late upload because it matched the version in force on the day of the visit.
> - **Flag problems, do not block them.** A ledger that refuses a bad record hides what really happened.
> - **An unchanged record can still be wrong.** A mistyped blood pressure passed every check we ran.
> - **Consent is not understanding.** In a Korean study, people agreed to a change within minutes, then followed the new schedule less well.
> - **Keep health data out.** Only version history and keyed fingerprints belong on the ledger.

This guide is for sponsors, contract research organizations (CROs), research hospitals and clinical technology teams. We built a trial version contract in Solidity 0.8.28 and a record comparison tool in Node.js, then ran 24 tests. Results described as ours come from those tests. The code is for teaching. It has not been audited or validated for clinical use. Facts are current to 30 December 2026, and this is not legal or regulatory advice.

## What Can Blockchain Do in a Clinical Trial?

A blockchain is a shared list of events that several organizations hold at the same time. New events can be added, but old ones cannot be quietly changed. In a trial, those organizations could be the sponsor, the CRO, the research sites and an ethics board.

The clinical systems stay where they are. The ledger holds small facts about them: a protocol version was published, a board approved it, a site started using it, a record was corrected.

This article covers versions, consent forms and data history. For audit trail rules under 21 CFR Part 11, see our [illustrative clinical trial case study](/case-studies/case-study-clinical-trial-blockchain). For the wider subject, see [blockchain development for healthcare](/industries/blockchain-development-healthcare).

## Why Protocol Versions Are Hard to Control

A protocol is the rulebook of a trial. An amendment is a change to it. Changes are normal, and most are not anyone's fault.

The Tufts Center for the Study of Drug Development looked at [950 protocols and 2,188 amendments](https://www.researchsquare.com/article/rs-3168679/v1):

- 76% of the protocols had at least one amendment, up from 57% in 2015.
- 77% of the amendments were judged unavoidable.
- It took an average of 260 days from seeing the need for a change to the last approval. The middle value was 190 days.
- The first and last ethics approvals were an average of 215 days apart. The middle value was 140 days. During that time, sites may work under different versions.
- It took an average of 89 days from the company's own approval until the first participant consented again.

A few very slow amendments pull the averages up, so the middle values describe a typical case better. The data came from 16 mostly mid-sized and large companies, partly during the pandemic.

The overlap causes real mistakes. In fiscal year 2024 sponsor inspections, FDA listed people [screened and enrolled under outdated protocol versions](https://www.fda.gov/media/191652/download). The 2025 list includes sponsors that [did not tell investigators about changes](https://www.fda.gov/media/197380/download) and changes made without ethics approval. FDA does not say how often each problem occurred.

| What goes wrong | Why it happens | First fix |
|---|---|---|
| **Old protocol used** | A site missed the notice, or an old file stayed in a folder | One controlled source of documents |
| **Old consent form signed** | Paper copies remained in a drawer | Remove old forms on the switch date |
| **System updated too early** | Data entry screens changed before the site had approval | Release updates site by site |
| **New consent missed** | Nobody listed who had to sign again | A list per participant |
| **Copies do not match** | Sponsor and CRO exported at different times | Regular comparison with reasons |

Many trials can fix these with good procedures and the software they already have. A shared ledger helps when several organizations keep their own version history and those histories disagree.

## What the Rules Already Expect

None of these rules asks for blockchain. They describe the controls any system needs.

- **Release by site.** The international guideline for good clinical practice, ICH E6(R3), says trial systems, including amendment updates, should be [activated for a site only after that site's approvals](https://database.ich.org/sites/default/files/ICH_E6%28R3%29_Step4_FinalGuideline_2025_0106.pdf) (section 4.3.5).
- **Approval first.** US rules do not let investigators [change the research without ethics board approval](https://www.law.cornell.edu/cfr/text/21/312.66). The exception is removing an immediate hazard to participants. In the EU, a substantial modification may [only be used once it is approved](https://www.legislation.gov.uk/eur/2014/536/article/15).
- **Honest corrections.** ICH E6(R3) wants corrections traced to a person or system, justified and made on time. They must not hide the original entry.
- **Update the right people.** The European Medicines Agency asks teams to decide whether a system change applies to [all participants or only those affected](https://www.ema.europa.eu/en/documents/regulatory-procedural-guideline/guideline-computerised-systems-and-electronic-data-clinical-trials_en.pdf).

The guideline also has a new part, Annex 2, for trials that use remote visits or real-world data. FDA published it as [final guidance in December 2026](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/e6r3-good-clinical-practice-annex-2). In the EU it [takes effect on 15 January 2027](https://www.ema.europa.eu/en/scientific-guidelines/ich-e6-good-clinical-practice).

## Architecture: What Goes on the Ledger?

This is a concept, not a system we have deployed.

| Part | Job | On the shared ledger |
|---|---|---|
| **Sponsor** | Publishes protocol and form versions | Version number, file fingerprint, time |
| **Ethics board (IRB)** | Approves for each site | Decision fingerprint, time |
| **Research site** | Trains staff, starts a version, treats people | Start time, training fingerprint |
| **Document system (eTMF)** | Keeps the signed files | Nothing sensitive |
| **Data capture system (EDC)** | Keeps the clinical records | A keyed fingerprint for each record |
| **CRO** | Checks and prepares the data | Reads the history, compares copies |
| **Audit view** | Shows history to monitors and inspectors | Read only |

A fingerprint is a short code made from a file. If one character changes, the code changes. It proves two copies are the same without showing the content.

Keep these things off the ledger:

- Names, birth dates, trial numbers and medical results.
- Free text, because people type personal details into it.
- Anything that reveals who gets the real treatment. Even a file name such as "active arm dosing" can break the blinding.

Fingerprints need care too. Our test took the plain fingerprint of a blood pressure reading and tried every value from 60 to 260. With the other details known, it found the reading, 124, at once. A keyed fingerprint resisted the same attempt, because the secret key stays with the hospital's system.

### Keyed fingerprints are still personal data in Europe

The final European guidelines on blockchain, adopted in July 2026, are clear. A keyed fingerprint of personal data [is still personal data](https://www.edpb.europa.eu/system/files/2026-07/edpb_guidelines_202502_blockchain_v2_en.pdf), so GDPR applies to it. They also say that once the secret key is deleted, the fingerprint should no longer be linkable to the original data, if the method was sound and nothing leaked.

That leads to a practical rule: **use one key per participant.** In our test, we deleted one person's key. That person's fingerprints could no longer be matched to any record, and everyone else's still worked. With one key for the whole trial, you could not do this.

Do not delete a key too early. Trial records must be kept for years, and without the key you lose the proof for that person. Write down who may delete a key, and when.

## How a Protocol Amendment Moves Through the System

1. **Publish.** The sponsor adds version 2. It says whether people already in the trial must consent again.
2. **Approve.** The ethics board records its decision for each site.
3. **Train.** The site trains its staff and records proof.
4. **Start.** The site switches on the new version. Its data capture screens change at the same time.
5. **Consent again.** Current participants sign the new form where needed.
6. **Compare.** The CRO checks that each visit used the version in force that day.

In our contract, approval alone does not switch a site. The site must also record training. An old consent form is refused once the new version is active.

### Example: one amendment, three sites

The trial below is fictional. We ran it in our test network. Version 2 is published on day 0 and needs new consent.

| Site | Approved | Started version 2 | Version on day 10 | Day 30 | Day 45 |
|---|---|---|---|---|---|
| **A** | Day 12 | Day 12 | 1 | 2 | 2 |
| **B** | Day 40 | Day 40 | 1 | 1 | 2 |
| **C** | Day 20 | Not yet trained | 1 | 1 | 1 |

Then we recorded five visits:

| Visit | Version used | Result |
|---|---|---|
| Site A, day 30, person signed the new form | 2 | No flag |
| Site A, day 30, person signed only the old form | 2 | Consent missing |
| Site B, day 30 | 1 | No flag, version 1 still applied |
| Site B, day 45, person signed only the old form | 1 | Wrong version and consent missing |
| Site C, day 45 | 2 | Wrong version, the site had approval but had not started |

The third and fourth visits look the same in a simple report: site B, version 1. Only the date tells you that one is correct and the other is a deviation.

### Late uploads

A nurse sees a participant on Monday under version 1. The site switches to version 2 on Tuesday. The nurse uploads the visit on Friday. A system that checks the upload date would report a false error. Ours checked the visit date and accepted it.

The visit date is still a claim made by the site. Store both times, and look into long gaps.

### Urgent safety changes

Sometimes a change must start before approval to protect people. US rules [allow this for an immediate hazard](https://www.law.cornell.edu/cfr/text/21/312.30), with FDA and the ethics board told afterwards. Our contract lets a site start an urgent version early and marks that it came before approval. Never design a rule that delays a safety step because a signature is missing.

## Consent Forms: The Right Version for Each Person

Not every amendment needs new consent. ICH E6(R3) says teams should assess whether new information affects a person's willingness to continue, and whether it matters to new participants, current ones or both.

So the ledger should answer one question per person: does the last signed form cover the version in force on this day? In our test, a small change needed no new signature. A change with a new risk flagged every later visit until the person signed again.

A Paris team tested a similar idea in 2017 with 27 volunteers from its own staff. It [recorded consent for each protocol version](https://pmc.ncbi.nlm.nih.gov/articles/PMC5676196/) on a blockchain. It was a trial run, not a medical study.

A Korean study went further. In 2022, two hospitals tested a [blockchain consent app with 60 people](https://pmc.ncbi.nlm.nih.gov/articles/PMC9099134/) and a pretend medicine. The team made five protocol changes on purpose. On average, people agreed to 95.7% of the changes, and the typical reply took 0.2 hours, about 12 minutes. But after a major change to the schedule, people followed it much less closely. The authors advised avoiding major changes unless participants truly understand them.

So a fast digital signature is not the goal. The ledger proves that a form was signed at a time. It does not prove the person understood it. That depends on the conversation.

**When someone leaves the trial**, record it at once. Under the EU Clinical Trials Regulation, withdrawing consent [does not affect data already obtained](https://www.legislation.gov.uk/eur/2014/536/article/28) with consent. In our test, earlier records stayed and later ones were flagged. Your protocol and privacy law decide what may still be collected. A permanent ledger never cancels a person's rights, which is another reason to keep health data in systems where it can be managed. For consent between hospitals, read our guide to [patient consent management](/blogs/patient-consent-management-blockchain).

## Data History: Who Changed What, and Why?

A blood pressure is typed as 142. The paper says 124. The site corrects it. A good record shows both values, who changed it, when and why.

In our contract, a correction is a new entry linked to the first one. It needs a reason. Only the site that made the record can correct it. The sponsor and other sites were refused.

### Comparing sponsor and CRO copies

Sponsors and CROs often hold separate copies of the same data. The ledger gives them a neutral list to compare with. Our tool sorts each record into a group:

| Result | Meaning | Next step |
|---|---|---|
| **Same** | Matches the latest fingerprint | None |
| **Old** | Matches an earlier fingerprint | Copy again, a correction was missed |
| **Changed** | Matches nothing | Investigate |
| **Missing** | On the ledger, not in the copy | Find out why |
| **Extra** | In the copy, not on the ledger | Find out why |

The "old" group matters. Without it, a missed update looks like tampering.

Agree on formats first. The same reading can arrive as "124" or "124.0", in Paris time or London time. Our tool turns both into one standard form before making the fingerprint. Skip this step and you will chase false alarms. Our guide to [enterprise blockchain integration](/blogs/enterprise-blockchain-integration) explains more.

### Integrity is not accuracy

We recorded a reading of 146 when the true value was 164. Every copy matched. Every check passed. The record was intact and wrong.

A ledger protects data after it is entered. It cannot see the patient. You still need trained staff, checks when data is entered, source data verification and monitoring visits.

## What Smart Contracts Should Not Decide

A smart contract is a program that runs on the ledger. It suits simple rules: is there an approval, is training recorded, does the version match the date?

One design choice matters more than the others. **Do not refuse a record because it breaks the protocol.** If a visit happened under the wrong version, the trial needs to know. Our contract saves it and adds a flag. It blocks only new consent on an old form, because that mistake can still be prevented.

People must decide:

- Whether a person is eligible and safe to continue.
- Whether a deviation is serious.
- Whether an amendment is scientifically sound.
- Whether participants need to consent again.
- Whether to approve the trial, a change or the medicine.

A fingerprint of an approval letter shows which letter was recorded. It does not prove that a regulator agrees.

## What Real Pilots Found

| Project | What was done | What to keep in mind |
|---|---|---|
| [Boehringer Ingelheim and IBM, Canada](https://pmc.ncbi.nlm.nih.gov/articles/PMC9907430/) | A Hyperledger Fabric pilot inside an active psoriasis trial | 12 participants at five sites |
| [Two hospitals, South Korea](https://pmc.ncbi.nlm.nih.gov/articles/PMC9099134/) | Consent to five protocol changes on Hyperledger Fabric | 60 people, a pretend medicine, no paper group to compare |
| [National Cancer Center, Japan](https://pmc.ncbi.nlm.nih.gov/articles/PMC7298640/) | Trial data sent from phones to a Fabric network | Run in a regulatory sandbox |
| [University of California team](https://pmc.ncbi.nlm.nih.gov/articles/PMC6384889/) | A finished trial replayed on a private network with version control | A simulation, not a live trial |

The Canadian pilot reported much shorter monitoring visits: 7 minutes instead of 475 per participant visit. But the pilot was checked remotely, while the normal visits included travel time, so blockchain was not the only difference. The pilot also found **no difference in non-compliance**, its marker of trial quality. The authors said the savings remain "elusive", because health authorities did not accept the technology for routine trials.

Two 2026 reviews reach a similar view:

- A review of [892 studies on blockchain in health data](https://www.jmir.org/2026/1/e96098), 67 of them on clinical trials and research, found 18 pilots and only one system in real daily use.
- A review of [smart contracts for clinical trials](https://medinform.jmir.org/2026/1/e76980) examined 10 systems. All were prototypes or simulations.

Small pilots show the technology can work inside a trial. We found no large study showing that it makes trials better. Treat your first project as a test, with a clear reason to stop.

## Permissioned Blockchain, Public Blockchain or Database?

| | Central database | Permissioned blockchain | Public blockchain |
|---|---|---|---|
| **Who controls it** | One organization | Agreed members | Open network |
| **Privacy** | Easiest to manage | Good, with careful design | Even the timing of events is visible |
| **Validation work** | Well understood | More parts to validate | Hard, you do not control changes |
| **Best fit** | One sponsor, one CRO | Many partners, shared oversight | Publishing one daily fingerprint |
| **Main risk** | Trust in one administrator | Members must run it well | Fees, exposure |

### When not to use blockchain

- Your data capture system already controls versions for each site, and everyone trusts it.
- One company runs the whole trial.
- Your real problem is late training or poor data entry.
- Partners will not run or oversee a node.
- The trial is short, and validation would take longer than the benefit lasts.

A good middle path is a normal validated system that sends one daily fingerprint of its log to a second organization. Our [blockchain feasibility checklist](/blogs/does-my-business-need-blockchain) can help you choose.

## Implementation Roadmap

1. **Study one past amendment.** List every site, approval date, start date and mistake.
2. **Map people and systems.** Include the ethics boards, the document system and data capture.
3. **Set the requirements.** Ask quality and regulatory staff which rules apply in each country.
4. **Sort the data.** Decide what may never reach the ledger.
5. **Plan identity and access.** Name who can publish, approve, start and correct.
6. **Choose the ledger.** Compare it honestly with a database.
7. **Design private storage and keys.** Use one key per participant. Plan for a lost key and for a site that closes.
8. **Build the rules.** Test late uploads, urgent changes and withdrawals.
9. **Connect the clinical systems.** Agree on data formats before writing code.
10. **Test security and privacy.** Include guessing attacks and unblinding.
11. **Validate and pilot.** Run beside the current process on one amendment.
12. **Agree on governance.** Decide who runs nodes, pays, approves updates and keeps records for the full retention period.

Validation belongs in the plan from day one. Using blockchain does not make a system compliant. You still need written procedures, training, access control and proof that the software does what it should. The main costs are usually integration, validation and running the network, not the contract itself. Our guide to [Hyperledger Fabric governance](/blogs/permissioned-blockchain-governance-hyperledger-fabric) covers the last step.

### How ClickMasters could help

We have built blockchain systems since 2022. For a clinical research team, we could help with architecture, smart contracts, permissioned networks and connections to your current systems. This describes possible work. We are not claiming pharmaceutical clients, past trial deployments or regulatory certifications. If your question is about medicines rather than trial records, see [blockchain for pharmaceutical companies](/services/blockchain-development-pharmaceutical).

## Common Questions About Blockchain in Clinical Trials

### How is blockchain used in clinical trials?

Mostly in pilots. Teams have used it to record consent, protocol versions, data changes and monitoring steps. The clinical data usually belongs in normal systems.

### Is patient data stored on the blockchain?

It should not be. Keep medical data and names in controlled clinical systems. Put only version history and keyed fingerprints on the ledger. In Europe, those fingerprints still count as personal data.

### Does blockchain make a trial compliant with FDA rules?

No. FDA rules describe controls, not a technology. You must still validate the system and follow written procedures.

### Can blockchain stop wrong or false data?

It can show that a record changed after it was saved. It cannot tell whether the first entry was true.

### Do all participants need to consent again after an amendment?

Not always. It depends on whether the new information could affect their decision to continue. The sponsor, investigator and ethics board decide.

### Does blockchain replace the EDC or eTMF?

No. Those remain the systems of record. The ledger links their histories.

## Related Guides and Services

- [Healthcare data exchange on blockchain](/services/healthcare-data-exchange-blockchain): sharing patient records between organizations.
- [Enterprise blockchain solutions](/services/enterprise-blockchain-solutions): permissioned networks for several organizations.
- [How decentralized identity works](/blogs/how-decentralized-identity-works): proving who signed or approved something.

## Plan Your Clinical Trial Record Project

Bring one recent amendment and its dates for each site. We can help you see where versions drifted apart, and whether a shared ledger, better settings in your current systems or a simple daily check would fix it. If a network makes sense, our [enterprise blockchain team](/services/enterprise-blockchain-solutions) can plan the pilot with you.

**[Book a Free Strategy Call](/contact)**

## Sources

- Tufts CSDD: [New Benchmarks on Protocol Amendment Practices](https://doi.org/10.1007/s43441-024-00622-9) (2024). We read the free [preprint](https://www.researchsquare.com/article/rs-3168679/v1) in full and the abstract of the final version
- FDA: sponsor inspection trends for [2024](https://www.fda.gov/media/191652/download) and [2025](https://www.fda.gov/media/197380/download), [E6(R3) Annex 2](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/e6r3-good-clinical-practice-annex-2) (December 2026)
- US rules: [21 CFR 312.30, protocol amendments](https://www.law.cornell.edu/cfr/text/21/312.30) and [21 CFR 312.66, ethics board review](https://www.law.cornell.edu/cfr/text/21/312.66)
- ICH: [E6(R3) Good Clinical Practice](https://database.ich.org/sites/default/files/ICH_E6%28R3%29_Step4_FinalGuideline_2025_0106.pdf) (January 2025), sections 2.8.2, 2.12, 4.1, 4.2.4 and 4.3.5
- European Medicines Agency: [Computerised systems guideline](https://www.ema.europa.eu/en/documents/regulatory-procedural-guideline/guideline-computerised-systems-and-electronic-data-clinical-trials_en.pdf) (2023) and [E6 page](https://www.ema.europa.eu/en/scientific-guidelines/ich-e6-good-clinical-practice)
- European Union: Regulation 536/2014, [Article 15](https://www.legislation.gov.uk/eur/2014/536/article/15) and [Article 28](https://www.legislation.gov.uk/eur/2014/536/article/28), copies on legislation.gov.uk
- European Data Protection Board: [Guidelines 02/2025 on blockchain, version 2.0](https://www.edpb.europa.eu/system/files/2026-07/edpb_guidelines_202502_blockchain_v2_en.pdf) (July 2026), paragraphs 52 to 54
- Reviews: [blockchain in health data governance](https://www.jmir.org/2026/1/e96098) and [smart contracts for clinical trials](https://medinform.jmir.org/2026/1/e76980) (both 2026)
- Research: [Korean consent study](https://pmc.ncbi.nlm.nih.gov/articles/PMC9099134/), [Boehringer Ingelheim and IBM pilot](https://pmc.ncbi.nlm.nih.gov/articles/PMC9907430/), [Japan breast cancer trial](https://pmc.ncbi.nlm.nih.gov/articles/PMC7298640/), [version control prototype](https://pmc.ncbi.nlm.nih.gov/articles/PMC6384889/) and [consent by protocol version](https://pmc.ncbi.nlm.nih.gov/articles/PMC5676196/)
