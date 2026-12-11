# 02 — Competitor Research

Searched 10 December 2026 (WebSearch, US results). Three queries:

1. "social recovery wallet development"
2. "social recovery wallet guardians how it works"
3. "smart account recovery module ERC-7579 guardians Safe recovery 2026"

## What ranks

| Type | Examples (no relationship) | Strengths | Weaknesses |
|---|---|---|---|
| Wallet-infrastructure docs | Crossmint social recovery guide (v0 docs flagged as previous version), Candide recovery docs, ZK Email recovery docs, Safe Help Center (Safe{RecoveryHub}) | Accurate for their own product; dated | Product-specific; little on what recovery does not protect against |
| Wallet glossaries and learn hubs | Trust Wallet glossary (many locales), Privy "How wallet recovery works", Eco support, KuCoin, DexTools tutorial, Spark glossary | Clear definitions, 2-of-3 defaults | Generic; several give unsourced delay numbers ("48-hour timelock") and few dates |
| Standards and research | ERC-7093 (Draft), ERC-7579, ethresear.ch threads, Ethereum Foundation IPTF pattern page, Vitalik Buterin's 2021 post | Primary, precise | Not buyer-oriented |
| Vendor/project blogs | Safe blog on Candide's module (Aug 2024), Safe{RecoveryHub} launch, Portkey (aelf), Web3 Foundation RFP | Implementation detail | Dated, promotional |
| Agency service pages | Few strong matches for "social recovery wallet development" | Commercial intent | Thin; usually a bullet inside a wallet development page |
| News | Blockworks (Safe social recovery), CryptoSlate | Dated events | Not guidance |

Typical competitor page, scored with the rubric in file 10: **≈ 40 / 100** (good definition, weak on threat model, architecture choice, EIP-7702 and dates).

## Gaps this page fills

1. **What social recovery does not protect against** (stolen key, phishing, unreachable guardians), stated plainly; most pages imply it covers theft.
2. **Dated, sourced delay defaults** (Safe{Wallet} 28 days; Candide 3/7/14 days) instead of an unsourced "48 hours".
3. **Four architectures compared** (custom ERC-4337, Safe module, ERC-7579 module, EIP-7702) with their watch-outs.
4. **The EIP-7702 limit** (original key keeps full control; EIP-7851 still Draft), quoted from ethereum.org.
5. **A compiled guardian recovery account** on OpenZeppelin 5.4 with per-key approval counting and epochs, plus a list of what changes before production.
6. **Multi-chain recovery** and **guardian-change delays**, rarely mentioned.
7. A buyer path: roles, process, published cost starting points.


---

## 11 December 2026: ranking pages read in full

Searched "social recovery wallet" and "social recovery wallet development" (US results). The SERP is vendor learn pages, glossaries and docs; no agency service page ranks for the development query. We read five pages in full. Argent's page redirects to ready.co, EasyCrypto's to swyftx.com, and Cyfrin Updraft returned HTTP 429.

| Page | Type, date | Covers | FAQ | Errors or weaknesses |
|---|---|---|---|---|
| Privy, "How wallet recovery works" | Embedded-wallet vendor, 10 Dec 2026 | Social recovery, MFA, devices, hardware keys, passkeys, risk section (collusion, social engineering) | None | Unsourced figures for lost BTC and the Howells drive; vendor claims about its key-split model |
| Trust Wallet glossary, "Social Recovery" | Wallet vendor glossary | Four-step flow, 3-of-5 example, trade-offs | None | Meta says "no single guardian can move funds" while its body admits colluding guardians can take over; promotes its own seed-phrase product |
| Yellow, "Social Recovery Wallets: …Complete 2025 Guide" | Crypto media, Sep 2025 | Architecture, adoption, threat model, Argent CVE-2020-15302, Loopring 2024 hack, gas | None | Many unsourced statistics; says Argent "requires both user and guardian signatures for transactions" (contradicted elsewhere); absolute claims ("mathematically unbreakable") |
| Crossmint docs, "Configure Wallet Recovery" | Wallet-infrastructure docs | Email, SMS and WhatsApp OTP, server signer, new-device flow, method table | None | Uses the "social-recovery" slug, but the content is OTP recovery: one email factor can authorize recovery, a risk the page doesn't mention |
| Spark glossary, "Social Recovery Wallet" | Bitcoin wallet vendor glossary | Guardian setup, pseudocode, Argent, Loopring, Bitcoin Miniscript and timelocks, comparison table, risks | None | Intro says "guardians cannot spend funds" while its risk section says colluding guardians can; rates social recovery "Strong" for theft protection; the pseudocode has no replay protection |

### Coverage compared

Topics 3+ competitors cover: guardians, collusion, availability, delay, threshold, smart-account requirement, seed-phrase comparison, guardian types, institutional guardians, social engineering, Argent, Buterin's 2021 post. Our page covered all of them except **social engineering of guardians** (0 mentions) and a **side-by-side comparison with other backup methods**. Bitcoin had one passing mention.

### Added on 11 December

1. Guardian-selection bullet "Never let one service meet the threshold", citing the June 2024 Loopring Official Guardian compromise (estimated $5M, 58 wallets; Halborn analysis and Loopring postmortem), plus a matching "Mistakes We Correct" item.
2. Guardian-selection bullet "Guardians verify the person, not the message", on social engineering and out-of-band confirmation.
3. H2 "Social Recovery Compared With Other Backup Methods": seed phrase, cloud backup, self-held multisig, MPC, Shamir, social recovery. No competitor explains that only social recovery never reassembles the secret.
4. FAQ "Can Bitcoin wallets have social recovery?" (Miniscript timelocked recovery paths; Liana as an open-source example).

### Where our page leads

It is the only page in the set that gives a dated, sourced delay table (Safe 28 days, Candide 3/7/14), working Solidity, EIP-7702 limits, multi-chain recovery, guardian gas sponsorship and an FAQ section. Two competitors state "guardians cannot steal funds" and then contradict it; our page explains why that is wrong.
