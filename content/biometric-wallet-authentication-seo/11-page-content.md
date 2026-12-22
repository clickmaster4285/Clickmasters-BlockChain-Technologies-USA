<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research in 01–07; fact-check in 06)
Page type: service depth page under /services/crypto-wallet-development (no nav item; not a pillar child). The wallet hub's "Smart accounts" list says "Passkey sign-in … See biometric wallet authentication" and its Why ClickMasters list links "biometric and passkey authentication" here; its linking plan (08 ~18) names this URL the "Passkey and P-256 satellite". /services/web3-mobile-app-development hands depth here from its H3 "Biometric Authentication That Actually Protects Assets" and its keyword map (02 ~165) assigns "biometric wallet / passkey authentication (deep)" to this URL.
SEO title: Biometric Wallet Authentication and Passkeys | ClickMasters
Meta description: Biometric wallet authentication with passkeys: Face ID unlock, P-256 smart account signers, RIP-7212 and EIP-7951 by chain, and lost-phone recovery.
URL: /services/biometric-wallet-authentication
Breadcrumb: Home › Services › Biometric Wallet Authentication
Primary keyword: biometric wallet authentication (secondary: passkey wallet, passkey smart account, WebAuthn wallet signer, P-256 / secp256r1 signature verification, RIP-7212, EIP-7951, Face ID crypto wallet, Secure Enclave / Android Keystore wallet keys, EIP-7702 passkey, passkey wallet recovery)
Not targeted (owned elsewhere): "crypto wallet development" / "smart account wallet development" (/services/crypto-wallet-development), "Web3 mobile app development" / embedded wallets in general (/services/web3-mobile-app-development), "hardware wallet integration" (/services/hardware-wallet-integration), "social recovery wallet" / guardian recovery (/services/social-recovery-wallet), "crypto wallet push notifications" (/services/crypto-wallet-push-notifications), "Magic and Privy" partner intent (/partners/blockchain-partner-magic-privy), "crypto wallet key management" (/process/crypto-wallet-key-management), "multisig vs MPC vs hardware wallet" (/comparison/multisig-vs-hardware-vs-mpc-wallet), "custodial vs non-custodial wallet" (/comparison/custodial-vs-non-custodial-wallet), "crypto wallet development cost" (/cost/crypto-wallet-development-cost), "crypto exchange KYC" (/services/crypto-exchange-kyc-aml).
Company claims: approved "since 2022", "1,000+ projects", US focus, one project lead, client owns code/keys/accounts, independent audit of a frozen commit before launch, four ways to work; Magic and Privy partnership (real, /partners); Trail of Bits and Certora (real, /partners). Owner to confirm: passkey and WebAuthn smart account work as an offered service, smart account stacks shipped, Magic/Privy passkey flows delivered (file 10 §5). No smart account vendor is named as a past integration. Not used: client names, prices beyond the published cost guides, team size, NDA or fixed-price promises. Not legal advice. External facts are dated and sourced (file 06).
-->

# Biometric Wallet Authentication: Passkeys, Face ID and P-256 Signers

**Biometric wallet authentication lets a user approve crypto transactions with Face ID, a fingerprint or a device PIN instead of a seed phrase or password. The biometric never leaves the phone or laptop: it only unlocks a private key held in the device's secure hardware, and that key signs. We build the three ways this works in practice: a biometric-gated key that protects a conventional wallet seed, a passkey that signs directly for a smart account, and passkey sign-in to an embedded wallet, together with the recovery plan that each one needs when a device is lost.**

**[Book a Free Strategy Call](/contact)** · [See which chains verify passkey signatures](#p-256-verification-by-chain-december-2026)

- Building blockchain systems since 2022
- 1,000+ projects delivered
- You own the code, keys and accounts from the start

> - **Who this is for:** product and engineering leads at wallet apps, fintech and consumer apps adding a wallet, games and loyalty programs, and teams moving users off seed phrases.
> - **The short version:** a passkey is a P-256 key. Ethereum and most rollups now verify P-256 signatures cheaply, so a passkey can control a smart account directly. Conventional Ethereum, Bitcoin and Solana keys use other curves, so on those a biometric can only unlock a key, not be the key. Either way, the real design work is recovery.
> - **What we are not:** a biometric vendor or an identity verification company. We never collect face or fingerprint data; the operating system does the matching and tells the app only whether it succeeded.

---

## What Biometric Wallet Authentication Covers

| Pattern | How it works | Best for | Main trade-off | Go deeper |
|---|---|---|---|---|
| Biometric-gated local key | The wallet seed is encrypted under a key in the Secure Enclave or Android Keystore that only works after Face ID, fingerprint or PIN | Self-custody mobile wallets on any chain | The user still has a seed phrase backup to manage | [Web3 mobile app development](/services/web3-mobile-app-development) |
| Passkey as a smart account signer | A WebAuthn passkey (P-256) is registered as an owner of an ERC-4337 smart account, and the account verifies its signatures on-chain | New users on Ethereum and EVM rollups with P-256 support | Works only on chains and accounts that verify P-256; recovery must be designed | [Crypto wallet development](/services/crypto-wallet-development) |
| Passkey sign-in to an embedded wallet | The passkey logs the user in to a wallet provider, which then signs with its own key infrastructure | Consumer apps that want one sign-in for many chains | The provider's key model and export options decide who can move funds | [Embedded wallet integration with Magic and Privy](/partners/blockchain-partner-magic-privy) |
| Biometric step-up for high-risk actions | A fresh biometric check before large transfers, new recipients, seed reveal or security changes | Every wallet, whichever pattern above it uses | Too many prompts train users to approve without reading | [Crypto wallet key management](/process/crypto-wallet-key-management) |
| Passkeys for custodial and admin access | Staff and customers sign in to a custody console or exchange with passkeys | Exchanges, custodians, treasury tools | Protects the login, not the withdrawal approval itself | [Multisig vs MPC vs hardware wallet](/comparison/multisig-vs-hardware-vs-mpc-wallet) |

## What a Biometric Actually Does in a Wallet

A fingerprint or face is not a key and cannot sign anything. On every major platform the biometric check happens inside the device's secure hardware, and the app or website receives only a yes or no. The FIDO Alliance puts it plainly: biometric information "continues to stay on the device and is never sent to any remote server" ([FIDO Alliance](https://fidoalliance.org/passkeys/)). Apple says Touch ID fingerprint data "never leaves the device. It's not sent to Apple, nor is it included in device backups" ([Apple Platform Security](https://support.apple.com/guide/security/face-id-and-touch-id-security-sec067eb0c9e/web)).

What the biometric does is release a key. That key is one of three things:

1. **A wrapping key** that decrypts the wallet seed for a moment so the app can sign, then the seed is cleared from memory.
2. **A passkey** whose own signature is the authorization, checked by a smart account on-chain.
3. **A login credential** that proves who the user is to a wallet provider's servers.

Which one you build decides what happens when the phone is lost, which chains you can support and who could move funds without the user. That is why we settle the pattern before any screen is designed.

### Why a phone cannot hold an Ethereum key in its secure chip

Apple's Secure Enclave supports only 256-bit elliptic curve keys (NIST P-256), and keys must be created inside it ([Apple Developer: Protecting keys with the Secure Enclave](https://developer.apple.com/documentation/security/protecting-keys-with-the-secure-enclave)). Android's StrongBox supports ECDSA on P-256 among a short list of algorithms, and Android Keystore key material "never enters the application process" ([Android Developers: Keystore](https://developer.android.com/privacy-and-security/keystore)). Bitcoin and Ethereum accounts use secp256k1; Solana uses Ed25519. So a conventional wallet key cannot live in the secure chip. It is encrypted under a key that does, as in pattern 1. Only a P-256 passkey can sign from secure hardware directly, and only where the chain or account can verify P-256.

### Binding the biometric to the key, not the screen

A biometric prompt that only hides the app's home screen protects nothing once the device is unlocked. We bind the check to the key itself:

- **iOS:** keychain items and Secure Enclave keys with an access control that requires user presence or a current biometric set, so the key cannot be used without a fresh check.
- **Android:** Keystore keys that require user authentication for each operation, unlocked through `BiometricPrompt` with a crypto object. By default such keys are invalidated when a new fingerprint or face is enrolled ([Android Developers](https://developer.android.com/privacy-and-security/keystore)), which stops someone who learns the PIN from adding their own finger. The app must then send the user through recovery, so that path has to exist.
- **Fallback:** a device PIN or passcode as the alternative, by design rather than by accident, and a clear message when biometrics change.

## Passkeys as Smart Account Signers

A passkey is a WebAuthn credential: a P-256 key pair created by the device or a password manager for one website or app. WebAuthn Level 3 became a W3C Recommendation on 25 August 2026 ([W3C](https://www.w3.org/TR/webauthn-3/)). ERC-4337 leaves signature checking to each account ("the `signature` field usage is not defined by the protocol, but by the Smart Contract Account implementation", [ERC-4337](https://eips.ethereum.org/EIPS/eip-4337)), so a smart account can accept a passkey signature as its owner's approval. Fee sponsorship, batching and session keys for the same account are part of our [smart account wallet development](/services/crypto-wallet-development) work.

What has to be right in the contract:

- **What the passkey actually signs.** An authenticator does not sign your transaction hash directly. It signs its own authenticator data together with a hash of the client data, which contains the challenge. The contract must rebuild that message, check that the challenge equals the user operation hash, and check the user-presence and user-verification flags. Copying a raw `(r, s)` pair into a P-256 verifier, as many online samples do, will not verify a real passkey signature.
- **Audited libraries over hand-rolled code.** OpenZeppelin Contracts 5.5 and later include `P256`, `WebAuthn` and `SignerWebAuthn` ([OpenZeppelin docs](https://docs.openzeppelin.com/contracts/5.x/api/utils/cryptography)). Safe offers a passkey signer module for Safe accounts ([Safe docs](https://docs.safe.global/advanced/passkeys/overview)). We pick one, pin the version and keep it in audit scope.
- **Signature malleability and edge cases.** Decide how high-`s` signatures and malformed public keys are handled, and test against real authenticators, not only generated vectors.
- **The domain the passkey belongs to.** A passkey is bound to a relying party ID, usually your domain. If the domain lapses or changes, users cannot produce signatures there. Plan the domain as part of the wallet: keep it under the client's control, consider WebAuthn related origins for several apps, and give every account a second way in.
- **More than one signer.** Each device or password manager produces its own passkey. Let accounts hold several passkey owners and a non-passkey recovery signer.

## P-256 Verification by Chain, December 2026

Verifying a P-256 signature in plain Solidity is expensive. A precompile at address `0x100` makes it cheap, and where one exists the account should use it, with a fallback verifier only where needed.

| Network | P-256 verification | Since | Source |
|---|---|---|---|
| Ethereum mainnet | EIP-7951 precompile `P256VERIFY` at `0x100`, 6,900 gas. Same interface as RIP-7212, with fixes for a point-at-infinity check and a modular comparison | Fusaka upgrade, 3 December 2025 | [EIP-7951](https://eips.ethereum.org/EIPS/eip-7951); [Ethereum Foundation](https://blog.ethereum.org/2025/11/06/fusaka-mainnet-announcement) |
| OP Mainnet and Base (OP Stack) | RIP-7212 precompile at `0x100`, 3,450 gas | Fjord upgrade, 10 July 2024 | [Optimism docs](https://docs.optimism.io/op-stack/protocol/hardforks/fjord); [Base docs](https://docs.base.org/base-chain/specs/upgrades/fjord/overview) |
| Arbitrum One | RIP-7212 support | ArbOS 32 "Bianca" | [Arbitrum docs](https://docs.arbitrum.io/run-arbitrum-node/arbos-releases/arbos30) |
| Polygon PoS | RIP-7212 (PIP-27) | Napoli hard fork, March 2024 | [Polygon forum: PIP-33](https://forum.polygon.technology/t/pip-33-napoli-upgrade/13405) |
| Other EVM chains | Varies; some implement RIP-7212 at another address or not at all | — | Check the chain's own docs at design time |
| Solana | A separate secp256r1 signature-verification program (SIMD-0075), which requires low-`s` signatures | Check activation on the target cluster | [solana-secp256r1-program](https://docs.rs/crate/solana-secp256r1-program/3.0.0) |
| Bitcoin | No P-256 support | — | Use pattern 1 or a provider wallet |

RIP-7212 is a rollup standard; EIP-7951 supersedes it on Ethereum "with the same interface, but without the vulnerability" ([EIP-7951](https://eips.ethereum.org/EIPS/eip-7951)). Accounts deployed on several chains should treat the precompile address as a per-chain setting and confirm its behaviour in tests on each one.

## EIP-7702: Adding a Passkey to an Existing Address

EIP-7702, live on Ethereum since the Pectra upgrade on 7 May 2025 ([ethereum.org](https://ethereum.org/roadmap/pectra/)), lets an ordinary address delegate to smart account code ([EIP-7702](https://eips.ethereum.org/EIPS/eip-7702)). That code can accept passkey signatures, so a user can keep their address and gain Face ID approval.

The limit is easy to miss: the original secp256k1 key still controls the address. It can sign transactions and authorize a new delegation at any time, and EIP-7702 itself warns that "changing an account's delegation is a security-critical operation". A passkey added this way is a convenience signer, not a replacement for the seed phrase. If the goal is that no seed phrase can drain the account, deploy a new smart account owned by passkeys and a recovery signer, and help users move their assets.

## Synced and Device-Bound Passkeys

Passkeys "can be securely synced across a user's devices, or bound to a particular device" ([FIDO Alliance](https://fidoalliance.org/passkeys/)).

| | Synced passkeys | Device-bound passkeys |
|---|---|---|
| Where the key lives | Password manager, synced end to end encrypted: iCloud Keychain ([Apple](https://support.apple.com/en-us/102195)), Google Password Manager ([Google](https://security.googleblog.com/2022/10/SecurityofPasskeysintheGooglePasswordManager.html)) and others | One device or security key |
| Lost phone | The passkey comes back when the user signs in to the same account on a new device | Gone; another signer must recover the account |
| Who else matters | The user's Apple, Google or password manager account becomes part of wallet security | Nobody else |
| Hardware proof (attestation) | Often none; do not rely on it to prove where the key is stored | Available from many security keys and platforms |

WebAuthn reports this in the credential's backup eligible and backup state flags ([W3C](https://www.w3.org/TR/webauthn-3/)). We read them at registration and use them in policy: for example, require a second signer before large balances are allowed on an account whose only owner is a single device-bound passkey.

## Recovery When a Device Is Lost

Removing the seed phrase moves the recovery problem; it does not remove it. Every account we design has at least two independent ways back in:

1. **Synced passkey** restored from the user's password manager on a new device.
2. **A second signer** registered earlier: another device's passkey, a hardware wallet or a recovery key the user stores offline.
3. **Guardians with a time delay**, who can approve replacing a lost signer but cannot move funds, and whose recovery the owner can cancel during the delay. See [social recovery wallets](/services/social-recovery-wallet).
4. **Provider recovery** for embedded wallets, which depends on the provider's own model; read its export and recovery terms before choosing it.

Two failure cases get explicit tests before launch: the user who loses the phone and the password manager account at the same time, and the attacker who takes over the user's Apple or Google account. A recovery path that a hijacked email address can trigger on its own is not recovery; it is a back door.

## Phishing Resistance and What the User Approves

Passkeys are "always strong and phishing-resistant" ([FIDO Alliance](https://fidoalliance.org/passkeys/)) because the browser or operating system will only use a passkey for the domain it was created for. A fake site cannot ask for your users' passkeys.

That protects sign-in. It does not stop a user from approving a harmful transaction inside the genuine app. So we add:

- **A readable preview** of what each signature does (recipient, amounts, contract and function), decoded from the transaction, before the biometric prompt.
- **Spending limits and allowlists** in the smart account, with a delay or a second signer above a threshold.
- **Session keys** for games and frequent small actions, so users are not asked for Face ID dozens of times and stop reading.
- **Step-up checks** for seed reveal, new recipients, signer changes and recovery.
- **Alerts** on new signers, recovery attempts and large transfers, delivered as [push notifications](/services/crypto-wallet-push-notifications).

## Embedded Wallets With Passkey Sign-In

Embedded wallet providers let users sign in with a passkey and get a wallet without installing anything. Privy supports passkey login and passkeys as a second factor ([Privy docs](https://docs.privy.io/authentication/user-authentication/privy-auth)); Magic offers passkey login through its passkey extension ([Magic docs](https://docs.magic.link/embedded-wallets/authentication/login/passkey)). ClickMasters is a partner of both: see [embedded wallet integration with Magic and Privy](/partners/blockchain-partner-magic-privy).

In this pattern the passkey authenticates the user; the provider's key infrastructure signs. Before choosing a provider we compare four things in writing: how keys are split or stored, whether users can export their key, what happens if the provider stops serving your app, and which chains are supported. Our [Web3 mobile app development](/services/web3-mobile-app-development) page covers embedded wallets in the wider app.

## Biometric Privacy Law: When It Applies

Device biometrics used through WebAuthn, Face ID or `BiometricPrompt` never reach your servers, so your app does not collect a face scan or fingerprint. State biometric laws become relevant when you do collect one yourself, most often a selfie and liveness check during identity verification:

- **Illinois BIPA** (740 ILCS 14) covers retina or iris scans, fingerprints, voiceprints and scans of hand or face geometry ([Illinois General Assembly](https://www.ilga.gov/legislation/ilcs/ilcs3.asp?ActID=3004&ChapterID=57)), with a private right of action.
- **Washington** (RCW 19.375) and **Texas** (Business and Commerce Code § 503.001) have their own biometric identifier rules ([RCW 19.375.010](https://app.leg.wa.gov/RCW/default.aspx?cite=19.375.010)).

If your onboarding includes a face match, keep it with a specialist provider, keep the templates out of your wallet backend, and have counsel review notice, consent and retention. Our [crypto exchange KYC and AML](/services/crypto-exchange-kyc-aml) page covers that pipeline. This is not legal advice.

## Reference Architecture

| Component | What it does | Where it lives |
|---|---|---|
| Authenticator | Biometric or PIN check; holds the P-256 passkey or the wrapping key | User's device or password manager |
| Wallet app or web app | Registration, signing prompts, transaction preview, recovery screens | iOS, Android, web (your code, your accounts) |
| Relying party service | Issues WebAuthn challenges, stores public keys and credential IDs, enforces policy | Your backend; no biometric data |
| Smart account | Verifies passkey and recovery signatures; limits, delays, session keys | On-chain (ERC-4337, or EIP-7702 delegation) |
| Bundler and paymaster | Submits user operations; optional fee sponsorship | Provider or self-hosted |
| Recovery module | Guardians, delays, signer replacement | On-chain, with off-chain notifications |
| Monitoring | Alerts on signer changes, recovery attempts and unusual transfers | Your backend and notification service |

Contracts are tested against real devices (iPhone, Android, Windows Hello, security keys) and go through an independent audit of a frozen commit before launch. See our [smart contract audit process](/process/smart-contract-audit-process); our audit partners include [Trail of Bits](/partners/partners-trail-of-bits) and [Certora](/partners/partners-certora).

## How an Engagement Works

We work in four ways: advice and specification only, a design phase followed by a build, team extension inside your product team, or a review and rescue of a wallet already running. Every engagement has one project lead.

1. **Fit and pattern.** Your users, chains, custody model and risk limits; we recommend one of the patterns above, or tell you a passkey wallet is not the right move.
2. **Recovery design first.** At least two recovery paths, written down and agreed before code.
3. **Build.** Registration and signing flows, smart account and modules, relying party service, previews and alerts.
4. **Device testing.** Real authenticators, biometric re-enrollment, lost-device and account-takeover drills.
5. **Audit and launch.** Independent audit of a frozen commit; staged rollout with limits.
6. **Handover and support.** Code, keys, domains and accounts are already yours; optional [post-launch support](/services/blockchain-post-launch-support).

## Cost and Timeline

Our published cost guides give starting points, not quotes:

| Scope | Published starting point | Typical timeline | Source |
|---|---|---|---|
| Wallet connection added to an existing app (development and audit) | From $17,000 ($17,000–$40,000) | 4–8 weeks | [Crypto wallet development cost](/cost/crypto-wallet-development-cost) |
| Account abstraction (ERC-4337) added to a Web3 app | From $15,000 ($15,000–$40,000) | — | [Web3 development cost](/cost/web3-development-cost) |
| Non-custodial mobile wallet, single chain (development and audit) | From $47,000 ($47,000–$92,000) | 10–16 weeks | [Crypto wallet development cost](/cost/crypto-wallet-development-cost) |

Passkey support for an existing smart account, recovery modules and the number of chains move the figure most. You get a written scope and estimate after a first call.

## When Biometric or Passkey Authentication Is Not the Right Fit

- **Your users must sign on Bitcoin or another chain without P-256 support,** and you want the passkey to be the key. Use a biometric-gated local key or a provider wallet instead.
- **You cannot keep the passkey domain for the life of the wallet.** A passkey wallet tied to a domain you may lose is a liability.
- **Large treasury or institutional custody.** Use multisig, MPC or HSM signing with separate approvers; passkeys belong on the staff login, not as the only signer.
- **Nobody will own recovery support.** Users will lose devices. If no one will answer those cases, keep a familiar seed phrase backup.
- **Users already hold hardware wallets** and want to keep them. Support those through [hardware wallet integration](/services/hardware-wallet-integration).

## Related

- [Crypto wallet development](/services/crypto-wallet-development), the hub for custodial, non-custodial, MPC and smart account wallets.
- [Web3 mobile app development](/services/web3-mobile-app-development) for iOS and Android apps, embedded wallets and mobile key storage.
- [Hardware wallet integration](/services/hardware-wallet-integration) for Ledger, Trezor and QR signers.
- [Social recovery wallets](/services/social-recovery-wallet) for guardian-based recovery.
- [Embedded wallet integration with Magic and Privy](/partners/blockchain-partner-magic-privy).
- [Crypto wallet key management](/process/crypto-wallet-key-management) for key ceremonies, backups and rotation.
- [Custodial vs non-custodial wallets](/comparison/custodial-vs-non-custodial-wallet) for the custody decision.
- [Seedless crypto wallet architecture](/blogs/seedless-crypto-wallet-architecture) for combining passkey signers with recovery keys, guardians and spending limits.
- [How decentralized identity works](/blogs/how-decentralized-identity-works) for DIDs, verifiable credentials, selective disclosure and wallet sign-in beyond device unlock.

## FAQ

### Is biometric data stored on the blockchain or on your servers?

No. Face ID, fingerprint and Android biometrics are matched inside the device's secure hardware. The app or website receives only a success or failure, and the passkey's public key is what gets stored. Nothing about the user's face or finger is sent to us, to you or to the chain.

### Can Face ID sign an Ethereum transaction directly?

Only through a smart account. Phone secure hardware holds P-256 keys, while ordinary Ethereum addresses use secp256k1. A passkey can sign directly for a smart account that verifies P-256 signatures, which Ethereum and many rollups now support cheaply. Otherwise Face ID unlocks an encrypted wallet key on the device.

### Which networks support passkey signature verification?

Ethereum mainnet since the Fusaka upgrade on 3 December 2025 (EIP-7951), OP Mainnet and Base since July 2024, Arbitrum One from ArbOS 32 and Polygon PoS from the March 2024 Napoli fork (RIP-7212). Other EVM chains vary; on chains without a precompile, a Solidity verifier works at a much higher gas cost.

### What happens if a user loses their phone?

With a synced passkey, it returns when the user signs in to their Apple, Google or password manager account on a new device. With a device-bound passkey, another signer must recover the account: a second device, a hardware wallet, a recovery key or guardians after a time delay. We design at least two of these before launch.

### Can I add a passkey to my existing MetaMask address?

With EIP-7702 an existing address can delegate to smart account code that accepts passkey signatures. The original seed phrase still controls the address, though, so the passkey adds convenience, not protection. To remove the seed phrase's power, move assets to a new passkey-owned smart account.

### Are passkeys phishing-resistant?

For sign-in, yes: a passkey works only on the domain it was created for, so a look-alike site cannot use it. It does not stop a user approving a harmful transaction in the real app, which is why we add readable previews, spending limits and step-up checks.

### Do Magic and Privy support passkeys?

Yes. Privy supports passkey login and passkeys as a second factor, and Magic offers passkey login through an SDK extension. In both, the passkey signs the user in and the provider's key infrastructure signs transactions. ClickMasters is a partner of both.

### Does biometric login make our app subject to BIPA?

Not by itself. Device biometrics through WebAuthn, Face ID or BiometricPrompt never reach your servers. BIPA and similar state laws matter when you collect face or fingerprint data yourself, such as a selfie check during identity verification. Ask counsel about notice, consent and retention.

### How much does passkey wallet authentication cost?

Our published guides give starting points, not quotes: wallet connection in an existing app from $17,000 ($17,000–$40,000, 4–8 weeks), account abstraction from $15,000 ($15,000–$40,000), and a single-chain non-custodial mobile wallet from $47,000 ($47,000–$92,000, 10–16 weeks). You get a written scope and estimate after a first call.

### Who owns the code, keys and accounts?

You do, from the start. Contracts, apps, the relying party service, the passkey domain and cloud accounts are in your name. Before launch, the code gets an independent audit of a frozen commit, and we hand everything over at the end.

## Plan Your Passkey Wallet

Tell us who your users are, which chains they use, whether you hold any keys today and how users recover access now. A senior engineer will recommend the pattern that fits, and the recovery plan it needs, before you commit to a build.
