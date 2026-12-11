# 02 — Competitor research (11 December 2026)

8 searches; pages read in full by fetch. Details in the research doc §10.

| Page | Finding |
|---|---|
| Chainscore Labs, Ledger Live API vs Trezor Connect | No code, no date; `live-app-sdk`; claims WebAuthn as a Trezor transport; conflicting asset counts; no DMK, Connect 10, EIP-6963, EIP-712, ERC-7730 |
| Nethereum hardware wallets docs | .NET only; Ledger Windows-only; no clear signing or testing |
| Nadcab, hardware wallet integration (17 Mar 2026) | No code; recommends Ledger Connect Kit; no blind/clear signing; overclaims |
| Markaicode Ledger vs Trezor API guide | HTTP 410 Gone |
| Blocknative hardware wallet blog | HTTP 404 |
| Trail of Bits, Implement EIP-7730 today (Aug 2025) | dApp clear signing; registry since moved |
| Ledger and Trezor docs (reference) | Current but single-vendor; Ledger connect snippet malformed on one page; Trezor init page lists `core-in-suite-*` values the 10.0.1 types reject |

**Gaps filled:** both vendors' 2026 SDKs with code; DMK action states mapped to UI copy; Ledger Wallet Provider; Connect 10 headers, manifest, coreMode and error shape; migration table; error table; test plan; derivation path format difference.
