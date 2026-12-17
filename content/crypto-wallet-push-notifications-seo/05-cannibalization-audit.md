# 05 — Cannibalization Audit

**Checked:** 10 December 2026 against `data/services.ts`, `data/industries.js`, `data/hire.js`, `data/comparisons.js`, `data/process.js`, `data/howtos.js`, `data/costs.ts`, registered pages in `scripts/content-pages/pages.mjs` and `data/content-pages/*.json`, `config/content-redirects.json`, and a repo-wide grep for `crypto-wallet-push-notifications`, "push notification", "notification", "alert" and "monitor".

## 1. Decision: distinct. Keep the URL, rebuild it as a content page (no 301)

No live page targets "crypto wallet push notifications" or the wallet-alert intent:

| Candidate twin | Head keyword / intent | Overlap | Verdict |
|---|---|---|---|
| `/services/crypto-wallet-development` (registered hub) | Crypto wallet development (all custody models) | Low: "Push notifications and security alerts" bullet and a stack row that link here; its linking plan names this URL the satellite feature page | Hub; this page links up |
| `/services/web3-mobile-app-development` (registered) | Web3 mobile app development | Low–medium: one backend bullet on push for on-chain events (APNs/FCM, provider webhooks) and one stack row. Its package plans a link here ("push notifications for crypto wallets"), but the built page does not contain it | Not a twin; this page links to it |
| `/services/biometric-wallet-authentication` (registered) | Passkeys and device biometrics | Low: alerts bullet links here | Not a twin |
| `/services/social-recovery-wallet` (registered) | Guardian recovery | Low: delay paragraph links here for alerts | Not a twin; linked both ways |
| `/services/hardware-wallet-integration` (registered) | Hardware signers | None | Not linked |
| `/services/blockchain-post-launch-support` (registered) | Maintenance; smart contract and node monitoring for operators | Low: operator alerts to named staff, not end-user push | Linked in How We Build It and Related |
| `/howto/how-to-set-up-blockchain-monitoring` (`data/howtos.js` id 41) | Operator monitoring and alerting (Tenderly, Forta, circuit breakers) | Low–medium on the word "alerting"; different audience (protocol operators) and channel (ops alerts, not consumer push) | Linked in key points and Related; its head term kept off this page |
| `/process/crypto-wallet-key-management` | Custodial key systems | None | Not linked |
| `/comparison/custodial-vs-non-custodial-wallet` | Comparison | Low | Linked in Related |
| `/cost/crypto-wallet-development-cost` | Cost | Low | Quoted, labelled starting point |
| `data/hire.js`, `data/industries.js` | — | No notification or wallet-alert page | — |
| `config/content-redirects.json` | — | No key for this URL | — |
| `data/md-services.js` (~10090) crypto exchange mobile app text with push for fills and price alerts | Not routed as its own page here | Low | — |

**Decision:** distinct. Full package, registered as a content page at the same URL (legacy `data/services.ts` entry left in place and shadowed, as in earlier packages). Neighbours' head terms are kept off: no title, H1 or H2 uses "crypto wallet development", "Web3 mobile app", "blockchain monitoring" or "social recovery wallet"; those appear only as link anchors or body text.

## 2. Inbound links to `/services/crypto-wallet-push-notifications` (unchanged; verified in the built JSON)

| Where | Anchor |
|---|---|
| `/services/crypto-wallet-development` (2×) | "push notifications via APNs and FCM", "push notifications" |
| `/services/biometric-wallet-authentication` | "push notifications" |
| `/services/social-recovery-wallet` | "crypto wallet push notifications" |

Missing: `/services/web3-mobile-app-development` plans a link here (`web3-mobile-app-seo/05` ~204) that is not in its built page (file 10 §6).

## 3. Outbound links from this page

Hub `/services/crypto-wallet-development` (2×), `/services/web3-mobile-app-development`, `/services/social-recovery-wallet` (2×), `/services/biometric-wallet-authentication`, `/howto/how-to-set-up-blockchain-monitoring` (2×), `/services/blockchain-post-launch-support` (2×), `/comparison/custodial-vs-non-custodial-wallet`, `/process/smart-contract-audit-process`, `/tools/blockchain-technical-due-diligence`, `/cost/crypto-wallet-development-cost`, `/contact`.

## 4. Keyword ownership (wallet cluster, after this change)

| Keyword | Owner |
|---|---|
| crypto wallet push notifications; wallet transaction alerts; wallet security alerts; push notification privacy for wallets; web3 notification protocols | **This page** |
| crypto wallet development | `/services/crypto-wallet-development` |
| Web3 mobile app development | `/services/web3-mobile-app-development` |
| social recovery wallet | `/services/social-recovery-wallet` |
| biometric wallet authentication; passkey wallet | `/services/biometric-wallet-authentication` |
| blockchain monitoring and alerting (operators) | `/howto/how-to-set-up-blockchain-monitoring` |
| blockchain maintenance and support | `/services/blockchain-post-launch-support` |
| crypto wallet development cost | `/cost/crypto-wallet-development-cost` |
