# Crypto Exchange Custody Architecture: Wallet Tiers, Withdrawal Controls and Reconciliation

An exchange has to do two things with the same assets that pull in opposite directions. Customers expect withdrawals in minutes, at any hour, which means some keys must be online and able to sign without a meeting. The business must also make sure that no single compromised server, employee or vendor can move most of what it holds. Every custody design is a decision about where to draw the line between those two goals, and how the line is enforced.

Most failures happen at the line, not at either end. Cold storage that is never touched is safe but useless. A hot wallet that holds everything is convenient until the day it isn't. The dangerous moments are in between: refilling the hot wallet from reserves, approving an unusual withdrawal, changing who is allowed to sign. In February 2025 the FBI attributed the theft of "approximately $1.5 billion USD in virtual assets" from the exchange Bybit to North Korean actors ([FBI](https://www.ic3.gov/PSA/2025/PSA250226)), a reminder that the size of a loss depends on what an attacker can reach once they are inside.

This guide is for exchange founders, institutional trading platforms, digital asset custodians, fintech teams and the engineers who build their infrastructure. It covers crypto exchange custody architecture as an operating system rather than a list of products:

- the roles of hot, warm and cold wallets, and how to size and separate them;
- how HSMs, hardware wallets, multisig and MPC differ in what they assume;
- key generation, backup and recovery as governed processes;
- deposit address management, sweeps, withdrawal approval and risk-based controls;
- cold-to-hot replenishment, reconciliation and internal accounting;
- separation of duties, monitoring, incident response, continuity and institutional requirements;
- how to test and validate the whole design.

Our service pages go deeper on individual parts. Offline procedures, key ceremonies and cold withdrawals are on [crypto exchange cold storage operations](/services/crypto-exchange-cold-storage). Device integration and clear signing are on [hardware wallet integration](/services/hardware-wallet-integration). Sub-accounts, API trading and prime features are on [institutional exchange features](/services/crypto-exchange-institutional-features). This article explains how those parts fit together.

## The Custody Problem: Availability Versus Exposure

Every key that can sign without people present is a key that malware, a compromised insider or a stolen credential could use. Every key that requires people, devices and a procedure is slow to use and, as researchers at Princeton pointed out, exposed in its own way. Their WEIS 2016 paper on exchange reserves observed that offline reserves are "endangered on access", because moving them exposes keys that are otherwise kept secured ([Jain, Felten and Goldfeder](https://weis2016.econinfosec.org/wp-content/uploads/sites/2/2016/05/WEIS_2016_paper_68-2.pdf)). Their model treats the ceiling on online reserves as an optimization: too low and the exchange refills constantly, touching offline keys more often; too high and a single online breach costs more.

That framing is the right one. Crypto custody architecture is not "cold is safe, hot is risky". It is a set of tiers, each holding as much as its job requires and no more, connected by movements that are themselves controlled, monitored and reconciled.

## Hot, Warm and Cold Wallet Roles

Most exchanges use three tiers. The names vary; the roles don't.

| | Hot | Warm | Cold |
|---|---|---|---|
| Role | Pays customer withdrawals automatically | Refills the hot tier; handles larger or unusual payouts | Holds reserves; moves rarely |
| Signing | Online, automated, within policy limits | Online or semi-online, needs human approval | Offline or air-gapped, needs a quorum of people and devices |
| Typical size driver | Expected withdrawals until the next refill | Several refills' worth, or a working day | Everything else |
| Speed | Seconds to minutes | Minutes to hours | Hours to days |
| Main exposure | Server compromise, stolen credentials, automation bugs | Approval fraud, social engineering of approvers | Compromise during access: signing devices, interfaces, ceremonies |
| Key controls | Hard balance caps, per-transaction and velocity limits, allowlists, automatic pause | Multi-person approval, destination allowlists, delays for large amounts | Quorum signing, physical and logical separation, independent verification of each transaction |
| What it must never be able to do | Send to arbitrary addresses above limits; reach warm or cold keys | Move cold reserves; change its own approval rules | Sign without a quorum; sign a transaction its signers cannot verify |

Two design rules follow from the table.

**Size each tier by its job, not by a fixed percentage.** A hot wallet should cover expected withdrawals until the next scheduled refill, plus a buffer, with a hard ceiling set in currency terms. Percentage rules break as an exchange grows: 2% of a small exchange's assets and 2% of a large one's are very different amounts at risk.

**Flows go one way unless approved.** Customer deposits sweep toward safer tiers automatically. Movement toward less safe tiers, cold to warm and warm to hot, always needs approval appropriate to the amount. No tier should be able to pull from a safer tier on its own.

## Separating Wallets: Customers, Operations and Assets

Tiers separate assets by exposure. Custody also needs separation by ownership. New York's Department of Financial Services, in guidance updated in September 2025, expects a custodian to "separately account for and segregate customer virtual currency from the corporate assets" of the custodian, and to treat customer virtual currency "as belonging solely to customers" ([NYDFS](https://www.dfs.ny.gov/industry-guidance/industry-letters/il20250930-updated-guidance-custodial-structures)). Customer assets may be held in separate on-chain wallets per customer, or in omnibus wallets "that contain only virtual currency of customers", with "a clear internal audit trail" of each customer's holdings.

Whether or not an exchange is supervised by NYDFS, the structure is sound engineering:

- **Customer omnibus wallets** per asset and tier, holding only customer funds.
- **Corporate wallets** for the exchange's own treasury, fees and market-making inventory, never mixed with customer funds.
- **Operational wallets** for gas and fees, funded from corporate wallets, so that paying network fees never draws on customer balances.
- **Per-chain and per-asset separation**, so that a fault in one chain's integration cannot spend assets on another.

Institutional clients often want stronger separation still: segregated wallets in their own name, or assets held with a third-party custodian and traded against through off-exchange settlement, which our guide to [institutional crypto exchange architecture](/blogs/institutional-crypto-exchange-architecture) covers.

## Signing Technologies: Different Tools, Different Assumptions

HSMs, hardware wallets, multisig and MPC are often listed as if they were interchangeable. They are not. Each moves trust to a different place, and none is secure on its own.

| Approach | What it protects | What you still have to trust | Operational trade-offs |
|---|---|---|---|
| Hardware security module (HSM) | Keys never leave tamper-resistant hardware; signing needs authenticated access | Whoever and whatever can send signing requests to it; its configuration and access policies; the vendor's firmware | Strong for automated signing at scale; one HSM cluster is still one administrative domain |
| Hardware wallet | Keys stay on a small device; a person confirms on its screen | That the device shows what is really being signed; device supply chain; where seed backups are kept | Good for human approvers and smaller holdings; slow and manual at volume |
| On-chain multisig | Several independent keys must sign; rules are enforced by the chain or contract | The contract code and its upgrade path; that each signer verifies independently; the interface signers use | Transparent and auditable; behavior differs per chain; changes cost on-chain transactions |
| MPC (threshold signatures) | No full key ever exists in one place; a threshold of parties computes each signature | The protocol and its implementation; the policy engine that tells parties what to sign; share refresh and backup procedures | Works across chains with one signature format; the policy layer becomes the critical control |

The common thread: every approach eventually asks a person or a policy engine "should this be signed?" If that question can be answered wrongly, by a compromised interface, a misleading display or a flawed rule, the cryptography underneath does not help. Trail of Bits warns that "traditional cold storage operates on a dangerous premise: if you control the keys, you control the funds", and argues for cold wallets built from "purpose-built contracts that perform only specific, predefined actions" ([Trail of Bits](https://blog.trailofbits.com/2025/09/05/safer-cold-storage-on-ethereum/)). Our comparison of [multisig, MPC and hardware wallets](/comparison/multisig-vs-hardware-vs-mpc-wallet) goes into the choice in more detail.

Most production designs combine approaches: HSM or MPC for the hot tier's automated signing, multisig or MPC with human approvers on hardware devices for warm and cold. The [hardware wallet integration](/services/hardware-wallet-integration) page covers how approver devices are connected and why clear signing, where the device shows decoded transaction details rather than raw data, matters for every human signature.

## Key Generation, Storage, Backup and Recovery

Keys are created once and must stay safe for years. Treat each stage as a governed process with records, not a technical step:

- **Generation.** Keys or key shares are created in a controlled ceremony, with several people present, documented software and hardware, and a record of the resulting public keys and addresses. The procedure itself, including environment preparation and witnessing, belongs in the cold storage runbook described on our [cold storage operations](/services/crypto-exchange-cold-storage) page.
- **Storage.** Each key or share sits in hardware appropriate to its tier, under the control of a named custodian, in a location separated from the others by geography and organization.
- **Backup.** Backups are themselves secrets. They should be split or encrypted so that no single backup location can reconstruct a key, and their locations and holders should be recorded and reviewed.
- **Recovery.** A recovery procedure that has never been executed is an assumption. Rehearse it in a test environment on a schedule, including the case where some custodians are unavailable.
- **Rotation and retirement.** When a custodian leaves, a device is lost or a share may have been exposed, the affected keys are replaced and funds moved under a new quorum. With MPC, shares can often be refreshed without changing the address; with multisig, the signer set changes on-chain.

Our page on [crypto wallet key management](/process/crypto-wallet-key-management) covers HSM, MPC and multisig key handling in more depth.

## Deposit Address Management and Sweeps

Deposits are where customer activity enters custody. The design choices:

- **Per-customer deposit addresses** make attribution straightforward. On account-based chains such as Ethereum, each address then holds a balance that must be swept, and sweeping needs gas.
- **Shared addresses with a memo or tag** suit some chains and reduce sweeping, but deposits with a missing or wrong tag need a recovery process.
- **Derivation records.** Every deposit address must trace back to a key the exchange controls, with its derivation path recorded. An address the exchange cannot sign for is a liability.
- **Confirmation policy per chain.** Credit deposits only after a number of confirmations, or finality, set per chain and per amount, and handle reorganizations explicitly.
- **Sweeps.** Deposit balances move to the hot tier or directly toward warm and cold on a schedule or threshold. Sweeps are automated outbound transactions, so they need the same limits and destination allowlists as withdrawals: a sweep should only ever reach the exchange's own wallets.
- **Screening.** Incoming funds pass through blockchain analytics before they are credited, with a defined process for funds that are flagged.

## Withdrawal Workflows and Risk-Based Controls

A withdrawal passes through several independent checks before anything is signed. The principle is that the system that decides whether a withdrawal is allowed is separate from the system that signs it, and the signer enforces its own limits even if the decision layer is wrong.

1. **Account checks.** Authentication strength, recent security changes on the account (new device, password reset, new API key), and any holds.
2. **Destination checks.** Allowlisted address, first-time destination, address screening, and checks for addresses that resemble the customer's previous destinations.
3. **Risk scoring.** Amount, velocity against the customer's history, account age and behavior, combined into a score that routes the request.
4. **Routing.** Low-risk, small withdrawals go to automated hot signing. Larger or higher-risk withdrawals wait for review, a delay, or warm-tier signing with human approval.
5. **Signing policy.** The signer independently checks per-transaction limits, rolling velocity limits and the tier's balance cap before signing.
6. **Broadcast and monitoring.** The transaction is tracked to confirmation, and failures or replacements are handled without double payment.

An illustrative routing table, with thresholds that each exchange sets from its own volumes and risk appetite:

| Withdrawal profile | Route | Additional controls |
|---|---|---|
| Small, allowlisted destination, normal velocity | Automated hot signing | Per-transaction and rolling limits enforced by the signer |
| Medium, or first-time destination | Hot signing after a delay or a single review | Customer notification; cancel window |
| Large, unusual pattern, or recent account changes | Manual review, then warm-tier signing | Two-person approval; out-of-band customer confirmation |
| Exceeds tier caps or triggers a security alert | Held | Investigation; may need cold replenishment or refusal |

## Cold-to-Hot Replenishment

Replenishment is the most sensitive routine operation in custody: it is the moment reserves are accessed. Design it so that the routine case is boring and the unusual case is obvious.

- **Triggers.** A lower threshold on the hot tier (refill) and an upper threshold (sweep the excess back), set in currency terms per asset. Refill from warm first; warm refills from cold less often and in larger, planned amounts.
- **Fixed destinations.** Movements from cold and warm may only go to pre-registered exchange wallets. A change to that list is itself a governed change, with its own approvals and delay.
- **Independent verification.** Each approver checks the destination and amount on a trusted display, against an independent record of what the transfer should be, before signing.
- **Time delays and monitoring.** Where the chain allows, cold transfers pass through a timelock that monitoring can reconcile and, if something is wrong, cancel. Trail of Bits describes time-locks that "can be used by monitoring infrastructure to reconcile on-chain activity".
- **Expected-transfer records.** Before signing, the treasury system records the expected transfer. Monitoring alerts on any movement from warm or cold that does not match one.

## Wallet Reconciliation and Internal Accounting

The exchange's internal ledger records who owns what. The blockchain records what the exchange's wallets hold. Reconciliation proves the two agree:

- **Assets versus liabilities.** For each asset, the sum of on-chain balances across all customer wallets and tiers, plus assets held with sub-custodians, must cover the sum of customer balances in the ledger. Corporate holdings are tracked separately.
- **Transaction matching.** Every on-chain movement matches a ledger event (deposit credit, withdrawal, sweep, refill, fee) and vice versa. Unmatched items are investigated, not netted away.
- **In-flight items.** Withdrawals signed but unconfirmed, deposits awaiting confirmation and replacements of stuck transactions are tracked as distinct states.
- **Frequency.** Continuous for hot wallets, at least daily for all tiers, with exceptions escalated. The cold storage service page sets out a schedule for balance verification, signing tests and third-party review.
- **Customer-facing proof.** Some exchanges publish proof-of-reserves attestations. They are useful only if they also account for liabilities, and they do not replace internal reconciliation.

## Access Control and Separation of Duties

Most of the controls above assume that the people who request, approve, sign and change rules are different people. Write that down and enforce it in systems:

- **Initiate, approve, sign, broadcast** are separate roles. No one person can complete a transfer from warm or cold alone.
- **Changing policy is a different job from using it.** Limits, allowlists, approver lists and signer sets change only through a governed process with its own approvals and delays, recorded and reviewed.
- **Engineering access is separate from production custody.** Developers who can deploy code to the withdrawal service should not hold approval rights, and deployments to custody components need review by someone else.
- **Vendors are part of the access map.** Custody providers, wallet software, analytics and cloud providers each have some path into the system; list them, limit them and monitor them.
- **Joiners and leavers.** Signer and approver lists are reviewed regularly, and departures trigger the rotation procedure immediately.

## Monitoring, Audit Trails and Incident Response

Monitoring should be able to answer, at any moment, whether every movement of funds was expected:

- **Balance and flow alerts** per wallet and tier, against caps and expected-transfer records.
- **Policy events**, including every change to limits, allowlists, approvers and signers, alerted to people outside the team that made it.
- **Signing activity**, with who approved what, on which device, and when.
- **Tamper-evident logs** kept separate from the systems they record.

Incident response for custody needs predefined actions that can be taken quickly by a small number of people: pause automated withdrawals, freeze sweeps and refills, revoke specific credentials, and move remaining hot funds to safer tiers. Each action should be safe to take on suspicion and simple to reverse. The full playbook, including who decides, how customers and regulators are informed and how forensics is preserved, should be rehearsed before it is needed.

## Disaster Recovery and Business Continuity

Custody continuity has two failure modes: being unable to sign when you need to, and being forced to sign under pressure. Plan for both:

- **Loss of infrastructure.** Hot signing services run in more than one location, with the ability to rebuild from documented configuration.
- **Loss of people or devices.** Quorums are set so that the unavailability of some custodians, a site or a region still leaves enough signers, without lowering the quorum.
- **Loss of a provider.** If a custody or MPC vendor becomes unavailable, there is a documented and tested path to move funds under the exchange's own control.
- **Emergency access.** A last-resort procedure exists for when normal signers cannot act, with governance controls around its use; the cold storage page outlines one.

Our [blockchain disaster recovery planning](/services/blockchain-disaster-recovery-planning) service covers recovery objectives, runbooks and drills for these scenarios.

## Institutional Custody Requirements

Institutional clients and their auditors look past the technology to the operating model:

- **Legal segregation and titling.** NYDFS's 2025 guidance expects customer virtual currency never to be "treated as collateral for the proprietary obligations" of the custodian, and sets conditions for using sub-custodians, including approval before new arrangements.
- **Independent assurance.** Reports on controls, such as SOC 1 or SOC 2 examinations, and periodic third-party reviews of key management and signing procedures.
- **Account structures.** Sub-accounts, segregated wallets and reporting per client, described on our [institutional exchange features](/services/crypto-exchange-institutional-features) page.
- **Policies on paper.** Documented custody, key management, access, incident and continuity policies that match what the systems actually enforce.
- **Insurance and disclosures.** What is covered, under which conditions, and what customers are told about how their assets are held.

These are not checklists to satisfy once. They describe the evidence an institution needs to trust the exchange with assets, and that evidence has to be refreshed as the system changes.

## Security Testing and Custody Architecture Validation

A custody design should be tested against the failures it claims to survive, not only for the happy path:

- **Policy tests.** Attempt withdrawals above limits, to non-allowlisted destinations, at high velocity and after recent account changes; each must be blocked or routed as designed, by the signer as well as the decision layer.
- **Separation tests.** Confirm that no single role, credential or vendor path can complete a transfer from warm or cold, or change a policy without the required approvals.
- **Recovery drills.** Restore a signing capability from backups in a test environment with some custodians missing.
- **Reconciliation tests.** Inject mismatches (a missing deposit, a duplicate withdrawal, an unexpected outbound transfer) and confirm they are detected and escalated.
- **Independent review.** Penetration testing of the custody services and their interfaces, review of smart contract wallets, and assessment of signing procedures by people outside the team that built them.

Our [crypto wallet security testing checklist](/blogs/crypto-wallet-security-testing-checklist) lists wallet-level tests for keys, signing, recovery and multisig workflows that apply to exchange custody as well.

## Frequently Asked Questions

### What is crypto exchange custody architecture?

It is the design of how an exchange holds, moves and accounts for the crypto assets it controls: which wallets exist and how much each holds, how keys are generated and protected, who can approve and sign each kind of transfer, how deposits and withdrawals flow between tiers, and how on-chain balances are reconciled against customer ledgers.

### What is the difference between hot, warm and cold wallets on an exchange?

Hot wallets sign automatically and pay routine withdrawals. Warm wallets need human approval and refill the hot tier or handle larger payouts. Cold wallets hold reserves offline and need a quorum of people and devices to sign. Each tier should hold only what its job requires and should not be able to pull funds from a safer tier on its own.

### How much should an exchange keep in its hot wallet?

Enough to cover expected withdrawals until the next scheduled refill, plus a buffer, with a hard cap set in currency terms rather than a fixed percentage of assets. Research on exchange reserves treats the cap as a trade-off: a lower cap reduces what a breach can take but means accessing offline keys more often.

### Is MPC better than multisig for exchange custody?

Neither is better in general. Multisig enforces approval rules on-chain and is easy to audit, but works differently on each chain. MPC produces ordinary signatures on most chains and avoids any full key existing in one place, but shifts trust to the protocol implementation and the policy engine. Many exchanges use both, in different tiers.

### How do exchanges secure withdrawals?

By separating the decision to allow a withdrawal from the act of signing it. A risk engine checks the account, destination, amount and velocity and routes the request; the signer enforces its own limits independently. Larger or unusual withdrawals need human approval, delays or signing from a warmer tier.

### How do exchanges prove they hold customer assets?

Internally, by reconciling on-chain balances across all wallets against customer balances in the ledger, continuously for hot wallets and at least daily for all tiers. Externally, some publish proof-of-reserves attestations, which are meaningful only when they also account for liabilities and are reviewed independently.

## Where ClickMasters Fits

We design and build exchange custody systems around the controls in this guide: wallet tiering and segregation, deposit and sweep services, withdrawal risk engines and signing policies, replenishment workflows with fixed destinations and expected-transfer records, reconciliation against the exchange ledger, and integration with HSMs, MPC providers and hardware approver devices. We document the policies the systems enforce, and we recommend independent security review before launch. We don't promise that any architecture is unbreakable; we build custody so that a single failure stays small and every movement can be explained.

## Related Guides and Services

- [Crypto exchange cold storage operations](/services/crypto-exchange-cold-storage) for key ceremonies, cold withdrawal procedures, audits and emergency access.
- [Hardware wallets for exchange approvers](/services/hardware-wallet-integration) for device integration, clear signing and address verification.
- [Prime brokerage and institutional features](/services/crypto-exchange-institutional-features) for sub-accounts, FIX connectivity and institutional workflows.
- [Multisig vs MPC vs hardware wallet](/comparison/multisig-vs-hardware-vs-mpc-wallet) for choosing a signing approach.
- [Crypto wallet key management](/process/crypto-wallet-key-management) for HSM, MPC and multisig key handling.
- [Institutional crypto exchange architecture](/blogs/institutional-crypto-exchange-architecture) for matching, risk controls and off-exchange settlement.
- [Crypto exchange development](/services/crypto-exchange-development) for the full exchange build.

## Plan Your Custody Architecture

Tell us which assets and chains you support, your expected withdrawal volumes and the custody providers you use or are considering. On a free strategy call we will outline a tier structure, signing approach and control set, and identify where your current design concentrates risk.

## Sources

- FBI: [North Korea Responsible for $1.5 Billion Bybit Hack](https://www.ic3.gov/PSA/2025/PSA250226) (Public Service Announcement I-022625-PSA, 26 February 2025).
- New York State Department of Financial Services: [Updated Guidance on Custodial Structures for Customer Protection in the Event of Insolvency](https://www.dfs.ny.gov/industry-guidance/industry-letters/il20250930-updated-guidance-custodial-structures) (30 September 2025).
- Samvit Jain, Edward Felten and Steven Goldfeder: [Determining an Optimal Threshold on the Online Reserves of a Bitcoin Exchange](https://weis2016.econinfosec.org/wp-content/uploads/sites/2/2016/05/WEIS_2016_paper_68-2.pdf) (WEIS 2016).
- Trail of Bits: [Safer cold storage on Ethereum](https://blog.trailofbits.com/2025/09/05/safer-cold-storage-on-ethereum/) (September 2025).
