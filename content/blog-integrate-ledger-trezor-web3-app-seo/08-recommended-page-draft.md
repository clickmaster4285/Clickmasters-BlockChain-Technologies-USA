<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research in docs/hardware-wallet-blog-keyword-research-2026-12-11.md and files 01–07; fact-check in 06)
Page type: blog post (developer tutorial), category Guides
SEO title: How to Integrate Ledger and Trezor in a Web3 App | Clickmasters
Meta description: Integrate Ledger and Trezor into a Web3 app in 2026: Ledger DMK and Wallet Provider, Trezor Connect 10, EIP-6963, typed data, errors and tests, with code.
URL: /blogs/integrate-ledger-trezor-web3-app
Breadcrumb: Home › Blog › Integrate Ledger and Trezor
Primary keyword: how to integrate Ledger and Trezor (into a Web3 app); secondary: Ledger Device Management Kit tutorial, Trezor Connect 10 integration, connect a hardware wallet to a dApp, hw-app-eth migration, Ledger Wallet Provider, hardware wallet transaction signing
Supports: /services/hardware-wallet-integration (keeps "hardware wallet integration" and "hardware wallet integration for dApps").
Author: Clickmasters Blockchain Team · Published 11 December 2026
Code: type-checked on 11 December 2026 against @ledgerhq/device-management-kit 1.14.0, @ledgerhq/ledger-wallet-provider 2.0.4 (+ -evm 1.0.4), @ledgerhq/device-signer-kit-ethereum 1.20.0, @ledgerhq/device-transport-kit-web-hid 1.2.5, @trezor/connect-web 10.0.1 and viem 2.x. Not run against physical devices for this article; the testing section says so.
Company claims limited to "since 2022" and "1,000+ projects". No invented features, statistics or case studies.
-->

# How to Integrate Ledger and Trezor Into a Web3 App: A 2026 Developer Guide

**To integrate Ledger and Trezor into a Web3 app in 2026, first decide whether you need device code at all. Most dApps should not: list wallets with EIP-6963, add WalletConnect, and let the user's wallet talk to the device. If you are building the wallet, an exchange approval flow or a custody console, use Ledger's Device Management Kit (DMK) and Trezor Connect 10, which replaced the libraries most older tutorials still show.**

This guide covers all three routes with code: the dApp route through standard wallet discovery, Ledger Wallet Provider for web apps that want Ledger's own connect flow, and direct integration with the DMK and Trezor Connect 10. It also covers the parts that break in production: typed-data signing, Content Security Policy headers, device states, migration from LedgerJS and testing. It is written for front-end and wallet engineers. If you would rather have the work done, see our [hardware wallet integration services](/services/hardware-wallet-integration).

> - **Most dApps:** EIP-6963 plus WalletConnect. No device SDK in your bundle.
> - **Wallets, exchanges, custody:** Ledger DMK over WebHID, and Trezor Connect 10, which hands each call to Trezor Suite.
> - **Already integrated?** LedgerJS (`hw-app-eth`) stopped working with the Ethereum app for EIP-712 signing after September 2026, and Trezor Connect 10 changed initialization, headers and error handling.
> - **Code in this guide** type-checks against DMK 1.14.0, the Ethereum signer kit 1.20.0, Ledger Wallet Provider 2.0.4 and Trezor Connect 10.0.1 as of 11 December 2026.

---

## Choose Your Integration Path First

There is no single "hardware wallet API". Pick the path from what your product does, not from which device is most popular.

| Path | What you build | Use it when | You do not control |
|---|---|---|---|
| **Through the user's wallet** (EIP-6963, EIP-1193, WalletConnect) | Standard wallet connection; the wallet talks to the device | You are a dApp: DeFi, NFT, payments, governance | What the device screen shows, beyond what your transaction data allows |
| **Ledger Wallet Provider** (`@ledgerhq/ledger-wallet-provider`) | A web component that runs Ledger's connect flow and announces an EIP-1193 provider through EIP-6963 | A desktop web app that wants Ledger pairing, clear signing and Ledger's Transaction Check without writing device code | Mobile browsers (not supported); it needs an API key from Ledger |
| **Direct SDKs** (Ledger DMK, Trezor Connect 10) | Device discovery, sessions, signing and error states in your own code | You are the wallet, or the device approves something your platform owns: exchange withdrawals, treasury payments, contract admin actions | Vendor release schedules: both SDKs changed in 2026 |

Our [hardware wallet integration](/services/hardware-wallet-integration#four-ways-to-connect-a-hardware-wallet) page compares a fourth route, air-gapped QR signers such as Keystone, which this tutorial does not code.

## Before You Write Code

Five constraints shape every hardware wallet integration on the web:

1. **Browser support.** Ledger's direct path uses WebHID, which Chromium browsers support and Firefox and Safari do not. Plan a fallback (wallet app or WalletConnect) for everyone else. See our [platform limits table](/services/hardware-wallet-integration#browser-mobile-and-platform-limits).
2. **HTTPS and a user gesture.** WebHID only works on secure pages, and the device picker must open from a click or tap.
3. **Derivation path format.** The DMK takes paths without a prefix (`44'/60'/0'/0/0`); Trezor Connect takes them with one (`m/44'/60'/0'/0/0`). Mixing them up returns the wrong account, not an error.
4. **Trezor needs Trezor Suite.** Connect 10 runs every call in Trezor Suite desktop or Suite Web. Trezor's migration guide says the Suite-hosted flow needs Suite 26.7.2 or newer.
5. **Test hardware.** You need at least one real device per vendor, and the emulators described in the testing section below.

## Ledger: The Device Management Kit Step by Step

The DMK is Ledger's current TypeScript SDK. It reached version 1.0.0 in January 2026 and replaces the LedgerJS packages (`hw-transport-*`, `hw-app-*`). Ledger's own migration guide warns that "`hw-app-eth` will stop working with the Ethereum app after September 2026" ([Ledger](https://developers.ledger.com/docs/device-interaction/dmk-ts/integration/migrations/signers/eth/hw_app_eth_to_dmk)).

### 1. Install the kit, a transport and a signer

```bash
npm install @ledgerhq/device-management-kit \
  @ledgerhq/device-transport-kit-web-hid \
  @ledgerhq/device-signer-kit-ethereum rxjs
```

`rxjs` is a peer dependency: every DMK operation is an observable. Ledger also publishes Bluetooth, Node HID and React Native transports, and signer kits for Bitcoin and Solana.

### 2. Build one DMK instance and connect

Ledger's docs say the DMK "should be initialized only once in your application" ([Ledger](https://developers.ledger.com/docs/device-interaction/beginner/init_dmk)). Export one instance and import it everywhere:

```typescript
// ledger.ts — Ledger over WebHID with the Device Management Kit
import {
  DeviceManagementKitBuilder,
  DeviceActionStatus,
  type DeviceSessionId,
} from "@ledgerhq/device-management-kit";
import { webHidTransportFactory } from "@ledgerhq/device-transport-kit-web-hid";
import { SignerEthBuilder } from "@ledgerhq/device-signer-kit-ethereum";
import { firstValueFrom, type Observable } from "rxjs";

// Build the DMK once and reuse it everywhere.
export const dmk = new DeviceManagementKitBuilder()
  .addTransport(webHidTransportFactory)
  .build();

// Call from a click handler: WebHID needs a user gesture to show the device picker.
export async function connectLedger(): Promise<DeviceSessionId> {
  const device = await firstValueFrom(dmk.startDiscovering({}));
  await dmk.stopDiscovering();
  return dmk.connect({ device });
}
```

`connect` returns a session ID that every later call needs. `dmk.getDeviceSessionState({ sessionId })` streams the device's status (locked, busy, connected), battery level and the app that is open, which is what your interface should show while the user is holding the device.

### 3. Turn device actions into promises

Signer methods do not return promises. They return `{ observable, cancel }`, and the observable moves through the states `NotStarted`, `Pending`, `Completed`, `Error` and `Stopped`. While pending, the state's `intermediateValue` carries a `requiredUserInteraction` field that tells you what the user must do. In the 1.x types the values are `none`, `unlock-device`, `confirm-open-app`, `sign-transaction`, `sign-typed-data`, `verify-address` and `sign-personal-message`. A small helper keeps the rest of your code simple:

```typescript
// Signer methods return { observable, cancel }. Resolve on Completed,
// reject on Error or Stopped, and report what the user must do on the device.
type ActionState<T> =
  | { status: DeviceActionStatus.NotStarted }
  | { status: DeviceActionStatus.Pending; intermediateValue: { requiredUserInteraction: string } }
  | { status: DeviceActionStatus.Stopped }
  | { status: DeviceActionStatus.Completed; output: T }
  | { status: DeviceActionStatus.Error; error: unknown };

export function runAction<T>(
  observable: Observable<ActionState<T>>,
  onPrompt: (interaction: string) => void,
): Promise<T> {
  return new Promise((resolve, reject) => {
    const sub = observable.subscribe({
      next: (state) => {
        switch (state.status) {
          case DeviceActionStatus.Pending:
            onPrompt(state.intermediateValue.requiredUserInteraction);
            break;
          case DeviceActionStatus.Completed:
            sub.unsubscribe();
            resolve(state.output);
            break;
          case DeviceActionStatus.Error:
            sub.unsubscribe();
            reject(state.error);
            break;
          case DeviceActionStatus.Stopped:
            sub.unsubscribe();
            reject(new Error("Cancelled"));
            break;
        }
      },
      error: reject,
    });
  });
}

export function ledgerSigner(sessionId: DeviceSessionId) {
  return new SignerEthBuilder({ dmk, sessionId }).build();
}
```

Map each `requiredUserInteraction` value to plain copy: "Unlock your Ledger", "Open the Ethereum app on your Ledger", "Review and approve on your device". Keep the `cancel` function so a user who closes your dialog also stops the device prompt.

### 4. Verify the address and sign a transaction

The signer takes the unsigned, serialized transaction as bytes and returns `r`, `s` and `v`. This example builds the bytes with viem and attaches the signature afterwards:

```typescript
import { hexToBytes, serializeTransaction, type TransactionSerializableEIP1559 } from "viem";
import { connectLedger, ledgerSigner, runAction } from "./ledger";

const PATH = "44'/60'/0'/0/0";
const show = (step: string) => console.log("Ledger:", step);

export async function ledgerSendExample(tx: TransactionSerializableEIP1559) {
  const sessionId = await connectLedger();
  const signer = ledgerSigner(sessionId);

  // 1. Read the address and ask the user to confirm it on the device screen.
  const { address } = await runAction(
    signer.getAddress(PATH, { checkOnDevice: true }).observable,
    show,
  );

  // 2. Sign the unsigned, RLP-serialized transaction bytes.
  const unsigned = serializeTransaction(tx);
  const bytes = hexToBytes(unsigned);
  const { r, s, v } = await runAction(signer.signTransaction(PATH, bytes).observable, show);

  // 3. Attach the signature; the result is ready for eth_sendRawTransaction.
  // v may come back as 0/1 or 27/28; typed transactions need the y-parity bit.
  const yParity = v === 0 || v === 27 ? 0 : 1;
  const signed = serializeTransaction(tx, { r, s, yParity });
  return { address, signed };
}
```

`checkOnDevice: true` matters. An address shown only in your interface proves nothing, because a compromised page can swap it; showing it on the device lets the user compare.

### 5. Typed data and clear signing

For permits, orders and Safe transactions, call `signer.signTypedData(path, typedData)` with the full EIP-712 object, never a pre-hashed message. Ledger's docs say the DMK "does not expose a hashed-message signing API", so passing hashes is not an option anyway.

How much the device can show depends on clear signing metadata. A wallet can pass an `originToken` from Ledger to `SignerEthBuilder`; Ledger says the token "enables Transaction Checks and the full supported Clear Signing experience", and without it "some transactions may fall back to blind signing" ([Ledger](https://developers.ledger.com/docs/clear-signing/for-wallets)). If you run the contracts, publish ERC-7730 descriptors; the [clear signing section](/services/hardware-wallet-integration#clear-signing-vs-blind-signing) of our service page explains both sides.

## Ledger Wallet Provider for Web Apps

If you want Ledger users to connect with Ledger's own flow but do not want to manage sessions and transports, Ledger Wallet Provider is the newer option. It is a web component that pairs the device, runs clear signing and Transaction Check, and announces a standard EIP-1193 provider through EIP-6963, so your existing wallet code picks it up like any other wallet ([Ledger](https://developers.ledger.com/docs/ledger-wallet-provider/overview.md)).

```typescript
// Browser-only: load this module with a dynamic import, never during server-side rendering.
import { initializeLedgerProvider } from "@ledgerhq/ledger-wallet-provider";
import { evmBlockchainProviderFactory } from "@ledgerhq/ledger-wallet-provider-evm";

const cleanup = initializeLedgerProvider({
  dAppIdentifier: "my-dapp",
  apiKey: "your-api-key",
  loggerLevel: "info",
  blockchainProviderFactories: [evmBlockchainProviderFactory],
});
// Call cleanup() when the component unmounts.
```

The snippet follows Ledger's multi-chain get-started guide and type-checks against `@ledgerhq/ledger-wallet-provider` 2.0.4 and `@ledgerhq/ledger-wallet-provider-evm` 1.0.4. Ledger's guide also imports the package's `styles.css`. Two conditions decide whether it fits: Ledger asks companies to request an API key at dashboard.ledger.com, and it does not support mobile browsers, because WebHID and Web Bluetooth are not available there ([Ledger requirements](https://developers.ledger.com/docs/ledger-wallet-provider/requirements)).

## Trezor: Trezor Connect 10 Step by Step

Trezor Connect 10 is a different model from the version most tutorials show. Its documentation says "Suite hosts the Connect core and runs the device flow": your app sends a request, and Trezor Suite desktop (over a local WebSocket) or Suite Web (in a popup on connect.trezor.io) talks to the device, including PIN and passphrase entry ([Trezor Connect 10](https://connect.trezor.io/10/)). Version 9 still works, but new work should start on 10.

### 1. Install and set your response headers

```bash
npm install @trezor/connect-web@10
```

The package is ESM-only. Trezor's migration guide lists two HTTP headers your server must send, or the popup fails with a handshake timeout ([migration guide](https://connect.trezor.io/10/guides/migrating-to-connect-10)):

| Header | Required value |
|---|---|
| `Content-Security-Policy` | Allow `https://suite.trezor.io` in `frame-src` (or `child-src`) |
| `Cross-Origin-Opener-Policy` | Not `same-origin`: use `same-origin-allow-popups` or `unsafe-none` |

### 2. Initialize once, with a manifest

```typescript
// trezor.ts — Trezor Connect 10 (calls are handled by Trezor Suite or Suite Web)
import TrezorConnect from "@trezor/connect-web";

export async function initTrezor() {
  await TrezorConnect.init({
    manifest: {
      appName: "Example Exchange",
      appUrl: "https://example.com",
      email: "developers@example.com",
    },
    coreMode: "auto", // Suite desktop if running, otherwise Suite Web
  });
}
```

`manifest.appName` is now required. For `coreMode`, the 10.0.1 type definitions accept `"auto"`, `"suite-desktop"` and `"suite-web"`; one Trezor docs page shows `core-in-suite-*` values that the types reject, so trust the types. `TrezorConnect` is also a class instance in version 10: do not spread or copy it, because that loses its methods.

### 3. Read and verify an address, then sign

```typescript
const PATH = "m/44'/60'/0'/0/0";

export async function trezorGetAddress() {
  const res = await TrezorConnect.ethereumGetAddress({ path: PATH, showOnTrezor: true });
  if (!res.success) throw new Error(`${res.error.code}: ${res.error.message}`);
  return res.payload.address;
}

export async function trezorSignTransaction() {
  const res = await TrezorConnect.ethereumSignTransaction({
    path: PATH,
    transaction: {
      to: "0x000000000000000000000000000000000000dEaD",
      value: "0x2386f26fc10000", // 0.01 ETH in wei
      chainId: 11155111, // Sepolia
      nonce: "0x0",
      gasLimit: "0x5208",
      maxFeePerGas: "0x77359400",
      maxPriorityFeePerGas: "0x3b9aca00",
    },
  });
  if (!res.success) throw new Error(`${res.error.code}: ${res.error.message}`);
  return res.payload.serializedTx; // signed, ready to broadcast
}
```

Unlike the DMK, Trezor returns the signed, serialized transaction as well as `v`, `r` and `s`. Setting both `maxFeePerGas` and `maxPriorityFeePerGas` signs an EIP-1559 transaction; send `gasPrice` instead for a legacy one ([ethereumSignTransaction](https://connect.trezor.io/10/methods/ethereum/ethereumSignTransaction/)).

Note the error shape. In Connect 10's types a failed call is `{ success: false, error: { code, message } }`, so check `res.error`. Older examples read the message from `payload.error`. Codes such as `Method_Cancel` (the user rejected), `Device_NotFound` and `Desktop_ConnectionMissing` are worth mapping to their own messages.

### 4. Typed data

```typescript
export async function trezorSignTypedData(data: Parameters<typeof TrezorConnect.ethereumSignTypedData>[0]["data"]) {
  const res = await TrezorConnect.ethereumSignTypedData({
    path: PATH,
    data,
    metamask_v4_compat: true,
  });
  if (!res.success) throw new Error(`${res.error.code}: ${res.error.message}`);
  return res.payload.signature;
}
```

Pass the full EIP-712 object with `metamask_v4_compat: true`. Trezor's migration guide says Connect derives the domain and message hashes that the oldest model (T1B1) needs from v4 payloads, so one call works across models ([ethereumSignTypedData](https://connect.trezor.io/10/methods/ethereum/ethereumSignTypedData/)).

## One Interface for Both Devices

Keep vendor code behind one interface so the rest of your app, and your tests, do not care which device is attached:

```typescript
export interface HardwareSigner {
  vendor: "ledger" | "trezor";
  getAddress(verifyOnDevice: boolean): Promise<string>;
  signTransaction(tx: TransactionSerializableEIP1559 & { chainId: number }): Promise<`0x${string}`>;
}
```

The Ledger implementation wraps `runAction` and attaches the signature with viem; the Trezor implementation converts the transaction's numbers to hex strings, calls `ethereumSignTransaction` and returns `serializedTx`. Both return a signed transaction your existing broadcast code can send. Written this way, both adapters type-check against the same package versions as the rest of this guide.

## The dApp Path: Let the Wallet Talk to the Device

If you are building a dApp, the most useful hardware wallet code is often none at all. EIP-6963 lets every installed wallet announce itself, including wallets that sit in front of a Ledger or Trezor:

```typescript
// eip6963.ts — list every injected wallet, including hardware-backed ones
type EIP1193Provider = { request(args: { method: string; params?: unknown[] }): Promise<unknown> };
type ProviderDetail = {
  info: { uuid: string; name: string; icon: string; rdns: string };
  provider: EIP1193Provider;
};

export function discoverWallets(onFound: (w: ProviderDetail) => void) {
  window.addEventListener("eip6963:announceProvider", (event) => {
    onFound((event as CustomEvent<ProviderDetail>).detail);
  });
  window.dispatchEvent(new Event("eip6963:requestProvider"));
}
```

Add WalletConnect for mobile and desktop wallet apps; Trezor announced WalletConnect connections from Trezor Suite to dApps in August 2025. Your remaining job is to make transactions readable on the device:

- send EIP-712 typed data rather than raw hashes for anything a user signs off-chain;
- publish ERC-7730 descriptors for your contracts so supporting wallets can show function names and values;
- test the main flows with a hardware wallet behind MetaMask, Ledger Wallet and Trezor Suite, and compare what each device shows with what your interface shows.

Our [dApp development](/services/dapp-development) page covers the rest of the wallet connection stack.

## Migrating From LedgerJS, Connect Kit and Trezor Connect 9

| If your code uses | Replace with | Watch for |
|---|---|---|
| `@ledgerhq/hw-transport-webhid` or `-webusb` | `@ledgerhq/device-transport-kit-web-hid` (`webHidTransportFactory`) | Both old transports are marked deprecated on npm |
| `@ledgerhq/hw-app-eth` (`new Eth(transport)`) | `new SignerEthBuilder({ dmk, sessionId }).build()` | Methods return `{ observable, cancel }`, not promises; `signEIP712Message` becomes `signTypedData` |
| `@ledgerhq/connect-kit` | EIP-6963 and WalletConnect, Ledger Wallet Provider, or the DMK | Versions 1.1.5 to 1.1.7 contained a wallet drainer in December 2023 ([Ledger](https://www.ledger.com/blog/security-incident-report)); do not reinstall it |
| `trezor-connect` (v8) or `@trezor/connect-web` 9 | `@trezor/connect-web@10` | ESM only; `appName` required; CSP and COOP headers; popup and iframe modes removed; `on`, `off` and `uiResponse` removed; new error shape |
| Trezor `coin: "Bitcoin"` style names | Shortcuts such as `"btc"` | Connect 10 accepts shortcuts only |

If a migration has already broken signing in production, our team handles [Ledger and Trezor integration](/services/hardware-wallet-integration#how-we-build-it) rescues as well as new builds.

## Errors Your Users Will Hit

Most failed hardware wallet sessions are ordinary device states your interface did not explain:

| What happened | How you detect it | What to tell the user |
|---|---|---|
| Device locked | Ledger: `unlock-device` interaction or `LOCKED` session status | "Unlock your device to continue." Retry when it unlocks |
| Wrong app open | Ledger: `confirm-open-app` | "Open the Ethereum app on your Ledger." |
| Waiting for approval | Ledger: `sign-transaction` / `sign-typed-data`; Trezor: the call is still pending | "Review the details on your device and approve." Do not time out quickly |
| User rejected | Ledger: action error; Trezor: `Method_Cancel` | Treat it as a choice. Keep the draft and say nothing went wrong |
| Trezor Suite not reachable | Trezor: `Desktop_ConnectionMissing` or a popup handshake timeout | Check the CSP and COOP headers first, then ask the user to open or update Trezor Suite |
| No device or wrong browser | Ledger: no device from discovery; WebHID missing; Trezor: `Device_NotFound` | Offer the wallet-app or WalletConnect path |
| Fees changed while reviewing | Your gas estimator | Rebuild and ask again; never change what the user already approved |

## How to Test a Hardware Wallet Integration

1. **Emulators in CI.** Ledger's [Speculos](https://github.com/LedgerHQ/speculos) emulator runs device apps, and Trezor publishes a firmware emulator; run address and signing flows on every build.
2. **Real devices before release.** Emulators do not reproduce every transport, cable or Bluetooth problem. Keep one device per model your users hold, including older models still under vendor support.
3. **Testnets first.** The Trezor example above signs for Sepolia (chain ID 11155111). Check the signed transaction decodes to exactly what you intended before broadcasting.
4. **What-you-see checks.** For each contract call and typed message, compare the device screen with your interface and the decoded transaction.
5. **Failure cases.** Locked device, wrong app, rejection, unplugged cable, outdated firmware, Suite closed, unsupported browser.

The code in this guide was type-checked against the package versions listed above on 11 December 2026. It has not been run on physical devices for this article, and you should not ship any integration, ours included, until it has.

## Security Checklist

- Never request, display or store a recovery phrase. No integration needs it.
- Confirm receiving addresses on the device (`checkOnDevice`, `showOnTrezor`).
- Sign full EIP-712 data; refuse or warn on anything that would be blind-signed.
- Pin wallet and transport packages, review every update and watch advisories; the 2023 Connect Kit attack arrived through npm.
- Keep the DMK origin token and any provider API keys out of version control.
- Rebuild and re-request approval whenever a transaction changes after the user has reviewed it.
- Hardware wallets are for people approving transactions. Automated hot-wallet signing needs HSMs or MPC; see [multisig vs MPC vs hardware wallets](/comparison/multisig-vs-hardware-vs-mpc-wallet).

## Frequently Asked Questions

### How do I integrate a Ledger with a web app?

For a dApp, list wallets with EIP-6963 and add WalletConnect, so Ledger users connect through their wallet. To talk to the device directly, use Ledger's Device Management Kit with the WebHID transport and the Ethereum signer kit, or use Ledger Wallet Provider for Ledger's own connect flow on desktop.

### How do I connect a Trezor to a Web3 application?

Use Trezor Connect 10 (`@trezor/connect-web`). Initialize it once with a manifest that includes `appName`, allow `https://suite.trezor.io` in your Content Security Policy, and make sure your Cross-Origin-Opener-Policy allows popups. Each call then runs in Trezor Suite desktop or Suite Web.

### Is @ledgerhq/hw-app-eth still supported?

No. Ledger deprecated the LedgerJS packages in favor of the Device Management Kit, and its migration guide says `hw-app-eth` stops working with the Ethereum app after September 2026. Replace it with `@ledgerhq/device-signer-kit-ethereum` and a DMK transport.

### What changed in Trezor Connect 10?

Trezor Suite now hosts the Connect core and handles the device, PIN and passphrase. The package is ESM-only, `manifest.appName` is required, the popup and iframe modes and the event methods are gone, failed calls return `error.code` and `error.message`, and your site needs CSP and COOP headers that allow the Suite Web popup.

### Do I need Ledger Connect Kit?

No. Ledger Connect Kit was compromised on npm in December 2023 and its last release was in February 2024. Use EIP-6963 and WalletConnect, Ledger Wallet Provider, or the Device Management Kit instead.

### Does WebHID work in Firefox or Safari?

No. WebHID is available in Chromium-based browsers such as Chrome, Edge and Opera on desktop. Firefox and Safari users need a wallet app, WalletConnect or a QR signer, so plan a fallback.

### Why do Ledger and Trezor use different derivation path formats?

They are the same BIP-44 path written two ways. The Ledger DMK expects `44'/60'/0'/0/0`, and Trezor Connect expects `m/44'/60'/0'/0/0`. Passing the wrong form can return a different account, so normalize paths in one place.

### Can I test without a physical hardware wallet?

Partly. Ledger's Speculos emulator and Trezor's firmware emulator run signing flows in CI. You still need real devices before release, because emulators do not reproduce every transport and screen behavior.

### Should a dApp integrate hardware wallets directly?

Usually not. Direct integration makes sense when you are the wallet or when the device approves something your platform controls, such as exchange withdrawals or treasury payments. Most dApps get better coverage from EIP-6963 and WalletConnect, plus readable EIP-712 and ERC-7730 transactions.

## Sources

Collected and checked 11 December 2026.

- Ledger, [Initializing and configuring the DMK](https://developers.ledger.com/docs/device-interaction/beginner/init_dmk) and [connecting to a device](https://developers.ledger.com/docs/device-interaction/beginner/discover_and_connect).
- Ledger, [migrating from hw-app-eth to the DMK](https://developers.ledger.com/docs/device-interaction/dmk-ts/integration/migrations/signers/eth/hw_app_eth_to_dmk).
- Ledger, [clear signing for wallets](https://developers.ledger.com/docs/clear-signing/for-wallets).
- Ledger, [Ledger Wallet Provider overview](https://developers.ledger.com/docs/ledger-wallet-provider/overview.md) and [requirements](https://developers.ledger.com/docs/ledger-wallet-provider/requirements).
- Ledger, [Connect Kit security incident report](https://www.ledger.com/blog/security-incident-report), December 2023.
- Trezor, [Trezor Connect 10](https://connect.trezor.io/10/) and [migrating to Connect 10](https://connect.trezor.io/10/guides/migrating-to-connect-10).
- Trezor, [ethereumSignTransaction](https://connect.trezor.io/10/methods/ethereum/ethereumSignTransaction/), [ethereumGetAddress](https://connect.trezor.io/10/methods/ethereum/ethereumGetAddress/) and [ethereumSignTypedData](https://connect.trezor.io/10/methods/ethereum/ethereumSignTypedData/).
- [EIP-6963](https://eips.ethereum.org/EIPS/eip-6963), [EIP-712](https://eips.ethereum.org/EIPS/eip-712) and [ERC-7730](https://eips.ethereum.org/EIPS/eip-7730).
- Package type definitions: `@ledgerhq/device-management-kit` 1.14.0, `@ledgerhq/device-signer-kit-ethereum` 1.20.0, `@ledgerhq/device-transport-kit-web-hid` 1.2.5, `@trezor/connect-web` 10.0.1.

## Related Guides and Services

- [Hardware wallet integration](/services/hardware-wallet-integration): connection paths, vendor SDK status, clear signing and how we build and test integrations
- [Crypto wallet development](/services/crypto-wallet-development): full wallet builds, including device support
- [DApp development](/services/dapp-development): the complete wallet connection stack for dApps
- [Multisig vs MPC vs hardware wallets](/comparison/multisig-vs-hardware-vs-mpc-wallet): choosing a custody model
- [Crypto wallet key management](/process/crypto-wallet-key-management): HSMs, key ceremonies and recovery
- [How to build a crypto wallet](/howto/how-to-build-crypto-wallet): the build sequence end to end
- [Smart contract development](/services/smart-contract-development): contracts designed with readable signing in mind

## Get Help With Your Integration

Tell us which devices your users hold, which browsers and platforms you support and what they need to approve. A solution architect will recommend the connection path, show what your current code needs to migrate and scope a custom hardware wallet integration, or tell you plainly if EIP-6963 and WalletConnect are all you need.

**[Book a Free Strategy Call](/contact)** · [See our hardware wallet integration services](/services/hardware-wallet-integration)

*This guide is general technical information, current to 11 December 2026. SDKs change often; check the vendors' documentation before shipping. Clickmasters Blockchain Technologies, building blockchain systems since 2022.*
