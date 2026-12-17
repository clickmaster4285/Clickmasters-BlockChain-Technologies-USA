# 05 — Cannibalization Audit

**Prepared:** 5 December 2026

## 1. Related pages and handling

| Page | Relationship | Handling on the post |
|---|---|---|
| `/comparison/blockchain-vs-traditional-database` (+ `-comprehensive`) | Owns "blockchain vs database", "when to use blockchain vs a database" | Linked from "When Traditional Software Is the Better Choice" and the data section; the post does not repeat its decision framework or benchmarks |
| `/comparison/upgradeable-vs-immutable-smart-contracts`, `/services/smart-contract-upgrade-patterns` | Own upgrade-pattern depth | Linked from the immutability section; the post summarises patterns in one paragraph |
| `/comparison/solidity-vs-rust-smart-contracts` | Owns language choice | Linked from languages section |
| `/blogs/what-is-blockchain-development` | Owns "what is blockchain development" | Linked in intro and Related |
| `/blogs/blockchain-development-cost-factors`, `/cost/blockchain-development-cost` | Own cost | Linked from the timelines and cost section |
| `/process/smart-contract-audit-process`, `/services/blockchain-qa-testing-strategy`, `/process/crypto-wallet-key-management`, `/process/blockchain-architecture-design`, `/process` | Own process depth | Linked where each topic is mentioned |
| Six service pages | Commercial targets | Anchors exact once (file 09) |

## 2. Overlap decision

The post owns the **development-process** comparison. The database comparison owns the **data-store** comparison. The post mentions performance and data only as constraints on how software is designed, and sends readers to the comparison for the decision itself.

## 3. Keyword ownership

| Keyword | Owner |
|---|---|
| **blockchain vs traditional software development; difference between blockchain and traditional software development; smart contract development vs traditional software; web2 vs web3 development; blockchain development lifecycle; can a smart contract be changed after deployment** | **This post** |
| blockchain vs (traditional) database | `/comparison/blockchain-vs-traditional-database` |
| upgradeable vs immutable smart contracts | `/comparison/upgradeable-vs-immutable-smart-contracts` |
| solidity vs rust | `/comparison/solidity-vs-rust-smart-contracts` |
| what is blockchain development | `/blogs/what-is-blockchain-development` |

## 4. Site figures used on the post

| Figure | Source page | Status |
|---|---|---|
| Simple audited contracts 4–8 weeks; complex protocol systems 10–20 weeks | `/cost/smart-contract-development-cost` table note | Identical |
| Focused dApp 10–16 weeks | `/cost/web3-development-cost` | Identical |
| Enterprise pilot 12–18 weeks | `/cost/enterprise-blockchain-cost` | Identical |
| Audit: single simple contract $5,000–$12,000; large protocol $80,000–$150,000+ | `/cost/smart-contract-development-cost` | Identical |
| Re-audit per upgrade $5,000–$20,000 | same | Identical |
| Maintenance 15–25% of build per year | `/cost/blockchain-development-cost` | Identical |

## 5. Conflicts found (not resolved)

1. **Duplicate slug** `blockchain-vs-traditional-database` defined twice in `data/comparisons.js` (lines ~1804 and ~3165). Only one can render; the other is dead data.
2. Carried from earlier packages: integration share, multi-chain uplift, mobile add-on, support retainer conflicts (see the cost-factors package, file 05 §5).
