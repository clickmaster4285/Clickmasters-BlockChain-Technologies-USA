# 07 — Content Strategy

## Positioning

The engineers who decide which key a user's Face ID should release, and build the wallet around that choice: a biometric-gated local key for any chain, a passkey that signs for a smart account where P-256 is verified on-chain, or passkey sign-in to an embedded provider, always with two recovery paths tested against lost devices and account takeover. Not a biometric vendor or identity verification company; we never collect biometric data.

## Differentiation from neighbouring pages

| Neighbour | It owns | This page |
|---|---|---|
| `/services/crypto-wallet-development` (hub) | Custody models, MPC, smart accounts in general, multi-chain wallets | Passkey and device-biometric depth; links up 3× |
| `/services/web3-mobile-app-development` | Mobile app delivery, embedded wallets in general, WalletConnect, app stores | The authentication layer only; links 3× |
| `/services/hardware-wallet-integration` | External signing devices | Linked as the alternative for users who hold devices |
| `/services/social-recovery-wallet` (legacy) | Guardian contracts | One recovery bullet with a link |
| `/services/crypto-wallet-push-notifications` (legacy) | Alerts infrastructure | One bullet with a link |
| `/partners/blockchain-partner-magic-privy` | Partnership | Embedded H2 states what each provider's passkey feature does |

## Outline

1. Hero: definition, CTA plus jump to the chain table, approved trust bullets, who / short version / what we are not.
2. What Biometric Wallet Authentication Covers (5 patterns; hub and neighbour links).
3. What a Biometric Actually Does in a Wallet (3 key types; diagram), H3 phone chips vs secp256k1, H3 binding the biometric to the key.
4. Passkeys as Smart Account Signers (WebAuthn L3, ERC-4337, message format, libraries, malleability, domain, multiple signers).
5. P-256 Verification by Chain, December 2026 (table; diagram).
6. EIP-7702: Adding a Passkey to an Existing Address (limit stated).
7. Synced and Device-Bound Passkeys (table; BE/BS policy).
8. Recovery When a Device Is Lost (4 paths; 2 drills; diagram).
9. Phishing Resistance and What the User Approves.
10. Embedded Wallets With Passkey Sign-In (Privy, Magic; partner link).
11. Biometric Privacy Law: When It Applies.
12. Reference Architecture (7 rows).
13. How an Engagement Works (four ways; six steps).
14. Cost and Timeline (three published rows).
15. When Biometric or Passkey Authentication Is Not the Right Fit.
16. Related; FAQ (10); closing CTA "Plan Your Passkey Wallet".

## Keep / change / remove from the legacy entry

- **Keep (corrected):** passkeys + ERC-4337 architecture; P-256 vs secp256k1; on-chain verification at `0x100`; multi-device signers; the lost-device FAQ (now with two-path rule).
- **Change:** "EIP-7212 on most L2s" → dated per-chain table with EIP-7951; code samples → prose rules (what is signed, libraries, edge cases); "email-based recovery" → account-takeover drill.
- **Remove:** unsourced "single biggest UX barrier"; non-verifying Solidity sample; buggy multi-device sample; old-format links to non-existent pages.

## Trust and conversion

Approved claims only; partners where they fit (Magic and Privy, Trail of Bits, Certora); ownership statement including the passkey domain; "not the right fit" list; recovery design before code; real-device testing; two CTAs plus a hero anchor to the chain table. No named methodology.
