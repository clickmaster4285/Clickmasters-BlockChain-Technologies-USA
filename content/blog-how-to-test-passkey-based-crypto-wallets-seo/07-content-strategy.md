# 07 — Content strategy

- **URL:** /blogs/how-to-test-passkey-based-crypto-wallets
- **Title tag:** How to Test Passkey-Based Crypto Wallets | Clickmasters (55 characters; check:titles reports no width issue)
- **Meta description (154 characters):** Security testing checklist for passkey crypto wallets: WebAuthn ceremony checks, transaction binding, P-256 verifier tests, ERC-4337 and signer lifecycle.
- **H1:** How to Test Passkey-Based Crypto Wallets: A Security Testing Checklist (the brief's suggested H1). The longer article title "…for WebAuthn and Smart Account Transactions" was tried first and dropped because the site's BlogPosting schema cuts headlines at 110 characters, which cut it mid-word.
- **Format:** procedural checklist, about 4,400 words of body text plus one 18-row matrix and one pseudocode block. 14 H2s on the page (13 content sections + the page's FAQ heading), 26 H3s.

## Outline (as published)

1. What Makes Passkey Wallet Testing Different?
2. Map the Passkey Wallet Authentication Flow (image: who checks what)
3. WebAuthn Registration and Authentication Test Cases — challenge freshness/expiry/one-time use; session and account binding; ceremony type; origin; RP ID hash; credential ownership; UP and UV; cross-origin frames; signature counter
4. Test Transaction Authorization, Not Just Wallet Login (centre of the article; image: what the signature must commit to) — what the challenge must commit to; tamper tests; cross-purpose and reuse tests; what the user is shown
5. P-256 Signature Verification and Smart-Account Tests — verifier paths by chain; signature and key tests; P-256 status in December 2026
6. ERC-4337 and UserOperation Security Tests (explicitly ERC-4337-only)
7. Multi-Device and Credential Lifecycle Testing (recovery kept short, links out)
8. Passkey Wallet Security Test Matrix (area / scenario / expected secure behaviour / risk if it fails)
9. Common Testing Mistakes
10. Pre-Launch Checklist
11. FAQ (7)
12. Build a Passkey Wallet You Can Test (CTA)
13. Sources

## Brief distinctions — where each is handled

| Brief requirement | Where |
|---|---|
| Biometric is not the signature | §1 bullet, FAQ 1 |
| UP vs UV accurately | §3 H3, FAQ 2 |
| Registration vs authentication differ | §3 intro and per-check tests |
| Challenge/session/origin/RP ID/ownership/signature are distinct checks | §3 separate H3s, plus "A test that proves one does not prove another" |
| Valid assertion ≠ authorised transaction | §1, §4, FAQ 3 |
| Challenge commits to account, chain ID, nonce, call data | §4 |
| Not every wallet is ERC-4337 | §2, §4, §6 opening |
| P-256 vs secp256k1; networks differ | §1, §5, FAQ 4 |
| Synced vs device-bound | §7 |
| Zero counter normal; not proof of cloning | §3, mistakes, FAQ 5 |
| Biometrics do not remove phishing, device compromise, malware or recovery risk | §1 closing paragraph, §7 fallback |
| Never bypass verification to make tests pass | §5 closing paragraph, mistakes list |
