# 03 — Keyword Research

**Method:** terms gathered from the ranking pages and question blocks in file 02, the site's own anchors and the legacy entry. Search-volume tools were unavailable (the Ubersuggest connector needs re-authorization), so priorities are estimated from SERP make-up and commercial value, not measured volume.

## 1. Primary keyword

| Keyword | Intent | Priority | Notes |
|---|---|---|---|
| blockchain testing services | Commercial | High | Held by thin generalist QA pages; two former rankers now redirect |

## 2. Secondary keywords

| Keyword | Intent | Priority | Placement |
|---|---|---|---|
| blockchain QA testing | Commercial / informational | High | Title-adjacent, H2, URL already contains "qa-testing" |
| smart contract testing services | Commercial (Google shows docs) | High | H1 qualifier, scope section |
| blockchain testing strategy / QA strategy | Informational | High | Method section, URL match |
| smart contract fuzz testing | Informational / commercial | Medium | Fuzz and invariant H2 |
| invariant testing smart contracts | Informational | Medium | Invariant H2, FAQ |
| dApp testing / dApp end-to-end testing | Informational | Medium | Frontend and wallets H2 |
| web3 QA testing company | Commercial | Medium | Comparison and CTA |
| mainnet fork testing | Informational | Medium | Fork H3 |
| smart contract mutation testing | Informational | Low–medium | Coverage section, FAQ |

## 3. Long-tail

- how to test smart contracts before mainnet
- smart contract test coverage before audit
- stateful vs stateless fuzzing
- fuzz testing vs formal verification
- Foundry invariant testing handler
- testing upgradeable contracts storage layout
- Solana program testing (LiteSVM, Mollusk, Trident)
- wallet end-to-end testing Playwright Synpress
- testing smart contracts on a mainnet fork
- testnet for Ethereum testing (Sepolia, Hoodi)
- how much does smart contract testing cost
- blockchain testing vs smart contract audit

## 4. Buyer questions

| Question | Source |
|---|---|
| What do blockchain testing services include? | Competitor FAQs |
| How is testing different from a smart contract audit? | DeviQA, Protofire |
| How much does blockchain QA cost? | Implied; nobody answers |
| How long does it take? | QAwerk, Frugal Testing |
| What test coverage do we need before an audit? | Legacy FAQ; site checklists |
| What is invariant testing and why does it matter? | Trail of Bits, Foundry |
| When is formal verification worth it? | QuillAudits, ethereum.org |
| Which wallets and devices should we test? | Protofire |
| Can you take over a codebase with no tests? | Protofire |
| Do you test Solana or other non-EVM chains? | Gap |
| What do we get at the end? | ThinkSys |
| What does testing not catch? | Protofire |

## 5. Placement map

| Element | Keywords |
|---|---|
| Title | blockchain testing services, QA |
| Meta description | blockchain QA and testing services; smart contract; fuzz and invariant; fork; wallet end-to-end; audit-ready |
| H1 | blockchain QA and testing services; smart contracts and dApps |
| Definition card | blockchain QA testing; smart contract testing |
| H2s | testing strategy; invariant and fuzz testing; fork and testnet; dApp and wallet end-to-end; testing vs audit; cost |
| FAQs | coverage, cost, duration, audit vs testing, formal verification, Solana, invariant, takeover |
| Image alt text | fuzz, invariant, coverage, mutation, test pyramid |

## 6. Exclusions (owned elsewhere)

| Keyword | Owner |
|---|---|
| smart contract audit, audit process, audit cost | `/process/smart-contract-audit-process` |
| audit preparation checklist | `/tools/smart-contract-security-checklist` |
| hardhat vs foundry | `/comparison/hardhat-vs-foundry` |
| blockchain monitoring setup | `/howto/how-to-set-up-blockchain-monitoring` |
| smart contract development | `/services/smart-contract-development` |
| hire smart contract auditor | `/hire/hire-smart-contract-auditor` |
| penetration testing of exchange infrastructure, node load testing for enterprise networks | Out of scope (mentioned only) |
