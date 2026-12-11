# 06 — Fact check (11 December 2026)

| Claim | Source | Check |
|---|---|---|
| DMK install, build once, startDiscovering/connect/sessionId, getDeviceSessionState | Ledger docs (init_dmk, discover_and_connect) | Read; API confirmed in DMK 1.14.0 types |
| hw-app-eth stops working after September 2026; SignerEthBuilder; `{observable, cancel}`; signEIP712Message → signTypedData; no hashed-message API | Ledger hw_app_eth_to_dmk guide | Read |
| DeviceActionStatus values; requiredUserInteraction values | DMK 1.14.0 type definitions | Read from package |
| DMK path without `m/`; Trezor path with `m/` | Signer kit README examples; Trezor method docs | Read |
| originToken quote and blind-signing fallback | Ledger clear signing for wallets | Read |
| Ledger Wallet Provider: package, initializeLedgerProvider, EIP-6963/EIP-1193, API key at dashboard.ledger.com, no mobile browsers | Ledger overview, get-started v2, requirements | Read; snippet type-checked against 2.0.4 / -evm 1.0.4 |
| Connect 10: Suite hosts core; Suite 26.7.2+; ESM; appName required; CSP frame-src suite.trezor.io; COOP; class instance; removed methods; coin shortcuts; v9 still works | connect.trezor.io/10 and migration guide | Read |
| coreMode values `auto`/`suite-desktop`/`suite-web` | @trezor/connect-web 10.0.1 types (connect-common settings.d.ts) | Read; init docs page differs |
| Error shape `{ success:false, error:{code,message} }`; codes Method_Cancel, Device_NotFound, Desktop_ConnectionMissing | Connect 10.0.1 types; method pages | Read |
| ethereumSignTransaction params, EIP-1559 rule, serializedTx; ethereumGetAddress showOnTrezor; ethereumSignTypedData metamask_v4_compat and T1B1 hashes | Trezor method pages v10, migration guide | Read |
| Connect Kit compromise Dec 2023; DMK 1.0.0 Jan 2026; deprecated transports on npm; Trezor WalletConnect Aug 2025 | Service package file 06 (verified 8 Dec) | Reused |
| WebHID in Chromium only | Service package (caniuse, MDN) | Reused |

**Not used:** the search-result claim that Trezor Connect 9 support ends 31 Dec 2026 (not on any official page read; Trezor says v9 "stays supported"). No device-tested claims: the code was type-checked, not run on devices, and the article says so.
