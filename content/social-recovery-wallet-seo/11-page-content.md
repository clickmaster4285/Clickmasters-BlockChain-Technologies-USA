<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research in 01–07; fact-check in 06)
Page type: service depth page under /services/crypto-wallet-development (no nav item; not a pillar child). The wallet hub links "social recovery" here twice and its linking plan (crypto-wallet-development-seo/08 ~15) names this URL the "Satellite page on guardian recovery"; /services/biometric-wallet-authentication hands guardian recovery here from its "Recovery When a Device Is Lost" list and Related list; /solution lists it as "Social recovery wallets".
SEO title: Social Recovery Wallet Development | ClickMasters
Meta description: Social recovery wallet development: guardians who can replace a lost key but not spend, recovery delays, Safe and ERC-7579 modules, and EIP-7702 limits.
URL: /services/social-recovery-wallet
Breadcrumb: Home › Services › Social Recovery Wallet
Primary keyword: social recovery wallet (secondary: social recovery wallet development, guardian recovery, smart account recovery, ERC-4337 social recovery, wallet recovery without a seed phrase, recovery delay / time lock, Safe recovery module, ERC-7579 recovery module, email recovery guardians, EIP-7702 recovery)
Not targeted (owned elsewhere): "crypto wallet development" / "smart account wallet development" / MPC wallet (/services/crypto-wallet-development), "passkey wallet" / "passkey wallet recovery" / "biometric wallet authentication" (/services/biometric-wallet-authentication), "hardware wallet integration" (/services/hardware-wallet-integration), "crypto wallet key management" (/process/crypto-wallet-key-management), "multisig vs MPC vs hardware wallet" (/comparison/multisig-vs-hardware-vs-mpc-wallet), "custodial vs non-custodial wallet" (/comparison/custodial-vs-non-custodial-wallet), "Web3 mobile app development" (/services/web3-mobile-app-development), "crypto wallet push notifications" (/services/crypto-wallet-push-notifications), "blockchain disaster recovery" (/services/blockchain-disaster-recovery-planning), "crypto wallet development cost" (/cost/crypto-wallet-development-cost).
Company claims: approved "since 2022", "1,000+ projects", US focus, one project lead, client owns code/keys/accounts, independent audit of a frozen commit before launch, four ways to work, written scope and estimate after a first call. No wallet clients or past projects claimed; every named wallet, module and vendor is a public example with no relationship. Price: labelled starting points copied from /cost/crypto-wallet-development-cost and /cost/web3-development-cost. Not used: client names, NDA, fixed price, 24/7, uptime, awards, "compliant". Not legal advice; ClickMasters is an engineering firm. External facts are dated and sourced (file 06).
-->

# Social Recovery Wallet Development: Guardians and Recovery Delays

**A social recovery wallet is a smart contract wallet with one signing key for everyday use and a set of guardians (the owner's other devices, trusted people or a recovery service) who can together replace that key if it is lost. Guardians cannot spend the funds, and a recovery waits out a delay during which the owner can cancel it. We design and build social recovery for US wallet teams, fintech and consumer apps: the account contracts, the guardian and recovery flows, and the alerts that make the delay work.**

**[Book a Free Strategy Call](/contact)** · [See what social recovery protects against, and what it does not](#what-social-recovery-protects-against-and-what-it-does-not)

- Building blockchain systems since 2022
- 1,000+ projects delivered
- You own the account contracts, keys and recovery services

> - **Who this is for:** product and engineering leads at wallet apps, fintech and consumer apps that hold user funds in self-custody, and teams replacing seed phrase backups.
> - **The short version:** social recovery fixes a lost key, not a stolen one. It needs a smart account (or an EIP-7702 delegated address, with limits), a guardian set people will actually keep, a delay long enough for the owner to notice, and alerts that reach them.
> - **What this page is not:** a guide to passkeys (see [biometric wallet authentication](/services/biometric-wallet-authentication)) or to wallet development in general (see our [crypto wallet development services](/services/crypto-wallet-development)). Nothing here is legal advice.

---

## How a Social Recovery Wallet Works

Vitalik Buterin set out the model in his January 2021 post ["Why we need wide adoption of social recovery wallets"](https://vitalik.eth.limo/general/2021/01/11/recovery.html): a single "signing key" approves transactions, and a set of guardians, of whom "a majority can cooperate to change the signing key of the account." The same post named Argent and Loopring as the two major wallets that had built it by then. Checked 10 December 2026.

The parts, as we build them:

| Part | What it does | Who holds it |
|---|---|---|
| Smart account | Holds the funds and checks every transaction against the current signing key. Its address never changes, even after recovery | The account contract on chain |
| Signing key | Signs everyday transactions. Often a key in the phone's secure hardware or a passkey | The owner |
| Guardians | Can approve replacing the signing key with a new one. Cannot send funds | The owner's other devices, trusted people, an institution or a recovery service |
| Threshold | How many guardians must agree, for example 2 of 3 or 3 of 5 | Set by the owner |
| Recovery delay | Time between the threshold being reached and the new key taking over | Set in the contract or module |
| Cancel | Lets the owner stop a recovery during the delay, if they still hold the key | The owner |

A recovery runs in four steps:

1. The owner loses the phone and installs the wallet on a new one, which creates a new signing key.
2. Guardians approve replacing the old key with the new one. When enough of them have approved, the delay starts.
3. The wallet alerts the owner's other devices and email. If the owner did not ask for this, they cancel.
4. When the delay ends, anyone can finish the recovery. The new key controls the same account, with the same address and funds.

The guardians never see the new key and never hold the funds. What they hold is the power to change who controls the account, which is why the delay and the alerts matter as much as the guardians.

## What Social Recovery Protects Against, and What It Does Not

Social recovery is often sold as the answer to every way a wallet can go wrong. It answers one of them well:

| What happens | Does social recovery help? | Why |
|---|---|---|
| Phone lost, broken or reset | Yes | This is what it is for. Guardians move control to a new key |
| Seed phrase or backup lost | Yes | There is no seed phrase to lose; the guardians are the backup |
| Signing key stolen | Not on its own | A thief with the key can drain the account at once, long before any delay ends, and can cancel the owner's recovery. Recovery helps only if limits slow the thief down: spending limits, a delay on large transfers or a second signer for them |
| Guardians collude or are hacked | Partly | The delay and alerts give the owner time to cancel. If the owner has also lost the key, nobody can cancel |
| Owner tricked into approving a transaction | No | The owner's key signed it. Recovery does not reverse transactions |
| Guardians unreachable | No | Recovery needs the threshold. A guardian set nobody maintains fails when it is needed |
| Owner dies or is incapacitated | Only if planned | Guardians can move control to an heir, but only if that is agreed and the heir's legal right is clear. That is a matter for counsel |

The row that matters most is the third. Recovery wallets are often described as if guardians "cannot directly access funds" and recovery protects against compromise. Neither holds. A thief with the signing key does not need the guardians, and a majority of guardians who replace the key can spend the funds once the delay passes. We design the limits, delays and alerts around both cases.

## Choosing Guardians and the Threshold

A guardian is any address that can sign an approval: a wallet, a smart account, a hardware wallet or a service. Buterin's post suggests "at least 3 (or a much higher number)" guardians and names three kinds: the holder's own other devices or paper mnemonics, friends and family, and institutions that sign once they confirm a phone number or email. What we look at with your product team:

- **Mix the kinds.** One guardian from each kind survives more failures than three hot wallets on the same person's phone.
- **Guardians do not have to hold crypto.** Email guardians can approve with a verified email, using ZK Email's recovery module, which works with ERC-7579 accounts such as a 7579 Safe ([ZK Email docs](https://docs.zk.email/account-recovery/setup), updated 9 September 2026). Some services act as an email or SMS guardian; Candide's documentation says it runs one and advises using it "as one guardian among several" ([Candide docs](https://docs.candide.dev/wallet/plugins/recovery-with-guardians/), updated 25 November 2026). We have no relationship with either.
- **The threshold is a trade-off.** A higher threshold makes collusion harder and recovery slower. 2 of 3 is a common default; a single guardian with a threshold of 1 hands that guardian the account after the delay.
- **Privacy.** Guardian addresses stored in plain form are public on chain. Buterin's post notes guardians "do not need to know each other's identities" and suggests storing a hash of the list instead; the design choice depends on your users.
- **Upkeep.** People change phones and lose touch. The wallet reminds owners to check their guardians and shows which ones have not responded to a test.
- **Guardian changes are delayed too.** If adding or removing guardians takes effect at once, a thief with the key can swap in their own. Changes should wait as long as a recovery would.
- **Never let one service meet the threshold.** In June 2024 attackers defeated the two-factor check behind Loopring's Official Guardian service and took an estimated $5 million from wallets that relied on that service alone; Loopring's postmortem counts 58 affected wallets ([Halborn analysis](https://www.halborn.com/blog/post/explained-the-loopring-hack-june-2024)). Loopring's own guidance had already advised setting at least three guardians. A guardian service is useful as one approval among several, never as the only one.
- **Guardians verify the person, not the message.** The usual attack on social recovery is social engineering: someone posing as the owner asks guardians to approve "my new phone". Guardians should confirm by calling the owner on a number they already know, not by replying through the channel the request came from, and the wallet should show each guardian which new key they are approving.

## The Recovery Delay: How Long, and Who Can Cancel

The delay is the owner's only defence against guardians acting without them. Too short and a stolen phone plus two colluding guardians wins; too long and a user who lost a phone waits weeks for their money. Published defaults vary widely (checked 10 December 2026; no relationship with any provider named):

| Implementation | Delay | Cancel | Source |
|---|---|---|---|
| Safe{Wallet} account recovery (Safe{RecoveryHub}) | Default 28 days; the interface also offers options such as 7, 14 or 56 days. Optional expiry window after the delay | Current signers can cancel during the delay and after it expires; after the delay "any account" can execute | [Safe Help Center](https://help.safe.global/en/articles/110656-account-recovery-with-safe-recoveryhub) |
| Candide Social Recovery Module for Safe | 3, 7 or 14 days, chosen by module address. Its consumer guidance suggests 7 days for synced passkeys and 3 days for device-bound passkeys | The owner can cancel during the grace period; in v0.2.0, changing guardians or the threshold also cancels a recovery in progress | [Candide docs](https://docs.candide.dev/wallet/plugins/recovery-with-guardians/) |
| OpenZeppelin `ERC7579DelayedExecutor` (community contracts) | Set by the integrator | Gives a window to "detect and cancel suspicious recovery attempts" | [OpenZeppelin docs](https://docs.openzeppelin.com/community-contracts/account-modules) |

Safe's help page also states the reason for the delay plainly: a Safe recoverer "can bypass any threshold and propose ownership changes." Whatever the length, a delay only works if the owner hears about the recovery. We build alerts to every device and email the owner has registered, from contract events, as covered on our [crypto wallet push notifications](/services/crypto-wallet-push-notifications) page.

## Recovery Architectures: Custom Account, Safe, ERC-7579 or EIP-7702

Where the recovery logic lives decides what it can do and who has audited it:

| Architecture | How recovery works | Fits | Watch for |
|---|---|---|---|
| **Custom ERC-4337 account** | Guardian, threshold and delay logic written into your own account contract | Wallets that need a recovery flow no module offers | All of it is new code to audit. [ERC-4337](https://eips.ethereum.org/EIPS/eip-4337) is Final and leaves validation, and so recovery, to the account |
| **Safe with a recovery module** | A module added to a Safe account: Candide's Social Recovery Module (audited by Ackee, and Certora's findings fixed in v0.2.0, per Safe and Candide), or Safe{Wallet}'s recoverer with the Zodiac Delay Modifier | Teams that want a widely used account and an existing, audited recovery path | Module versions: Candide warns accounts on v0.1.0 must keep their own module address |
| **ERC-7579 modular account** | A recovery module (validator or executor) installed on any [ERC-7579](https://eips.ethereum.org/EIPS/eip-7579) account; examples include OpenZeppelin's community account modules and ZK Email's universal email recovery module | Wallets that want to swap recovery methods without redeploying the account | ERC-7579 is still a Draft; check each module's audit status yourself |
| **EIP-7702 delegated address** | A user's existing address delegates to smart account code that adds guardians | Existing users who will not move funds to a new address | The original key is never retired (below) |

### The EIP-7702 limit

[EIP-7702](https://eips.ethereum.org/EIPS/eip-7702) (Final; live since Ethereum's Pectra upgrade) lets an ordinary address run smart account code, so it can gain guardians without changing address. But as ethereum.org puts it, "the private key of the EOA retains full control over the account after the delegation" ([ethereum.org](https://ethereum.org/roadmap/pectra/7702/), updated 2 December 2026). Guardians can recover access for a user who lost the key; they cannot lock out someone else who has it. A thief with the old key can still send transactions and point the address at different code. [EIP-7851](https://eips.ethereum.org/EIPS/eip-7851), which would let account code permanently disable that key, is a Draft. For a user whose key has leaked, the fix is still a new account.

## A Guardian Recovery Account in Solidity

Recovery contracts we review often fail to compile, for example by inheriting `ReentrancyGuard` without importing it. Others compile but do not work: with no constructor, the owner and threshold are never set and no guardian can be added; `delete` on a struct containing a mapping leaves every old approval in place, so a guardian who has approved once can never approve again; any one guardian can wipe the others' approvals by starting a new request; and once one recovery has run, no later recovery can start.

This sketch builds on OpenZeppelin Contracts 5.4.0's ERC-4337 `Account`, an ECDSA signer and ERC-7821 batch execution. Approvals are counted per proposed key, so one guardian cannot reset the others, and every change to guardians, the threshold or the key starts a new epoch that voids older approvals:

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import {Account} from "@openzeppelin/contracts/account/Account.sol";
import {ERC7821} from "@openzeppelin/contracts/account/extensions/draft-ERC7821.sol";
import {SignerECDSA} from "@openzeppelin/contracts/utils/cryptography/signers/SignerECDSA.sol";

/// Illustrative sketch, not tested or audited. An ERC-4337 smart account
/// with one signing key and guardians who can replace that key, but
/// never move funds. Recovery needs `threshold` guardian approvals for
/// the same new key, then waits RECOVERY_DELAY so the owner can cancel.
contract GuardianRecoveryAccount is Account, SignerECDSA, ERC7821 {
    uint256 public constant RECOVERY_DELAY = 7 days;

    mapping(address => bool) public isGuardian;
    uint256 public guardianCount;
    uint256 public threshold;

    /// Any change to guardians, the threshold or the signer starts a new
    /// epoch, which voids every approval given in an earlier one.
    uint256 public epoch;
    mapping(bytes32 => uint256) public approvals;
    mapping(bytes32 => mapping(address => bool)) public approvedBy;
    mapping(bytes32 => uint256) public readyAt;

    event GuardianAdded(address indexed guardian);
    event GuardianRemoved(address indexed guardian);
    event ThresholdChanged(uint256 threshold);
    event RecoveryApproved(address indexed guardian, address indexed newSigner, uint256 approvals);
    event RecoveryScheduled(address indexed newSigner, uint256 readyAt);
    event RecoveryCancelled(uint256 epoch);
    event SignerRecovered(address indexed oldSigner, address indexed newSigner);

    constructor(address signer_, address[] memory guardians_, uint256 threshold_) SignerECDSA(signer_) {
        for (uint256 i = 0; i < guardians_.length; i++) {
            _addGuardian(guardians_[i]);
        }
        _setThreshold(threshold_);
    }

    // ---- Owner actions: run as a UserOperation signed by the current key ----

    function addGuardian(address guardian) external onlyEntryPointOrSelf {
        _addGuardian(guardian);
        _newEpoch();
    }

    function removeGuardian(address guardian) external onlyEntryPointOrSelf {
        require(isGuardian[guardian], "not a guardian");
        require(guardianCount - 1 >= threshold, "below threshold");
        isGuardian[guardian] = false;
        guardianCount--;
        emit GuardianRemoved(guardian);
        _newEpoch();
    }

    function setThreshold(uint256 threshold_) external onlyEntryPointOrSelf {
        _setThreshold(threshold_);
        _newEpoch();
    }

    /// The owner, if they still hold the key, cancels any recovery in progress.
    function cancelRecovery() external onlyEntryPointOrSelf {
        _newEpoch();
    }

    // ---- Guardian actions ----

    /// A guardian approves replacing the signing key with `newSigner`.
    /// Approvals for different keys are counted separately, so one
    /// guardian cannot reset the others by proposing a different key.
    function approveRecovery(address newSigner) external {
        require(isGuardian[msg.sender], "not a guardian");
        require(newSigner != address(0), "zero signer");
        bytes32 id = recoveryId(newSigner);
        require(!approvedBy[id][msg.sender], "already approved");
        approvedBy[id][msg.sender] = true;
        uint256 count = ++approvals[id];
        emit RecoveryApproved(msg.sender, newSigner, count);
        if (count == threshold) {
            readyAt[id] = block.timestamp + RECOVERY_DELAY;
            emit RecoveryScheduled(newSigner, readyAt[id]);
        }
    }

    /// Anyone can finish a recovery once the delay has passed.
    function executeRecovery(address newSigner) external {
        uint256 t = readyAt[recoveryId(newSigner)];
        require(t != 0 && block.timestamp >= t, "not ready");
        address oldSigner = signer();
        _setSigner(newSigner);
        _newEpoch();
        emit SignerRecovered(oldSigner, newSigner);
    }

    function recoveryId(address newSigner) public view returns (bytes32) {
        return keccak256(abi.encode(epoch, newSigner));
    }

    // ---- Internal ----

    function _addGuardian(address guardian) internal {
        require(guardian != address(0) && guardian != signer(), "bad guardian");
        require(!isGuardian[guardian], "already a guardian");
        isGuardian[guardian] = true;
        guardianCount++;
        emit GuardianAdded(guardian);
    }

    function _setThreshold(uint256 threshold_) internal {
        require(threshold_ > 0 && threshold_ <= guardianCount, "bad threshold");
        threshold = threshold_;
        emit ThresholdChanged(threshold_);
    }

    function _newEpoch() internal {
        epoch++;
        emit RecoveryCancelled(epoch);
    }

    /// Let the EntryPoint call execute() on behalf of a validated UserOperation.
    function _erc7821AuthorizedExecutor(address caller, bytes32 mode, bytes calldata executionData)
        internal
        view
        virtual
        override
        returns (bool)
    {
        return caller == address(entryPoint()) || super._erc7821AuthorizedExecutor(caller, mode, executionData);
    }
}
```

The sketch compiles with Solidity 0.8.28 and OpenZeppelin Contracts 5.4.0; it is illustrative, not tested or audited. Before production, four things change. Guardian changes wait out the same delay as a recovery, so a thief with the key cannot swap guardians. Guardians approve with signatures that a relayer or paymaster submits, so they do not need gas. The account is deployed through a factory behind a proxy, so it can be upgraded under the owner's control. And large transfers get their own limit or delay, which is what actually protects against a stolen key.

## Social Recovery Compared With Other Backup Methods

Social recovery is one of several ways to survive a lost key. Many wallets combine two of them.

| Method | How you get back in | What breaks it | Who you have to trust |
|---|---|---|---|
| Seed phrase | Re-import the phrase on a new device | Phrase lost, or found by someone else | Yourself and wherever the phrase is stored |
| Encrypted cloud backup | Restore the encrypted key from your cloud account | Losing the cloud account or the backup password; a takeover of the cloud account | The cloud provider's account security |
| Multisig you hold yourself (e.g. 2 of 3 keys) | Sign with the keys you still have | Losing more keys than the threshold allows | Yourself; every key is yours to keep safe |
| MPC with a provider share | The provider helps rebuild your share after re-verification | Provider outage, account takeover at the provider, the provider leaving the market | The MPC provider |
| Shamir secret sharing of a seed | Combine enough shares to rebuild the seed | Too many shares lost; shares gathered by an attacker | Share holders, who briefly rebuild the full secret |
| Social recovery | Guardians approve a new key, then a delay passes | Unreachable guardians; colluding or tricked guardians when the owner cannot cancel | Your guardians and the recovery contract |

The difference that matters for product design: with social recovery the full key is never reassembled. Guardians approve a key rotation enforced by the account contract, and the owner can cancel during the delay. A seed phrase, a cloud backup or Shamir shares all bring back the same secret, so whoever gets hold of it has the funds.

## Passkeys, Recovery Keys and Other Signers

The signing key that guardians replace is increasingly a passkey. Since Ethereum's Fusaka upgrade on 3 December 2025, mainnet verifies passkey (P-256) signatures with the [EIP-7951](https://eips.ethereum.org/EIPS/eip-7951) precompile, and many rollups did so earlier. A passkey changes the recovery plan in two ways:

- **Synced passkeys come back on their own.** The FIDO Alliance notes that with a synced passkey provider, a user's passkeys "are synced and available for sign-in on the new device" ([FIDO Alliance](https://fidoalliance.org/passkeys/)). That covers a lost phone but not a lost Apple, Google or password manager account, or one taken over by an attacker.
- **Device-bound passkeys do not.** They "never leave a single device," so a lost device needs guardians or a second signer.

Coinbase's smart wallet, for example, lets users add a recovery phrase as a backup signer, which must be created while the original passkey still works (Coinbase Help Center, checked 10 December 2026; no relationship). That is a second signer, not social recovery, and many designs use both. Passkey signers, curves and lost-device flows are covered in depth on our [biometric wallet authentication](/services/biometric-wallet-authentication) page; external signing devices on [hardware wallet integration](/services/hardware-wallet-integration).

## ERC-4337 Details That Affect Recovery

A few account abstraction details decide whether recovery works in practice:

- **EntryPoint version.** OpenZeppelin's `Account` targets EntryPoint v0.8 by default. EntryPoint v0.9, released in November 2025, is ABI-compatible with v0.8 and v0.7 according to its [release notes](https://github.com/eth-infinitism/account-abstraction/releases), which also tell integrators to "always verify the EntryPoint deployment address and code hash" against the audit report. Which version to target depends on the bundlers and paymasters your wallet uses.
- **Guardians without gas.** Guardians should not need to buy ETH to help a friend. Candide's module lets guardians start a recovery without paying gas, and ERC-4337 paymasters can sponsor the guardian and recovery transactions.
- **Every chain recovers separately.** A smart account often has the same address on several chains, but recovery changes the key only on the chain where it runs. On a chain where the account is not yet deployed, deploying it later uses the original setup, including the old key, unless the factory is designed for this. We plan recovery across every chain the wallet supports.
- **Standards still moving.** ERC-7579 and ERC-7093 (a proposed social recovery interface) are Drafts. We build to what is Final and keep draft interfaces behind upgradeable modules.

## Mistakes We Correct

These come up when we review recovery designs:

- **"Guardians cannot steal funds."** A majority of guardians can replace the key and, after the delay, spend. The delay and alerts are what stop them.
- **Treating recovery as theft protection.** A stolen key drains the account at once. Spending limits and a delay on large transfers protect against theft; recovery does not.
- **Recovery code that cannot run.** Missing imports, no constructor, approvals that are never cleared and a recovery that can run only once.
- **Guardian changes with no delay.** A thief adds their own guardians, then recovers to their own key.
- **A delay with no alerts.** A 7-day delay nobody hears about protects no one.
- **Unsourced statistics.** Recovery pitches often quote a share of all Bitcoin said to be permanently lost, with no source. We do not use figures we cannot trace.
- **Adding guardians to an EIP-7702 address and calling it secure.** The original key still controls the address.
- **One guardian service as the whole guardian set.** The 2024 Loopring incident, described above, is what that design costs when the service is compromised.

## Who Does What

| Task | Us | You and your partners |
|---|---|---|
| Account contracts, recovery modules, factory and upgrades | We build or integrate them | You approve the design and hold the admin keys |
| Guardian, recovery and cancel screens in the wallet | We build or integrate with your app team | Your product team owns the app |
| Recovery alerts (push, email) | We build them from contract events | Your messaging providers |
| Guardian services (email or institution guardian) | We build or integrate the service | You decide who operates it and on what terms |
| Inheritance, custody and consumer law questions | We build to what counsel decides | Your counsel |
| Support playbooks for lost devices | We write the technical steps | Your support team |

## How We Build It

You talk to one project lead from discovery to launch and after. We work in four ways:

- **Full build:** the smart account, recovery modules, guardian flows, alerts and the wallet screens.
- **Team extension:** our engineers join your team to build the account or recovery contracts.
- **Architecture only:** a written design your team builds: architecture choice, guardian model, delays, alerts and the multi-chain plan.
- **Takeover or rescue:** we review a recovery design that is stuck or unsafe (approvals that never clear, guardian changes without a delay, accounts stranded on one chain) and fix or migrate it. Inherited code starts with a [blockchain technical due diligence](/tools/blockchain-technical-due-diligence) review.

How an engagement runs:

1. **Discovery:** who your users are, which signers they use, which chains, existing accounts and what counsel has decided.
2. **Specification:** architecture, guardian kinds, threshold, delay, cancel rules, transfer limits and alerts.
3. **Build and integration:** contracts or modules, factory, paymaster, guardian flows, alerts and app screens.
4. **Testing:** lost-device recovery on every chain, colluding guardians, a thief with the key, cancelled and expired recoveries, and guardians who never respond.
5. **Launch:** contracts are independently audited on a frozen commit before launch; see our [smart contract audit process](/process/smart-contract-audit-process).
6. **After launch:** module upgrades, new chains and EntryPoint changes go through the same review; see [blockchain maintenance and support](/services/blockchain-post-launch-support).

You own the code, the account contracts and admin keys, and the guardian services throughout.

## Cost

Our published cost guides give starting points, not quotes:

| Scope | Published starting point | Typical timeline | Source |
|---|---|---|---|
| Account abstraction (ERC-4337) added to a Web3 app | From $15,000 ($15,000–$40,000) | — | [Web3 development cost](/cost/web3-development-cost) |
| Non-custodial mobile wallet, single chain (development and audit) | From $47,000 ($47,000–$92,000) | 10–16 weeks | [Crypto wallet development cost](/cost/crypto-wallet-development-cost) |

Social recovery on an existing smart account sits near the first figure; a new wallet with guardians, alerts and the app screens sits nearer the second. A custom recovery contract instead of an audited module, email or institution guardians, and the number of chains move the figure most. These figures exclude legal review. You get a written scope and estimate after a first call.

## Related

- [Crypto wallet development](/services/crypto-wallet-development) for the full wallet build.
- [Biometric wallet authentication](/services/biometric-wallet-authentication) for passkey signers and lost-device recovery for passkeys.
- [Hardware wallet integration](/services/hardware-wallet-integration) for hardware wallets as signers or guardians.
- [Crypto wallet key management](/process/crypto-wallet-key-management) for custodial and production key systems.
- [Multisig vs hardware vs MPC wallet](/comparison/multisig-vs-hardware-vs-mpc-wallet) for other ways to avoid a single point of failure.
- [Custodial vs non-custodial wallet](/comparison/custodial-vs-non-custodial-wallet) for the custody decision behind recovery.
- [Web3 mobile app development](/services/web3-mobile-app-development) for the app around the wallet.
- [Seedless crypto wallet architecture](/blogs/seedless-crypto-wallet-architecture) for how guardians fit with passkeys, a second signer and spending limits.

## FAQ

### What is a social recovery wallet?

A smart contract wallet with one signing key for daily use and a set of guardians who can together replace that key if it is lost. Guardians cannot spend funds, and a recovery waits out a delay during which the owner can cancel it. The account address and funds stay the same.

### How many guardians should a social recovery wallet have?

At least three, from different kinds: the owner's other devices, trusted people and a service or institution. Vitalik Buterin's 2021 post suggests at least 3. A threshold such as 2 of 3 or 3 of 5 lets recovery work when one guardian is unreachable.

### Can guardians steal my funds?

Not one guardian alone, and not without waiting. But if enough guardians to meet the threshold collude, they can replace your key and spend after the delay unless you cancel. That is why the delay, alerts and a guardian mix you trust matter.

### Does social recovery protect against a stolen key?

Not on its own. A thief with your signing key can move funds immediately and can cancel your recovery. Spending limits, a delay on large transfers or a second signer for them protect against theft; recovery protects against loss.

### How long should the recovery delay be?

Long enough for the owner to see an alert and cancel, short enough that a real recovery is bearable. Published defaults range from 3 days (one Candide module option) to 28 days (Safe{Wallet}'s default). We set it from your users and the value they hold.

### Do I need ERC-4337 for social recovery?

You need a smart account, and ERC-4337 is the usual way to run one on EVM chains. Safe accounts with a recovery module and ERC-7579 modular accounts also work, and an EIP-7702 address can add guardians with limits.

### Can I add social recovery to an existing MetaMask address with EIP-7702?

You can delegate the address to code that adds guardians, but the original private key keeps full control. Guardians can help if the key is lost; they cannot lock out someone who has a copy of it. For a leaked key, move to a new account.

### Can guardians be people without a crypto wallet?

Yes, with email guardians or a recovery service. ZK Email's module lets a guardian approve with a verified email, and some providers run an email or SMS guardian. Use such a guardian as one among several, not the only one.

### Can Bitcoin wallets have social recovery?

Not in the smart-account sense, because Bitcoin has no programmable accounts that can rotate their own keys. Bitcoin wallets reach a similar result with multisig and timelocked recovery paths written in Miniscript. The open-source [Liana](https://github.com/wizardsardine/liana) wallet, for example, has a primary spending path plus recovery keys that can spend only after a set period without activity. The owner has to move coins from time to time to keep the recovery path locked. Our page covers Ethereum-style smart accounts.

### Can social recovery be used for inheritance?

Guardians can move control to an heir's key, but only if that is planned in advance and the heir's legal right is clear. Counsel should draft the arrangement; the contract only carries it out.

### How much does a social recovery wallet cost?

Our cost guides list account abstraction for a Web3 app from $15,000 ($15,000–$40,000) and a single-chain non-custodial mobile wallet, including audit, from $47,000 ($47,000–$92,000). These are starting points, not quotes. You get a written scope and estimate after a first call.

## Plan Your Wallet Recovery

Tell us who your users are, how they sign today, which chains you support and what they hold. A solution architect will show you which recovery architecture fits, what guardians and delay to start with, and what social recovery will and will not protect your users from.

**[Book a Free Strategy Call](/contact)**
