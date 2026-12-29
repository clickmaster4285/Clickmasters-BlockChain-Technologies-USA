# Fact check and evidence (29 December 2026)

## Our tests
Node.js 24.21, Solidity 0.8.28, Ganache local network. 17 of 17 pass. Code is in `code/`.

| Statement | Test |
|---|---|
| Key order changes a plain hash, not a canonical one; units and types still matter | 01, 02 |
| Public reader gets 3 of 6 fields, checks them, sees no restricted value or name | 03 |
| Edited value detected; signed false value (60% against 16%) passes | 04, 05 |
| Unsalted percentage (16.4) found on guess 165 of 1,001; salted not found | 06 |
| Correction keeps version 1 verifiable | 07 |
| Repairer refused when changing composition | 08 |
| Repurposed passport links to the original | 10 |
| Backup without salts cannot be verified | 11 |
| Proof for 10,000 versions: 14 hashes, 448 bytes | 12 |
| Gas: batch 47,940; pointer 71,555 first, 37,355 update | 13, 14 |
| Hidden recall passes signature and batch checks, fails the pointer check | 14 |
| Version dated 2020 has a valid signature; anchor time exposes it | 16 |

Gas is whole-transaction gas on a local network and will vary with contract design.

## External facts (read in the published legal text)

| Fact | Source |
|---|---|
| Data carrier, open standards, customer data consent, backup copy | ESPR Article 10 |
| Availability after insolvency, linked new passport, provider data limits, credential procedures | ESPR Article 11 |
| Availability at least the expected lifetime | ESPR Article 9(2)(i) |
| Food, feed and medicines excluded | ESPR Article 1 |
| Battery scope and 18 February 2027; new linked passport; ends after recycling | Regulation 2023/1542 Article 77 |
| Reader groups | Regulation 2023/1542 Annex XIII |
| Proof of registration: version hash, Commission timestamp, qualified electronic seal | Regulation 2026/1778 Article 9 |
| Semantic, level and backup-link checks; item linked to batch and model | Regulation 2026/1778 Article 8 |
| Non-EU identity by qualified seal or attestation; three-year limit | Regulation 2026/1778 Article 4 |
| Transfer of registered passports | Regulation 2026/1778 Article 6a |
| Six harmonised standards cited | Decision 2026/1736 Annex |
| Electronic instructions for stationary battery storage, applies 13 July 2029; battery passport date unchanged | Regulation 2026/2810 Articles 5(5) and 8, published 29 December 2026 |
| "Blockchain" and "distributed ledger" do not appear | Text search of 2024/1781, 2023/1542 and 2026/1778 |
| Registry opened 20 July 2026; service provider act Q2 2027; textiles, aluminium, tyres Q3–Q4 2027; furniture 2028; 18 months | European Commission DPP page (indicative) |
| Append-only updates; ledgers optional | CIRPASS-2 D4.1, recommendation 10 |
| Pilot from $80,000, 12–24 weeks | Our retail page |

## Limits
- The Commission page plans a citation of EN 18239 and EN 18246 for November 2026. A search of the EU Publications Office database on 29 December 2026 (adopted acts to 16 December) found none. The same search found no ESPR product rule.
- The EN standards are paid documents. We cite only their titles and scope from the Decision and did not read their full text.
- Vendor blogs disagree on dates; the Commission page and legal texts were used instead.

## Not claimed
No search volumes, rankings or competitor traffic. No statement that ClickMasters has built a regulated passport. No legal conclusion, and no claim that a blockchain is required.
