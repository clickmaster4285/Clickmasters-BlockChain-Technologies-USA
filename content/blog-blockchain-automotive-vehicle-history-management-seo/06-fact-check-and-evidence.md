# Fact check and evidence (30 December 2026)

## Our tests
Node.js 24.21, Solidity 0.8.28, OpenZeppelin 5.0.2, Ganache local network. 19 of 19 pass. Code is in `code/`.

| Statement | Test |
|---|---|
| Duplicate job refused; 174,569 gas for one entry | 01 |
| Changed mileage or another shop's signature refused | 02 |
| Shop limited to its work types | 03 |
| Removed shop cannot file, even backdated; old entry stays | 04 |
| Future date refused; two dates kept | 05 |
| Correction keeps original, same shop, once; a correction can be corrected | 06 |
| Second enrollment refused; false signed invoice accepted | 07 |
| Only the holder disputes; entry stays visible | 08 |
| Holder changes only after offer, acceptance and title reference | 09, 10 |
| Check digit misses 0% digit-for-digit, 7.97% any character, 8.62% neighbor swaps (2,000 made-up VINs) | 12 |
| Cloned VIN passes | 13 |
| Majority rule sides with a rollback; hidden rollback unseen | 14, 15 |
| 861,000 typo makes three honest readings fail | 16 |
| Plain VIN hash recovered on guess 742,789 in 2.2 seconds | 17 |
| Buyer view limits | 18 |
| Changed invoice breaks its fingerprint | 19 |

## External facts
| Fact | Source | Read in full? |
|---|---|---|
| NMVTIS five indicators; no repair history | US DOJ | Yes |
| Check digit purpose | 49 CFR 565.15(c) | Yes |
| Mileage disclosure and exemptions | 49 CFR 580.5, 580.17 | Yes |
| Carrier records: 1 year and 6 months | 49 CFR 396.3(c) | Yes |
| Motor vehicle record privacy | 18 USC 2721 | Yes |
| EU passport from 1 Sept 2032 and its contents | Reg. (EU) 2026/1738 Art. 13 | Yes |
| EU odometer deal, 2 Dec 2026, not yet formally approved | Council press release | Search extract only (403) |
| Car cloning | FBI, 2007 | Search extract only (403) |
| 42 million California titles, 2024 | CoinDesk | Search extracts only (429); also used on the government page |
| Report fingerprints on a blockchain | carVertical blog | Yes |
| Vehicle identity standards | MOBI | Yes |

Re-check when the EU roadworthiness package is formally adopted.
