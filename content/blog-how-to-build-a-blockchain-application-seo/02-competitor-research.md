# 02 — Competitor Research

**Prepared:** 5 December 2026. Queries: "how to build a blockchain application", "… app from scratch", "how to create a blockchain application step by step", "build a dapp from scratch 2026", "blockchain app development steps". web3aiblog.com returned 404; Webisoft's "from scratch" URL now serves a services listing.

## 1. SERP make-up

Agency and vendor guides dominate (Purrweb, Shakuro, Synodus, Serokell, Rock'n'Block, Topflight, PixelPlex, Idealogic), with old editorial pages (Entrepreneur, Cointelegraph, HackerNoon) and docs (Oracle, Chainlink, Cardano). **"From scratch" is ambiguous:** freeCodeCamp, LogRocket and Builtin rank for building a *chain* in Go. The post states up front that it builds an *application*.

## 2. Competitors scored (/100)

Rubric: intent 15 · depth 15 · evidence 15 · freshness 10 · originality 15 · structure 10 · linking 10 · E-E-A-T 10.

| Article | Date | Words | Worked example | Current tools | AA / indexing / oracles | Figures | Score |
|---|---|---|---|---|---|---|---|
| **Idealogic** | upd. 14 Nov 2026 | ~6,300 | No | Yes (Foundry, viem, Ponder) | Yes / Yes / risk only | 2–4 months; growthepie fees; free tiers | **86** |
| **Purrweb** | upd. 4 Dec 2026 | ~4,000 | Payout flow, no code | Generic | No / generic / No | $90K–$150K; audit $10K–$100K+ | **80** |
| **Synodus** | 1 Jul 2026 | ~3,000 | No | Ops tools only | No | MVP $30K–$80K, 10–14 weeks; maintenance 15–20% | **72** |
| **Shakuro** | 26 Mar 2026 | ~3,700 | No | None | No | None | **64** |
| **Topflight** | 21 Apr 2023 | ~3,200 | Scenarios | **Truffle, Ganache** (sunset) | No | MVP $80K; 2023 gas | **56** |
| **Rock'n'Block** | upd. 28 Mar 2024 | ~2,400 | No | **Truffle, Ganache, Goerli** | No | None | **44** |

Also read: a dev.to "from zero to deployed in 2025" tutorial (only page with code; uses a deprecated Hardhat plugin and misuses `hardhat node --network`).

## 3. Gaps

1. **One example carried through every step, with short real code.** No ranking page does this.
2. **Per-step outputs, tools, roles and time in one table.**
3. **Escrow design decisions:** arbiter/dispute, timeouts, pull payments, stablecoin approvals, upgradeability, admin keys in a multisig.
4. **Onboarding without seed phrases:** ERC-4337, EIP-7702, embedded wallets (only Idealogic covers it).
5. **Oracles:** when an escrow needs one and when a human arbiter is better.
6. **Evidence-based chain choice** with dated fee data.
7. **Operations after launch:** monitoring, RPC failover, indexer lag, runbooks.
8. **"Do you need a blockchain?" decision** at Step 1.
9. **Disambiguation:** application, not a new chain.
10. **"Tools we no longer recommend" box:** three of six pages still recommend Truffle, Ganache, Goerli or web3.js.

## 4. People Also Ask (seen or inferred)

How do I build a blockchain app from scratch · How long · How much · Do I need a blockchain or a database · Which blockchain · Which language · Which tech stack in 2026 · Do contracts need an audit · Why an indexer · How to connect real-world data · Can I build without coding · What team · Fork or build custom · How to make it gasless for non-crypto users · Which testnet instead of Goerli.

## 5. Target

≥ 90, beating Idealogic (86) on originality (worked example with code), per-step table and escrow-specific design.
