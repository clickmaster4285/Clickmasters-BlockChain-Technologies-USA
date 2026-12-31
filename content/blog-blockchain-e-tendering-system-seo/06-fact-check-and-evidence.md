# Fact check (30 December 2026)

| Claim | Source | Status |
|---|---|---|
| Similar security to a sealed envelope, dated receipt, late tenders unopened | UNCITRAL Model Law, Article 40 | Read |
| Standstill; contract blocked during a challenge | Model Law, Articles 22 and 65 | Read |
| Exact receipt time, no early access, detectable attempts | Directive 2014/24/EU, Annex IV (a), (b), (g) | Read on legislation.gov.uk. EUR-Lex not used |
| Encryption with "timelock", logs, submissions completed by the deadline, immediate acknowledgement | MDB assessment guide, December 2023, sections 4.4 | Read. Applies to projects financed by those banks |
| Some late bids accepted | FAR 14.304 on acquisition.gov | Read. Still the codified text |
| Proposed rewrite keeps an exception | Federal Register, 18 September 2026, proposed 14.301(f) | Read. Proposed only; no final rule found by 30 December 2026. Re-check in 2027 |
| Peru: purchase orders recorded since 15 April 2019; 176,608 orders; QR check | Perú Compras news page on gob.pe | Read. Purchase orders, not bids. Current status not confirmed |
| India: challenge launched 23 February 2026; e-procurement listed | Press Information Bureau release 2232339 | Read. A call for pilots, not a live system |
| Colombia trial: public Ethereum, school meals, fee could reveal vendors, permissioned or hybrid suggested, fewer nodes weaker | WEF report and article, June 2020 | Read |
| Threshold cryptography project | NIST CSRC | Read |
| Private data leaves a hash visible on the channel | Hyperledger Fabric documentation | Read |
| Timestamp protocol; open contracting format | RFC 3161; OCDS | Read |

## Not used
- "10 to 30% of contract value lost to corruption": quoted widely, primary source not checked.
- Savings and "fewer contested awards" percentages on vendor pages: no source.
- South Korea: no evidence found of a blockchain bidding system, so it is not mentioned.
- OECD reports: oecd.org returned 403, so nothing is attributed to the OECD.

## Tests: 22 passed
Tender contract T1 to T12, sealing tool S1 to S10. Split key from S1 and S2; guessed price from S6; late bid from T4; copied bid from T5 and S4; missing bid from T6; eligibility from T8; complaints from T10 and T11; scoring table from S7; collusion from S8; wrong answer named from S9; wrong setup share named from S10.

## Simplifications in the example
- The full opening key is never built: five holders create it jointly and opening combines partial answers. All five ran on one computer in the test; real holders need separate devices and private channels.
- The setup has no first round of hidden commitments, so the last holder to publish could influence the public key. A reviewed implementation handles this. The code is not audited.
- The contract and the encryption tool are separate; key holders are not modeled on the ledger.
- Supplier addresses and submission times are visible to all members before the deadline. The article warns about this.
- A bid made before an amendment stays on record with its old version number; staff must decide what to do with it.
- No bid security, lots, framework agreements, currencies or abnormally low price check.
