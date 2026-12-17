# 01 — Page audit, overlap audit and URL decision

Date: 16 December 2026. Supporting article for `/services/biometric-wallet-authentication`.

## Target service page (read only, not changed)

Source: `content/biometric-wallet-authentication-seo/11-page-content.md` (about 4,100 words).

- Title: "Biometric Wallet Authentication and Passkeys | Clickmasters"
- H1: "Biometric Wallet Authentication: Passkeys, Face ID and P-256 Smart Account Signers"
- Intent: commercial (build / buy). It explains what a biometric does in a wallet, passkeys as smart-account signers, P-256 support by chain, synced vs device-bound passkeys, recovery, phishing resistance, embedded wallets, privacy law, architecture, engagement, cost and FAQs.
- It does not contain a testing procedure, negative test cases, a test matrix or a pre-launch checklist.

## Repository overlap audit

| Existing page | Intent | Overlap with this article | Handling |
|---|---|---|---|
| /services/biometric-wallet-authentication | Commercial: build passkey wallet authentication | Same technology; explains design, not testing | Article links to it twice (CTA); does not target "biometric wallet authentication" |
| /blogs/crypto-wallet-security-testing-checklist | Informational: wallet security testing in general (keys, derivation, signing, RPC, mobile, backend) | Shares "security testing" framing. Passkeys mentioned only twice; no WebAuthn ceremony, P-256 verifier or passkey transaction-binding tests | Article does not target "crypto wallet security testing"; links to it for wallet-wide tests |
| /services/social-recovery-wallet | Commercial: guardian and recovery design | Passkeys as one signer type | Article keeps recovery to a short lifecycle subsection and links out |
| /services/blockchain-qa-testing-strategy | Commercial: QA planning service | General test strategy, wallet E2E | Linked as a service, no topical overlap with WebAuthn specifics |
| /services/hardware-wallet-integration | Commercial | Device-bound keys as a second signer | One contextual link in the lifecycle section |
| /process/smart-contract-audit-process | Process | Contract review | Linked from the ERC-4337 section; article says tests do not replace an audit |
| data/services.ts legacy biometric entry | Superseded by the content page | n/a | None |

No /blogs, /howto or other route covers WebAuthn or passkey wallet testing. `grep` across `data/`, `content/` and `scripts/content-pages/pages.mjs` found passkey mentions only in passing.

## Content-gap assessment (completed before writing)

1. **Existing pages and intent.** The service page is commercial and design-focused. The wallet testing checklist is informational but covers wallets generally. Social recovery and hardware wallet pages are commercial.
2. **Topics already covered.** What a biometric does, P-256 support by chain, synced vs device-bound, recovery design, generic wallet signing and transaction-preview tests.
3. **Missing informational intent.** "How do I test a passkey wallet?" A procedure that joins WebAuthn relying-party checks to transaction authorization, P-256 verifier negative tests, ERC-4337 validation tests and passkey lifecycle tests. Nobody on the site, and none of the six competitor pages reviewed, provides this as one test plan.
4. **Why the article is distinct.** It is a testing procedure, not a design explainer. Its centre is the transaction-authorization section (tamper and cross-purpose tests) and the "who checks what" verifier map, neither of which appears on the service page.
5. **Cannibalization risks and avoidance.** Risk 1: "biometric wallet authentication" — not used as primary or in title/H1; the service page keeps it. Risk 2: "crypto wallet security testing" — owned by the existing checklist blog; this article uses "passkey-based crypto wallets" and WebAuthn terms and links to the existing checklist. Risk 3: recovery — kept to a short subsection linking to the social recovery page.

## URL decision

The brief proposed `/howto/how-to-test-passkey-based-crypto-wallets` and said it was a proposal, not an instruction. On this site `/howto/*` is a legacy route; all new supporting articles are published at `/blogs/<slug>` through the content-page system, and five existing blog slugs already start with `how-to-`. Final URL: **/blogs/how-to-test-passkey-based-crypto-wallets**. The slug was confirmed unused in `data/blogs.ts`, `data/howtos.js`, `pages.mjs` and `paths.json`. No URL architecture was changed.
