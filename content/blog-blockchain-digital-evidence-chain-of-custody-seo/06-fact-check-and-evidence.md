# Fact check and evidence (30 December 2026)

## Our tests
Node.js 24.21, Solidity 0.8.28, OpenZeppelin 5.0.2, Ganache local network. 19 of 19 pass. Code is in `code/`.

| Statement | Test |
|---|---|
| Two times kept; duplicate number, future date and outsider refused | 01 |
| Custody moves only on a matching receipt; wrong recipient refused | 02 |
| Mismatch recorded, custody stays, item frozen until review | 03 |
| Unanswered offer stays with sender; withdrawal needs a reason | 04 |
| No transfer to a stranger or yourself | 05 |
| Only the custodian logs work | 06 |
| Derived copy needs custody and method; original unchanged | 07 |
| Suspended person cannot act; earlier entries stay | 08 |
| Forged entry from a stolen key accepted, then marked by date | 09 |
| Legal hold blocks disposal after request; second person needed | 10, 11 |
| Staged photo from an approved collector accepted | 12 |
| One changed bit in 1 MB changes the hash | 13 |
| Line endings and compression settings change the hash | 14 |
| Birth date found on guess 22,753 in 158 ms; salted version not found | 15 |
| Plain hashes link two cases | 16 |
| 10,000 files, 14-value proof; omitted file leaves no trace | 17, 18 |
| Late registration and missing receipt reported | 19 |

## External facts
| Fact | Source | Read? |
|---|---|---|
| "overhead ... will be too large to justify its use" for most evidence units | NIST IR 8387, section 9(c), September 2022 | Yes |
| Hash close to collection; second copy as first answer to corruption; hash chains and case software | NIST IR 8387 | Yes |
| Chain of custody definition | NIST glossary | Yes |
| SHA-1 policy | NIST hash policy | Yes |
| Certification and hash values | FRE 902(14) and committee note | Yes |
| Trusted timestamps | RFC 3161 | Summary page |
| Private-network and Fabric prototypes | arXiv 1807.10359; MDPI 2813-5288/4/2/6 | Yes |
| China's internet court rules, September 2018 | China Justice Observer | Yes |
| CASE standard | caseontology.org | Home page |

ISO/IEC 27037 could not be opened (403), so the article does not cite it.
