# 04 — Audience and Search Intent

## 1. Audience segments

| Segment | Who | What they need from the page | What makes them leave |
|---|---|---|---|
| Protocol and startup CTOs | Contracts written or in progress; audit booked or planned | A test plan that makes the audit cheaper and catches what audits miss; a fixed-scope sprint with a price | Generic "functional, performance, security" lists; no fuzzing or invariants |
| Product teams shipping dApps | Releases go to users with real wallets | Wallet and frontend end-to-end tests, fork and testnet rehearsals, release reports | Contract-only content; no wallet matrix |
| Teams that inherited a codebase | Developer left; few or no tests | A takeover plan: baseline, triage, test debt paid down in order | "Start from scratch" advice |
| Enterprise and regulated teams | Tokenization, payments, permissioned networks | Evidence for risk and compliance reviews, repeatable CI gates, documentation | Crypto-native jargon only |
| Auditors, investors and risk reviewers | Judging a team's readiness | Invariant list, mutation score, fuzz statistics, known-issues list | Coverage percentage as the only measure |

## 2. Search intent

- **Primary intent: commercial investigation.** Searchers for "blockchain testing services" compare vendors; current results are thin agency pages.
- **Strong informational component.** "blockchain testing strategy", "smart contract fuzz testing", "invariant testing" and "dApp testing" are answered by docs and papers. The page must explain the method well enough to stand next to ethereum.org and Foundry docs, then sell the engagement.
- **Excluded intents:** the audit itself, framework comparisons, monitoring setup, checklists (file 03 §6).
- **Format that matches:** service hub with a definition card, a layered test model, decision tables (which technique for which risk), incident evidence, deliverables, a staged method, a price table and standalone FAQs. Competitors run 1,000–3,000 words; this page targets about 3,000 body words plus FAQs.

## 3. Buyer questions and where they are answered

| Question | Answered in |
|---|---|
| What do blockchain testing services include? | Definition card; scope H2; FAQ 1 |
| Testing vs audit? | Testing vs audit H2 and table; FAQ |
| What does it cost? | Cost table; FAQ |
| How long? | Method table; cost table; FAQ |
| What coverage do we need? | Coverage and mutation H2; FAQ |
| What is invariant testing? | Invariant H2; FAQ |
| When is formal verification worth it? | Technique table; FAQ |
| Which wallets and devices? | Frontend and wallets H2 |
| Can you take over untested code? | Not the right fit / engagements; FAQ |
| Solana and non-EVM? | Chains and tools section; FAQ |
| What do we get? | "What You Receive" |
| What does testing not catch? | Limits section; incidents |

## 4. Content requirements derived

1. Separate developer testing (this page) from an independent audit (audit page), and show how one feeds the other.
2. Lead with evidence: code-bug losses that invariant and fuzz testing are designed to catch, and losses that testing cannot catch (keys, interfaces).
3. Replace "95% line coverage" with mutation and invariant evidence.
4. A layered model whose names do not clash with chain layers.
5. Current tooling (Foundry 1.x, Hardhat 3, Echidna, Medusa, Halmos, Certora, Slither, Aderyn, Synpress, LiteSVM/Mollusk/Trident) and current testnets.
6. Named deliverables for the auditor and for release governance.
7. Published price ranges consistent with the site's audit figures.
8. Twelve FAQs that answer on their own.
