# 05 — Cannibalization audit

| Query family | Owner page | This article's role |
|---|---|---|
| biometric wallet authentication, passkey wallet development | /services/biometric-wallet-authentication | Supports it; links twice with different anchors ("biometric wallet authentication", "passkey-based crypto wallet integration") |
| crypto wallet security testing (checklist) | /blogs/crypto-wallet-security-testing-checklist | Links to it for wallet-wide tests; title and H1 use "passkey-based crypto wallets" instead |
| social recovery wallet | /services/social-recovery-wallet | Recovery kept to a short lifecycle subsection; links out |
| blockchain QA / testing strategy | /services/blockchain-qa-testing-strategy | Linked as the service for test planning |
| smart contract audit | /process/smart-contract-audit-process | Linked; article states tests do not replace an audit |

**Title and H1 overlap check:** no other page on the site uses "passkey" in its title except the service page. The service page title is "Biometric Wallet Authentication and Passkeys"; this article's title is "How to Test Passkey-Based Crypto Wallets". Different head terms, different intent.

**Content duplication check:** the P-256-by-chain facts appear on both pages. The article states only what testing needs (precompile vs fallback, gas, RIP-7212 fixes) and does not repeat the service page's chain table. The synced vs device-bound topic is framed around lifecycle tests, not design choice.

**Result:** low cannibalization risk. No changes needed to existing pages. Inbound links from the service page would help, but the brief forbids modifying the service page; listed as an owner follow-up.
