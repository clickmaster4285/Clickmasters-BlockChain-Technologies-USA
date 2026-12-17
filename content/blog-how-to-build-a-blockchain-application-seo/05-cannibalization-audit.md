# 05 — Cannibalization Audit

**Prepared:** 5 December 2026

## 1. Handling

| Page | Owns | Handling |
|---|---|---|
| `/process` | "blockchain development process", phase list, phase costs | Linked from intro and Step 10 wrap-up; the post does not reproduce its phase table or costs per phase |
| `/howto/how-to-build-web3-application`, `/howto/how-to-build-web3-app` | "how to build a web3 app/application" | One linked in Related ("how to build a web3 app"); the post avoids "web3 app" in title, H2s and meta |
| `/services/dapp-development` | dApp service | Linked from the partner section |
| `/blogs/blockchain-vs-traditional-software-development` | Lifecycle differences | Linked from Step 7 (testing) and Related |
| `/blogs/how-to-choose-the-right-blockchain` | Chain selection | Linked from Step 2 |
| `/cost/web3-development-cost`, `/blogs/blockchain-development-cost-factors` | Cost | Linked from the cost section |
| `/comparison/hardhat-vs-foundry`, `/listicles/best-blockchain-development-tools` | Tooling | Linked from the tool-stack table |

## 2. Keyword ownership

| Keyword | Owner |
|---|---|
| **how to build a blockchain application; build a blockchain app from scratch; how to create a blockchain application step by step; blockchain app development steps; blockchain application tech stack** | **This post** |
| blockchain development process | `/process` |
| how to build a web3 app / application | the two how-to pages |
| dapp development (services) | `/services/dapp-development` |
| the six service anchors | service pages |

## 3. Site figures used

| Figure | Source page | Status |
|---|---|---|
| Escrow contract: dev $12,000–$30,000, audit $8,000–$18,000, total $20,000–$48,000 | `/cost/smart-contract-development-cost` | Identical |
| Simple contracts 4–8 weeks | same | Identical |
| Focused dApp $52,000–$115,000 incl. audit, 10–16 weeks | `/cost/web3-development-cost` | Identical |
| Social login wallet +$8,000–$20,000; The Graph subgraph +$10,000–$30,000; mobile app +$60,000–$140,000 | same | Identical |
| Architecture and scoping sprint $8,000–$20,000 | `/process` | Identical (marked [CONFIRM] on /process; used in earlier blogs) |
| Discovery 2–4 weeks | `/cost/blockchain-development-cost` phase 1 | Identical |
| Maintenance 15–25% of build per year | `/cost/blockchain-development-cost` | Identical |

## 4. Conflicts found

1. **Two near-duplicate how-to pages**, `/howto/how-to-build-web3-application` and `/howto/how-to-build-web3-app`, both dated 23 June 2025, with near-identical titles ("From Idea to Production" / "From Concept to Production"). They compete with each other; consider merging one into the other with a 301.
2. **Duplicate `how-to-choose-blockchain-development-company` slug** in `data/howtos.js` (lines ~3416 and ~5596), same pattern as the duplicate comparison slug found in the previous package.
