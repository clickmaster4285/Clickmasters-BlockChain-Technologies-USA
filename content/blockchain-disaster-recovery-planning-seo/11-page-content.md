<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research in 01–07; fact-check in 06)
Page type: service page (no nav item). Engineering page for teams running blockchain products (DeFi protocols, exchanges and custodians, wallets, token issuers, appchains, enterprise and consortium networks) that need a written, tested plan to recover keys, contracts, nodes, RPC access and off-chain data after a major failure. Sits under /services/blockchain-advisory-security (pillar, which links here for "a recovery plan") and beside /services/blockchain-post-launch-support (owns "blockchain maintenance and support", monitoring and incident response).
SEO title: Blockchain Disaster Recovery Planning | ClickMasters
Meta description: Blockchain disaster recovery planning: recovery targets for nodes and data, signer and key recovery, pause runbooks, RPC failover and tested drills.
URL: /services/blockchain-disaster-recovery-planning
Breadcrumb: Home › Services › Blockchain Disaster Recovery Planning
Primary keyword: blockchain disaster recovery planning (secondary: blockchain disaster recovery, blockchain business continuity plan, RTO and RPO for blockchain, multisig signer recovery, key recovery plan, RPC failover, chain halt response, blockchain tabletop exercise, disaster recovery for validators and nodes)
Not targeted (owned elsewhere): "blockchain maintenance and support", "smart contract monitoring", "smart contract incident response" (/services/blockchain-post-launch-support), "blockchain advisory and security" (/services/blockchain-advisory-security), "crypto wallet key management" (/process/crypto-wallet-key-management), "multisig vs MPC" (/comparison/multisig-vs-hardware-vs-mpc-wallet), "blockchain monitoring setup" (/howto/how-to-set-up-blockchain-monitoring), "DeFi protocol security" (/process/defi-protocol-security), "cross-chain bridge architecture" (/process/cross-chain-bridge-architecture), "upgradeable vs immutable smart contracts" (/comparison/upgradeable-vs-immutable-smart-contracts), "Hyperledger Fabric setup" (/howto/how-to-set-up-hyperledger-fabric), "blockchain development cost" (/cost/blockchain-development-cost).
Company claims: approved "since 2022", "1,000+ projects", one project lead, client owns code/keys/data/accounts, independent audit of a frozen commit before launch (smart contract code only), four ways to work, written scope and estimate after a first call. No clients or past incidents claimed; named products (Safe, OpenZeppelin, Infura, AWS) are examples or incident subjects only, with no relationship. No uptime, recovery-time or SLA figures. Prices only as labelled starting points copied from /cost pages. Not legal advice. External facts are dated and sourced (file 06).
-->

# Blockchain Disaster Recovery Planning: Keys, Nodes and Contracts

**Blockchain disaster recovery planning is the written, tested plan for getting a blockchain product working again after a major failure: lost or compromised signing keys, a contract that has to be paused or replaced, nodes and RPC providers that go down, a chain that halts or reorganizes, and off-chain data that has to be restored. The chain keeps its own history, but almost everything around it does not. We build the plan, the controls it depends on and the drills that prove it works, for teams running DeFi protocols, exchanges, wallets, token programs, appchains and enterprise networks.**

**[Book a Free Strategy Call](/contact)** · [See what a recovery plan covers](#what-blockchain-disaster-recovery-covers)

- Building blockchain systems since 2022
- 1,000+ projects delivered
- You own the plan, the keys, the backups and every account

> - **Who this is for:** CTOs, heads of infrastructure and security, operations leads and multisig signers at teams whose product would stop, or lose funds, if a key, a node provider, a contract or a chain failed.
> - **The short version:** set a recovery time and a recovery point for each component, not one number for "the blockchain". Make sure no single person, laptop, cloud account or provider can stop recovery. Decide in advance who can pause, who can unpause and who can move funds. Then rehearse it, because the first test should not be the real event.
> - **What this page is not:** live incident handling, monitoring or day-to-day support. Those are on our [blockchain maintenance and support](/services/blockchain-post-launch-support) page. If an attack is happening now, stop reading and follow your incident runbook.

---

## What Blockchain Disaster Recovery Covers

A blockchain system is a public or shared ledger plus a lot of ordinary infrastructure. Disaster recovery has to cover both, and each part fails differently:

| Component | What can go wrong | How it is recovered | Who decides |
|---|---|---|---|
| Signing keys and signers | A key is lost, stolen or held by one person who becomes unreachable; a signer device is compromised | Rotate signers and thresholds, restore key shares or HSM backups, move funds to a new account | Key holders and the board or DAO, per the written policy |
| Smart contracts | A bug or exploit needs the contract stopped; an upgrade goes wrong | Pause, roll forward with an upgrade, or migrate to a new contract | The roles set in the contracts (guardian, admin, timelock) |
| Nodes and validators | Hardware, cloud or client failure; validator keys duplicated during failover | Rebuild or resync from snapshots; fail over without double signing | Your infrastructure team |
| RPC and data providers | A provider goes down, falls behind or follows the wrong chain | Switch to a second provider or your own node; check that sources agree | Your infrastructure team |
| Indexers and databases | Lost or corrupted off-chain data: orders, user accounts, KYC records, analytics | Restore from backups, then re-index from the chain and reconcile | Your engineering and data owners |
| The chain itself | A halt, a loss of finality, a reorganization or a sequencer outage | Pause what depends on it, wait or follow the restart, then reconcile | The chain's operators; you decide your own response |
| Bridges and third parties | A bridge, custodian, wallet interface or vendor is compromised or disappears | Caps and kill switches, a fallback route, communication to users | You, with the third party |

The ledger's history is replicated across many nodes, so it is rarely what you lose. What you lose is the ability to sign, the off-chain records that give on-chain data meaning, and time.

## Recovery Targets: RTO and RPO for Each Component

NIST's contingency planning guide, [SP 800-34 Rev. 1](https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final), defines the two numbers every plan needs. The recovery time objective (RTO) is "the maximum amount of time that a system resource can remain unavailable before there is an unacceptable impact" on other resources and business processes. The recovery point objective (RPO) is the point in time "to which mission/business process data can be recovered", given the most recent backup. Both sit inside the maximum tolerable downtime (MTD) the business owner is willing to accept.

For a blockchain product, set them per component:

| Component | What RPO means here | What drives the RTO |
|---|---|---|
| On-chain state and history | Usually nothing to restore: the chain is the record. The risk is reading it from a node that is behind or on the wrong fork | How fast you can reach a healthy node or provider |
| Off-chain databases (orders, accounts, KYC, support records) | A real RPO: anything written since the last backup or replica is lost | Restore time plus reconciliation with the chain |
| Indexers and analytics | Can be rebuilt from the chain, so the RPO is low, but rebuilding can be slow | Re-index time from the last good checkpoint or snapshot |
| Keys and key shares | Either you can still sign or you cannot. Backups decide whether loss is recoverable at all | How fast enough signers or share holders can be reached and act |
| Nodes and validators | Synced state can be rebuilt from peers or snapshots | Resync time, and the time to fail over safely |
| Frontend and APIs | Usually stateless | Redeploy time, DNS and certificates |

We do not publish standard recovery times. The right numbers come from your business impact analysis: what each hour without deposits, withdrawals, trading or minting costs you and your users, and what you have told them.

## Key and Signer Recovery

The biggest losses in recent years were about keys and signers, not about ledgers. Your plan has to answer one question for every key that matters: if this key, its holder or its device disappears tomorrow, how do we keep operating, and how do we stop someone else from using it?

- **No single point of control.** In July 2023, cross-chain bridge Multichain stopped operating. Its team said its CEO had been held by police since May, and that the servers running its MPC nodes sat in his personal cloud account, which nobody else could access ([The Block](https://www.theblock.co/post/239589/multichain-ceases-operations-as-ceos-sister-is-detained-in-china-while-holding-220-million-of-funds)). Spreading key shares across machines did not help, because one person controlled all of them.
- **Remove access you no longer use.** In March 2022, attackers used five of the nine validator keys that secured the Ronin bridge, one of them through a permission the Axie DAO had given Sky Mavis to sign on its behalf in November 2021, which was not revoked when the arrangement ended in December 2021. The theft was found six days later, when a user could not withdraw. Ronin then raised the signature threshold to eight ([The Record](https://therecord.media/more-than-625-million-stolen-in-defi-hack-of-ronin-network)).
- **Check what signers see.** On 21 February 2025 about $1.5 billion was stolen from Bybit; the FBI attributed the theft to North Korea ([FBI PSA](https://www.ic3.gov/PSA/2025/PSA250226)). The Safe Ecosystem Foundation said a compromised Safe{Wallet} developer machine led to a "disguised malicious transaction" being proposed, and found no vulnerability in the Safe contracts ([Safe statement, 28 February 2025](https://safefoundation.org/blog/safe-ecosystem-foundation-statement)). Recovery planning includes a second, independent way to verify what a transaction does before anyone signs it.

What the plan specifies for each signing setup:

| Setup | What to back up and where | How recovery works |
|---|---|---|
| Multisig (for example Safe) | Each signer's key on separate hardware; signer list and threshold documented | Remaining signers replace a lost or compromised signer with an owner swap and adjust the threshold. Safe exposes this as `swapOwner`, `removeOwner`, `addOwnerWithThreshold` and `changeThreshold`, each executed as a Safe transaction. The threshold must leave room to lose a signer without losing control |
| MPC custody | Key share backups held by different parties, in different places, under different accounts | Restore or reshare from backups with the provider's documented procedure; test it on a non-production wallet |
| HSM-held keys | Encrypted key backups and the HSM's own backup and recovery mechanism, with the quorum of administrators it requires | Restore into a replacement HSM; check that the admin quorum can actually be assembled |
| Seed phrases (treasury or deployer) | Split or duplicated copies in separate secure locations; nobody holds every copy | A documented, witnessed restore to a fresh device, then move funds if the old device may be exposed |
| Validator keys | One active signing location at a time, plus slashing protection data | Fail over only after the old machine is confirmed stopped. Two machines signing with one key can sign two different blocks or votes for the same slot, which is a slashable offence on Ethereum ([ethereum.org](https://ethereum.org/en/developers/docs/consensus-mechanisms/pos/rewards-and-penalties/)). Our [Ethereum validator recovery guide](/blogs/ethereum-validator-disaster-recovery) covers safe failover and EIP-3076 signing history |

Key custody design itself is covered in our [crypto wallet key management](/process/crypto-wallet-key-management) guide and the [multisig vs hardware vs MPC wallet comparison](/comparison/multisig-vs-hardware-vs-mpc-wallet). This page is about getting signing back after something has gone wrong.

## Contract Pause and Upgrade Runbooks

A deployed contract cannot be restored from a backup. Recovery options exist only if they were built in before launch: a pause, roles that can be replaced, an upgrade path or a migration plan. OpenZeppelin describes its `Pausable` module as "an emergency stop mechanism that can be triggered by an authorized account", and notes that functions are not pausable "by simply including this module, only once the modifiers are put in place." A pause nobody wired into the right functions does nothing.

The runbook for each contract answers:

1. **Who can pause, and how fast?** A small guardian group that can only pause, and nothing else.
2. **What does a pause stop?** New deposits, borrowing and minting usually; withdrawals are a separate, deliberate decision so users can exit when it is safe.
3. **Who can unpause?** A larger group, ideally behind a timelock, so resuming is slower and visible.
4. **How are roles replaced?** If a guardian key is lost or compromised, the admin revokes it and grants a new one without redeploying.
5. **Upgrade or migrate?** Upgradeable contracts roll forward to fixed code after independent review; immutable contracts need a migration plan for users and balances. Our [upgradeable vs immutable smart contracts](/comparison/upgradeable-vs-immutable-smart-contracts) comparison covers the trade-off.
6. **Which transactions are prepared in advance?** Pause, role revocation and fund moves drafted, decoded and checked by every signer before an emergency, so nobody is reading calldata for the first time under pressure.

### A role split that keeps recovery possible

This sketch shows the pattern: a guardian can only pause; only the admin can unpause, freeze withdrawals or replace guardians.

```solidity
// SPDX-License-Identifier: MIT
// Illustrative sketch, not tested or audited.
pragma solidity ^0.8.28;

import {AccessControl} from "@openzeppelin/contracts/access/AccessControl.sol";
import {Pausable} from "@openzeppelin/contracts/utils/Pausable.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";

/// A vault with a recovery-friendly role split:
/// - GUARDIAN_ROLE (a small, fast multisig) can only pause.
/// - DEFAULT_ADMIN_ROLE (a larger multisig, ideally behind a timelock) unpauses,
///   and grants or revokes guardians, so a lost or compromised guardian is replaced
///   without redeploying.
/// Withdrawals stay open while deposits are paused unless the admin decides otherwise,
/// so users can exit during a recovery.
contract GuardedVault is AccessControl, Pausable, ReentrancyGuard {
    using SafeERC20 for IERC20;

    bytes32 public constant GUARDIAN_ROLE = keccak256("GUARDIAN_ROLE");

    IERC20 public immutable asset;
    bool public withdrawalsFrozen;
    mapping(address => uint256) public balanceOf;

    event WithdrawalsFrozen(bool frozen);

    error WithdrawalsAreFrozen();

    constructor(IERC20 asset_, address admin, address guardian) {
        asset = asset_;
        _grantRole(DEFAULT_ADMIN_ROLE, admin);
        _grantRole(GUARDIAN_ROLE, guardian);
    }

    function deposit(uint256 amount) external whenNotPaused nonReentrant {
        balanceOf[msg.sender] += amount;
        asset.safeTransferFrom(msg.sender, address(this), amount);
    }

    function withdraw(uint256 amount) external nonReentrant {
        if (withdrawalsFrozen) revert WithdrawalsAreFrozen();
        balanceOf[msg.sender] -= amount; // reverts on underflow
        asset.safeTransfer(msg.sender, amount);
    }

    /// Fast path: any guardian can stop new deposits.
    function pause() external onlyRole(GUARDIAN_ROLE) {
        _pause();
    }

    /// Slow path: only the admin can resume.
    function unpause() external onlyRole(DEFAULT_ADMIN_ROLE) {
        _unpause();
    }

    /// Freezing exits is a separate, admin-only decision, written into the runbook.
    function setWithdrawalsFrozen(bool frozen) external onlyRole(DEFAULT_ADMIN_ROLE) {
        withdrawalsFrozen = frozen;
        emit WithdrawalsFrozen(frozen);
    }
}
```

It compiles with solc 0.8.28 and OpenZeppelin Contracts 5.4.0 with no errors or warnings. It is illustrative, not tested or audited: a real vault adds fee-on-transfer handling, accounting checks and a full test suite, and any contract holding funds goes through an independent audit of a frozen commit before launch. How pauses, limits and timelocks fit into protocol design is covered in [DeFi protocol security](/process/defi-protocol-security).

## Nodes, RPC Providers and Failover

Your users reach the chain through nodes, usually through a provider. When that layer fails, the chain is fine and your product is down.

- **A provider can follow the wrong chain.** On 11 November 2020, Infura's Ethereum API failed for several hours because some of its components were "locked to an older stable version of the go-ethereum client which encountered a critical consensus bug at block 11234873" ([Infura status page](https://status.infura.io/incidents/syvkl4pr4mk2)). Apps that relied on Infura alone showed users stale or wrong data, and exchanges paused ETH withdrawals.
- **A cloud region can take a provider with it.** From 11:48 PM PDT on 19 October to 2:20 PM PDT on 20 October 2025, AWS's N. Virginia region (us-east-1) had a DynamoDB disruption caused by "a latent race condition in the DynamoDB DNS management system" ([AWS summary](https://aws.amazon.com/message/101925)). Anything that depended on that region, directly or through a vendor, was affected.

What the plan includes:

- **At least two independent ways to read and write:** two providers on different infrastructure, or a provider plus your own node, with automatic switching.
- **Agreement checks:** compare block height and block hash across sources before trusting one, so a provider on a minority fork is detected instead of followed.
- **Client diversity and version policy:** know which client and version each node runs, and how quickly you take security releases.
- **Rebuild paths:** how long a node takes to resync from peers or from a snapshot, tested, not estimated.
- **Monitoring that reaches a person:** covered on our [blockchain monitoring and alerting](/howto/how-to-set-up-blockchain-monitoring) guide.

For permissioned networks, recovery also depends on consensus. Hyperledger Fabric's documentation says that if active Raft ordering nodes fall below a majority, "quorum will be lost and the ordering service will stop processing blocks on the channel." Fabric's ledger snapshots let a peer join a channel quickly, but the documentation is explicit that snapshots are not full backups: they exclude peer configuration such as MSPs, and private data has to be pulled from other members afterwards. A Fabric recovery plan therefore backs up identities, certificate authority data and channel configuration separately, keeps ordering nodes spread so that one site cannot take quorum away, and keeps at least one peer with full block history. Our guide to [setting up Hyperledger Fabric](/howto/how-to-set-up-hyperledger-fabric) covers the network itself.

## When the Chain Itself Stops: Halts, Finality Loss and Reorgs

Sometimes the failure is the network. You cannot fix it, but you can decide in advance how your product behaves.

| Date | What happened | Source |
|---|---|---|
| 11–12 May 2023 | Ethereum mainnet lost finality twice, for about 25 and 64 minutes, after Prysm and Teku clients struggled with old attestations. Blocks kept being produced; Lighthouse nodes were unaffected; patched client versions followed | [Analysis by Thomas Thiery](https://hackmd.io/kfBDZe9xTdObMN2gDJjXYQ), 26 May 2023 |
| 15 December 2023 | Arbitrum One stopped processing transactions for over an hour during a surge in inscription traffic | [The Block](https://www.theblock.co/post/267950/arbitrum-says-all-systems-are-operational-after-surge-of-inscriptions-caused-outage-earlier-in-day) |
| 6 February 2024 | Solana mainnet block finalization halted at 09:53 UTC because of a bug in the JIT cache; validators restarted from an agreed slot on a patched release, and the incident lasted about five hours | [Anza outage report](https://solana.com/news/02-06-24-solana-mainnet-beta-outage-report), 9 February 2024 |
| 24 February 2025 | After the Pectra upgrade on the Holesky testnet, three execution clients accepted an invalid block because of a misconfigured deposit contract address, and the testnet went without finality for about two weeks | [Sigma Prime](https://sigmaprime.io/blog/pectra-holesky-incident/); [The Block](https://www.theblock.co/post/345622/ethereums-holesky-testnet-regains-finality-after-weeks-of-disruption-amid-pectra-testing) |

On Ethereum, when the chain goes "more than four epochs without finalizing", an inactivity leak starts reducing the stake of validators that are not voting ([ethereum.org](https://ethereum.org/en/developers/docs/consensus-mechanisms/pos/rewards-and-penalties/)). On Solana, a halted cluster restarts through a coordinated procedure in which validators wait at an agreed slot for a supermajority of stake ([Anza restart guide](https://docs.anza.xyz/operations/guides/restart-cluster)). If you run validators, both belong in your runbook.

What your own system should do:

1. **Stop trusting new data automatically.** Hold crediting of deposits, pause actions that depend on fresh prices, and show users an honest status.
2. **Wait for finality, not just blocks.** During a finality loss, blocks keep coming but can still be reorganized. Raise confirmation requirements until finality returns.
3. **Follow the restart, do not guess it.** Use the chain's official instructions and versions; never restart validators on your own idea of the right slot.
4. **Reconcile afterwards.** Compare what your database recorded with the chain after the restart or reorg, and correct balances, orders and indexer data before reopening.
5. **Test upgrades where it is safe.** The Holesky incident happened on a testnet, which is the point of testnets. Run your own upgrade rehearsals on test networks before each fork.

## Bridges, Custodians and Other Third Parties

Many blockchain products depend on something they do not control: a bridge, a custodian, a wallet interface, an oracle, a cloud account. Multichain and Ronin were bridges; Bybit's loss came through a third-party wallet interface. A recovery plan lists every such dependency with:

- **What happens to your users if it stops or is compromised,** and what you pause in response.
- **Limits that cap the damage:** rate limits, per-transfer caps and allowlists on bridge and withdrawal paths, decided at design time. See [cross-chain bridge architecture](/process/cross-chain-bridge-architecture).
- **A fallback:** a second route, a manual process or an honest "closed until" message.
- **Who to call:** contacts at exchanges, stablecoin issuers, the bridge team and your auditors, plus emergency security channels such as SEAL 911, recorded in advance.
- **Exit terms:** how you get your keys, data and configuration out of a vendor if the relationship ends.

## Testing the Plan: Tabletop Exercises and Restore Drills

A plan that has never been tested is a document, not a capability. NIST SP 800-34 separates tests, training and exercises. It describes tabletop exercises as discussion-based sessions in which "a facilitator presents a scenario and asks the exercise participants questions" about roles and decisions, and functional exercises as sessions where people perform their duties in a simulated operational environment.

The drills we design and run with your team:

| Drill | Format | What it proves |
|---|---|---|
| Lost signer | Tabletop, then a live owner swap on a test multisig | The threshold still works with one signer missing, and the swap procedure is correct |
| Compromised admin key | Tabletop | Who decides to pause, who is told, and how funds are moved, in what order |
| Pause and resume | Functional, on a testnet or fork | Prepared transactions are valid, every signer can decode them, the pause stops what it should and nothing else |
| Provider outage | Functional, in staging | Failover switches automatically and the agreement checks catch a node on the wrong chain |
| Database restore | Functional | Backups restore, within the RPO and RTO you set, and reconciliation with the chain finds every gap |
| Chain halt or reorg | Tabletop with a replay of a past event | Deposits and prices stop being trusted automatically, and reopening follows reconciliation |

Exercises are written up: what worked, what failed, who owns each fix and when the plan is next reviewed. Public scenario material such as [CISA's tabletop exercise packages](https://www.cisa.gov/resources-tools/services/cisa-tabletop-exercise-packages) can be adapted for the non-blockchain parts.

## Standards and Rules We Plan Against

We use public frameworks so your plan can be checked by auditors, partners and regulators, not just by us. Checked 9 December 2026:

| Reference | What it gives a blockchain recovery plan |
|---|---|
| [NIST SP 800-34 Rev. 1](https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final) (2010) | A seven-step process: policy, business impact analysis, preventive controls, recovery strategies, the plan itself, testing and exercises, and maintenance. Also the MTD, RTO and RPO definitions used above |
| [NIST Cybersecurity Framework 2.0](https://www.nist.gov/news-events/news/2024/02/nist-releases-version-20-landmark-cybersecurity-framework) (26 February 2024) | Six functions: Govern, Identify, Protect, Detect, Respond and Recover. Recovery planning maps to Recover, and ownership of the plan to Govern |
| [NIST SP 800-61 Rev. 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final) (April 2025) | Incident response recommendations written as a CSF 2.0 profile, linking response to recovery |
| [23 NYCRR 200.17](https://www.law.cornell.edu/regulations/new-york/23-NYCRR-200.17) (New York virtual currency licensees) | A written business continuity and disaster recovery plan covering essential data, personnel, communication, backup facilities, off-site backups and third parties, tested at least annually by qualified independent internal personnel or a qualified third party |
| [23 NYCRR 500.16](https://www.law.cornell.edu/regulations/new-york/23-NYCRR-500.16) (DFS-regulated entities) | Incident response and BCDR plans tested "at a minimum annually", including the ability to restore critical data and systems from backups |

Which rules apply to you is a question for your lawyers. We are an engineering firm: we build the plan, the controls and the evidence, and we do not give legal advice or make a business compliant.

## Mistakes We Correct

These come up when we review recovery plans:

- **One recovery time for "the blockchain".** Recovery targets belong to components. Blanket figures are a guess; real targets come from your own impact analysis.
- **Backing up what can be rebuilt and missing what cannot.** Copying node databases on a schedule while identities, certificate authority data, key shares and off-chain records go unprotected.
- **Treating snapshots as backups.** A Fabric ledger snapshot, or a node snapshot, speeds up a rebuild; it is not a backup of configuration, identities or private data.
- **One person, one laptop or one cloud account.** If recovery needs someone who may be unreachable, it is not a plan.
- **Stale permissions.** Old signer permissions, vendor access and deployer keys that nobody revoked.
- **Hot standby validators with live keys.** Two machines signing with the same key is how a failover becomes a slashing event.
- **A pause that does not stop the right things,** or that nobody can trigger because the transaction was never prepared.
- **One RPC provider.** The 2020 Infura outage showed what happens when every path to the chain goes through one client version at one company.
- **A plan nobody has rehearsed.** Untested backups and untested signers are the most common gap we find.

## Who Does What

| Task | Us | You |
|---|---|---|
| Business impact analysis, recovery targets | We run the workshops and draft the analysis | You set the tolerances and approve the targets |
| Recovery plan and runbooks | We write them, per component and scenario | You approve them and own them |
| Contract controls (pause, roles, upgrade or migration path) | We design and build them; changed contract code is independently reviewed | Your signers hold the roles |
| Key and signer recovery procedures | We design them and test them on non-production accounts | Key holders keep the keys and backups; we never hold them |
| Node, RPC and data failover | We build and test it | You own the accounts with every provider |
| Tabletop exercises and restore drills | We design and facilitate them, and write the findings | Your team takes part and owns the fixes |
| Legal and regulatory questions | No role | Your counsel |

## How We Build It

You talk to one project lead from the first workshop to the last drill. We work in four ways:

- **Full build:** the analysis, plan, runbooks, contract controls, failover and drills, delivered together.
- **Team extension:** our engineers join your team for parts you choose, such as RPC failover or signer recovery procedures.
- **Architecture only:** a recovery design and runbooks for your team or vendor to implement.
- **Takeover or rescue:** we review an existing plan, or a system built by another team with no plan, and close the gaps. Inherited systems start with a [blockchain technical due diligence](/tools/blockchain-technical-due-diligence) review.

How an engagement runs:

1. **Discovery:** what you run, on which chains, with which providers, keys, signers and vendors, and what you have promised users.
2. **Impact analysis:** what each component's failure costs, and the recovery targets that follow.
3. **Plan and runbooks:** per component and scenario, with named roles, prepared transactions and contact lists.
4. **Controls:** pause and role changes in contracts, signer and key backups, failover, backups for off-chain data. Contract code changes are independently audited on a frozen commit before they go live.
5. **Drills:** tabletop and functional exercises, written up with owners and dates for every fix.
6. **Maintenance:** the plan is reviewed after every incident, signer change, network upgrade and vendor change, and at least once a year. Ongoing operations are covered by our [blockchain maintenance and support](/services/blockchain-post-launch-support) service.

You own the plan, the runbooks, the keys, the backups and every account throughout.

## Cost

None of our cost guides publishes a figure for disaster recovery planning on its own; scope depends on how many chains, contracts, signers, providers and off-chain systems you run. The running costs that recovery adds are listed elsewhere as starting points, not quotes: blockchain node hosting or provider fees of $500–$5,000 a month in our [blockchain development cost guide](/cost/blockchain-development-cost), node infrastructure for enterprise networks of $3,000–$10,000 a month in the [enterprise blockchain cost guide](/cost/enterprise-blockchain-cost), and managed monitoring of $1,000–$5,000 a month in the [DeFi development cost guide](/cost/defi-development-cost). You get a written scope and estimate after a first call.

## Related

- [Blockchain advisory and security](/services/blockchain-advisory-security) for the full security service group.
- [Blockchain maintenance and support](/services/blockchain-post-launch-support) for monitoring, incident response and upgrades.
- [Crypto wallet key management](/process/crypto-wallet-key-management) for designing custody and signing.
- [Multisig vs hardware vs MPC wallets](/comparison/multisig-vs-hardware-vs-mpc-wallet) for choosing a signing setup.
- [Smart contract audit process](/process/smart-contract-audit-process) for how changed contract code is reviewed.
- [Enterprise blockchain solutions](/services/enterprise-blockchain-solutions) for permissioned and consortium networks.
- [Ethereum validator disaster recovery](/blogs/ethereum-validator-disaster-recovery) for safe failover, slashing protection and key recovery.
- [Permissioned blockchain disaster recovery](/blogs/permissioned-blockchain-disaster-recovery) for Fabric and Besu node rebuilds, identity revocation and consortium recovery drills.
- [P2P lending servicer migration](/blogs/p2p-lending-backup-servicer-migration) for cutover, rollback and continuity when a loan portfolio moves to a backup servicer.

## FAQ

### What is blockchain disaster recovery planning?

It is the written and tested plan for restoring a blockchain product after a major failure: recovering or replacing signing keys, pausing and fixing contracts, failing over nodes and RPC providers, handling chain halts and reorgs, and restoring off-chain data. The chain keeps its own history; the plan covers everything around it.

### If the blockchain is replicated, why do we need disaster recovery?

Because replication protects the ledger, not your ability to use it. Keys can be lost or stolen, providers go down, contracts need pausing, and off-chain records such as orders, accounts and KYC data exist only in your systems. Those are what a recovery plan protects.

### What RTO and RPO should a blockchain system have?

There is no standard number. Set them per component from a business impact analysis, using NIST SP 800-34's definitions: RTO is how long a component can be unavailable before the impact becomes unacceptable, RPO is how much data you can afford to lose. On-chain state usually has nothing to restore; off-chain databases have a real RPO.

### What happens if a multisig signer loses their key?

If the remaining signers still meet the threshold, they replace the lost signer with a new owner and, if needed, adjust the threshold, all as multisig transactions. If too many signers are lost to reach the threshold, the funds cannot be moved, which is why the threshold must leave room for losses and signer health is checked regularly.

### How do we back up MPC or HSM keys?

Each key share or HSM backup is stored by a different party, in a different place, under a different account, using the provider's documented backup and recovery procedure. The restore is then tested on a non-production wallet. The Multichain collapse showed that shares spread across servers still fail if one person controls them all.

### Should every smart contract have a pause function?

Not every contract, but any contract that holds or moves user funds should have a way to limit damage, decided before launch. A good pattern separates a guardian that can only pause from an admin, behind a timelock, that can unpause or change roles. Decide in advance whether withdrawals stay open during a pause.

### What should we do if the chain halts or loses finality?

Stop trusting new data automatically: hold deposit crediting and price-dependent actions, raise confirmation requirements, and show users an honest status. Follow the chain's official restart instructions rather than guessing, then reconcile your records against the chain before reopening.

### How often should we test the plan?

After every major change, such as a new signer, provider, chain or contract upgrade, and at least once a year. Some regulators require annual testing; New York's rules for virtual currency licensees, for example, require the plan to be tested at least annually. Start with tabletop exercises and add live drills on test networks.

### Is disaster recovery the same as incident response?

No, they overlap. Incident response is detecting, containing and fixing an incident as it happens; it is covered on our blockchain maintenance and support page. Disaster recovery is restoring service and data afterwards, and the preparation that makes that possible: backups, signer recovery, failover and drills.

### Can you build a recovery plan for a system another team built?

Yes. We start with a technical due diligence review of the contracts, keys, infrastructure and vendors, then write the plan around what exists, and recommend changes where recovery is not possible today, such as a contract with no pause or a key held by one person.

## Plan Your Recovery Before You Need It

Tell us what you run, on which chains, who holds the keys and which providers you depend on. A solution architect will show you where a single failure would stop you today, which recovery targets matter most, and what the first drill should test.

**[Book a Free Strategy Call](/contact)**
