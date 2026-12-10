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
