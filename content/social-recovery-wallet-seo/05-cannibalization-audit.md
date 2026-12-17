# 05 — Cannibalization Audit

**Checked:** 10 December 2026 against `data/services.ts`, `data/industries.js`, `data/hire.js`, `data/comparisons.js`, `data/process.js`, `data/howtos.js`, `data/costs.ts`, `data/technology.js`, `data/glossary.js`, registered pages in `scripts/content-pages/pages.mjs` and `data/content-pages/*.json`, `config/content-redirects.json`, and a repo-wide grep for `social-recovery-wallet`, "social recovery", "account abstraction", "ERC-4337", "passkey" and "MPC wallet".

## 1. Decision: distinct. Keep the URL, rebuild it as a content page (no 301)

No live page targets the head keyword "social recovery wallet" or the guardian-recovery intent:

| Candidate twin | Head keyword / intent | Overlap | Verdict |
|---|---|---|---|
| `/services/biometric-wallet-authentication` (registered) | Passkeys, P-256 signers, lost-device recovery for passkeys | Low–medium: one list item on guardians that links here; its keyword map assigns "social recovery wallet; guardians" to this URL | Not a twin; delegates here |
| `/services/crypto-wallet-development` (registered hub) | Crypto wallet development (all custody models) | Low: "social recovery" appears in bullets with links here; its linking plan names this URL the guardian-recovery satellite | Hub; this page links up |
| `/services/hardware-wallet-integration` (registered) | Ledger/Trezor/QR signers | Low | Linked once |
| `/process/crypto-wallet-key-management` (`data/process.js` id 5) | HSM, MPC, multisig for production/custodial systems | Low (custodial key management, not user recovery) | Linked in Related |
| `/comparison/multisig-vs-hardware-vs-mpc-wallet`, `/comparison/custodial-vs-non-custodial-wallet` | Comparisons | Low | Linked in Related |
| `/howto/how-to-build-crypto-wallet` (`data/howtos.js`, two entries) | Wallet build tutorial | Low; its GSC supplement links here with "social recovery wallet architecture" | Not a twin |
| `/cost/crypto-wallet-development-cost`, `/cost/web3-development-cost` | Cost | Low | Quoted, labelled starting points |
| `/services/blockchain-disaster-recovery-planning` (registered) | Infrastructure DR for blockchain systems | Low; its package says "different audience; not linked" | Not linked |
| `data/hire.js`, `data/industries.js` | — | No wallet-recovery or account-abstraction page | — |
| `config/content-redirects.json` | — | No key for this URL; no account-abstraction page exists to redirect to (`/web3-account-abstraction/` in the legacy links matches nothing) | — |
| `data/glossary.js`, `data/technology.js` | Glossary mentions of social recovery inside ERC-4337 definitions | Low | Not linked from here |

**Decision:** distinct. Full package, registered as a content page at the same URL (legacy `data/services.ts` entry left in place and shadowed, as in earlier packages). Head terms of neighbours are kept off: no title, H1 or H2 uses "crypto wallet development", "passkey wallet", "biometric", "hardware wallet integration" or "key management"; those appear only as link anchors or body text. The H2 "Passkeys, Recovery Keys and Other Signers" is limited to how passkeys change the recovery plan and hands depth to the biometric page.

## 2. Inbound links to `/services/social-recovery-wallet` (unchanged)

| Where | Anchor |
|---|---|
| `/services/crypto-wallet-development` (2×) | "social recovery" |
| `/services/biometric-wallet-authentication` (2×) | "social recovery wallets", "Social recovery wallets" |
| `/solution` | "Social recovery wallets" |
| `/howto/how-to-build-crypto-wallet` (keyword supplement) | "social recovery wallet architecture" |
| Legacy related cards on `/services` listing | Legacy title (label only) |

## 3. Outbound links from this page

Hub `/services/crypto-wallet-development` (2×: intro anchor "crypto wallet development services", Related), `/services/biometric-wallet-authentication` (3×), `/services/hardware-wallet-integration`, `/services/crypto-wallet-push-notifications`, `/services/web3-mobile-app-development`, `/process/crypto-wallet-key-management`, `/process/smart-contract-audit-process`, `/services/blockchain-post-launch-support`, `/tools/blockchain-technical-due-diligence`, both comparisons, both cost pages.

## 4. Keyword ownership (wallet cluster, after this change)

| Keyword | Owner |
|---|---|
| social recovery wallet; guardian recovery; recovery delay; smart account recovery; EIP-7702 recovery | **This page** |
| passkey wallet; passkey wallet recovery; biometric wallet authentication | `/services/biometric-wallet-authentication` |
| crypto wallet development; smart account wallet development; MPC wallet | `/services/crypto-wallet-development` |
| hardware wallet integration | `/services/hardware-wallet-integration` |
| crypto wallet key management | `/process/crypto-wallet-key-management` |
| crypto wallet push notifications | `/services/crypto-wallet-push-notifications` |
| crypto wallet development cost | `/cost/crypto-wallet-development-cost` |
