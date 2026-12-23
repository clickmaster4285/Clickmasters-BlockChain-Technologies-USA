# Research report: Blockchain Loan Management System for P2P Lending

Prepared 23 December 2026. This report covers:

- whether the three target service URLs exist;
- the site audit and cannibalization check;
- keyword evidence;
- the SERP and competitor review;
- the content gap and the angle chosen;
- how the technical content was verified;
- what this research could not establish.

## 1. Target service pages

| URL from the brief | Status | Used |
|---|---|---|
| /services/blockchain-p2p-lending-platform | Exists (content page), live 200 | Yes |
| /services/private-credit-tokenization | Exists (legacy `data/services.ts` entry), live 200 | Yes |
| /services/defi-lending-platform | **Does not exist.** Live 404, and no route, data entry or redirect in the codebase | No: replaced by **/services/defi-development-company** |

`/services/defi-development-company` ("DeFi Development — AMM, Lending, Yield, and Perpetuals Protocols") is the closest existing page. It covers lending protocols, and the P2P service page's Related section already links to it. No new service page was created.

## 2. Site audit and cannibalization

| Page | Keeps | Overlap with the brief's working title |
|---|---|---|
| /services/blockchain-p2p-lending-platform | "P2P lending platform development": borrower and lender matching, loan notes, US rules (bank partnership, Prosper 2008, state licensing), a servicing table, credit decisions and adverse action, FAQs on autopay (Reg E), securities and the backup servicer | **High.** The brief's "loan origination" and "credit assessment" sections would repeat it |
| /blogs/tokenized-private-credit-platform-design | Lending models, underwriting, loan lifecycle, "Repayment Accounting" (one-loan example, pool timing, distribution), tranches and waterfalls | **High** for "automated repayments" at pool level |
| /blogs/loan-tape-data-validation | Loan tape fields and checks | Low |
| /blogs/p2p-lending-backup-servicer-migration | Servicer transfer, payment history | Medium for "servicing" |
| /services/blockchain-real-estate-crowdfunding | Real estate crowdfunding | Low |
| content/defi-lending-oracle-liquidation-seo (draft, not published) | Oracles and liquidation | None, as long as the post stays off collateralized DeFi lending |

**Decision:** the working title, "Blockchain P2P Lending Platform Architecture: Designing Loan Origination, Credit Assessment, and Automated Repayments", would compete with the P2P service page for "P2P lending platform" terms and repeat its origination and credit material. "Automated repayments" is the only part with no owner, and the existing pages stop at "payments flow back to lenders".

The post therefore takes the **loan management system** (servicing core) angle and covers the brief's sections through it:

- **A. Platform architecture:** roles, components, the on-chain and off-chain split.
- **B. Origination and credit:** one short section that defers to the service page.
- **C. Repayments:** schedules, allocation, late fees, prepayment, payoff, lender splits, ACH returns.
- **D. Event-sourced ledger and integration.**
- **E. Collateral:** secured models, and where crypto collateral belongs instead (DeFi).
- **F. Private credit and institutional lenders.**
- **G. Security and operations.**
- **H. Roadmap.**

None of the existing pages covers amortization rounding, exact pro-rata splits, ACH returns after payout, payoff math or event replay.

## 3. Keyword evidence

No volume tool was available and no Search Console export was provided. The evidence below is presence-only autocomplete data plus Google Trends relative interest. **No volumes, difficulty or CPC figures are claimed.**

### Autocomplete: Google (US), YouTube and DuckDuckGo, 23 December 2026

| Candidate | Result |
|---|---|
| decentralized lending platform development | No Google suggestions |
| blockchain lending platform development | No Google suggestions |
| defi lending platform architecture | No Google suggestions |
| smart contract loan management | No Google suggestions |
| automated loan repayment system | No Google suggestions |
| blockchain p2p lending platform | 3 suggestions (weak) |
| peer to peer lending platform development | 4 suggestions (weak) |
| **blockchain loan management system** | **6 suggestions**, including "blockchain based loan management system with smart contracts" and "... github" |
| loan management system | Strong: "design", "architecture", "database design", "github" |
| loan servicing software / loan servicing system | Present |
| loan payment allocation | 7 suggestions |
| how are loan payments applied | Present |
| loan repayment schedule, amortization schedule | Strong |
| ach return codes | Strong |
| loan payoff calculation, per diem interest | Present |
| p2p lending software | Present |

### Google Trends, US, past 5 years (relative interest, not volume)

| Set | Term | Average |
|---|---|---|
| 1 | loan management system | 17.6 |
| 1 | loan repayment schedule | 10.8 |
| 1 | loan servicing software | 1.5 |
| 1 | loan payment allocation | 0.4 |
| 1 | p2p lending software | 0.0 |
| 2 | amortization schedule | 27.8 |
| 2 | loan servicing software | 0.1 |
| 2 | ach return codes | 0.1 |
| 2 | loan servicing system | 0.0 |
| 2 | p2p lending platform | 0.0 |

Values are relative within each set, so the two sets cannot be compared with each other.

### Selected keywords

- **Primary:** blockchain loan management system. It has the most specific autocomplete demand of the blockchain-lending candidates, and no page on the site targets it.
- **Secondary (8):** loan management system architecture, loan servicing system, loan payment allocation, loan repayment schedule, amortization schedule, P2P lending software, ACH return, smart contract loan repayment.
- **Long-tail (6, used as FAQ questions):**
  - what is a blockchain loan management system;
  - how are loan payments applied;
  - how do P2P lending platforms split payments between lenders;
  - what happens if a borrower's ACH payment is returned after lenders were paid;
  - should loan interest be calculated in a smart contract;
  - how is a loan payoff amount calculated.

"P2P lending platform development" stays with the service page and is not targeted.

## 4. SERP and competitor review

Pages reviewed on 23 December 2026:

| URL | What it is | What it covers | What it misses |
|---|---|---|---|
| USPTO patents 11501365, 12307513, 11068978, 12260455 | Patents ranking for "blockchain based loan management system with smart contracts" | Claims language | Not implementation guidance |
| NTNU Open, handle 11250/2599327 (now redirects to nva.sikt.no) | Academic thesis on a blockchain letter of credit / loan system | Not fetched (redirect); listed only | — |
| guideflow.com/blog/loan-management-software (Aug 2026) | 8-vendor roundup | Vendor features | No schedules, allocation, splits or returns |
| softwareadvice.com, Oracle docs | Vendor listings and product docs | Product features | Not blockchain, not P2P |
| merehead.com/blog/how-build-p2p-lending-platform/ (updated 19 May 2026) | Agency guide | Feature list; a table naming TILA, ECOA, BSA, FCRA, EFTA | No servicing mechanics, no code |
| scnsoft.com/lending/peer-to-peer-lending-software | Agency page | Features; unsourced "$400k–$1M+" and "9–15 months" | Thin, no mechanics |
| scnsoft.com/lending/blockchain | Agency page | Benefits list with a "100%" claim | Thin |
| docs.column.com/ach/returns | Bank API docs | Return handling for ACH | Not lending-specific |
| dwolla.com/updates/understanding-ach-return-process | Payments provider guide | Return codes and timeframes | Not lending-specific |
| djangostars.com (P2P guide), dzone.com | — | Not loaded: socket hang up and 403 | Not used |

**Gap:** no ranking page explains, with tested code, (a) rounding in schedules, (b) payment allocation and late fees, (c) exact pro-rata lender splits, (d) ACH returns after a stablecoin payout, or (e) payoff quotes and event replay. The article covers all five, with reference code and figures from its tests.

## 5. How the technical content was verified

- **Servicing engine** (`code/servicing.mjs.txt`): schedule, largest-remainder split, policy-driven allocation, event replay, payoff quote, lender distribution. Integer cents throughout.
- **Payout contract** (`code/NoteDistribution.sol.txt`): Solidity 0.8.28, OpenZeppelin 5.4.0 AccessControl and SafeERC20. Post, cancel, release, reverse after release, claim, netting of lender debts.
- **Tests** (`code/p2p.test.mjs.txt`): 12 node:test tests on Hardhat 2.26.3 with viem 2.58.15. **All 12 pass** (rerun 23 December 2026).
- Every number in the article comes from those tests:
  - payment $332.10, last payment $331.90, first-month interest $99.92, total interest $1,955.40;
  - split of $328.70 across 7 notes, with naive rounding giving $328.71;
  - $100.00 partial payment allocation;
  - $15.00 late fee, including on a payment one cent short;
  - 9 days past due after an R01 return;
  - prepayment: shorten-term pays off after 28 installments, reduce-payment drops the payment to $264.10;
  - payoff $9,815.95;
  - contract cancel, reversal and netting amounts;
  - gas figures from a local Hardhat network.

## 6. Limitations

- Search volumes, difficulty and CPC need Search Console or a paid tool.
- The NTNU thesis was not read (redirect), and djangostars and dzone could not be loaded.
- eCFR, sec.gov, fatf-gafi.org and AUSTRAC block automated fetches from this environment. eCFR text was read through the eCFR API instead (see `06-fact-check-and-evidence.md`).
- Gas figures come from a local network and are given only to show how cost scales with the number of lenders.
- The code is reference code: not audited, and its fees, grace period and late fee are illustrative.
