# 09 — On-Page SEO and Internal Links

## 1. Metadata

| Field | Value | Check |
|---|---|---|
| Title | Biometric Wallet Authentication and Passkeys \| Clickmasters | 59 chars, 538px (limit 60 chars / 561px, measured with the `check-titles.cjs` glyph table via `tw.py`). New override in `config/title-overrides-2026.ts` (there was none). Rejected: "Biometric Wallet Authentication with Passkeys \| Clickmasters" (60 chars, 540px; at the character limit), "Biometric Wallet Authentication: Passkeys, P-256 \| Clickmasters" (63 chars, 569px), "Passkey and Biometric Wallet Authentication \| Clickmasters" (528px; primary keyword not first) |
| Meta description | Biometric wallet authentication with passkeys: Face ID unlock, P-256 smart account signers, RIP-7212 and EIP-7951 by chain, and lost-phone recovery. | 148 chars (validator limit 155; a first 156-char draft ending "recovery after a lost phone" was shortened before registration); in `config/description-overrides.ts` and `pages.mjs` meta |
| H1 | Biometric Wallet Authentication: Passkeys, Face ID and P-256 Smart Account Signers | 82 chars; primary keyword first |
| URL | /services/biometric-wallet-authentication | Unchanged |
| OG | og-biometric-wallet-authentication.webp, 1200×630 | Replaces the site-wide fallback |

## 2. Heading tree

- H1 Biometric Wallet Authentication: Passkeys, Face ID and P-256 Smart Account Signers
  - H2 What Biometric Wallet Authentication Covers
  - H2 What a Biometric Actually Does in a Wallet
    - H3 Why a phone cannot hold an Ethereum key in its secure chip
    - H3 Binding the biometric to the key, not the screen
  - H2 Passkeys as Smart Account Signers
  - H2 P-256 Verification by Chain, December 2026
  - H2 EIP-7702: Adding a Passkey to an Existing Address
  - H2 Synced and Device-Bound Passkeys
  - H2 Recovery When a Device Is Lost
  - H2 Phishing Resistance and What the User Approves
  - H2 Embedded Wallets With Passkey Sign-In
  - H2 Biometric Privacy Law: When It Applies
  - H2 Reference Architecture
  - H2 How an Engagement Works
  - H2 Cost and Timeline
  - H2 When Biometric or Passkey Authentication Is Not the Right Fit
  - H2 Related
  - H2 FAQ (10 × H3)
  - H2 Plan Your Passkey Wallet

The H2 "P-256 Verification by Chain, December 2026" carries a date and is the hero jump target (`#p-256-verification-by-chain-december-2026`). If it is re-titled at review, update the hero link in file 11.

## 3. Snippet targets

| Target | Block |
|---|---|
| "is biometric data stored on the blockchain" | Definition; FAQ 1 |
| "can Face ID sign Ethereum transactions" | H3 on phone chips; FAQ 2 |
| "RIP-7212 supported chains" / "EIP-7951" | Chain table; FAQ 3 |
| "passkey wallet lost phone" | Recovery H2 list; FAQ 4 |
| "EIP-7702 passkey" | EIP-7702 H2; FAQ 5 |
| "Privy passkey" / "Magic passkey" | Embedded H2; FAQ 7 |
| "BIPA passkey" | Privacy law H2; FAQ 8 |

## 4. Internal links (body: 17 destinations + 1 anchor)

| Destination | Anchor | Role |
|---|---|---|
| /services/crypto-wallet-development (×3 incl. Related) | Crypto wallet development; smart account wallet development | **Hub** (anchor "smart account wallet development" from the hub's own plan, its 08 ~56) |
| /services/web3-mobile-app-development (×3) | Web3 mobile app development | Lateral (mobile delivery, embedded wallets) |
| /partners/blockchain-partner-magic-privy (×3) | embedded wallet integration with Magic and Privy | Partner (same anchor the mobile page uses) |
| /services/hardware-wallet-integration (×2) | hardware wallet integration | Lateral |
| /services/social-recovery-wallet (×2) | social recovery wallets | Lateral (legacy) |
| /services/crypto-wallet-push-notifications | push notifications | Lateral (legacy) |
| /process/crypto-wallet-key-management (×2) | crypto wallet key management | Process |
| /comparison/multisig-vs-hardware-vs-mpc-wallet | Multisig vs MPC vs hardware wallet | Fit |
| /comparison/custodial-vs-non-custodial-wallet | Custodial vs non-custodial wallets | Fit |
| /services/crypto-exchange-kyc-aml | crypto exchange KYC and AML | Lateral (identity verification) |
| /process/smart-contract-audit-process | smart contract audit process | Process |
| /partners/partners-trail-of-bits, /partners/partners-certora | Trail of Bits, Certora | Trust |
| /services/blockchain-post-launch-support | post-launch support | Process |
| /cost/crypto-wallet-development-cost (×2), /cost/web3-development-cost | cost guide names | Cost owners |
| /contact | Book a Free Strategy Call | Conversion |
| `#p-256-verification-by-chain-december-2026` | See which chains verify passkey signatures | Hero jump link |

Every destination exists in `data/content-pages/paths.json` or the legacy data files (`services.ts`, `comparisons.js`, `process.js`, `costs.ts`, `partners.js`); the anchor id exists in the generated JSON. Rendered-page link status was not checked (file 10 §2).

## 5. External citations

23 unique external URLs: W3C ×1, FIDO ×1, Apple ×3, Android ×1, Google ×1, EIPs ×3, Ethereum Foundation and ethereum.org ×2, Optimism, Base, Arbitrum, Polygon ×4, OpenZeppelin, Safe, Privy, Magic ×4, docs.rs ×1, ILGA and WA legislature ×2 (file 06).

## 6. Inbound links (recommended, not applied)

| From | Anchor | Where |
|---|---|---|
| /services/crypto-wallet-development | which chains verify passkey signatures | Optional: add after "Many networks now support efficient on-chain verification of passkey signatures" in the Smart accounts list, linking `#p-256-verification-by-chain-december-2026` |
| /services/web3-mobile-app-development | passkey-controlled smart accounts | Its "Passkey-controlled accounts" bullet (Smart Accounts H3) currently has no link here |
| /partners/blockchain-partner-magic-privy | passkey sign-in for embedded wallets | Partner body, if it mentions authentication methods |
| /services/social-recovery-wallet | passkey wallet recovery | When that page gets its package |

Nav: none (depth page under the wallet hub). Do not add the hub's head terms to this page.

## 7. Schema

Emitted by the content-page template: Service, BreadcrumbList (Home › Services › Biometric Wallet Authentication), FAQPage with 10 Q&As (from the generated JSON; render not checked). `paths.json` includes this path, so the URL-derived BreadcrumbList is skipped (single BreadcrumbList), as for other registered pages.
