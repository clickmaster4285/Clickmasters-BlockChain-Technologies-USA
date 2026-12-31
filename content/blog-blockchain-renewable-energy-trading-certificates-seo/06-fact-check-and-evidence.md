# Fact check and evidence (30 December 2026)

## Our tests
Node.js 24.21, Solidity 0.8.28, OpenZeppelin 5.0.2, Ganache local network. 14 of 14 pass. Code is in `code/`.

| Statement | Test |
|---|---|
| 3.5 kWh clears at 13.5¢ | 01 |
| Table of house, school, café and flat; 8.1¢ network fee | 02 |
| 10,000 random intervals balance energy and money | 04 |
| Simple rounding loses 1 Wh of 1,000 | 05 |
| New York, 1 Nov 2026: 100 quarter-hours, 96 local labels | 06 |
| 35,040,000 readings and 35,040 fingerprints a year | 07 |
| 63,601 gas for one reading (local network) | 08 |
| Certificate only at a full MWh | 08 |
| Repeat reading refused, correction replaces | 09 |
| Wrong key, other contract, bad time refused | 10 |
| Above maximum refused, false reading below it accepted | 11 |
| Second meter refused, renamed equipment accepted | 12 |
| Correction after retirement leaves a 50 kWh shortfall | 13 |
| Only the owner transfers or retires, once | 14 |

Arithmetic: 20¢ − 13.5¢ = 6.5¢ break-even network fee. 1,000 ÷ 25 = 40 days.

## External facts
| Fact | Source |
|---|---|
| One REC = attributes of one MWh | EPA REC page |
| Serial numbers; retirement removes from circulation | EPA tracking systems report, January 2025 |
| Selling all RECs, then claiming renewable use | 16 CFR 260.15(d) |
| Raw, valid, verified and estimated data | California VEE standard |
| Customer-authorized interval data | Green Button Alliance |
| 37 households, 15-minute auction, nodes on meters | arXiv 1905.07242 |
| Hourly certificates since March 2023 | PJM Inside Lines |
| M-RETS now operates as CleanCounts | cleancounts.org (mrets.org redirects) |
| Scope 2 workshop outcomes are drafts | GHG Protocol, 30 October 2026 |
| Smart grid privacy | NISTIR 7628 Rev. 1 |

FERC pages refused our request, so federal and state law is left to the energy industry page.

Established: utility meters, VEE, RECs and tracking systems. Emerging: hourly certificates, local markets. Proposed: the reference design and contract in this post.
