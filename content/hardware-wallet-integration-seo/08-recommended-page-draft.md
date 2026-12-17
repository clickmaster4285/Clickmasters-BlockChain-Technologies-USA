# 08 — Recommended Page Draft

Metadata and body are identical to `11-page-content.md` (the build source). Edit 11, then copy here.

- **SEO title:** Hardware Wallet Integration: Ledger, Trezor | Clickmasters
- **Meta description:** Hardware wallet integration for wallets, exchanges and dApps: Ledger DMK, Trezor Connect 10, QR signers, PSBT and ERC-7730 clear signing.
- **URL:** /services/hardware-wallet-integration
- **[CONFIRM] items:** none in the page. Owner confirmations are listed in file 10 §3.

---

<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research in 01–07; fact-check in 06)
Page type: service depth page under /services/crypto-wallet-development (no nav item; not a pillar child)
SEO title: Hardware Wallet Integration: Ledger, Trezor | Clickmasters
Meta description: Hardware wallet integration for wallets, exchanges and dApps: Ledger DMK, Trezor Connect 10, QR signers, PSBT and ERC-7730 clear signing.
URL: /services/hardware-wallet-integration
Breadcrumb: Home › Services › Hardware Wallet Integration
Primary keyword: hardware wallet integration (secondary: Ledger integration / Ledger Device Management Kit, Trezor Connect integration, clear signing / ERC-7730, air-gapped QR signing, PSBT hardware wallet signing, hardware wallet support for exchanges)
Not targeted (owned elsewhere): "crypto wallet development" (/services/crypto-wallet-development), "multisig vs MPC vs hardware wallet" / "multisig hardware wallet" (/comparison/multisig-vs-hardware-vs-mpc-wallet), "crypto wallet key management" / HSM key ceremonies (/process/crypto-wallet-key-management), "exchange cold storage" (/services/crypto-exchange-cold-storage), "custodial vs non-custodial wallet" (/comparison/custodial-vs-non-custodial-wallet), "crypto wallet development cost" (/cost/crypto-wallet-development-cost), "how to build a crypto wallet" (/howto/how-to-build-crypto-wallet), "dApp development" (/services/dapp-development), "hardware wallet integration for dApps" (legacy /services/hardware-wallet-dapp-integration; consolidation recommended in file 05), "best hardware wallet" (consumer review intent, not served).
No [CONFIRM] items are in this file. Company claims: approved "since 2022", "1,000+ projects", one project lead, client owns code/keys/accounts, independent audit of a frozen commit before launch, four ways to work; Fireblocks partnership (real, /partners). Devices are phrased as "devices such as…", not as named past integrations. Not used: client names, prices, SLAs, 24/7, uptime, awards. External facts are dated and sourced (file 06).
-->

# Hardware Wallet Integration: Ledger, Trezor and QR Signers, With Clear Signing

**Hardware wallet integration connects your wallet app, exchange, custody console or dApp to a separate signing device, so private keys never leave the device and the user approves each transaction on the device's own screen. We build those integrations for devices such as Ledger, Trezor, Keystone and GridPlus Lattice1: device discovery and transport, address derivation and on-device verification, transaction and message signing, clear signing metadata so the device shows what is being approved, and the error handling and testing that make it work for real users.**

**[Book a Free Strategy Call](/contact)** · [See what changed in 2025 and 2026](#what-changed-in-2025-and-2026)

- Building blockchain systems since 2022
- 1,000+ projects delivered
- You own the code, keys and vendor accounts

> - **Who this is for:** product and engineering leads at wallet apps, exchanges, custody and treasury platforms, and dApps that need hardware wallet support added, rebuilt or migrated.
> - **The short version:** the hard part is not getting a signature. It is making sure the person holding the device can read what they are signing, that the integration still works after vendors change their SDKs, and that it fails clearly when the device is locked, on the wrong app or out of date.
> - **If your integration is older than September 2026,** check it now: Ledger's legacy JavaScript libraries are deprecated and Trezor Connect 10 removed the old popup model. Both are covered below.

---

## What Changed in 2025 and 2026

Most hardware wallet integration guides online predate these changes. Each one affects code that is already in production:

| Date | Change | What it means for your integration |
|---|---|---|
| 21 February 2025 | About $1.5 billion in virtual assets was stolen from the exchange Bybit ([FBI PSA I-022625-PSA](https://www.ic3.gov/PSA/2025/psa250226), 26 February 2025). Safe's statement says a compromised Safe{Wallet} developer machine led to "the proposal of a disguised malicious transaction" ([Safe Ecosystem Foundation](https://safefoundation.org/blog/safe-ecosystem-foundation-statement), 28 February 2025) | Signers can hold hardware wallets and still approve the wrong thing if the device cannot show what the transaction does. Clear signing became the priority |
| 7 April 2025 | Ledger introduced its Generic Parser, built on the ERC-7730 clear signing format ([Ledger](https://www.ledger.com/blog-generic-parser-erc7730)) | Contracts with an ERC-7730 descriptor can be shown in readable form on Ledger devices |
| 21 August 2025 | Trezor announced WalletConnect connections from Trezor Suite to dApps ([Trezor](https://trezor.io/blog/news/hardware-wallets-are-for-more-than-just-hodling)) | dApps can reach Trezor users through WalletConnect as well as through Trezor Connect |
| 21 October 2025 | Trezor announced the Safe 7, its first device with Bluetooth, secured by the open Trezor-Host Protocol ([Trezor](https://trezor.io/blog/news/meet-trezor-safe-7-the-first-quantum-ready-hardware-wallet-with-a-next-gen-secure-element-chip)) | New devices may connect wirelessly, through Trezor Suite only ([Trezor Bluetooth guide](https://trezor.io/guides/trezor-devices/trezor-fundamentals/trezor-bluetooth-connections)) |
| 23 October 2025 | Ledger launched the Nano Gen5 and renamed Ledger Live to Ledger Wallet ([Ledger](https://www.ledger.com/blog-introducing-ledger-nano-gen5-ledger-wallet)) | User-facing copy and support articles that say "Ledger Live" need updating |
| 8 January 2026 | Trezor Model One and Model T left Trezor's shop; Trezor commits to critical security updates until at least 2036 ([Trezor](https://trezor.io/other/product-updates/how-long-will-trezor-model-one-and-model-t-be-supported)) | Older devices stay in your support matrix for years |
| 9 January 2026 | Ledger's Device Management Kit (DMK) reached version 1.0.0 on npm ([npm: @ledgerhq/device-management-kit](https://www.npmjs.com/package/@ledgerhq/device-management-kit)) | The DMK is now Ledger's stable integration path |
| 12–15 May 2026 | The Ethereum Foundation took on stewardship of clear signing as an open standard, and ERC-7730 v2 widened its scope ([Ledger, 12 May](https://www.ledger.com/blog-ledger-clear-signing-ethereum-foundation); [Ledger, 15 May](https://www.ledger.com/blog-the-evolution-of-clear-signing)). The descriptor registry now lives at [ethereum/clear-signing-erc7730-registry](https://github.com/ethereum/clear-signing-erc7730-registry) | Clear signing descriptors are no longer a single-vendor feature; write them once for any wallet that supports the format |
| 30 June 2026 | `@ledgerhq/hw-transport-webusb` and `@ledgerhq/hw-transport-webhid` marked deprecated on npm ([npm](https://www.npmjs.com/package/@ledgerhq/hw-transport-webhid)) | Code that imports them is on an unmaintained path |
| September 2026 | Ledger ended support for the legacy LedgerJS libraries; from mid-September they no longer work with the Ethereum app for EIP-712 signing ([Ledger](https://www.ledger.com/blog-dmk-rollout), 8 September 2026; [migration guide](https://developers.ledger.com/docs/device-interaction/dmk-ts/integration/migrations/ledgerjs-to-dmk)) | Apps still on `hw-app-eth` can fail to sign typed data (permits, orders, Safe transactions). Migrate to the DMK |
| 22 September 2026 | Trezor Connect 10.0.0: the web popup and iframe were removed, each call now runs in Trezor Suite 26.3.1 or newer (or Suite Web), and the legacy Bridge is no longer supported ([npm: @trezor/connect-web](https://www.npmjs.com/package/@trezor/connect-web); [changelog](https://github.com/trezor/trezor-suite/blob/develop/packages/connect/CHANGELOG.md)) | Content Security Policy, manifest and user onboarding all change. The package is ESM-only |
| September 2026 | FIPS 140-2 validations moved to NIST's historical list; new validations are FIPS 140-3 ([NIST CMVP](https://csrc.nist.gov/Projects/fips-140-3-transition-effort)) | Relevant when you compare consumer hardware wallets with HSMs for custody |

## Four Ways to Connect a Hardware Wallet

There is no single "hardware wallet API". Each device family is reached in one or more of four ways, and the right choice depends on what you are building:

| Path | How it works | Typical devices | Best for | Watch for |
|---|---|---|---|---|
| **Direct SDK** (USB or Bluetooth) | Your app talks to the device through the vendor's SDK: Ledger's DMK over WebHID, Web Bluetooth or native transports; Trezor Connect through Trezor Suite | Ledger, Trezor | Wallet apps, custody and treasury consoles, exchange withdrawal approvals | Vendor SDK changes (see above); browser limits; device app and firmware versions |
| **Through a wallet app** | The device sits behind a wallet the user already runs (Ledger Wallet, Trezor Suite, MetaMask and others). Your dApp connects to that wallet with EIP-1193 providers, EIP-6963 discovery or WalletConnect | Any device the wallet supports | dApps that should not ship device code | You do not control what the device shows; test with each wallet |
| **Air-gapped QR** | The app shows the unsigned transaction as an animated QR code; the device scans it, signs and shows a QR code back. Uses Blockchain Commons Uniform Resources and [ERC-4527](https://eips.ethereum.org/EIPS/eip-4527) | Keystone and other QR signers | Users and treasuries that want no cable or radio link | Large transactions need many QR frames; camera access on desktop |
| **Relay** | The app talks to the device through the vendor's encrypted relay after a one-time pairing ([gridplus-sdk](https://gridplus.github.io/gridplus-sdk/)) | GridPlus Lattice1 | Teams whose signer sits on another desk or site | Device and app both need network access |

[MetaMask's hardware wallet list](https://support.metamask.com/more-web3/wallets/hardware-wallet-hub/) shows how wide the field is: Ledger, Trezor and Lattice over USB, and Keystone, NGRAVE ZERO, OneKey, Arculus and several others over QR. Most products support two or three paths, not all four.

### When a dApp should not integrate devices directly

If you build a dApp, the usual answer is not to ship device code at all. Support EIP-6963 so every injected wallet is listed, add WalletConnect for mobile and desktop wallets, and let the wallet handle the device. Your job is then to make the transaction readable on the device: send EIP-712 typed data instead of raw hashes, and publish ERC-7730 descriptors for your contracts. Our [dApp development](/services/dapp-development) page covers the wider wallet connection stack.

Direct integration makes sense when you are the wallet, or when the device approves something your own platform controls: exchange withdrawals, treasury payments, admin actions on contracts.

## Vendor SDKs as of December 2026

| Vendor | Current integration path | Status on 8 December 2026 |
|---|---|---|
| Ledger | Device Management Kit (`@ledgerhq/device-management-kit`) with transport kits (`device-transport-kit-web-hid`, `-web-ble`, `-node-hid`, `-react-native-ble`) and signer kits for Ethereum, Bitcoin and Solana ([Ledger developer docs](https://developers.ledger.com/docs/device-interaction/dmk-ts/integration/migrations/ledgerjs-to-dmk)) | DMK 1.0.0 since 9 January 2026; LedgerJS (`hw-transport-*`, `hw-app-*`) deprecated. Full clear signing in a wallet also needs an `originToken` from Ledger's partner program; without one, "some transactions may fall back to blind signing" ([Ledger clear signing for wallets](https://developers.ledger.com/docs/clear-signing/for-wallets)) |
| Trezor | Trezor Connect (`@trezor/connect-web` in browsers, `@trezor/connect` in Node) ([Trezor Connect](https://github.com/trezor/trezor-suite/tree/develop/packages/connect)) | Version 10 since 22 September 2026: approvals, PIN and passphrase screens run in Trezor Suite or Suite Web; standalone Trezor Bridge is deprecated ([Trezor](https://trezor.io/guides/trezor-suite/deprecation-and-removal-of-standalone-trezor-bridge)) |
| Keystone | QR signing with the Keystone SDK ([keystone-sdk-web](https://github.com/KeystoneHQ/keystone-sdk-web)) and UR registries for Ethereum | Maintained in 2026; ERC-4527 is marked Stagnant as an EIP but remains the format QR wallets use |
| GridPlus | `gridplus-sdk` over the GridPlus relay ([GitHub](https://github.com/GridPlus/gridplus-sdk)) | Version 4.0.0 since 9 December 2025 |
| Through wallets | EIP-1193 provider, EIP-6963 discovery, WalletConnect ([Reown](https://reown.com/blog/walletconnect-is-now-reown), formerly WalletConnect Inc., renamed 16 September 2024) | WalletConnect v1 was shut down on 28 June 2023 ([WalletConnect](https://walletconnect.com/blog/walletconnect-v1-0-has-now-been-shut-down)); use the current Reown and WalletConnect packages |

Ledger Connect Kit, which many 2023 tutorials still recommend, was the target of a supply-chain attack on 14 December 2023: versions 1.1.5 to 1.1.7 on npm contained a wallet drainer ([Ledger incident report](https://www.ledger.com/blog/security-incident-report), 20 December 2023). Its last release was in February 2024. Do not build new integrations on it, and pin and review every wallet dependency you do use.

## Clear Signing vs. Blind Signing

A hardware wallet protects the key. It only protects the decision if the device can show what the transaction does. When it cannot, the user approves a hash or an unreadable blob: that is blind signing, and it is how hardware wallet holders lose funds to compromised interfaces.

| What is being signed | What the device can show | What you build |
|---|---|---|
| A simple transfer | Recipient, amount, network | Address verification on the device and a matching summary in your app |
| A contract call | Function and parameters, if the device or wallet has a descriptor for the contract | An [ERC-7730](https://eips.ethereum.org/EIPS/eip-7730) descriptor for each contract users interact with, submitted to the shared registry |
| Typed data (permits, orders, Safe transactions) | Domain, fields and values when sent as [EIP-712](https://eips.ethereum.org/EIPS/eip-712) typed data; a hash when sent pre-hashed | Send full EIP-712 data, never only its hash; descriptors for your message types |
| Bitcoin transactions | Inputs, outputs, change and fee, from a [PSBT](https://github.com/bitcoin/bips/blob/master/bip-0174.mediawiki) | Complete PSBTs with derivation data so the device can recognize change outputs |
| Anything else | A hash | A blocking warning in your app, and a policy that blind signing is off for high-value accounts |

ERC-7730 (created 7 February 2024, still a Draft ERC) is a JSON format that describes how a wallet should display a contract call or a typed message. Ledger's developer docs state that "both the wallet and the dApp must support ERC-7730 for the details to display". In practice the work falls on both sides of the integration:

1. **If you run contracts:** write descriptors for every function and message your users sign, test them on real devices and submit them to the registry.
2. **If you build the wallet or signing console:** pass the context the device needs (descriptors, token metadata, typed data), show the same summary in your own interface, and refuse or flag requests that would be blind-signed.
3. **For both:** compare what your interface shows with what the device shows, during testing and in production monitoring. The Bybit theft happened because the two did not match.

## Addresses, Derivation Paths and Verification

Hardware wallets derive every address from one seed using [BIP-32](https://github.com/bitcoin/bips/blob/master/bip-0032.mediawiki) hierarchical derivation, with the seed backed up as a [BIP-39](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki) recovery phrase and paths laid out by [BIP-44](https://github.com/bitcoin/bips/blob/master/bip-0044.mediawiki) (`m / purpose' / coin_type' / account' / change / address_index`). Three details cause most support tickets:

- **Different wallets use different layouts.** Some increment the account level and some increment the address index for the same chain, so the same seed shows different addresses in different apps. A good integration scans the common layouts and lets users pick, instead of assuming one path.
- **Addresses must be confirmed on the device.** Showing an address only in your app does not prove it belongs to the device; an attacker who controls the page can swap it. Ask the device to display the address before the user shares it for deposits.
- **Never ask for the recovery phrase.** No integration needs it. Any screen that asks for the 12 or 24 words is a phishing screen, and your support copy should say so.

## Hardware Wallets in Exchanges, Custody and Treasury

Consumer hardware wallets are personal signing devices. They are a good fit where a person approves each transaction, and a poor fit where a server must sign thousands of transactions a day.

| Use | Where hardware wallets fit | Usually paired with |
|---|---|---|
| Customer withdrawals to self-custody | The destination is just an address; the exchange needs nothing device-specific, but can support address verification and labels | Withdrawal screening and address allowlists |
| Exchange hot wallet | Not suitable; automated signing needs HSMs or MPC with policy limits | [Crypto wallet key management](/process/crypto-wallet-key-management) |
| Cold reserves and admin keys | Signers in a multisig, each holding one key on a device | [Multisig vs MPC vs hardware wallets](/comparison/multisig-vs-hardware-vs-mpc-wallet); [exchange cold storage](/services/crypto-exchange-cold-storage) |
| Business treasury approvals | Executives approve payments and contract admin actions on devices | A Safe-style multisig or an MPC platform such as [Fireblocks](/partners/blockchain-partner-fireblocks), with policies |
| Contract deployment and upgrades | Deployer and admin keys on devices, never in repositories | Timelocks and a second approver |

Hardware wallets and HSMs are not interchangeable. HSMs used by custodians are typically validated under NIST's FIPS 140 program, and new validations are now under FIPS 140-3 ([NIST](https://csrc.nist.gov/Projects/fips-140-3-transition-effort)); consumer hardware wallets are not designed for that role. For the custody model choice itself, see [custodial vs non-custodial wallets](/comparison/custodial-vs-non-custodial-wallet).

## Browser, Mobile and Platform Limits

| Platform | What works | What does not |
|---|---|---|
| Desktop Chrome, Edge, Opera | WebHID (Chromium 89 and later), WebUSB and Web Bluetooth ([WebHID spec](https://hid.spec.whatwg.org/); [MDN](https://developer.mozilla.org/en-US/docs/Web/API/WebHID_API)) | Requires a secure (HTTPS) page and a user gesture to pick the device |
| Firefox and Safari, including iOS | Wallet apps, WalletConnect, QR signing | WebHID and WebUSB are not supported ([caniuse WebHID](https://caniuse.com/webhid); [caniuse WebUSB](https://caniuse.com/webusb)) |
| Native mobile apps | Bluetooth devices through vendor native SDKs (for example Ledger's React Native BLE transport); QR signers through the camera | USB-only devices on iOS |
| Trezor from a web app | Trezor Connect 10 hands each call to Trezor Suite on desktop or mobile, or to Suite Web | The old in-browser popup; the standalone Bridge |

Plan the fallback order before writing code. A common pattern: WebHID where available, a wallet app or WalletConnect everywhere else, and QR for air-gapped users.

## Error Handling and User Experience

Most failed hardware wallet sessions are not security events. They are ordinary states the interface did not explain:

- **Device locked or asleep:** ask the user to unlock it and retry automatically when it reconnects.
- **Wrong app open on the device:** name the app the user needs to open (for example, the Ethereum app) instead of showing a generic error.
- **App or firmware too old:** detect the version, explain the update and link to the vendor's own instructions.
- **User rejected on the device:** treat it as a choice, not an error, and keep the draft transaction.
- **Waiting for confirmation:** show "Confirm on your device" and do not time out after a few seconds; people read the screen.
- **Transport lost:** a cable pulled or Bluetooth dropped mid-signature must not leave a half-submitted transaction.
- **Nonce and gas changes:** if fees change while the user is reading the device, rebuild and ask again rather than silently changing what they approved.

## How We Test Hardware Wallet Integrations

1. **Device matrix:** the models and app versions your users actually hold, including older devices still under vendor support.
2. **Emulators in CI:** Ledger's [Speculos](https://github.com/LedgerHQ/speculos) emulator and Trezor's firmware emulator run signing flows on every build.
3. **Real devices before release:** every flow is checked on physical hardware, because emulators do not reproduce every transport or screen.
4. **What-you-see checks:** for each contract call and typed message, the device screen is compared with your interface and the decoded transaction.
5. **Failure cases:** locked device, wrong app, rejection, disconnect, outdated firmware and unsupported chain.
6. **Dependency review:** wallet and transport packages are pinned, reviewed on update and monitored, because of incidents like the 2023 Connect Kit attack.

## How We Build It

You talk to one project lead from discovery to launch and after. We work in four ways:

- **Full build:** hardware wallet support as part of a new wallet, exchange, custody console or dApp.
- **Team extension:** our engineers join your team to add or migrate device support.
- **Architecture only:** a design your team builds from: connection paths, SDK choices, signing flows, descriptors and a test plan.
- **Takeover or rescue:** we fix an existing integration that is failing, for example after the LedgerJS deprecation or the Trezor Connect 10 upgrade. Inherited systems start with a [blockchain technical due diligence](/tools/blockchain-technical-due-diligence) review.

How an engagement runs:

1. **Discovery:** who signs, on which devices, chains and platforms, and what they approve.
2. **Design:** connection paths and fallbacks, derivation and address verification, clear signing coverage for every contract and message.
3. **Build:** transports, signer integrations, ERC-7730 descriptors, PSBT handling and interface states.
4. **Testing:** emulators in CI, a real-device matrix and the failure cases above.
5. **Audit and launch:** any smart contract code in scope is independently audited on a frozen commit before launch; see our [smart contract audit process](/process/smart-contract-audit-process).
6. **After launch:** vendor SDK and firmware changes are tracked and tested before they reach users; see [blockchain maintenance and support](/services/blockchain-post-launch-support).

You own the code, the descriptors, the developer and partner accounts, and the keys throughout. Our [crypto wallet development cost guide](/cost/crypto-wallet-development-cost) lists hardware wallet integration as a separate line item for budgeting.

## Related

- [Crypto wallet development](/services/crypto-wallet-development) for the full wallet build.
- [Multisig vs MPC vs hardware wallets](/comparison/multisig-vs-hardware-vs-mpc-wallet) for choosing a custody model.
- [Crypto wallet key management](/process/crypto-wallet-key-management) for HSMs, key ceremonies and recovery.
- [Crypto exchange cold storage](/services/crypto-exchange-cold-storage) for exchange reserves.
- [DApp development](/services/dapp-development) for wallet connections in dApps.
- [How to build a crypto wallet](/howto/how-to-build-crypto-wallet) for the build sequence.

## FAQ

### What is hardware wallet integration?

Connecting a wallet app, exchange, custody console or dApp to a separate signing device such as a Ledger or Trezor, so that private keys stay on the device and the user confirms each address and transaction on the device's screen. It covers transport, address derivation, signing, clear signing metadata, error handling and testing.

### Which hardware wallets can you integrate?

We integrate devices such as Ledger, Trezor, Keystone and GridPlus Lattice1, plus others reachable through wallet apps or QR signing. Which ones make sense depends on your users, chains and platforms; we agree the device matrix in discovery.

### Is @ledgerhq/hw-app-eth still supported?

No. Ledger has deprecated the LedgerJS libraries (`hw-transport-*` and `hw-app-*`) in favor of the Device Management Kit, and from September 2026 they no longer work with the Ethereum app for EIP-712 signing. Existing integrations should migrate to the DMK and its signer kits.

### What changed in Trezor Connect 10?

Released on 22 September 2026, it removed the old web popup and iframe. Each call now runs in Trezor Suite 26.3.1 or newer, or in Suite Web if Suite is not installed, the legacy Bridge is no longer supported, `manifest.appName` is required and the package is ESM-only. Integrations must update their Content Security Policy and onboarding.

### What is blind signing, and how do we avoid it?

Blind signing is approving a transaction the device cannot decode, so the user sees only a hash. Avoid it by sending EIP-712 typed data instead of hashes, publishing ERC-7730 descriptors for your contracts, and blocking or warning on any request the device cannot display.

### What is ERC-7730?

A draft Ethereum standard for describing how wallets should display contract calls and typed messages in readable form. Ledger engineers authored it in February 2024; in May 2026 the Ethereum Foundation took on stewardship and the descriptor registry moved to the Ethereum organization on GitHub.

### Do dApps need direct hardware wallet integration?

Usually not. Most dApps support hardware wallet users through the wallets those users already run, using EIP-6963 and WalletConnect. The dApp's job is to make its transactions readable on the device with EIP-712 and ERC-7730.

### Can hardware wallets work on iPhone or in Safari?

Not through WebHID or WebUSB, which Safari does not support. iOS users can use Bluetooth devices through native apps, QR signers through the camera, or connect via a wallet app with WalletConnect.

### Should an exchange use hardware wallets for its hot wallet?

No. Hot wallets sign automatically and at volume, which needs HSMs or MPC with policy limits. Hardware wallets fit cold reserves, admin keys and treasury approvals, often as signers in a multisig.

### Can you fix our existing hardware wallet integration?

Often, yes. We review your transports, SDK versions, signing flows and error states, then migrate deprecated libraries and close clear signing gaps in order of risk, testing each change on real devices.

## Plan Your Hardware Wallet Integration

Tell us what you are building, which devices and chains your users hold, and what they need to approve. A solution architect will show you the connection paths, SDK changes and clear signing work your integration needs.

**[Book a Free Strategy Call](/contact)**
