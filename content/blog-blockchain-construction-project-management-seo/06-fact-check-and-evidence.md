# Fact check (30 December 2026)

| Claim | Source | Status |
|---|---|---|
| Owner progress payment due 14 days after a proper request; subcontractors within 7 days of receipt | FAR 52.232-27 (a) and (c), Cornell LII | Read |
| Oral or other orders can count as changes with written notice | FAR 52.243-4 (b), acquisition.gov | Read |
| Project bank accounts pay contractor and supply chain together, within 3-5 working days | Welsh government WPPN 010 | Read. Replaces the UK Cabinet Office page, withdrawn 1 July 2025 |
| Scottish guidance updated 2 December 2026 | gov.scot | Read |
| UK bill would phase out retentions; not yet law | Freeths article for the content; UK Parliament data service for the stage (Commons, second reading, 30 December 2026) | Read. The bill text itself refused automated access |
| Renovation pilot, one builder, one customer, escrow, milestone data feed | Digital Finance CRC page and the joint RBA/DFCRC report, August 2023 | Read on the co-publisher's site |
| Seven subcontractors, two commercial projects, UAV and UGV | arXiv 2010.15232 abstract | Read |
| 123 respondents, payments and change orders first, awareness the leading barrier, exploratory | Frontiers in Blockchain, 16 June 2026 | Read |
| G702 and G703 purpose | Procore guide | Read (vendor source) |
| Two banking days for most returns; R03 no account | Corpay guide | Read (vendor source; the Nacha rules are a paid document) |
| Virginia voided pay-if-paid clauses; Connecticut and Nevada courts ruled differently | ASCE, June 2022 | Read. State law may have changed, so no state is named in the article |
| Container states: work in progress, shared, published, archived | NBS | Read. ISO 19650 itself is paid and blocked |
| IFC is ISO 16739-1:2024 | BSI listing | Read |
| Only a hash of private data reaches all channel members | Hyperledger Fabric docs | Read |
| Electronic form alone is not a reason to refuse a record | 15 USC 7001(a) | Read |

## Left out
- "30% faster, 50% less fraud" figures on vendor pages: no primary source found.
- Hong Kong payment-freezing study: its status notices were unclear, so it was not cited.

## Our tests: 24 of 24 passed
18 contract tests (Solidity 0.8.28, OpenZeppelin 5.0.2, ganache) and 6 calculation tests (Node.js).

| Article statement | Test |
|---|---|
| $240,000 claimed, $200,000 accepted, $180,000 authorized | 01, N1 |
| Three payments total $430,000 | 02, N1 |
| One signature changes nothing; both sign the same document | 03, 04 |
| Old drawing refused; tickets reusable after closing | 05 |
| Ticket cannot be billed twice | 06 |
| Contractor and subcontractor cannot inspect | 07, 08 |
| Returned payment reopens; bank reference used once | 09 |
| Overdue after seven days | 10 |
| $9,000 credit recovered from the next claim | 11, N4 |
| False progress accepted | 12 |
| Contract holds no money | 14 |
| No new line after the schedule is accepted | 15 |
| One company cannot sign for both sides | 16 |
| Return recorded after the contractor confirmed receipt | 17 |
| 72 random steps (3 runs of 24) stay within accepted work | 18 |
| 49 of 60 lines differ, up to three cents (7.5% retainage, generated data) | N3 |
| Price found after 3,750 guesses | N5 |
| Re-exported drawing has a new hash | N6 |

Self-review on 30 December 2026 found and fixed four weaknesses: returns after receipt could not be recorded, the owner could add lines alone, two accounts from one company could sign both sides of a change, and a return needed no reason.

Limits: local test network, no independent audit, no real bank connection, amounts not private.
