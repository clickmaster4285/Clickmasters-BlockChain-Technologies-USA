# 01 — Page Audit

**Audited:** 8 December 2026, local dev server (http://192.168.88.38:3000/service/hardware-wallet-integration), before registration.

## Before

| Item | State |
|---|---|
| Source | Legacy `slug: "hardware-wallet-integration"` entry (id 2) in `data/services.ts`, rendered by the generic service template |
| Title | "Hardware Wallet Integration \| Clickmasters" (keyword present, nothing else) |
| Meta description | "Integrating hardware wallets (Ledger, Trezor, GridPlus Lattice1) into a dApp or exchange provides institutional-grade signing security." |
| H1 | "Hardware Wallet Integration — Ledger, Trezor, and Custom Device Support" |
| Body | One featured answer, one H2, one ~50-line TypeScript code block, one FAQ. Template blocks (timeline, quick estimate, related lists) |
| Dated | "2025-06-23", byline "ClickMasters Team", category "Technical", "6 min read" |
| Images | One generic `/assets/hardware-wallet-integration.webp` |
| Sources | None linked |
| Inbound links | `/services/crypto-wallet-development` (×4: "Hardware Wallet Integration" H3 link, "hardware wallet integration", "Hardware wallet connectivity"), `/solution` hub, `/comparison/multisig-vs-hardware-vs-mpc-wallet` (closing paragraph), related cards on `/process/crypto-wallet-key-management`, `/howto/how-to-build-crypto-wallet`, `/services/biometric-wallet-authentication`, `/services` listing |

## Errors in the legacy copy

| Legacy claim | Problem | Correct position (file 06) |
|---|---|---|
| Ledger integration "via @ledgerhq/hw-transport-webusb" with `hw-app-eth` code | `hw-transport-webusb` is deprecated on npm (30 June 2026); LedgerJS stops working with the Ethereum app for EIP-712 signing from September 2026 | Ledger Device Management Kit (1.0.0 on 9 Jan 2026) with WebHID/BLE transport kits and signer kits |
| Code calls `serializeTransaction` / `serializeSignedTransaction` with no import, passes `null` as the resolution | Would not compile; `null` resolution means no clear signing context for tokens or contracts | Code block removed; signing flow described with clear signing requirements |
| Single hard-coded path `m/44'/60'/0'/0/0` | Wallet apps use different account layouts; one path misses users' funds | Derivation section: scan common layouts, verify on device |
| "WalletConnect v2 supports all hardware wallets including Ledger Live and Keystone" / "one integration supports both Ledger and Trezor" | WalletConnect connects wallet apps, not devices; Trezor Suite only announced WalletConnect on 21 Aug 2025; what the device shows depends on the wallet | "Through a wallet app" path with its limits |
| "hardware wallet support (Ledger Enterprise and GridPlus Lattice1) is required" for institutional custody; "institutional users will not hold exchange assets in software wallets" | Unsourced; institutions commonly use HSM/MPC/multisig platforms, not consumer devices, for operational custody | Exchanges/custody table: hardware wallets for cold reserves, admin keys and approvals; HSM/MPC for hot wallets |
| "Ledger Live" | Renamed Ledger Wallet on 23 Oct 2025 | Updated |
| No mention of blind signing, EIP-712, ERC-7730, Bybit, Trezor Connect 10, browser limits | Missing the issues that decide whether an integration is safe and still works | Dedicated sections |
| "institutional-grade signing security" | Vague marketing claim | Removed |

## Decision

Replace the legacy entry with a content page at the same URL (no redirect). `data/services.ts` untouched; the content-page registry takes precedence in `app/service/[...slug]`.
