# Seedless Crypto Wallet Architecture: Passkeys, Biometrics, Social Recovery and Signer Policies

Removing the seed phrase from a non-custodial wallet is the easy part. A passkey can create the account, Face ID can unlock it, and the user never writes down 24 words. The hard part is what the seed phrase used to do quietly: it was the backup, the way to move to a new phone, and, for anyone who found it, full control of the funds. A seedless crypto wallet has to split those jobs across several mechanisms and make sure the joins do not become the weak point.

This guide is for wallet founders, Web3 product teams, fintech companies and engineering leads building consumer wallets. It shows how the parts fit together:

- why authentication, transaction authorization and recovery are separate problems;
- what biometrics, passkeys and hardware-backed key storage each contribute;
- a reference signer set for a smart account, with spending policies;
- the account lifecycle, from first device to recovery and clean-up;
- which layer handles which failure, compared with a seed phrase;
- recovery across several chains;
- testing, monitoring and deployment.

Each building block has its own page on our site, and this guide links to them rather than repeating them. Passkey signers are covered on [biometric wallet authentication](/services/biometric-wallet-authentication), guardians and delays on [social recovery wallet development](/services/social-recovery-wallet), and the wider wallet stack on [crypto wallet development](/services/crypto-wallet-development).

## Why Seed Phrase Recovery Fails Users and Operators

A seed phrase combines two things that should be separate: the backup and the authority. Whoever holds the phrase can restore the wallet, and whoever holds the phrase can also empty it. That creates problems on both sides:

- **For users,** the backup must be stored somewhere safe from loss, damage and other people. Many users store it badly, and phishing pages that ask users to "verify" their phrase work because the phrase is a single secret that is valid everywhere.
- **For operators,** a seed phrase wallet gives support teams nothing to work with. There is no way to tell a real owner from an attacker, no way to slow a suspicious withdrawal, and no way to recover an account whose phrase is lost.

The alternative is not a single replacement secret. It is a wallet whose rules are enforced by an account contract, with several signers that each do one job.

## Authentication, Authorization and Recovery Are Different Jobs

| Job | Question it answers | Typical mechanism |
|---|---|---|
| Authentication | Is the right person using this device now? | Device biometric or PIN, checked locally |
| Transaction authorization | Does this account approve this exact transaction? | A signature from a key the account recognises |
| Recovery | How does a legitimate owner regain control after losing their signers? | A second signer, a synced passkey, or guardians with a delay |

### What a biometric actually does

A biometric is never a key. It is a local check that decides whether the device will use a key it holds. The WebAuthn standard records the result as a flag: "The UV flag SHALL be set if and only if the authenticator performed user verification" ([W3C WebAuthn Level 3](https://www.w3.org/TR/webauthn-3/)). The fingerprint or face data stays with the device; the wallet and the blockchain only see a signature and a flag saying the user was verified. Apple's platform guide says the same for Face ID: the face data "is encrypted and available only to the Secure Enclave. This data never leaves the device" ([Apple Platform Security](https://help.apple.com/pdf/security/en_US/apple-platform-security-guide.pdf)).

On Android, the same pattern applies to keys an app creates: a key can be configured so that it "is only authorized to be used if the user has been authenticated" ([Android Keystore](https://developer.android.com/privacy-and-security/keystore)). The authorization comes from the key's signature. The biometric only unlocks the key.

### Passkeys as wallet signers

A passkey is a WebAuthn key pair on the P-256 curve. In a smart account, the passkey's public key is registered as an owner, and the account verifies passkey signatures on-chain. Ethereum mainnet gained a native verifier with [EIP-7951](https://eips.ethereum.org/EIPS/eip-7951), a final standard that adds a precompile to "efficiently perform ECDSA signature verification over the secp256r1 elliptic curve". Support differs by network, which our [biometric wallet authentication](/services/biometric-wallet-authentication) page tracks chain by chain.

Two details matter for recovery design:

- **Synced or device-bound.** Passkeys "can be securely synced across a user's devices, or bound to a particular device" ([FIDO Alliance](https://fidoalliance.org/passkeys/)). A synced passkey comes back on a new phone; it also makes the user's Apple, Google or password manager account part of the wallet's security. WebAuthn's backup eligibility and backup state flags tell the wallet which kind it registered.
- **What the user approves.** A passkey signature proves the user approved a challenge. The wallet must make that challenge commit to the exact transaction, or a valid signature can authorize something the user never saw. Our guide to [testing passkey-based crypto wallets](/blogs/how-to-test-passkey-based-crypto-wallets) lists the checks.

### Hardware-backed key storage

On phones, keys can be kept in secure hardware. Android describes key material that is "never exposed outside of secure hardware" when the key is bound to the device's Trusted Execution Environment or secure element. That protects against key extraction by malware. It does not protect against a thief who has the phone unlocked, and it does nothing for recovery: a key that cannot leave the device is lost with the device.

## A Reference Signer Set for a Seedless Smart Account

A smart account (for example an ERC-4337 account, explained in our [account abstraction guide](/blogs/ethereum-account-abstraction-erc-4337)) can hold several signers, each with limited powers. A practical consumer design:

| Signer | Held by | Can do | Cannot do |
|---|---|---|---|
| Primary passkey | User's phone, often synced | Everyday transactions within policy limits | Large transfers alone; change guardians without a delay |
| Second device passkey | Laptop or tablet, or a hardware security key | Approve large transfers with the primary; add a replacement device | Act as the only signer for high-value actions |
| Recovery key | Stored offline by the user, or a hardware wallet | Replace lost signers | Everyday spending |
| Guardians | Friends, family, other devices or a guardian service | Approve a signer replacement, which executes after a delay | Move funds directly or act before the delay ends |
| Session keys (optional) | App or game | Narrow, time-limited actions | Anything outside their scope |

The account contract enforces these limits, not the app. That is what makes the design robust: a compromised app front end cannot grant itself powers the contract does not allow.

### Spending policies: what limits a stolen active key

Social recovery does not protect against a thief who already has a working signer. With the primary passkey, a thief can spend at once, long before any recovery delay ends. If the owner's cancel right can be exercised by the same signer, the thief can also cancel the owner's recovery. The protections against a stolen active key are policies on spending:

- **Limits per signer:** a daily or per-transaction limit for the primary passkey alone.
- **Delays on large transfers:** transfers above the limit wait, and every registered device is alerted, so the owner can cancel with another signer.
- **Second-signer thresholds:** above a set amount, a second device or the recovery key must also sign.
- **Allowlists:** new recipients wait before they can receive large amounts.
- **Who can cancel:** cancellation of a pending large transfer or a recovery should need a signer the thief is unlikely to hold as well.

These limits cost the user some convenience, so they are product decisions as much as security ones. They are also the only part of a seedless crypto wallet that slows down an attacker who already holds a key.

## The Account Lifecycle: From First Device to Recovery

### Onboarding without a seed phrase

The user creates a passkey on first launch and the account is deployed with it as owner. At this point the account has one signer and no recovery path. A sensible rule is to require a second path (a second device, a recovery key or guardians) before the balance or the transfer limit can exceed a small amount, and to tell the user why.

### Adding and removing devices

Adding a device should need approval from an existing signer, show the user which device is being added, and send an alert to every other registered device. Removing a signer is more dangerous than adding one, because a thief removing the owner's other signers takes control; removals should wait for a delay that other signers can cancel.

### Lost or replaced device

If the passkey is synced, the user signs in to the same passkey provider on a new device and continues. If it was device-bound, the second device or the recovery key adds a new passkey and removes the lost one. Guardians are the last resort, not the first.

### Guardian recovery

When no signer is left, guardians approve a replacement signer. The rules our [social recovery wallet development](/services/social-recovery-wallet) page covers in depth:

- a threshold of guardians, mixed across kinds, so that no single person or service can recover alone;
- a delay before the new signer takes effect;
- the owner's ability to cancel during the delay with any surviving signer;
- alerts to every device and contact the owner registered, from the moment a recovery starts.

The delay only works if the owner hears about it. Alerts driven by on-chain events, as on our [crypto wallet push notifications](/services/crypto-wallet-push-notifications) page, are part of the security design, not a feature to add later.

### After recovery: the clean-up

A recovered account is not yet safe. The wallet should:

1. remove every old signer, including session keys;
2. cancel pending transfers and recoveries started before the recovery;
3. ask the user to review guardians, since one may have been involved;
4. re-establish a second recovery path on the new device;
5. repeat the signer change on every chain where the account exists (see below).

## Which Layer Handles Which Failure

The comparison that matters is not seed phrase versus passkey. It is which failures each design survives.

| Failure | Seed phrase wallet | Synced passkey only | Device-bound passkey with second signer | Guardians with delay | Combined design with spending policies |
|---|---|---|---|---|---|
| Phone lost | Restore from phrase, if kept | Restored from the passkey provider | Second signer adds a new passkey | Guardians replace the signer after the delay | Any of these paths |
| Phone and passkey provider account both lost | Restore from phrase, if kept | Funds lost | Second signer recovers | Guardians recover | Second signer or guardians |
| Passkey provider account taken over | Not affected | Attacker can sign | Not affected | Not affected; can rotate the signer | Attacker limited to the primary signer's limit; owner cancels larger actions |
| Phone stolen while unlocked | Thief can sign if the wallet app is open | Thief can sign | Thief can sign | Does not help | Thief limited to the spending limit; alerts sent |
| Recovery path compromised (phrase found, recovery key stolen, guardians collude) | Attacker has full control at once | See provider takeover above | A stolen recovery key can replace signers, so signer changes need a delay the owner can cancel | Attackers need the threshold, and the owner can cancel during the delay | Every signer change is delayed and alerted; owner cancels with a surviving signer |
| User signs a malicious transaction | Funds lost | Funds lost | Funds lost | Does not help | Limits and delays reduce the loss |

What each approach trusts:

- **Seed phrase:** the user's storage and nobody else. It is the single point of failure in both directions.
- **Synced passkey:** the passkey provider's account security.
- **Second signer:** that the user keeps a second device or key safe and separate.
- **Guardians:** enough guardians stay reachable and honest, and the owner sees alerts in time.
- **Spending policies:** the limits are set sensibly and the account contract is correct.

## Multi-Chain Recovery

Smart accounts often share an address across chains, but each chain has its own copy of the signer set. A recovery on one chain changes nothing on the others. Vitalik Buterin describes the problem: the keys "are going to change over time, and old keys would need to no longer be valid", yet a storage record "does not magically propagate to other L2s" ([cross-L2 reading notes](https://notes.ethereum.org/@vbuterin/deeper_dive_on_cross_L2_reading_for_wallets)).

The practical options today:

- **Repeat every change on every chain.** A signer change or recovery is submitted on each supported chain, and a sync job checks that the signer sets agree. This is what Buterin calls the light version, where "each wallet stores the verification key locally". Simple, but every change costs a transaction per chain, and a chain left behind keeps the old key.
- **Keystore designs.** A single keystore holds the signer set, and accounts on other chains check it with proofs. Buterin notes that the heavier version, with "a cross-chain proof showing the key currently in the keystore", is "expensive per-tx, so requires much more engineering". These designs are still proposals, not a deployed standard.
- **Watch for undeployed accounts.** An account address reserved on a chain but not yet deployed will be created with its original setup, including old signers, unless the factory accounts for later changes. Our social recovery page explains this edge case.

Passkey support also differs by chain, so a passkey signer that works on one network may need a fallback verifier or a different signer on another. Non-EVM chains need their own designs.

## Testing, Monitoring and Deployment

**Testing.** Test each failure in the table above as a scenario, on every supported chain: lost device, stolen unlocked device, provider account takeover, guardians who never answer, colluding guardians, a recovery the owner cancels, and a recovery that completes. The passkey layer needs its own WebAuthn and signature tests; our [passkey wallet testing guide](/blogs/how-to-test-passkey-based-crypto-wallets) covers them.

**Monitoring.** Treat signer changes as security events:

- alert on every signer added or removed, recovery started, cancelled or executed, and large transfer queued;
- track the share of accounts with at least two recovery paths, and remind users who have only one;
- check guardian reachability periodically, and show owners which guardians have not responded to a test;
- compare signer sets across chains and flag any account whose sets differ.

**Deployment.** Audit the account contracts and modules before launch, decide who can upgrade them and with what delay, and record which account abstraction contracts and versions each chain uses. Keep draft standards behind upgradeable modules so they can change without migrating users.

## Trade-Offs to Decide Up Front

- **Convenience versus limits.** Lower spending limits protect more but annoy active users. Let users raise limits with a delay, not instantly.
- **Synced versus device-bound passkeys.** Synced passkeys make lost phones painless and add a dependency on the provider account. Device-bound passkeys remove that dependency and need a second signer.
- **Delay length.** Short delays recover users faster; long delays give owners more time to cancel. Match delays to the account's value and the alerting you can guarantee.
- **Guardian services.** A service guardian helps users who have no one to ask, but it must never meet the threshold on its own.
- **Embedded wallet providers.** Provider-managed keys or shares simplify recovery but add the provider as a party you trust; read its export and recovery terms first.

## Frequently Asked Questions

### What is a seedless crypto wallet?

A non-custodial wallet that does not rely on a seed phrase for backup. Control usually rests with a smart account and several signers, such as passkeys on the user's devices, a recovery key and guardians, or with key shares split across devices and a provider.

### Is a biometric the same as a private key?

No. A biometric is a local check that unlocks a key stored on the device. The key produces the signature; the biometric data never leaves the device and is not sent to the blockchain.

### What is the best seed phrase alternative for a crypto wallet?

There is no single replacement. Most robust designs combine a passkey for daily use, a second signer or recovery key for lost devices, guardians with a delay as a last resort, and spending limits that slow down a stolen key.

### Does social recovery protect against a stolen key?

Not on its own. A thief with a working signer can spend immediately. Spending limits, delays on large transfers and second-signer requirements are what limit the damage; social recovery helps the owner regain control afterwards.

### How does recovery work if my smart wallet is on several chains?

Each chain keeps its own signer set, so a recovery must be applied on every chain where the account exists. Wallets either repeat the change on each chain and check the results, or use keystore designs that are still being developed.

## Where ClickMasters Fits

We design and build non-custodial wallets around these decisions: smart account signer sets, passkey and hardware-backed signers, recovery keys, guardian recovery with delays and cancellation, spending policies, multi-chain signer synchronisation, alerts and the tests behind them. Audits of the contracts we write are carried out by independent firms.

Related reading:

- [Crypto wallet development](/services/crypto-wallet-development) for custodial, non-custodial, MPC and smart account wallets.
- [Biometric wallet authentication](/services/biometric-wallet-authentication) for passkey signers, P-256 support by chain and lost-phone flows.
- [Social recovery wallet development](/services/social-recovery-wallet) for guardian selection, thresholds, delays and recovery contracts.
- [How to test passkey-based crypto wallets](/blogs/how-to-test-passkey-based-crypto-wallets) for WebAuthn, signature and multi-device tests.
- [Ethereum account abstraction](/blogs/ethereum-account-abstraction-erc-4337) for ERC-4337 smart accounts and paymasters.

## Plan Your Seedless Wallet

Tell us who your users are, which chains you support and how much they will hold. In a free strategy call, a solution architect will help you choose the signers, recovery paths and spending policies that fit. **[Explore crypto wallet development](/services/crypto-wallet-development)**

## Sources

- W3C: [Web Authentication Level 3](https://www.w3.org/TR/webauthn-3/) (user verification and backup flags).
- Android Developers: [Android Keystore system](https://developer.android.com/privacy-and-security/keystore).
- Apple: [Apple Platform Security guide](https://help.apple.com/pdf/security/en_US/apple-platform-security-guide.pdf) (Face ID data and the Secure Enclave).
- FIDO Alliance: [Passkeys](https://fidoalliance.org/passkeys/).
- Ethereum Improvement Proposals: [EIP-7951, secp256r1 precompile](https://eips.ethereum.org/EIPS/eip-7951).
- Vitalik Buterin: [Deeper dive on cross-L2 reading for wallets and other use cases](https://notes.ethereum.org/@vbuterin/deeper_dive_on_cross_L2_reading_for_wallets).
