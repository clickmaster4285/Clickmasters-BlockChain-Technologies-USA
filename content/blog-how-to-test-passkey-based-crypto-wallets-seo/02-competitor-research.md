# 02 — SERP and competitor research

Searches run 16 December 2026 (US web search tool; no rank tracker or volume tool was available — the Ubersuggest connector is not authorised in this session).

Queries:

1. how to test passkey-based crypto wallets
2. WebAuthn security testing checklist passkey authentication testing
3. passkey smart contract wallet security audit P-256 WebAuthn signature verification vulnerabilities
4. ERC-4337 smart account security testing passkey signer userOpHash challenge
5. biometric wallet security checklist passkey transaction signing security

## What the SERPs return

- Query 1 returns general passkey QA content (Corbado testing series, Authsignal API testing, MojoAuth CI testing, a Coinbase onchain test kit type file). No result covers passkey wallets specifically.
- Query 2 is led by OWASP's Passkey Security Cheat Sheet, web.dev's passkey checklist, Yubico's readiness checklist, Corbado, Stingrai and a Scott Helme pentest write-up. All are relying-party / login focused.
- Queries 3–5 return Web3 security write-ups (CertiK, Trail of Bits, an OpenZeppelin audit, Safe and Candide passkey docs, wallet vendor help pages). These are design or audit content, not test procedures.

## Pages read in full (6 attempted, 5 read)

| Page | Type | Covers | Main gap |
|---|---|---|---|
| CertiK, "Security Considerations for Passkey-Based Web3 Wallets" (16 Jun 2026, ~5,000 words) | Audit firm blog | Flow walkthrough, ceremony checks, userOpHash binding, historical vulnerabilities, synced vs device-bound | Audit questions, not test procedures; no negative test cases or matrix |
| Trail of Bits, "Six mistakes in ERC-4337 smart accounts" (11 Mar 2026, ~2,000 words) | Audit firm blog | validateUserOp access control, gas fields in signature, state during validation, ERC-1271 replay | No WebAuthn or P-256 content |
| Corbado, "Testing Passkey Implementations" (updated 23 Nov 2026) | Vendor guide | UAT, automation with virtual authenticators, pentest ideas, device matrix | Web login only; no wallet or on-chain content |
| Stingrai, "Passkey and WebAuthn Penetration Testing: A Buyer Matrix (2026)" (15 Oct 2026) | Vendor buyer guide | Allowed/denied matrix for RP checks, lifecycle, session | Not developer-facing; no wallet content |
| web.dev, "Passkey checklist" (5 Jun 2025, ~900 words) | Google developer guide | UX and implementation checklist | Almost no security verification |
| Cantina, ERC-4337 bundlers/paymasters/signatures | Audit firm blog | — | 308 redirect to a 404; not read |

## Gap this article fills

No result joins the three layers in one test plan: WebAuthn relying-party checks, transaction-intent binding, and P-256 / smart-account verifier tests. None gives tamper tests for the signed challenge, P-256 negative cases across precompile and fallback paths, or a matrix of area / scenario / expected behaviour / risk for passkey wallets. None addresses the December 2026 P-256 developments.

## Authority sources used (primary)

W3C WebAuthn Level 3 (Recommendation); OWASP WSTG-ATHN-12; OWASP Passkey Security Cheat Sheet; ERC-4337; EIP-7951; RIP-7212; OpenZeppelin Contracts v5.6.0 WebAuthn.sol and P256.sol source; NIST statement of 3 Dec 2026; Google's Chrome HTTPS post of 3 Dec 2026; Wycheproof repository.

No wording was copied from OWASP or competitors.
