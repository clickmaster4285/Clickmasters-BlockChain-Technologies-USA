# 01 — Page Audit

**Audited:** 8 December 2026, from source (`data/services.ts`, `config/*`, `scripts/content-pages/pages.mjs`, `data/content-pages/*.json`). No dev server was running and none was started, so the legacy render is described from source and from the generic legacy service template (see the banks package 01 for that template's blocks).

## Before

| Item | State |
|---|---|
| Source | Legacy `slug: "biometric-wallet-authentication"` entry in `data/services.ts` (slug line 2166 on 8 Dec 2026), rendered by the generic service template. A **second, byte-identical entry** sits at slug line 2928 (not rendered; first match wins) |
| Title | Legacy title "Biometric Wallet Authentication — Passkeys and Face ID Integration for Crypto Wallets"; no entry in `config/title-overrides-2026.ts`, so the rendered `<title>` falls back to the template's shortened form |
| Meta description | No override; falls back to the template |
| H1 | Same as the legacy title |
| Body (source) | One intro sentence, three code blocks (TypeScript passkey registration with `@simplewebauthn/browser`, a Solidity `PasskeyAccount`, a TypeScript "multi-device sync" sample) and one FAQ (lost devices). About 250 words of prose plus code |
| Images | OG falls back to the site-wide image; no diagrams |
| Sources | None linked |
| Schema | Legacy `schema: ["Article", "FAQPage", "BreadcrumbList"]` declared; the template emits Service and BreadcrumbList |
| `internalLinks` (unrendered) | `/crypto-wallet-development/` (old format), `/account-abstraction-erc4337-deep-dive/` and `/erc-4337-smart-account-development/` (**no such pages**; only planning mentions in `data/md-services.js`) |
| Inbound links | Hand-written: `/services/crypto-wallet-development` ×2 ("biometric wallet authentication" in the Smart accounts list; "biometric and passkey authentication" in Why ClickMasters); `/services/web3-mobile-app-development` ×2 (H3 "Biometric Authentication That Actually Protects Assets" and Related list). Generated: `/services` listings and related cards (legacy title) |
| Nav | No nav item |

## Errors in the legacy copy

| Legacy claim or code | Problem | Correct position (file 06) |
|---|---|---|
| "eliminates seed phrase friction — the single biggest UX barrier to crypto adoption" | Unsourced superlative; and passkeys move the recovery problem rather than remove it | Hero "short version" and Recovery H2: "the real design work is recovery" |
| Solidity `_validateSignature` passes `userOpHash, r, s, x, y` straight to the precompile | A WebAuthn authenticator signs `authenticatorData` plus a hash of `clientDataJSON` (which carries the challenge), not the user operation hash. As written the contract would never verify a real passkey signature | "Passkeys as Smart Account Signers": rebuild the signed message, check challenge and UP/UV flags, use an audited library (OpenZeppelin ≥5.5 `WebAuthn`, Safe passkey module) |
| `abi.decode(result, (bool))` on the precompile result | The precompile returns empty output for an invalid signature (EIP-7951); decoding empty bytes reverts instead of returning "invalid" | Not reproduced; library use recommended |
| `UserOperation calldata userOp` | EntryPoint v0.6 struct; later EntryPoint versions use a packed struct | No code sample on the new page |
| `initialize()` guarded only by `publicKeyX == 0` | Front-runnable unless deployed and initialized atomically by a factory | Not reproduced; audited factory pattern implied by "audited libraries" |
| "EIP-7212 precompile … available on most L2s" | The rollup standard is RIP-7212; Ethereum mainnet uses EIP-7951 (Fusaka, 3 Dec 2025, 6,900 gas, with security fixes); "most L2s" is unsourced | Dated, sourced per-chain table |
| "Multi-device sync" sample calls `createPasskeyWallet()` (which deploys a new account) to add a signer to an existing one | Logic error | Prose: "Let accounts hold several passkey owners and a non-passkey recovery signer" |
| FAQ: "Email-based recovery flow … after identity verification" | Recovery that an email takeover can trigger is a back door | Recovery H2: two independent paths; account-takeover drill |
| No mention of EIP-7702, synced vs device-bound passkeys, attestation, domain binding, chains without P-256, BIPA | Gaps | Dedicated H2s |
| No price, no fit test, one FAQ | Thin | Three labelled cost-guide rows, a not-the-right-fit list, 10 FAQs |

## Decision

Distinct intent (file 05). Replace the legacy entry with a content page at the same URL (no redirect). `data/services.ts` untouched (both copies); the content-page registry takes precedence in `app/service/[...slug]`.
