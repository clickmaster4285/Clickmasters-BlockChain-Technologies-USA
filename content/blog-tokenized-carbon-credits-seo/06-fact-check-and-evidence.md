# 06 — Fact Check and Evidence

Checked 28 December 2026.

| Claim                                                                                                                                                                             | Evidence                                                                                                                                                                                                 |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Verra: consent for related instruments; retirement instruction irrevocable and "will not be reversed"; Verra may reverse mistaken transactions; excess credits can be inactivated | Registry Terms of Use, July 2026, clauses 1.9, 6.6, 7 and 8, read                                                                                                                                        |
| Verra prohibits tokens based on retired credits                                                                                                                                   | Statement of 25 May 2022, read                                                                                                                                                                           |
| New Verra registry, July 2026; transaction APIs in later phases                                                                                                                   | Verra launch post, read                                                                                                                                                                                  |
| Gold Standard: consent; no registry API yet, planned                                                                                                                              | 2022 announcement and help page, read. The help page is undated. The new registry was planned for Q4 2026 (post of 14 May 2026); the post of 8 December 2026 says "now expected to launch in 2027", read |
| Puro credits locked in an omnibus account; form and email steps                                                                                                                   | Toucan docs, read                                                                                                                                                                                        |
| EcoRegistry one-to-one retirement; whole tonnes as of August 2026                                                                                                                 | Carbonmark post, read                                                                                                                                                                                    |
| ICVCM: registry tracking; independent third-party validation and verification                                                                                                     | Core Carbon Principles page, read                                                                                                                                                                        |
| Kinexys work with EcoRegistry, ICR and S&P Global                                                                                                                                 | J.P. Morgan page, read                                                                                                                                                                                   |
| CAD Trust data model 2.0, January 2026; ISO carbon data model in development                                                                                                      | CAD Trust posts, read                                                                                                                                                                                    |

**ISO 14064-2:2019 and 14064-3:2019:** scope, 2019 editions, confirmed in 2024, and ISO/WD 14064-2 in development, all read on ISO's committee pages.

**VCMI:** its site refuses our tools (403). A search result for its library lists version 3.2 (September 2026) as current; the document itself was not read. The article therefore names the code and says to check the current version, and states no requirements.

**Simulation (`retry.mjs`):** 10,000 retirements, five seeds, 2% of requests lost, 2% of replies lost, 0 to 10 minutes before a record is searchable, retries 30 seconds apart, at most six tries. Assumptions, not registry measurements. Every request was eventually retired at least once.

| Strategy                    | Retired twice per 10,000, by seed |
| --------------------------- | --------------------------------- |
| Send again                  | 201, 205, 183, 212, 207           |
| Search, send again          | 194, 201, 171, 199, 195           |
| Wait 5 min, search, send    | 87, 90, 82, 97, 99                |
| Wait 15 min, search, send   | 0 in all                          |
| Registry honours request ID | 0 in all                          |

**Tests:** 14 of 14 pass (Solidity 0.8.28, OpenZeppelin 5.6.1). The random test made 220 attempts: 105 accepted, 115 refused. 24 of 24 single-change faults caught.

**Slither:** two notes. `returnTokens` compares `block.timestamp`, which is acceptable for a two-day wait. `_ranges` "never initialized" is a false alarm: it is written through a storage pointer, and the overlap tests depend on it.

**Not audited.** Known limits are listed in the article.
