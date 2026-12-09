# 06 — Fact-Check and Evidence

All checks 9 December 2026. "Read" = text read on the source page; "Search" = confirmed from search result text and the source named; "Compiled" = verified by compiling. eCFR refuses automated fetches (redirects to an "unblock" page), so regulation text was read on the CFPB's official regulation pages and Cornell LII.

## Claims used on the page

| Claim | Source | Status |
|---|---|---|
| SEC cease-and-desist order against Prosper, Release 33-8984, 24 Nov 2008: loan notes were securities; unregistered sales Jan 2006 – 14 Oct 2008; Prosper consented without admitting or denying | https://www.sec.gov/news/digest/2008/dig112408.htm ; order PDF (archived sec.gov/litigation/admin/2008/33-8984.pdf) | Search (SEC digest and order). Prosper's own S-1/A gives 20 Nov as approval; page uses November 2008 only |
| Prosper's notes were later registered (effective 10 July 2009) | Connecticut Banking Commissioner consent order; Prosper S-1/A 2009 | Search. Page says "later registered", no date |
| Prosper prospectus dated 2 December 2026: Borrower Payment Dependent Notes; each series depends on payments on one borrower loan; loans originated by WebBank, a Utah-chartered industrial bank, and sold to Prosper Funding (PFL); servicing fee 1% a year; "no trading platform exists"; some states impose suitability standards | https://www.sec.gov/Archives/edgar/data/0001416265/000141626526000043/prospectus-december2026.htm | **Read** (first 100k characters of the prospectus) |
| LendingClub registered member payment dependent notes in 2008 | LendingClub S-1 filings 2008 (sec.gov EDGAR CIK 1409970) | Search |
| LendingClub retired its notes platform on 31 Dec 2020 (new purchases ended 27 Dec; no new accounts from 8 Oct 2020); "not economically practical" under a banking framework; existing notes serviced to maturity | https://www.finextra.com/pressarticle/84439/lendingclub-sunsets-notes-platform ; LendingClub help page; Banking Dive | Search (company statements) |
| NASAA Statement of Policy Regarding Peer-to-Peer Lending adopted 18 Sep 2022; platform deemed the issuer; public offerings generally secured by a trust indenture | https://www.nasaa.org/wp-content/uploads/2022/09/NASAA-Peer-to-Peer-Lending-Statement-of-Policy-9-18-2022.pdf | Search (policy text) |
| SEC staff Statement on Tokenized Securities, 28 Jan 2026 (Corp Fin, IM, Trading and Markets): tokenized securities remain securities; no new exemption; staff view, not Commission action | Cooley (linked), Morrison Foerster, Sidley, Deloitte DART | Search (law-firm summaries; sec.gov URL not found in results, so a summary is linked) |
| California Financing Law: licence required to engage in business as a finance lender or broker | https://dfpi.ca.gov/california-financing-law/about-california-financing-law/ ; DFPI CFL FAQ | Search (regulator). Used only as an example; no other state named |
| Madden v. Midland Funding (2d Cir. 2015) | ABA Business Lawyer (linked), Morgan Lewis | Search |
| OCC and FDIC "valid when made" rules, June 2020; 12 CFR 7.4001(e) text | https://www.law.cornell.edu/cfr/text/12/7.4001 ; 85 FR 33530 | Search (codified text) |
| OCC true lender rule (85 FR 68742) disapproved by Public Law 117-24, 30 June 2021 | https://www.congress.gov/117/plaws/publ24/PLAW-117publ24.htm | Search (public law text) |
| Tenth Circuit, NAIB v. Weiser, 10 Nov 2025 (2–1): Colorado's DIDMCA opt-out reaches loans by out-of-state state-chartered banks to Colorado borrowers; rehearing petition Dec 2025; OCC amicus 4 Jun 2026 | Mayer Brown (linked), Orrick, ABA Banking Journal, OCC amicus PDF | Search. Final status not confirmed, so the page says "still in litigation in 2026" |
| Interagency Guidance on Third-Party Relationships, 88 FR 37920, 9 Jun 2023 | https://www.federalregister.gov/documents/2023/06/09/2023-12340/... | Search (Federal Register) |
| Proposed replacement third-party risk guidance (OCC, Fed, FDIC, NCUA), announced 11 Sep 2026, FR 15 Sep 2026, comments to 16 Nov 2026 | https://www.federalregister.gov/documents/2026/09/15/2026-18859/proposed-third-party-risk-management-guidance ; Fed press release 11 Sep 2026 | Search |
| Reg Z 1026.17(a)(1) clear and conspicuous, in writing, form the consumer may keep; 1026.17(b) before consummation | https://www.consumerfinance.gov/rules-policy/regulations/1026/17/ | **Read** (current version) |
| Reg B 1002.9(a)(1) notice within 30 days of a completed application; 1002.9(b)(2) reasons must be specific | https://www.consumerfinance.gov/rules-policy/regulations/1002/9/ | **Read** |
| CFPB Circular 2023-03 (19 Sep 2023): specific reasons required even with complex algorithms; FR 17 Apr 2024 | https://files.consumerfinance.gov/f/documents/cfpb_adverse_action_notice_circular_2023-09.pdf | Search (CFPB) |
| Reg V 1022.42(a): furnishers must establish reasonable written policies and procedures on accuracy and integrity | https://www.consumerfinance.gov/rules-policy/regulations/1022/42/ | **Read** |
| Reg E 1005.10(e)(1): no one may condition an extension of credit on repayment by preauthorized EFTs (overdraft-plan exceptions) | https://www.consumerfinance.gov/rules-policy/regulations/1005/10/ | Search (CFPB and eCFR text in results) |
| FDCPA / Reg F: debt collector = regularly collects debts owed another; excludes creditors collecting own debts in own name and debts not in default when obtained; servicer is a collector for debts in default at placement; Reg F amendments effective 30 Nov 2021 | https://fdic.gov/consumer-compliance-examination-manual/vii-3-fair-debt-collection-practices-act | **Read** |
| Military Lending Act 32 CFR 232.4(b): MAPR may not exceed 36% for covered borrowers | https://www.law.cornell.edu/cfr/text/32/232.4 ; FDIC exam manual V-13 | Search |
| LoanRecordLedger sketch compiles | solc 0.8.28 (npm `solc`), `@openzeppelin/contracts@5.4.0`, scratch folder outside repo | **Compiled: 0 errors, 0 warnings.** Not tested or audited; labelled on the page |
| Legacy `OnChainCreditReputation` does not compile | Same toolchain | **Compiled: 1 error** (`onlyLendingPlatform` undefined), 2 warnings (no SPDX, no pragma) |

## Hedged statements (kept general)

- "Many states require a licence to make, arrange or broker … loans, and cap rates or fees" — only California named, as an example.
- "Identity checks and anti-money-laundering programs apply" — which entity holds each obligation is left to counsel; no rule cited.
- Autopay "rate discount if counsel approves" — no rule cited; framed as a counsel decision.
- "Partner banks and investors usually ask for" a backup servicer — industry practice, not a cited rule.

## Legacy claims removed

| Legacy claim | Why removed |
|---|---|
| "Decentralized credit scoring" (title) and the on-chain credit score design | Fails FCRA dispute/correction, Reg B specific reasons and privacy; wallets are not identities |
| "reduce underwriting cost and improve borrower access" | Unsupported |
| `OnChainCreditReputation` contract | Did not compile; scoring bugs raise low scores on late payment and default |
| Links to `/defi-lending-protocol-development/` and root paths | Dead or wrong |

## Not used

GAO-11-613 (2011; dated), Synapse bankruptcy and FBO accounts (covered on the fintech page), CFPB personal-finance AI rules beyond Circular 2023-03, Prosper's yield figures and historical returns (investment performance; not needed), any state other than California.
