<!--
PAGE METADATA (for implementation — not visible copy)
Page type: blog post (/blogs/blockchain-e-tendering-system). Research in 00-research-report.md; facts in 06-fact-check-and-evidence.md; tested code in code/.
Primary keyword: blockchain e-tendering system.
Secondary: blockchain based e-tendering system, e-tendering platform, electronic bid submission, sealed bid, bid opening process, blockchain bidding system, tender evaluation system, supplier verification, smart contracts in procurement.
Not targeted (owned elsewhere): blockchain public procurement, blockchain government procurement, procurement audit trail (/industries/blockchain-development-government); government procurement case study (/case-studies/case-study-blockchain-government-procurement); milestone payments (/blogs/blockchain-grant-milestone-verification).
Company claims: approved only. No claim of government or procurement clients, partnerships or deployments. Examples are fictional.
-->

# Blockchain E-Tendering System: How to Keep Bids Sealed, Fair and Auditable

A tender closes at noon. Three companies have sent their prices. Until noon, nobody should be able to read them, not even the officer running the tender or the engineer running the server. A blockchain e-tendering system can help prove that this rule was kept. But the ledger alone does not seal anything. The design around it does.

> - **A fingerprint is not an envelope.** It shows that a bid has not changed. Encryption keeps it secret, and key custody keeps it fair.
> - **Split the opening key.** In our test, any three of five key holders could open bids. No pair could.
> - **Decide what "on time" means.** A bid sent before the deadline but recorded after it was refused.
> - **Account for every bid.** Evaluation should not start until each one is opened or its failure is explained.
> - **People still evaluate.** Two bids agreed in secret passed every technical check we ran.

This guide is for procurement teams, regulators, system integrators and companies designing tender platforms. We built a tender contract in Solidity 0.8.28 and a bid-sealing tool in Node.js, then ran 22 tests. Results described as ours come from those tests. The code is for teaching and has not been audited. Facts are current to 30 December 2026, and this is not legal advice.

## What Is a Blockchain E-Tendering System?

A blockchain e-tendering system is a platform for publishing tenders, receiving bids and recording decisions, where several independent organizations hold the same history of events. No single administrator can rewrite that history without the others noticing.

It is not a place to store bids. Prices, designs and personal details stay encrypted in private storage. The shared ledger holds proof: which documents were published, when each bid arrived, who opened it and who approved the result.

This article covers the tender itself, from publication to signature. For the wider subject, including public records and US rules, see [blockchain development for government](/industries/blockchain-development-government).

## Where Conventional Tendering Goes Wrong

Most tender problems are ordinary. Many have a simpler fix than blockchain.

| Problem | What it causes | First fix |
|---|---|---|
| **Records in email, paper and portals** | Nobody can rebuild the full story | One system of record |
| **Several versions of the documents** | Suppliers answer different questions | Numbered versions, notices to everyone |
| **Unclear time of receipt** | Disputes about late bids | Synchronized clocks, instant receipts |
| **Administrator can read early bids** | Doubt about fairness | Encryption and split keys |
| **Scores changed without a trace** | Decisions that cannot be explained | Signed score sheets and reasons |
| **Supplier papers checked again and again** | Slow, inconsistent checks | Shared, up-to-date eligibility status |

Blockchain helps when the organization that keeps the log is also the one being questioned. If everyone already trusts that log, better software is enough.

## What Tender Rules Already Expect

You do not need to invent security goals. Existing rules describe them well.

- **UNCITRAL Model Law.** Electronic tenders need [security and confidentiality similar to a sealed envelope](https://uncitral.un.org/sites/default/files/procurement/procurem/ml-procurement-2011/2011-Model-Law-on-Public-Procurement-e.pdf). The buyer gives a dated receipt, and late tenders stay unopened (Article 40).
- **European Union.** Tools must record the exact time of receipt, prevent early access and make any attempt at early access [clearly detectable](https://www.legislation.gov.uk/eudr/2014/24/annex/IV).
- **Development banks.** Their guide for checking e-procurement systems asks for encrypted bids with [a "timelock" until opening](https://thedocs.worldbank.org/en/doc/ff8055a7ae70aefefd0b08a16d8e728d-0290012024/original/Guide-for-the-Assessment-of-Electronic-Government-Procurement-Systems-Intended-for-Use-Under-MDB-Financed-Operations-FINAL-Dec-19-2023-1.pdf), plus secure logs of deadline changes and withdrawals.

None of these passages requires blockchain. The Model Law is a template that countries adapt, and the bank guide applies to projects those banks finance. Your own law decides what counts as a valid bid, signature or record.

## Fingerprint, Encryption or Split Key: What Really Seals a Bid?

Many blockchain tender designs stop at the first row of this table.

| Tool | What it does | What it cannot do |
|---|---|---|
| **Fingerprint (hash)** | Shows whether a file has changed | Hide a value that is easy to guess |
| **Fingerprint with a salt** | Also resists guessing | Help if the supplier never reveals the file |
| **Encryption** | Keeps the bid unreadable | Stop the person who holds the key |
| **Split key** | Needs several people to open bids | Stop those people from cooperating secretly |
| **Trusted timestamp** | Shows that data existed at a certain time | Prove that the bid was valid or fair |

A fingerprint, or hash, is a short code calculated from a file. We hashed a price of €480,000 without a salt, which is a long random value. A simple script found the price by trying numbers, in about one second. **Never record a plain fingerprint of a price.**

### Two ways to open sealed bids

| | Commit and reveal | Encrypt to a split key |
|---|---|---|
| **Before the deadline** | Supplier records only a salted fingerprint | Supplier uploads an encrypted bid and records its fingerprint |
| **After the deadline** | Supplier must return and reveal the bid | Key holders open all bids together |
| **Main weakness** | A supplier can regret the bid and stay silent | Key holders must be independent and available |
| **Good for** | Small auctions between equals | Formal tenders with many documents |

For formal tenders, we prefer the second method. The buyer does not depend on a losing supplier coming back.

### How a split key works

Five people from different bodies create the opening key together: procurement, legal, audit, a second department and an outside observer. Each person ends up with one share. Suppliers encrypt their bids with a public key that matches the shares. The full opening key never exists in one place.

To open a bid, three holders each use their share to give a partial answer. The three answers together open that one bid, and no share is revealed. This method is known as threshold cryptography, and [NIST runs a project on it](https://csrc.nist.gov/projects/threshold-cryptography).

Our test tried all ten groups of three, and each opened the bid. None of the ten pairs could.

Holders can also check each other. In our tests, a holder who sent a wrong share during setup was named, and so was a holder who gave a wrong answer at opening.

Our test ran all five holders on one computer. In a real tender, each holder needs a separate device, and the software should be independently reviewed. Prepare for a lost share too. That is why three of five is safer than five of five.

## Architecture of an E-Tendering Platform

This is a concept, not a system we have deployed.

| Layer | What it does | On the shared ledger |
|---|---|---|
| **Supplier portal** | Registration, questions, bid upload | Nothing directly |
| **Buyer workspace** | Tender creation, evaluation, approval | Decisions and their time |
| **Identity and eligibility** | Company checks, staff roles, expiry dates | Status only |
| **Sealing service** | Encrypts bids before upload | Salted fingerprint of each bid |
| **Private storage** | Documents, bids, score sheets | Nothing |
| **Tender rules (smart contract)** | Deadlines, stages, required approvals | Every change of stage |
| **Permissioned ledger** | Copies held by several organizations | The full event history |
| **Audit and reporting** | Checks files against the history | Read only |

Encrypt the bid on the supplier's own device. If the server encrypts it, the server has already seen it.

### What should stay off-chain?

Bids, prices, drawings, CVs, bank details, evaluator comments and personal data belong in private storage. Deleting data from a ledger is very hard. Procurement files also have retention limits, and suppliers have trade secrets.

Watch the small signals as well. In our example, every member of the network could see which suppliers had submitted a bid, and when, before the deadline. In a small market, that helps competitors guess. Keep this list private until opening. Fabric's [private data collections](https://hyperledger-fabric.readthedocs.io/en/latest/private-data/private-data.html) are one option, although even they leave a hash visible to every member of the channel. File size also leaks information, so our tool pads short bids to the same size.

If you are comparing designs, our [Hyperledger Fabric network setup](/services/hyperledger-fabric-network-setup) service covers private data, certificates and who runs each node.

## The Bid Submission and Opening Process, Step by Step

1. **Publish.** The buyer records the document version and the deadline.
2. **Amend.** Each change gets a new number and gives suppliers enough extra time.
3. **Check eligibility.** Only suppliers with a valid status can submit.
4. **Seal.** The supplier's device encrypts the bid and adds the salt.
5. **Submit.** The file goes to storage. The fingerprint goes to the ledger.
6. **Receive proof.** The supplier gets a receipt with the time and version.
7. **Replace or withdraw.** This is allowed only before the deadline.
8. **Open.** After the deadline, three key holders open the bids together.
9. **Compare.** Each opened bid is checked against its recorded fingerprint.
10. **Explain failures.** A file that cannot be opened needs a written reason.

### Late bids

We sent a bid one minute before the deadline while the network was paused. It was recorded one minute after the deadline, so the contract refused it. The supplier had done nothing wrong.

Decide this rule before launch and print it in the tender documents. The bank guide says only submissions completed by the deadline should count, and that the system must acknowledge receipt immediately. So measure receipt at the portal, show a countdown, and publish what happens if the system fails. Law may add exceptions. US federal sealed-bid rules, for example, [accept some late bids](https://www.acquisition.gov/far/14.304) in narrow cases, and a [rewrite proposed in September 2026](https://www.govinfo.gov/content/pkg/FR-2026-09-18/html/2026-19158.htm) keeps an exception.

### Copied bids

A rival can copy a fingerprint from the ledger and submit it as its own. We tried it. The copy was accepted at first, because one sealed envelope looks like any other. It failed at opening, because each seal included the supplier's identity and the tender number. Leave these out and the copied bid would open normally.

### Missing bids

A dishonest officer might quietly fail to open one bid. Our contract blocked evaluation until every received bid was either opened or marked unreadable with a reason. This small rule protects suppliers more than any complex cryptography.

## Supplier Verification Before the Tender

The platform should repeat decisions made by responsible authorities. It should not replace them.

| Check | Who decides | What the platform keeps |
|---|---|---|
| **Company exists** | Business registry | Result, date and source |
| **Person may sign for it** | The company, under local law | Role and expiry date |
| **License or certificate** | Issuing body | Status and fingerprint |
| **Tax or exclusion check** | Tax office, debarment list | Pass or fail, date checked |
| **Real owners** | Beneficial ownership register, where one exists | Reference, with limited access |

Status changes. In our contract, a supplier's approval had to last at least until the deadline, and withdrawing it blocked new bids at once. Check again before signature, because a license can expire during evaluation.

Digital credentials can reduce repeated paperwork. A supplier shows a signed statement from the issuer, and the platform checks the signature and whether it was cancelled. Some designs reveal only the needed fact, such as "certificate valid". Our guide to [decentralized identity](/blogs/how-decentralized-identity-works) explains how this works and where it does not.

## Evaluation: What a Tender Evaluation System Can Automate

A smart contract is a program that applies agreed rules to records on the ledger. It suits simple rules, not judgment.

| Safe to automate | Needs people |
|---|---|
| Is the tender still open? | Is this solution good enough? |
| Did every evaluator submit a score? | Does an evaluator have a conflict of interest? |
| Did two different people approve the same report? | Is a very low price realistic? |
| Is a complaint open? | Is the complaint justified? |
| Has the waiting period ended? | Should the tender be cancelled? |

Ask evaluators to record a fingerprint of their score sheet before the group discussion. Scores may change afterwards for good reasons. Both versions, and the reason, should stay in the file.

### Worked example: school furniture

Three fictional suppliers bid. Price points are the lowest price divided by the supplier's price, multiplied by the price weight. Quality is scored out of 100.

| Supplier | Price | Quality | Total: price 40%, quality 60% | Total: price 80%, quality 20% |
|---|---|---|---|---|
| **Aldo** | €480,000 | 70 | 82.00 | **94.00** |
| **Birch** | €520,000 | 88 | **89.72** | 91.45 |
| **Cedar** | €610,000 | 92 | 86.68 | 81.35 |

The same bids produce two different winners. That is why the formula and weights belong in the published tender, with a recorded version, before the first bid arrives. A ledger can show that the weights did not change later. It cannot show that they were fair.

## Complaints, Standstill and Corrections

Many legal systems pause before the contract is signed, so losing suppliers can complain. The Model Law includes a standstill period (Article 22) and blocks the contract while a timely challenge is open (Article 65).

Our contract followed four rules:

- No signature before the waiting period ends.
- An open complaint blocks the signature, even after that period.
- Only the review body can place or lift the hold. The buyer cannot.
- If the review body orders a new evaluation, the first round stays readable.

The last rule matters. Correcting a mistake is lawful and sometimes required. A system that forbids changes would turn an error into a permanent one.

After signature, delivery checks and staged payments become a different process. Our article on [milestone verification](/blogs/blockchain-grant-milestone-verification) covers evidence, reviewers and disputes at that stage.

## What Blockchain Cannot Stop

**Collusion.** We created two bids whose prices had been agreed in secret. Both were sealed, unchanged and opened correctly. Every technical check passed.

Technology also cannot see:

- A specification written to suit one supplier.
- A bribe paid outside the platform.
- Key holders who secretly work together.
- A true record of a dishonest score.

A World Economic Forum trial in Colombia reached a similar view. It built a tender process for school meals on public Ethereum. The authors wrote that no technology can remove [corruption risk outside the platform](https://www.weforum.org/stories/2020/06/governments-leverage-blockchain-public-procurement-corruption/), such as bribery or collusion. Clean tender data still helps, because investigators can look for patterns across many tenders.

## Public Chain, Permissioned Network or Normal Database?

| | Normal database | Permissioned blockchain | Public blockchain |
|---|---|---|---|
| **Who controls it** | One operator | Named organizations | Open network |
| **Bid privacy** | Strong if well managed | Strong with careful design | Hardest; activity is visible |
| **Fees** | None per action | Usually none per action | Paid in cryptocurrency |
| **Cost and skill** | Lowest | Higher | Higher, plus wallet support |
| **Independent proof** | Needs outside audit or timestamps | Members hold copies | Anyone can check |
| **Best fit** | One trusted buyer | Several bodies share oversight | Publishing final fingerprints |

The Colombian trial shows the trade-off. Suppliers had to pay a network fee with each bid, and that payment [could reveal who they were](https://www3.weforum.org/docs/WEF_Blockchain_Government_Transparency_Report.pdf). The report suggested looking at permissioned or hybrid designs. It also warned that a permissioned network has fewer nodes, so members could more easily work together to change records.

Other governments have used blockchain at a different step. Peru's central purchasing agency began [recording purchase orders on a blockchain](https://www.gob.pe/institucion/perucompras/noticias/319155-tecnologia-blockchain-genero-mas-de-176-mil-ordenes-de-compra-libres-de-ser-falsificadas-o-eliminadas) in April 2019 and later reported 176,608 orders. A QR code lets the person receiving goods check the original order. That protects the order after the award, not the sealed bid. In February 2026, India opened a [challenge for government blockchain pilots](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2232339&reg=3&lang=2) and listed e-procurement as one area. That is a call for pilots, not proof of a working tender system.

A middle path is often enough: a normal platform with split keys, plus a daily fingerprint of the log sent to an [independent timestamp service](https://www.rfc-editor.org/rfc/rfc3161.txt) or a public chain.

### When blockchain is not the right solution

- One buyer runs small, simple purchases.
- Nobody disputes the current log.
- No outside body is willing to run a node.
- The real problem is unclear specifications or late payment.
- The law does not yet accept electronic bids.

Our [blockchain feasibility checklist](/blogs/does-my-business-need-blockchain) turns these points into a short decision exercise.

## Governance: Who Runs the Network?

If the buyer controls every node, suppliers must still trust the buyer. Invite members with different interests, such as an audit office, a competition authority and a supplier association.

Agree on these points in writing:

- **Node operators.** Who runs one, who pays and what uptime is expected.
- **Data ownership.** The buyer owns the tender file. Suppliers own their bids.
- **Access.** Who can see what, and from which stage.
- **Retention.** How long private files are kept, and who deletes them.
- **Audit access.** Read-only access that needs no permission from the buyer.
- **Changes.** Who approves a new contract version. Never change rules during a live tender.
- **Evidence.** How a record is exported and explained to a court.

Whether a court accepts a ledger record depends on the country and on how the system was run. See [Hyperledger Fabric governance](/blogs/permissioned-blockchain-governance-hyperledger-fabric) for practical voting and membership rules.

## Implementation Roadmap

1. **Map the current process.** Follow ten recent tenders and list every dispute.
2. **Collect the rules.** Include legal, audit, privacy and accessibility needs.
3. **Check existing systems.** List what the portal, finance and registry systems already do.
4. **Choose the design.** Compare all three columns in the table above.
5. **Design identities and keys.** Name the key holders and their substitutes.
6. **Build the tender rules.** Keep contracts small and ask for an outside review.
7. **Design storage.** Cover encryption, backups, retention and deletion.
8. **Integrate and test security.** Try early access, stolen accounts, wrong clocks and lost key shares.
9. **Run a pilot.** Use low-value tenders beside the normal process, with legal approval.
10. **Launch and monitor.** Track late bids, failed openings, complaints and time to answer them.

For publishing results, consider the [Open Contracting Data Standard](https://standard.open-contracting.org/latest/en/). It gives tenders, awards and contracts a common format that other systems can read. Connections to finance and registry systems need their own plan, which our guide to [enterprise blockchain integration](/blogs/enterprise-blockchain-integration) covers.

### How ClickMasters could help

We have built blockchain systems since 2022. For a tender platform, we could help with architecture, sealed-bid design, [smart contract development](/services/smart-contract-development), permissioned networks and connections to your current portal. This describes possible work. We are not claiming government procurement clients or past e-tendering deployments. Our [illustrative procurement scenario](/case-studies/case-study-blockchain-government-procurement) shows how oversight bodies could share one bid record.

## Common Questions About Blockchain E-Tendering

### How does a blockchain-based e-tendering system work?

Suppliers encrypt their bids and record a fingerprint on a shared ledger. After the deadline, several key holders open the bids, and each step of the evaluation and approval is recorded.

### Are bids stored on the blockchain?

They should not be. Keep encrypted bids in private storage and record only salted fingerprints, times and decisions.

### Can smart contracts choose the winning bid?

They can calculate a published formula. Quality, conflicts of interest, unusually low prices and legal questions need authorized people.

### Does blockchain prevent bid rigging?

No. It can show that records were not changed. It cannot detect suppliers who agreed on prices before they submitted.

### What happens if a key holder loses a share?

With a three-of-five design, any three remaining holders can still open the bids. If fewer than three shares survive, the bids cannot be opened, so plan backups and substitutes.

### Is a blockchain tender legally valid?

That depends on local procurement, electronic signature and evidence law. Using blockchain does not make a tender compliant.

## Related Guides and Services

- [Blockchain development for government](/industries/blockchain-development-government): audit trails, credentials and public records.
- [Enterprise blockchain solutions](/services/enterprise-blockchain-solutions): permissioned networks for several organizations.
- [Milestone verification](/blogs/blockchain-grant-milestone-verification): evidence and approvals after a contract or grant is awarded.

## Plan Your E-Tendering Project

Bring one recent tender, a list of the disputes it caused and the names of the bodies that would share oversight. We can help you decide whether you need split keys, a shared ledger or simply a better portal. Read about our [enterprise blockchain solutions](/services/enterprise-blockchain-solutions), or talk to us directly.

**[Book a Free Strategy Call](/contact)**

## Sources

- UNCITRAL: [Model Law on Public Procurement](https://uncitral.un.org/sites/default/files/procurement/procurem/ml-procurement-2011/2011-Model-Law-on-Public-Procurement-e.pdf) (2011), Articles 22, 40, 41, 42 and 65
- European Union: [Directive 2014/24/EU, Annex IV](https://www.legislation.gov.uk/eudr/2014/24/annex/IV), copy on legislation.gov.uk
- Multilateral development banks: [Guide for the assessment of e-procurement systems](https://thedocs.worldbank.org/en/doc/ff8055a7ae70aefefd0b08a16d8e728d-0290012024/original/Guide-for-the-Assessment-of-Electronic-Government-Procurement-Systems-Intended-for-Use-Under-MDB-Financed-Operations-FINAL-Dec-19-2023-1.pdf) (December 2023)
- United States: [FAR 14.304, late bids](https://www.acquisition.gov/far/14.304) and the [proposed rewrite](https://www.govinfo.gov/content/pkg/FR-2026-09-18/html/2026-19158.htm) of 18 September 2026, section 14.301(f). We found no final rule by 30 December 2026
- Peru: [Perú Compras on blockchain purchase orders](https://www.gob.pe/institucion/perucompras/noticias/319155-tecnologia-blockchain-genero-mas-de-176-mil-ordenes-de-compra-libres-de-ser-falsificadas-o-eliminadas) (in Spanish). We did not confirm whether it still runs today
- India: [Blockchain India Challenge](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2232339&reg=3&lang=2), Press Information Bureau (February 2026)
- World Economic Forum: [Colombia trial report](https://www3.weforum.org/docs/WEF_Blockchain_Government_Transparency_Report.pdf) and [summary article](https://www.weforum.org/stories/2020/06/governments-leverage-blockchain-public-procurement-corruption/) (June 2020)
- Technical: [NIST threshold cryptography project](https://csrc.nist.gov/projects/threshold-cryptography), [RFC 3161, time-stamp protocol](https://www.rfc-editor.org/rfc/rfc3161.txt), [Hyperledger Fabric private data](https://hyperledger-fabric.readthedocs.io/en/latest/private-data/private-data.html), [Open Contracting Data Standard](https://standard.open-contracting.org/latest/en/)
