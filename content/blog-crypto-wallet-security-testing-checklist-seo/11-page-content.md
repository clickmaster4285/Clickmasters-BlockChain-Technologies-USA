<!--
PAGE METADATA (for implementation — not visible copy)
Page type: blog post (practical testing framework for wallet engineering, QA and security leads), category Guides
SEO title: Crypto Wallet Security Testing Checklist | Clickmasters
Meta description: A crypto wallet security testing checklist: key generation, derivation, storage, signing previews, replay, recovery, MPC, multisig, smart accounts and release gates.
URL: /blogs/crypto-wallet-security-testing-checklist
Breadcrumb: Home › Blog › Crypto Wallet Security Testing Checklist
Primary keyword: crypto wallet security testing; secondary: crypto wallet security checklist, wallet security testing, test wallet recovery, wallet key generation testing, wallet signing tests
Supports: /services/crypto-wallet-development. Not targeted: how to build a wallet (/howto/how-to-build-crypto-wallet), custodial key management (/process/crypto-wallet-key-management), smart contract security checklist (/tools/smart-contract-security-checklist).
Author: Clickmasters Blockchain Team · Published 12 December 2026
Company claims: none. No test results, benchmarks or client outcomes.
-->

# Crypto Wallet Security Testing Checklist: How to Validate Key Generation, Recovery, Signing and Transactions

**A crypto wallet is only as safe as the paths nobody tested: the import from another wallet, the recovery after a lost phone, the signature requested on the wrong network, the withdrawal retried after a timeout. This checklist walks through what to test before release, in the order the risks appear. Start with the custody and threat model. Then cover key generation and derivation, key storage, transaction previews and signing, replay and nonce handling, every recovery path, MPC, multisig and smart account logic, network failures, the mobile app and the backend. It ends with a release acceptance checklist.**

It is written for engineering leads, QA teams and security owners on wallet projects, and for founders who need to know what "tested" should mean before users deposit funds. It describes how to validate your own wallet safely. It is not a guide to attacking anyone else's.

> - **Test against the threat model, not the feature list.** What you must test depends on who holds the keys.
> - **Use official test vectors.** Derivation is either byte-for-byte compatible with the standards or it isn't.
> - **Recovery is the riskiest feature.** Test every recovery path end to end, including the ones you hope nobody uses.
> - **What users see must be what they sign.** Verify the signed payload against the preview, automatically.
> - **Internal testing is not an independent audit.** Plan both.

---

## Why Crypto Wallet Security Testing Is Different

In most software, a bug means a support ticket. In a wallet, a bug can mean a signature that moves funds, and a confirmed blockchain transaction can't be reversed. Wallet failures also tend to sit in unusual places. They come less from broken cryptography than from:
- keys leaking into logs, crash reports or backups
- a recovery flow that restores the wrong account, or lets the wrong person in
- a preview that doesn't match the transaction being signed
- a signature that is valid on a network the user didn't intend
- a retry that sends a payment twice
- a compromised dependency or SDK update

### Functional testing versus security testing

Both are needed, and they answer different questions.

| | Functional testing | Security testing |
|---|---|---|
| Question | Does the wallet do what it should? | Can it be made to do what it shouldn't? |
| Example | Sending 0.1 ETH arrives at the right address | A tampered payload is rejected before signing |
| Inputs | Valid data, expected user journeys | Malformed data, hostile dApps, failures, misuse |
| Who runs it | Developers and QA, continuously | Developers and QA, plus independent assessors before launch |

A wallet that passes every functional test can still fail a security review. The checklist below covers both, with the emphasis on security.

---

## Define the Custody Model and Threat Model First

You can't decide what to test until you know who can sign. Write down:
1. **The custody model.** Non-custodial, custodial (HSM or software keys), MPC, multisig, smart account, embedded provider, or a combination.
2. **The assets** the wallet protects: keys, seeds, key shares, session tokens, admin access, approval rights.
3. **The attackers** you design against: malware on the user's device, a phishing dApp, a compromised server, a malicious insider, a compromised dependency, a lost or stolen phone.
4. **The failure scenarios**: what happens if each control fails, and what the user or operator sees when it does.

Each threat should map to at least one control, and each control to at least one test. If a threat has no test, it is an assumption.

| Custody model | Where most test effort goes |
|---|---|
| Non-custodial | Key generation, derivation compatibility, on-device storage, backup and restore, signing previews |
| Custodial (HSM) | HSM access control, signing authorization, withdrawal policies, insider controls, reconciliation |
| MPC | Share generation, share backup and re-sharing, threshold behaviour when parties are offline, policy engine |
| Multisig | Signer onboarding and removal, threshold changes, partially signed transaction handling, module review |
| Smart account (EVM) | Validation logic, modules, recovery, paymaster rules, EntryPoint version compatibility |
| Embedded (provider) | Provider integration, session handling, export to self-custody, provider outage behaviour |

For how the custody models compare, see our [crypto wallet development](/services/crypto-wallet-development) page.

---

## Validate Key Generation and Randomness

Weak randomness produces keys an attacker can predict, and nothing downstream can fix that.

**What to check:**
- Keys and seeds come from the operating system's cryptographically secure random number generator (for example `SecRandomCopyBytes` on iOS or `SecureRandom` on Android), or from an HSM or certified hardware source. They never come from a general-purpose pseudo-random function or a timestamp.
- No code path seeds a generator with a fixed or test value outside test builds. Search the codebase and the release build configuration for it.
- The app never accepts a user-typed "brain wallet" phrase as a new wallet.
- Generated mnemonics have a valid BIP-39 checksum and use the declared word count.
- Generation works on low-end devices and emulators without falling back to a weaker source.

**Example test scenarios:**
- Generate many wallets in a test environment and confirm that no seed or address repeats. Duplicates indicate a seeding fault.
- Run the release build with logging at its most verbose and confirm that no seed, key or share appears in logs, analytics events or crash reports.
- For HSM-backed systems, confirm keys are generated inside the HSM and marked non-exportable, and that the application role can't export them.

Statistical tests on random output can catch gross faults, but they can't prove a generator is secure. The stronger control is using a vetted source and proving that the code calls it.

---

## Test Seed Phrase and Derivation Compatibility

Users expect a recovery phrase from your wallet to work in other standard wallets, and phrases from other wallets to work in yours. That only holds if derivation matches the standards exactly.

**What to check:**
- **BIP-39** mnemonic-to-seed conversion against the official test vectors, including the optional passphrase.
- **BIP-32** key derivation against its test vectors.
- **Chain paths**: BIP-44, BIP-84 (native SegWit) and BIP-86 (Taproot) for Bitcoin, the common Ethereum path, and **SLIP-0010** for Ed25519 chains such as Solana. SLIP-0010 supports only hardened derivation for Ed25519, so a non-hardened Solana path is a bug.
- **Address encoding** for each chain: checksummed `0x` addresses, bech32 and bech32m for Bitcoin, base58 for Solana.
- **Account discovery on import.** Popular wallets don't all use the same path. An import should check the known paths and scan for used accounts, instead of showing an empty wallet.

**Example test scenarios:**
- Import a phrase from each test vector and assert the exact expected addresses for every supported chain.
- Import the same test phrase into your wallet and into reference wallets on a test network, and compare the first several addresses per chain.
- Import with and without a passphrase, and confirm the app warns that a different passphrase opens a different, empty wallet rather than showing an error.
- Restore a test wallet whose funds sit beyond the first address, and confirm discovery finds them.

Use only throwaway test phrases with no real value. Never put a production phrase in a test system.

---

## Test Secure Key Storage and Memory Handling

**What to check on mobile:**
- The seed is stored encrypted under a hardware-protected key: the Secure Enclave on iOS, the Android Keystore (TEE or StrongBox) on Android. The Secure Enclave supports only P-256 keys and neither platform supports secp256k1, so for most chains the hardware protects an encryption key, not the wallet key itself. Test that design, not a claim that the key "lives in the chip".
- Decryption requires user authentication (biometrics or passcode) and the key is invalidated when the device's biometric enrolment changes, if that is your policy.
- Decrypted material is held only as long as signing needs it and is cleared afterwards, as far as the language and runtime allow.
- Secrets are excluded from device backups unless your design deliberately uses an encrypted backup.
- Screens that show the recovery phrase block screenshots and screen recording where the platform allows, and are hidden in the app switcher.
- The clipboard isn't used for the phrase, or is cleared quickly if it must be.

**What to check on servers:**
- Keys and shares never reach application servers, logs, databases or analytics in plain form.
- HSM and key-management access is limited to named roles, with every use logged.

Test on real devices across the OS versions and hardware tiers you support. Hardware-backed features vary between devices.

---

## Validate Transaction Previews and Signing

Most wallet losses involve a user approving something they didn't understand. The signing flow must show exactly what will be signed, and the code must prove it.

**What to check:**
- The preview is built from the same decoded payload that is signed, not from a separate description supplied by a dApp.
- Recipient, amount, asset, network and fee are shown for transfers. For contract calls, the decoded function and its effect are shown, for example "allow this contract to spend all of your USDC".
- **Unlimited token approvals** and approvals to unknown contracts are flagged clearly.
- Typed data follows **EIP-712**, and the preview shows the domain (name, chain ID, verifying contract). Raw hash or "blind" signing is blocked or behind a strong warning.
- When a hardware wallet signs, the device shows the same details. Clear-signing is used where the device supports it.
- Simulation, where the chain supports it, shows balance changes before signing, and the wallet handles a failed or unavailable simulation safely.

**Example test scenarios:**
- Feed the signing component a library of recorded transactions and typed-data messages. For each, assert that the decoded preview matches the signed bytes field by field.
- Connect a test dApp you control that sends mismatched or malformed requests, and confirm each is rejected or warned on.
- Confirm that the app never signs without an explicit user action, including after backgrounding, deep links and WalletConnect session resumes. Our guide to [testing WalletConnect deep links](/blogs/walletconnect-deep-link-testing) covers these mobile handoff cases.

---

## Test Chain-ID Binding and Replay Protection

A signature that is valid on one network must not be usable on another.

**What to check:**
- EVM transactions include the chain ID (EIP-155 and the typed transaction formats that followed), and the wallet refuses to sign for a chain ID that doesn't match the selected network.
- EIP-712 domains include `chainId` and `verifyingContract`, and the wallet rejects requests whose domain doesn't match the connected network.
- Network switching requested by a dApp is shown to the user and never happens silently.
- Off-chain sign-in messages (for example Sign-In with Ethereum) include the domain, chain and a nonce, and your backend rejects a reused nonce.
- For smart accounts, the UserOperation hash covers the chain and EntryPoint, so a signed operation can't be replayed on another network or EntryPoint version.

**Example test scenarios:**
- Request a signature for chain A while connected to chain B, and confirm it's refused.
- Submit the same sign-in message twice and confirm the backend rejects the second.

---

## Test Nonce Management and Transaction Replacement

**EVM networks:**
- Each account has one nonce sequence. Concurrent sends, for example from a custodial hot wallet, must never reuse or skip a nonce.
- Replacement ("speed up" and "cancel") reuses the same nonce with a higher fee. Nodes require a minimum fee increase to accept a replacement, so test that your increase meets it.
- A stuck low nonce blocks every later transaction. Test that the wallet detects it and offers a fix.

**Bitcoin:**
- Coin selection never spends unconfirmed or reserved UTXOs twice, change goes to a fresh change address, and fee bumping (RBF or CPFP) works as designed.
- PSBTs round-trip correctly between your wallet, co-signers and hardware wallets.

**Solana:**
- A transaction whose recent blockhash has expired is rebuilt and re-signed, not resubmitted unchanged.
- Duplicate submissions of the same signed transaction don't produce duplicate records in your app.

**Example test scenarios:**
- Fire many simultaneous withdrawal requests at a custodial test wallet and confirm nonces stay contiguous and nothing is sent twice.
- Make withdrawal requests idempotent: send the same request ID twice after a simulated timeout and confirm only one payment goes out.

---

## Test Wallet Backup and Recovery

Recovery is where account takeovers happen and where users lose funds for good. Test every path a user or operator can take, and every way it can fail.

**How recovery flows fail:**
- The backup was never completed or verified, so the phrase on paper is wrong.
- The restored wallet uses a different derivation path and shows zero balance.
- An encrypted cloud backup can be decrypted with something an attacker can get, such as an email account alone.
- A support-driven recovery (custodial) can be passed with weak identity checks or social engineering.
- A recovery waiting period can be cut short, or the account owner isn't notified that recovery started.

**What to check:**
- Backup verification makes the user confirm the phrase before funds can arrive.
- Restore works on a clean install and a new device for every backup type you offer: phrase, encrypted cloud backup, guardians, passkeys.
- Users are notified of every recovery attempt and can cancel during the waiting period.
- Custodial recovery requires the identity checks in your policy and is logged for review.

**Example test scenarios:**
- Create a test wallet, back it up, wipe the device, restore, and confirm every address and balance on every chain.
- Start a guardian or support recovery and confirm the owner is alerted and can cancel.

For recovery designs that avoid a single phrase, see our [social recovery wallet](/services/social-recovery-wallet) architecture.

---

## Test MPC Share Backup and Recovery

**What to check:**
- Distributed key generation completes correctly, and no party ever holds or reconstructs the full key.
- Signing works with exactly the threshold of parties and fails below it.
- When one party is offline, signing behaves as designed, whether that means waiting, failing safely or using a backup party.
- Share backups can be restored, and re-sharing (refresh) produces new shares for the same address.
- Old shares stop working after a refresh, if the protocol claims that property.
- Policy rules (limits, allowlists, approvals) are enforced before any party signs.

**Example test scenarios:**
- Take one share holder offline and confirm the documented behaviour. Restore it from backup and sign again.
- Run a full recovery drill from backups only, as if the primary signing infrastructure were lost.

If you use an MPC provider, review its published audits and the signature schemes it supports for each chain, and test the export or migration path before you depend on it.

---

## Test Multisig Approval Workflows

**What to check:**
- The threshold is enforced: M approvals execute, M-1 do not.
- Adding or removing a signer and changing the threshold work, need the existing threshold, and are recorded.
- A transaction proposed by one signer shows the same details to every co-signer, including hardware wallet signers.
- Modules and guards on EVM multisig contracts are reviewed and tested, because a faulty module can bypass or lock the account.
- Lost-signer procedures are documented and rehearsed.

For more on governed signing, see our guide to [smart contract admin keys and multisig governance](/blogs/smart-contract-admin-keys-multisig-governance).

---

## Test Smart Account Modules and Paymasters

On EVM networks, ERC-4337 smart accounts move security logic into contracts, which need contract-level testing.

**What to check:**
- `validateUserOp` accepts valid signatures and rejects invalid, expired and replayed ones, and returns validation time ranges correctly where used.
- Session keys are limited to their permitted targets, functions, amounts and time windows, and can be revoked.
- Recovery modules follow their waiting periods and guardian thresholds, and guardians can't move funds.
- Spending limits hold across batched calls.
- The paymaster sponsors only the operations your policy allows and can't be drained by unlimited or failing operations.
- ERC-1271 signature validation works for the apps your users sign in to.
- The account, bundler and paymaster all target the same EntryPoint version.

Use unit, fuzz and invariant tests on the contracts, and get an independent audit before mainnet. Our [smart contract security checklist](/tools/smart-contract-security-checklist) covers contract testing in more depth.

---

## Test RPC Failures and Chain Reorganisations

**What to check:**
- Broadcasting fails over to another RPC provider when one is down, slow or returning errors.
- The wallet doesn't show a transaction as complete until it meets your confirmation or finality policy.
- The indexer detects reorganised blocks, rolls back affected records and replays the new chain.
- Custodial deposits are credited only after your confirmation policy is met, and are reversed if a reorg removes them before that.
- Inconsistent data between providers, such as different balances or block heights, is detected and handled.

**Example test scenarios:**
- In a test environment, block or slow down the primary RPC endpoint and confirm sends still succeed or fail clearly.
- Replay a recorded reorg in a local test chain and confirm balances and history end up correct.

---

## Test Mobile Application Security

Use the [OWASP Mobile Application Security Verification Standard (MASVS)](https://mas.owasp.org/MASVS/) as the framework and the OWASP testing guide for procedures. For a wallet, focus on:
- **Storage:** no secrets in plain files, logs, backups or the keyboard cache.
- **Cryptography:** platform APIs used correctly; no home-made crypto.
- **Authentication:** biometric unlock tied to hardware-backed keys, not a simple yes/no check that can be bypassed.
- **Network:** TLS everywhere; certificate pinning if your threat model calls for it.
- **Platform:** deep links and WalletConnect requests validated; no exported components leaking data.
- **Code integrity:** release builds with debugging disabled, and tampering and rooted or jailbroken device behaviour decided by policy.

**Dependency and SDK risk.** Wallets depend on many third-party libraries, and a malicious update to a wallet-connection library has drained funds from users before. Pin versions, review lockfile changes, read the changelog and diff of every wallet SDK update, and limit who can publish your own packages.

---

## Test Backend Access Controls and Monitoring

For custodial and enterprise wallets, the backend is where most risk sits.

**What to check:**
- Roles are separated: nobody can both create and approve a withdrawal, or change a policy and approve under it.
- Withdrawal policies (limits, velocity checks, address allowlists, time delays) can't be bypassed through the API, the admin console or a direct database change.
- New allowlist entries have a waiting period and need a second approver.
- Every signing request, approval and policy change is logged to an append-only store.
- Alerts fire for unusual withdrawals, policy changes, failed signing attempts and infrastructure health, and reach someone on call.
- Incident response and disaster-recovery runbooks exist and have been rehearsed, including restoring signing from backups.

For the custodial architecture behind these controls, see our [crypto wallet key management](/process/crypto-wallet-key-management) guide.

---

## Production Release Acceptance Checklist

Before real funds touch the wallet, confirm each item and record the evidence.

| Area | Accept when |
|---|---|
| Threat model | Written, reviewed, every threat mapped to a control and a test |
| Key generation | Secure source proven in code; no secrets in logs, analytics or crash reports |
| Derivation | All official test vectors pass for every supported chain; import discovery tested |
| Storage | Hardware-protected encryption tested on real devices across supported OS versions |
| Signing | Preview-versus-payload tests pass; blind signing blocked or warned; hardware clear-signing checked |
| Replay | Chain-ID and domain checks pass; sign-in nonces single-use |
| Nonces and fees | Concurrency, replacement, fee bumping and blockhash expiry tested per chain |
| Recovery | Every recovery path restored end to end on a clean device; owner notifications work |
| MPC or multisig | Threshold, offline-party, backup and signer-change drills completed |
| Smart accounts | Contract tests pass; independent audit complete and findings resolved |
| Infrastructure | RPC failover and reorg handling tested; monitoring and alerting live |
| Mobile | MASVS-based assessment complete; findings resolved or accepted in writing |
| Backend | Role separation and policy bypass tests pass; penetration test complete |
| Operations | Incident response and disaster recovery rehearsed; key ceremony records signed |
| Dependencies | Versions pinned; recent SDK updates reviewed |

**Internal versus independent.** Your team should run everything above continuously. Before launch, independent firms should audit smart contracts, assess the mobile app, and penetration-test custodial backends and admin consoles. An internal review, however thorough, is not an independent audit, and shouldn't be described as one.

---

## Frequently Asked Questions

### What should a crypto wallet security test cover?

Key generation and randomness, seed and derivation compatibility, key storage, transaction previews and signing, replay protection, nonce and fee handling, every recovery path, MPC or multisig workflows, smart account contracts, RPC failures and reorgs, mobile app security, backend access controls, and monitoring.

### How do you test wallet key derivation?

Run the official BIP-39, BIP-32 and SLIP-0010 test vectors and assert the exact expected keys and addresses for every supported chain. Then compare addresses for the same test phrase against reference wallets, and test import discovery for wallets that used different paths.

### How do you test wallet recovery safely?

Use test phrases and test networks only. Back up a wallet, wipe the device, restore it on a clean install and confirm every address and balance. Repeat for each backup type, and confirm that owners are notified of, and can cancel, guardian or support-driven recovery.

### What is blind signing, and why test for it?

Blind signing means approving data the user can't read, such as a raw hash. It lets a malicious dApp disguise what is being authorized. Tests should confirm that the wallet decodes and shows what will be signed, and blocks or strongly warns on anything it can't decode.

### Is a smart contract audit enough to secure a wallet?

No. An audit covers the contracts in scope, such as smart accounts, modules or multisig. It doesn't cover the mobile app, key storage, backend, recovery operations or infrastructure, which need their own assessments.

### Do non-custodial wallets need penetration testing?

Usually yes, of the app itself and of any backend it relies on, even though the backend holds no keys. A compromised backend can still serve false balances, push malicious transaction data or break notifications.

### How often should wallet security tests run?

Unit, derivation and signing tests on every change. Recovery and failure drills before each major release and on a schedule. Independent assessments before launch and after significant changes to key management, contracts or signing flows.

## Sources

- Bitcoin Improvement Proposals: [BIP-32](https://github.com/bitcoin/bips/blob/master/bip-0032.mediawiki), [BIP-39](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki), [BIP-44](https://github.com/bitcoin/bips/blob/master/bip-0044.mediawiki), [BIP-84](https://github.com/bitcoin/bips/blob/master/bip-0084.mediawiki), [BIP-86](https://github.com/bitcoin/bips/blob/master/bip-0086.mediawiki), [BIP-174 (PSBT)](https://github.com/bitcoin/bips/blob/master/bip-0174.mediawiki).
- SatoshiLabs, [SLIP-0010](https://github.com/satoshilabs/slips/blob/master/slip-0010.md).
- Ethereum Improvement Proposals: [EIP-155](https://eips.ethereum.org/EIPS/eip-155), [EIP-712](https://eips.ethereum.org/EIPS/eip-712), [ERC-1271](https://eips.ethereum.org/EIPS/eip-1271), [ERC-4337](https://eips.ethereum.org/EIPS/eip-4337).
- Solana, [Transaction confirmation and expiration](https://solana.com/docs/core/transactions/confirmation).
- OWASP, [Mobile Application Security (MASVS and MASTG)](https://mas.owasp.org/).
- Apple, [Protecting keys with the Secure Enclave](https://developer.apple.com/documentation/security/protecting-keys-with-the-secure-enclave); Android, [Android Keystore system](https://developer.android.com/privacy-and-security/keystore).

## Related Guides and Services

- [Crypto wallet development](/services/crypto-wallet-development): custody models, key management and multi-chain wallets
- [Crypto wallet key management](/process/crypto-wallet-key-management): HSM, MPC and multisig for custodial systems
- [Hardware wallet integration](/services/hardware-wallet-integration): Ledger and Trezor support with on-device verification
- [Social recovery wallet](/services/social-recovery-wallet): guardian-based recovery without a seed phrase
- [Biometric wallet authentication](/services/biometric-wallet-authentication): passkeys and hardware-backed unlock
- [How to build a crypto wallet](/howto/how-to-build-crypto-wallet): the architecture decisions, step by step

## Plan Your Wallet Security With Us

Tell us your custody model, the networks you support and where you are in the build. We'll review your architecture and threat model, map the tests your wallet needs before launch, and show where independent audits and penetration tests fit.

**[Discuss Your Wallet Security](/contact)** · [See our crypto wallet development services](/services/crypto-wallet-development)

*This guide is general information, current to 12 December 2026. It is not a substitute for an independent security assessment.*
