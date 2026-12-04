# 06 — Fact Check and Evidence

## 1. Client figures (from the existing study; company says studies are real)

| Claim | Status |
|---|---|
| 2,200 payments a month, 47 countries, $4,500 average | Consistent |
| $45 wire fee × 26,400 = $1,188,000 | Arithmetic checks |
| 4.5 FTE reconciliation = $476,000 | From study. Note: after-state 0.5 FTE = $60,000 implies $120,000/FTE vs $105,800/FTE before. **Company to confirm** (e.g. after cost includes tooling) |
| $8.2M average in transit × 4.8% = $394,000 float cost | 8.2M × 4.8% = $393,600, rounds correctly. But 2,200 × $4,500 = $9.9M a month; 10 business days in transit ≈ $4.5M, not $8.2M. **Company to confirm** how $8.2M was measured (pre-funding or nostro balances may explain it) |
| Total $2,058,000 → $194,112; saving $1,863,888 | Table sums check. **Conflicts:** excerpt says $1,988,000 and $194,000; title says "$1.2M annual saving". Page uses the table throughout; H1 written as "$1.86M Saved a Year" |
| $0.08 gas × 26,400 = $2,112 | Arithmetic checks |
| $284,000 build; payback 1.8 months | 284,000 ÷ (1,863,888 ÷ 12) = 1.83 months; consistent |
| 18 weeks | From the excerpt ("18-week deployment") |
| 5-year NPV $8.4M at 8% | **Not used on page.** At 8%, 5 × $1,863,888 discounted ≈ $7.44M, minus $284,000 ≈ $7.16M. Company to confirm the NPV method |
| Nodes: client, 6 anchor receiving banks, 3 correspondent banks, 1 auditor read-only | From study |
| USDC on Polygon "bridged to Fabric via a trusted oracle"; 4-minute finality | Page describes the oracle as writing the confirmed transfer hash to Fabric, and the 4 minutes as end to end. **Company to confirm** this reading |
| Chainalysis screening, transaction monitoring, quarterly review; FinCEN consulted; no MSB registration | From the study FAQ. Page attributes "FinCEN was consulted" to the client and adds "its counsel concluded". **Company to confirm** |

## 2. Added process detail (company to confirm)

1. Chaincode checks "approved vendor, amount within limits, sanctions screening passed".
2. Roles in the node table (client runs the endorsing peer; receiving banks confirm receipt and credit vendors; correspondent banks cover corridors without a direct bank).
3. Development cost scope ("architecture, Fabric network, chaincode, oracle service, ERP integration and compliance tooling setup").
4. Reason the client's wires were slow (corridors through two or three intermediary banks).

## 3. Public facts

| Claim | Status | Source (HTTP status 4 Dec 2026) |
|---|---|---|
| ~90% of cross-border payments on Swift reach the beneficiary bank within an hour (Oct 2024); local processing can add hours or days | Supported by search results | Swift press release (403 to scripted requests; confirmed via search) |
| G20 target: 75% of wholesale cross-border payments credited within one hour by end-2027 | Supported (text checked) | FSB targets page (200) |
| Polygon PoS deterministic finality in a few seconds since Heimdall v2 (10 July 2025) | Supported | Polygon docs (200); Polygon blog (200) |
| Hyperledger Fabric is a permissioned ledger project | Supported | LF Decentralized Trust project page (200) |
| FinCEN 2019 CVC guidance FIN-2019-G001 (9 May 2019) | Supported | FinCEN guidance page (200); MSB definitions in 31 CFR 1010.100 (eCFR, 200) |
| GENIUS Act signed 18 July 2025 (Pub. L. 119-27); effective on the earlier of 18 months after enactment or 120 days after final regulations | Supported (text checked) | Cornell LII 12 U.S.C. 5901 note (200) |

Not used: World Bank remittance cost averages (consumer $200 remittances, not B2B wires).
