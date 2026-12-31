# Fact check (30 December 2026)

| Claim | Source | Status |
|---|---|---|
| Content of a maintenance entry | 14 CFR 43.9 | Read |
| Life status updated at each removal, if a record system is used | 14 CFR 43.10 | Read |
| Current status of life-limited parts; transferred with the aircraft | 14 CFR 91.417 | Read |
| Airline recording rule | 14 CFR 121.380 | Read |
| Repair stations keep records two years | 14 CFR 145.219 | Read |
| In-service history record for each life-limited part (UK) | Regulation 1321/2014, Annex I, legislation.gov.uk | Read |
| Back-to-birth records not required to determine life status | FAA Chief Counsel letter, July 2009 | Read |
| Same position in 2026; European rules do not use the term; correction practice; no global electronic solution | IATA guidance, Edition 2, September 2026 | Read |
| Only the actual record since new for life-limited parts | FAA AC 43-9D, 22 September 2025, 8.7.1.2 | Read |
| 8130-3 limits, reissue rules, original not overwritten | FAA AC 43-9D, 23.1 to 23.3 | Read |
| Required record contents and retention | 14 CFR 91.417(a) and (b) | Read |
| Electronic signature guidance is not mandatory | FAA page for AC 120-78B | Read. The full circular could not be downloaded |
| 60,234 parts with false certificates; reuse of one certificate; how it was found | Sentencing remarks, February 2026 | Read |
| Four years and eight months | Serious Fraud Office announcement | Read |
| Digital certificates and issuer database queries; view of blockchain | Aviation Supply Chain Integrity Coalition, 2024 | Read |
| Electronic certificate and transfer record standards | ATA e-Business Program | Read |
| Hundreds of thousands of 787 parts | Aviation Week; AFI KLM E&M release, July 2024 | Read. A company statement |
| MRO Blockchain Alliance seeking first adopters | Aviation Week, 4 March 2022 | Read. No newer status found |
| VIRTUA project | Ledger Insights; also named in the coalition report | Read. EASA's own project pages blocked automated reading |
| BladeChain prototype, up to 100 blades | arXiv 2603.08288 abstract | Read |

## Left out
- Oxmaint's figures (such as yearly unapproved parts, grounding costs and audit savings): no source given.
- The name of the convicted director: not needed.
- Loss totals for the AOG case: they cover only some of the affected companies.
- Honeywell GoDirect Trade: current status unclear.

## Our tests: 27 of 27 passed
22 contract tests (Solidity 0.8.28, OpenZeppelin 5.0.2, ganache) and 5 tool tests (Node.js).

| Article statement | Test |
|---|---|
| 6,210 + 4,985 = 11,195 | 01, 23 |
| Paperwork 1,000 short opens a query and blocks installation | 02, 24 |
| Blocked until released by an approved shop | 03, 20 |
| One place at a time | 04 |
| Certificate for 3 cannot cover 4; unknown certificate refused | 05, 06 |
| Organization and person must both be valid at signing; earlier certificates stay valid | 07, 08, 09 |
| Withdrawn certificate flagged, even after a later repair | 10, 21 |
| Overrun recorded, not refused | 11 |
| Readings cannot go backward or jump | 12 |
| Two-company correction; old value kept; stale correction refused | 13, 14 |
| Engine reading typed as 2,100 instead of 1,210 | 15 |
| False release and under-reported cycles accepted | 16, 17 |
| Only involved companies can open queries; reviewer can close | 22 |
| Overlap, missing release, 477 days of silence | 25 |
| Changed signatory and quantity named | 26 |
| Two scans give different fingerprints | 27 |

## Known limits of the example code
Engines and aircraft are one level deep, so engine modules are not modeled. Only cycles are counted, not hours or calendar limits. The person who confirms a correction is not checked for independence beyond belonging to another member company. Not audited.
