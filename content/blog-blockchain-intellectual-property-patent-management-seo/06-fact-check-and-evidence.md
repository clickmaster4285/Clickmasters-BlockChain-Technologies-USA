# Fact check (30 December 2026)

| Claim | Source | Status |
|---|---|---|
| US assignment by an instrument in writing; three-month recording rule | 35 USC 261 | Read |
| Recording is not a decision on validity | USPTO MPEP 317.03 | Read |
| Exclusive license is not an assignment; limits by region, time, field | MPEP 301 | Read |
| Inventor must contribute to conception | MPEP 2109 | Read |
| First inventor to file | MPEP 2151 | Read |
| One-year exception for some disclosures | 35 USC 102(b) | Read |
| Applications confidential; published about 18 months after earliest filing | 35 USC 122 | Read |
| Joint owners may act without consent (US) | 35 USC 262 | Read |
| Co-owner needs consent to license (UK) | Patents Act 1977 s.36(3) | Read |
| European application assignment in writing, signed by the parties | EPC Article 72 | Read. It covers applications; national law covers granted patents |
| Maintenance fee windows and grace period | USPTO | Read |
| Trade secret needs reasonable measures | 18 USC 1839(3) | Read |
| IPwe bankrupt in 2024, and why | EUIPO, IP-backed Finance, April 2026, p. 68 | Read |
| WIPO PROOF ended January 2022; tokens still verifiable | WIPO | Read |
| French 2025 ruling: ownership established by two reports of blockchain timestamps; labels also noted | Judgment of 20 March 2025, published by Legalis | Read in French |
| Reading of the ruling as no automatic rule | Dreyfus law firm, June 2026 | Read |
| EPO data available to software | EPO Open Patent Services | Read |
| Model research agreements | GOV.UK Lambert Toolkit | Read |

## Left out
- "25 million tokenized patents in use" and similar vendor claims: IPwe failed, so they mislead.
- USPTO Open Data Portal details: only third-party descriptions could be read.

## Our tests: 26 of 26 passed
20 contract tests (Solidity 0.8.28, OpenZeppelin 5.0.2, ganache) and 6 tool tests (Node.js).

| Article statement | Test |
|---|---|
| Shares total 100% | 01, 04 |
| Two signatures on one document; days unrecorded counted | 02 |
| Not sold twice on the ledger | 03 |
| False entry accepted; correction does not erase it | 05 |
| Mismatch logged, shares unchanged | 07 |
| Exclusive conflicts by field, territory and period | 08, 09 |
| Sublicense limits and ending | 10, 11, 12 |
| Expiry ends permission | 13 |
| Co-owner consent, and again after a sale | 14, 15 |
| License survives a sale | 16 |
| Co-owner confirms its share first | 17 |
| No transfer before the effective date | 18 |
| Notice period, withdrawal and agreed ending | 19 |
| Refused proposal ends at once | 20 |
| Title guessed on try 4,617 of 20,000 | N1 |
| One character changes the fingerprint | N2 |
| Register comparison results | N3, N4 |
| Royalty table and correction | N5, N6 |

Self-review on 30 December 2026 found and fixed three weaknesses: one party could end a license instantly, a co-owner could be named without agreeing, and a transfer dated in the future took effect at once.

Known limits of the design: one administrator assigns organizations, and very long license lists would raise transaction costs. A production system needs shared administration and a cap.

Limits: local test network, no independent audit, no live connection to a patent office.
