# 06 — Fact Check and Evidence

Checked 28 December 2026.

| Claim | Evidence |
|---|---|
| MiCA Art. 92: systems to prevent and detect; report reasonable suspicion without delay | ESMA rulebook, read |
| Reg. 2025/885: orders placed, modified, cancelled or rejected; alerts; human analysis; replay of order book data; 5-year records with reasons for submitting or not; outsourcing keeps full responsibility | Commission text ST 8542/25, read; key wording also seen on Springlex (Official Journal version). the EUR-Lex link opens in a browser |
| NYDFS 2018 guidance: written policy, investigation, immediate report | Copy of the letter, read (the DFS site refused our tool) |
| 17 CFR 38.156: automated system, 24 hours, reconstruct market activity | Cornell LII, read. Applies to designated contract markets |
| Spoofing definition | 7 U.S.C. 6c, read |
| Good-faith cancellation is not spoofing; context and pattern considered | CFTC interpretive guidance, 28 May 2013, read |
| IOSCO recommendation 9 | FR11/2023, read. Addressed to regulators |
| Coinbase order, $6.5 million, Hedger and Replicator, former employee | CFTC release 8369-21, read |
| DEX study: more than 30% of traded tokens | arXiv 2102.07001 abstract |
| Coinbase feed sequence numbers | Coinbase developer docs |
| CLARITY Act failed a Senate procedural vote, 15 September 2026 | FinTech Weekly and CryptoRyancy trackers, read; searches on 28 December found no later vote. Worded so it stays true if the bill lapses or a new one passes |

**Simulation:** 20 seeds, one simulated hour each, 1,836,435 events and 78,561 trades. Four honest market makers, 60 retail accounts, two brokers, one fund; three spoofers, one wash pair, one ring of three. Synthetic data with planted patterns: not an accuracy estimate.

| Rule | Flagged (sessions of 20) |
|---|---|
| Cancel rate 90%+ and 20+ orders | 4 makers 20 each; one-account spoofer 20; decoy account 20; slow spoofer 16 |
| First layering rule, per owner | 4 makers 20 each; one-account and two-account spoofers 20 each |
| Final layering rule | Inventory-reducing maker 20; one-account spoofer 20; two-account spoofer 0 per account, 20 per owner; slow spoofer 0 |
| Final rule, 30-second window, per owner | Also catches the slow spoofer in 20; no new honest accounts |
| Final rule, ratio 8, per owner | Inventory-reducing maker still 20 |
| Ring rule | Ring 20; honest brokers 8; wash pair 1 per account, 20 per owner |

**Tests:** 17 of 17 pass. 18 of 18 single-line changes to the detection and stream-check code fail at least one test. The first run of those changes was discarded because one unmodified test was failing; after correcting it, two changes survived and two tests were added.

**Left out:** wash trading share estimates from vendors, vendor accuracy claims, and any statement about how named exchanges run surveillance internally.
