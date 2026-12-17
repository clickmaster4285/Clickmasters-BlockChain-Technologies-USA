# 06 — Fact-Check and Evidence

**Checked:** 8 December 2026. All 40 external links return 200 to a browser user agent except three npmjs.com package pages, which return 403 to scripted clients (bot protection); those facts were confirmed directly against the npm registry API (`registry.npmjs.org`). "Opened" = page fetched and the fact read on it.

## External facts

| Claim on page | Source | Status |
|---|---|---|
| ~$1.5 billion stolen from Bybit on or about 21 Feb 2025; actor "TraderTraitor" | [FBI PSA I-022625-PSA](https://www.ic3.gov/PSA/2025/psa250226), 26 Feb 2025 | Verified (opened) |
| "compromised Safe{Wallet} developer machine resulting in the proposal of a disguised malicious transaction" | [Safe Ecosystem Foundation](https://safefoundation.org/blog/safe-ecosystem-foundation-statement), 28 Feb 2025 | Verified, quoted (opened; safe.global URL 301s here) |
| Ledger Generic Parser built on ERC-7730 | [Ledger blog](https://www.ledger.com/blog-generic-parser-erc7730), 7 Apr 2025 | Verified |
| Trezor announces WalletConnect in Trezor Suite | [Trezor blog](https://trezor.io/blog/news/hardware-wallets-are-for-more-than-just-hodling), 21 Aug 2025 | Verified. Whether still labelled experimental: not confirmed, so not claimed |
| Trezor Safe 7: first Trezor with Bluetooth; Trezor-Host Protocol; TROPIC01 | [Trezor blog](https://trezor.io/blog/news/meet-trezor-safe-7-the-first-quantum-ready-hardware-wallet-with-a-next-gen-secure-element-chip), 21 Oct 2025; [Bluetooth guide](https://trezor.io/guides/trezor-devices/trezor-fundamentals/trezor-bluetooth-connections) (hosts: Trezor Suite desktop and mobile) | Verified |
| Ledger Nano Gen5; Ledger Live renamed Ledger Wallet | [Ledger blog](https://www.ledger.com/blog-introducing-ledger-nano-gen5-ledger-wallet), 23 Oct 2025 | Verified |
| Model One / Model T leave Trezor shop 8 Jan 2026; critical security updates until at least 2036 | [Trezor](https://trezor.io/other/product-updates/how-long-will-trezor-model-one-and-model-t-be-supported) (undated page) | Verified |
| `@ledgerhq/device-management-kit` 1.0.0 published 9 Jan 2026 (latest 1.14.0) | npm registry API | Verified by me on 8 Dec 2026 (2026-01-09T15:28Z) |
| Ethereum Foundation takes stewardship of clear signing; registry neutrally hosted | [Ledger blog](https://www.ledger.com/blog-ledger-clear-signing-ethereum-foundation), 12 May 2026 | Verified |
| ERC-7730 v2 expands scope | [Ledger blog](https://www.ledger.com/blog-the-evolution-of-clear-signing), 15 May 2026 | Verified |
| Registry at ethereum/clear-signing-erc7730-registry | [GitHub](https://github.com/ethereum/clear-signing-erc7730-registry); LedgerHQ URL 301s there | Verified |
| `hw-transport-webhid`/`-webusb` deprecated on npm: "no longer maintained. Use @ledgerhq/device-transport-kit-web-hid" | npm registry (last versions 30 Jun 2026) | Verified by me |
| LedgerJS deprecated; from Sept 2026 no longer works with Ethereum app for EIP-712 | [Ledger DMK rollout](https://www.ledger.com/blog-dmk-rollout), 8 Sep 2026 ("mid-September 2026"); [migration guide](https://developers.ledger.com/docs/device-interaction/dmk-ts/integration/migrations/ledgerjs-to-dmk) | Verified, quoted |
| DMK transport and signer kit names | Same migration guide | Verified |
| originToken; "some transactions may fall back to blind signing"; "Both the wallet and the dApp must support ERC-7730" | [Ledger clear signing for wallets](https://developers.ledger.com/docs/clear-signing/for-wallets) | Verified, quoted |
| Trezor Connect 10.0.0 published 22 Sep 2026; popup/iframe removed; Suite 26.3.1+ or Suite Web; legacy Bridge unsupported; ESM-only; `manifest.appName` required; CSP must allow `ws://127.0.0.1:21335` | npm registry (2026-09-22T10:59Z, verified by me); [Connect changelog](https://github.com/trezor/trezor-suite/blob/develop/packages/connect/CHANGELOG.md) | Verified (changelog entries are undated; npm date used) |
| Standalone Trezor Bridge deprecated | [Trezor guide](https://trezor.io/guides/trezor-suite/deprecation-and-removal-of-standalone-trezor-bridge) | Verified; deprecation date not stated, so none given |
| FIPS 140-2 validations to historical list, Sept 2026 | [NIST CMVP transition](https://csrc.nist.gov/Projects/fips-140-3-transition-effort) | Verified. NIST pages give 21 and 22 Sept; the page says "September 2026" |
| Ledger Connect Kit 1.1.5–1.1.7 malicious, 14 Dec 2023; report 20 Dec 2023 | [Ledger incident report](https://www.ledger.com/blog/security-incident-report) | Verified. Last release 1.1.12 on 1 Feb 2024 (npm). No official sunset notice exists, so the page says "last release" rather than "deprecated" |
| WalletConnect Inc. renamed Reown, 16 Sep 2024 | [Reown](https://reown.com/blog/walletconnect-is-now-reown) | Verified |
| WalletConnect v1 shut down 28 Jun 2023 | [WalletConnect](https://walletconnect.com/blog/walletconnect-v1-0-has-now-been-shut-down) | Verified |
| MetaMask device list (USB: Ledger, Trezor, Lattice; QR: Keystone, NGRAVE ZERO, OneKey, Arculus, others) | [MetaMask hub](https://support.metamask.com/more-web3/wallets/hardware-wallet-hub/) | Verified (undated page) |
| ERC-4527 QR transmission; Stagnant; uses Uniform Resources | [EIP-4527](https://eips.ethereum.org/EIPS/eip-4527) | Verified |
| Keystone web SDK | [keystone-sdk-web](https://github.com/KeystoneHQ/keystone-sdk-web) (npm 0.13.0, Oct 2026) | Verified |
| gridplus-sdk 4.0.0 on 9 Dec 2025; relay with one-time pairing | [GitHub](https://github.com/GridPlus/gridplus-sdk), [SDK docs](https://gridplus.github.io/gridplus-sdk/) | Verified |
| ERC-7730 Draft, created 7 Feb 2024, Ledger authors | [EIP-7730](https://eips.ethereum.org/EIPS/eip-7730) | Verified. Ledger blog posts give other origin years; the EIP date is used |
| EIP-712 typed data | [EIP-712](https://eips.ethereum.org/EIPS/eip-712) | Verified (Final) |
| EIP-1193, EIP-6963 | eips.ethereum.org (Final, 2018 / 2023) | Verified; named, not linked |
| BIP-32, BIP-39, BIP-44, BIP-174 (PSBT) | [bitcoin/bips](https://github.com/bitcoin/bips) | Verified |
| WebHID in Chromium 89+; not Firefox/Safari; WebUSB not Firefox/Safari | [WebHID spec](https://hid.spec.whatwg.org/), [MDN](https://developer.mozilla.org/en-US/docs/Web/API/WebHID_API), [caniuse WebHID](https://caniuse.com/webhid), [caniuse WebUSB](https://caniuse.com/webusb) | Verified |
| Speculos emulator | [LedgerHQ/speculos](https://github.com/LedgerHQ/speculos) | Verified (repo exists) |

## Deliberately not stated

- Device prices, Nano X / Nano S Plus / Flex / Stax launch dates (snippet-only sources).
- Keystone 3 Pro specs (no primary page found).
- GridPlus relay hostname; Trezor Suite WalletConnect GA status; DMK "launched February 2024" (conflicts with npm).
- Any figure for hardware wallet user holdings (the legacy dApp page's "$50,000+" is unsourced).

## Company claims

| Claim | Status |
|---|---|
| Since 2022; 1,000+ projects; one project lead; client owns code, keys, accounts; independent audit of a frozen commit before launch; four ways to work | Approved list |
| Fireblocks partnership (linked to /partners page) | Real partnership, approved |
| "We integrate devices such as Ledger, Trezor, Keystone and GridPlus Lattice1" | Phrased as capability, not past named integrations. Existing site already states Ledger and Trezor support (`/services/crypto-wallet-development`, `/services/dapp-development`); **Keystone and Lattice1 need owner confirmation** (file 10 §3) |
| Cost guide "lists hardware wallet integration as a separate line item" | True on `/cost/crypto-wallet-development-cost`; no figure repeated |
| Not used | Client names, prices, timelines, team size, NDA, fixed price, awards, ratings, 24/7, uptime, STRATA |
