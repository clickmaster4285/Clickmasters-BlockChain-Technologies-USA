# 05 — Cannibalization Audit

**Checked:** 8 December 2026 against `data/services.ts`, `data/content-pages/*.json`, `data/content-pages/paths.json`, `scripts/content-pages/pages.mjs`, `data/comparisons.js`, `data/process.js`, `data/costs.ts`, `data/partners.js`, `config/*`, a repo-wide grep for `biometric-wallet-authentication` and "passkey", and the earlier packages `content/crypto-wallet-development-seo/`, `content/web3-mobile-app-seo/` and `content/hardware-wallet-integration-seo/`. No rendered-page crawl (no dev server running; none started).

## 1. Decision: distinct. Keep the URL, rebuild it as a content page

The question was whether `/services/biometric-wallet-authentication` owns a buyer and query set that `/services/crypto-wallet-development`, `/services/hardware-wallet-integration`, `/services/web3-mobile-app-development`, `/services/social-recovery-wallet` and `/services/crypto-wallet-push-notifications` do not. It does, provided the page is the passkey / device-biometric depth page and not a second wallet hub or mobile-app page.

**Evidence**

1. **Both neighbours already delegate here.** The wallet hub mentions passkeys in single bullets and table cells ("Passkey sign-in … See [biometric wallet authentication]"; "Passkeys, which also use P-256, can authorize transactions directly only through smart accounts…") and stops there. Its linking plan (`crypto-wallet-development-seo/08` ~18) labels this URL the "Passkey and P-256 satellite", and its technical research (03 ~375) maps "Passkeys (WebAuthn) with ERC-4337; P-256 on-chain verification" here. The mobile page has one H3 ("Biometric Authentication That Actually Protects Assets", ~80 words) that ends with a link here, and its keyword map (`web3-mobile-app-seo/02` ~165) assigns "biometric wallet / passkey authentication (deep)" to this URL.
2. **Uncovered depth.** No page on the site explains what a WebAuthn signature actually contains, the per-chain status of RIP-7212 / EIP-7951, the EIP-7702 limit (the old key keeps control), synced vs device-bound passkeys and the BE/BS flags, attestation limits, domain (RP ID) binding as a wallet risk, lost-device and account-takeover recovery design, or when BIPA-type laws apply.
3. **Different queries.** "passkey wallet", "passkey smart account", "WebAuthn ERC-4337", "RIP-7212 / EIP-7951", "P256 precompile", "Face ID crypto wallet" return EIPs, chain docs, wallet-vendor docs and explainers (file 02), not "crypto wallet development company" SERPs.
4. **Not a duplicate of hardware wallet integration** (external signing devices, Ledger/Trezor SDKs, clear signing) or of the legacy social recovery (guardian contracts) and push notification (APNs/FCM) pages: each is linked once for its own topic.
5. **The legacy copy was the problem, not the intent.** Its contract would not verify a real passkey signature and its chain claim was unsourced (file 01). The rebuild fixes both.

**Decision:** distinct. Full package, registered as a content page at the same URL. Hub linked: `/services/crypto-wallet-development` (3×: "What it covers" table row 2, "Passkeys as Smart Account Signers" intro with the hub plan's anchor "smart account wallet development", Related first item). Head terms kept off: no title, H1 or H2 uses "crypto wallet development", "smart account wallet development", "Web3 mobile app", "embedded wallet development", "hardware wallet integration" or "social recovery wallet"; those phrases appear only as link anchors or in body text. (H2 "Embedded Wallets With Passkey Sign-In" is qualified by "passkey sign-in"; the mobile page's H3 is "Embedded Wallets with Email, Social and Passkey Login" — wording differs and the H2 routes to the mobile page and the partner page.)

**Duplicate in `data/services.ts`:** slug lines 2166 and 2928 are byte-identical. Consistent with earlier packages, the second copy is **not retired** here; recorded for the owner (§5). `data/services.ts` and `config/content-redirects.json` were not edited.

## 2. Related pages

| URL | Title (8 Dec 2026, from source) | Intent | Overlap | Decision |
|---|---|---|---|---|
| `/services/crypto-wallet-development` (registered) | Secure multi-chain crypto wallet development | Wallet hub: custody models, MPC, smart accounts, mobile, security | **Medium** on passkeys (bullets, "note on mobile key protection" P-256 paragraph) | **Hub.** This page goes deeper; links up 3×. Its P-256 paragraph is consistent with this page |
| `/services/web3-mobile-app-development` (registered) | Web3 mobile app development | iOS/Android dApps and wallets, embedded wallets, Fusaka passkey bullet | Low–medium (one H3 on biometrics; passkey bullet; FAQ on key storage) | Keep. Linked 3× (table, embedded H2, Related). This page does not cover app stores, deep links or WalletConnect |
| `/services/hardware-wallet-integration` (registered) | Hardware Wallet Integration: Ledger, Trezor and QR Signers | External devices | Low | Linked in "not the right fit" and Related |
| `/services/social-recovery-wallet` (legacy, `data/services.ts` ~3921) | Social Recovery Wallet Architecture | Guardian recovery | Low–medium (recovery) | Keep; linked from Recovery H2 and Related. Guardians summarized in one list item only |
| `/services/crypto-wallet-push-notifications` (legacy, ~3977) | Crypto Wallet Push Notifications | APNs/FCM alerts | Low | Linked once (alerts bullet) |
| `/partners/blockchain-partner-magic-privy` | Magic and Privy Partnerships — Embedded Web3 Wallets | Partner | Low | Linked 3× (table, embedded H2, Related) |
| `/process/crypto-wallet-key-management`, `/comparison/multisig-vs-hardware-vs-mpc-wallet`, `/comparison/custodial-vs-non-custodial-wallet` | — | Depth | Low | Linked |
| `/services/crypto-exchange-kyc-aml` (legacy) | KYC/AML pipeline | Identity verification | Low (BIPA context) | Linked once |
| `/cost/crypto-wallet-development-cost`, `/cost/web3-development-cost` | — | Cost | Low | Three rows quoted, labelled starting points |

## 3. Inbound links to `/services/biometric-wallet-authentication`

| # | Where | How produced | Anchor | Action |
|---|---|---|---|---|
| 1 | `/services/crypto-wallet-development`, "What smart accounts make possible" list (`content/crypto-wallet-development-seo/06-new-crypto-wallet-development-content.md` 251; generated JSON) | Hand-written | biometric wallet authentication | Keep |
| 2 | Same page, Why ClickMasters (512) | Hand-written | biometric and passkey authentication | Keep |
| 3 | `/services/web3-mobile-app-development`, H3 "Biometric Authentication That Actually Protects Assets" (`content/web3-mobile-app-seo/05-new-web3-mobile-app-content.md` 260) | Hand-written | biometric wallet authentication | Keep |
| 4 | Same page, Related list (493) | Hand-written | Biometric Wallet Authentication | Keep |
| 5 | `/services` listing and related cards | Generated from `data/services.ts` (legacy title) | Legacy title | Label updates only if cards read content-page titles |
| 6 | `md/**`, `data/md-services.js` | Not rendered | — | None |

## 4. Keyword ownership (wallet cluster)

| Keyword | Owner |
|---|---|
| biometric wallet authentication; passkey wallet; passkey smart account; WebAuthn wallet signer; P-256 / secp256r1 verification; RIP-7212; EIP-7951; Face ID / fingerprint crypto wallet; EIP-7702 passkey; synced vs device-bound passkeys for wallets; passkey wallet recovery | **This page** |
| crypto wallet development; smart account wallet development; MPC wallet; custody models | `/services/crypto-wallet-development` |
| Web3 mobile app development; embedded wallets (general); mobile wallet UX | `/services/web3-mobile-app-development` |
| hardware wallet integration; clear signing | `/services/hardware-wallet-integration` |
| social recovery wallet; guardians | `/services/social-recovery-wallet` |
| crypto wallet push notifications | `/services/crypto-wallet-push-notifications` |
| Magic / Privy partnership | `/partners/blockchain-partner-magic-privy` |
| crypto wallet development cost | `/cost/crypto-wallet-development-cost` |

## 5. Issues found on other pages (not actioned)

1. **Duplicate legacy record:** `data/services.ts` slug line 2928 repeats this slug verbatim (not rendered). Owner may delete it.
2. **Legacy `social-recovery-wallet`** (~3921): "27% of Bitcoin is estimated to be permanently lost" (unsourced), "Vitalik Buterin designed it; Argent deployed it at scale", and a named-company "Argent's Production Lessons" section; old-format `internalLinks` to `/web3-account-abstraction/` and `/bip39-hd-wallet-architecture/` (no such pages). Needs its own package; this page links it for the guardian concept only.
3. **Legacy `crypto-wallet-push-notifications`** (~3977): code calls `https://dashboard.alchemyapi.io/api/create-webhook` (verify current Alchemy Notify API), and `internalLinks` to `/crypto-wallet-app-development/` and `/how-to-build-crypto-wallet/` (old format). Needs its own package.
4. **Wallet hub wording:** "Many networks now support efficient on-chain verification of passkey signatures" (06 ~251) is unsourced but consistent with this page's table; optional: add "See which chains" linking to `#p-256-verification-by-chain-december-2026`. Hub and cost guide still carry the "fixed-price scope after discovery" wording flagged in the hardware wallet package (05 §4.3).
5. **Mobile page:** "Since Ethereum's Fusaka upgrade (December 2025) … Many Layer 2 networks already supported this" is consistent with file 06 #12–#17. Its `[VERIFY: confirm which embedded-wallet providers ClickMasters has shipped]` marker in the source is still open.
6. **Cost guide** `/cost/crypto-wallet-development-cost` case study ("Platform cleared FinCEN examination…", named-role figures, "Zero unauthorized access incidents in 18 months") reads as a client result; not quoted here.
