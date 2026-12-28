# 06 — Fact Check and Evidence

Checked 28 December 2026.

| Claim | Source | Status |
|---|---|---|
| Colorado voids sale terms that limit resale, incl. season packages; no refusal of entry solely for unapproved reseller | C.R.S. 6-1-718(3)(a), (4), colorado.public.law | Read in full. Copy is from the 2024 C.R.S. |
| New York season ticket resale and transferable paperless option at the same price | ACA 25.30(1)(a)–(c), FindLaw | Read in full |
| New York rule extended to 30 June 2027 | A11558 listed as signed (govbuddy search result); nysenate.gov 25.08 and 25.13 results show 1 July 2027 | From search results; nysenate.gov blocks direct fetch |
| Vermont 110% cap, venue limits, 1 July 2026 | Act 109 as enacted | Read in full. "Independent venue" plus one of three conditions |
| Cardinals 60% limit | mlb.com account policy | Read |
| UEFA EURO 2020: close to 1 million tickets, 560,000 transferred | SECUTIX | Vendor-reported; labelled so |
| SI Tickets at Sports Illustrated Stadium from 2026 | eGamers | Secondary source; "reportedly" |
| Disputes usually within 120 days, from event date for future events | Stripe docs | Read |
| ERC-5192 non-transferable token interface | ethereum/ERCs | Read |
| Gas: issue 192,175; 50 admissions 479,085 | Local Hardhat, solc 0.8.28, optimizer 200 runs | Measured |
| 380,000 tokens, ~73bn gas, >1,200 blocks; 57,000 at 15% | Arithmetic on hypothetical inputs | Labelled hypothetical |

**Code:** `code/` holds the full contract, the entry-code module and the tests. 15 of 15 pass; each of 10 deliberate mutations makes at least one test fail. Not audited, and no static analyser was run.

**Left out:** any claim that blockchain ends fraud; FIFA volume figures (sources conflict); search metrics; client claims.

## Review, 28 December 2026 (second pass)

- Added what to do when `settleResale` is refused after the card payment was captured: refund the buyer.
- Reading time corrected to 17 minutes.
