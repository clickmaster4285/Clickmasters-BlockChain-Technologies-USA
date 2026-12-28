# Fact check and evidence

Checked 28 December 2026. CFR text read on Cornell LII; current eCFR (Title 17 up to date as of 22 Dec 2026) checked for 227.100 and 230.501. SEC pages return 403 to curl and were read with a fetch tool.

| Claim in the article | Source | Status |
|---|---|---|
| Form C states the maximum accepted and how oversubscriptions are allocated, "such as on a pro-rata, first come-first served, or other basis" | 17 CFR 227.201(h) | Confirmed (quoted) |
| Investor must open an account and consent to electronic delivery before a commitment; educational materials delivered at account opening | 17 CFR 227.302(a)(1), (b)(1) | Confirmed |
| Before each commitment the intermediary needs a reasonable basis that the investor is within limits; may rely on representations unless reason to question | 17 CFR 227.303(b)(1) | Confirmed (the check is in 227.303(b), not 227.301) |
| Funding portal directs funds to a qualified third party (registered broker-dealer carrying customer accounts, or bank/credit union in escrow or exclusive-benefit account); release only at/above target, after the cancellation period, and not earlier than 21 days after posting | 17 CFR 227.303(e) | Confirmed |
| Funding portal may not hold, manage, possess or otherwise handle investor funds or securities | Exchange Act §3(a)(80), 15 U.S.C. 78c (cited on the crowdfunding service page, checked 10 Dec 2026) | Confirmed |
| Cancel for any reason until 48 hours before deadline; reconfirm within five business days of a material-change notice; intermediary must direct refunds within five business days | 17 CFR 227.304(a), (c), (d) | Confirmed. Wording kept to "direct the refund" — the rule does not promise receipt within five days |
| Broker-dealer contingent offerings: separate bank account as agent/trustee, or bank escrow | 17 CFR 240.15c2-4 | Confirmed |
| Reg CF limits based on a $124,000 threshold; $5,000,000 cap | 17 CFR 227.100 (eCFR; last changed 2023-03-01) | Confirmed, no 2026 change |
| Rule 506(c): reasonable steps to verify accredited status | 17 CFR 230.506(c)(2)(ii) | Confirmed |
| March 2025 no-action letter: staff agreed a high minimum investment is a relevant factor | Latham & Watkins letter, 12 March 2025 | Confirmed. The $200,000 / $1,000,000 figures are in the request, not the staff reply, so the article does not state them |
| FinCEN proposed in 2016 to extend BSA rules to funding portals; not finalized | 81 FR 19086 (FR doc 2016-07345, proposed rule, 4 Apr 2016); current 31 CFR 1010.100(h) does not mention funding portals | Confirmed. The brief's assumption that portals are covered was wrong and is not repeated |
| Regulation S-P amendments: incident response program; notice within 30 days; covers broker-dealers, funding portals, transfer agents; compliance 3 Dec 2025 (larger) / 3 Jun 2026 (smaller) | 89 FR 47688 (3 Jun 2024); 17 CFR 248.30; 17 CFR 227.403(b) | Confirmed; no extension found |
| Unauthorized consumer debit returns up to 60 days; most other returns within two banking days | Nacha, "Differentiating unauthorized return reasons" and "Limitation on warranty claims" pages | 60-day window confirmed from Nacha pages; the general two-banking-day rule is in the paywalled Operating Rules and is stated as "most return reasons" |
| SEC staff statement, 28 Jan 2026: format does not affect application of securities laws; integrated (master securityholder file on-chain) vs non-integrated (token "does not convey any rights, obligations, or benefits of the security") | SEC staff statement on tokenized securities | Confirmed (staff guidance, no legal force) |
| Reg A Tier 2: non-accredited natural persons limited to 10% of the greater of income or net worth unless listed | 17 CFR 230.251(d)(2)(i)(C) (service page, checked 10 Dec 2026) | Confirmed |

## Code

- `code/subscriptions.mjs.txt` and `code/subscriptions.test.mjs.txt`: 11 tests passed at first; 16 pass after the second-pass review below (Node.js 24.21.0, `node --test`). The worked allocation example (1,268 units asked, 1,000 available, 5-unit minimum → 557/318/119/6, two investors dropped, $26,800 refunds) is asserted by the test "oversubscription: pro rata, whole units, minimum respected, sums exact".
- `code/IssuanceFromAllocation.sol.txt`: first compiled with OpenZeppelin 5.4.0 and untested; now compiled with solc 0.8.28 and OpenZeppelin 5.6.1 and tested by `code/issuance.test.mjs.txt` (4 tests). Not audited; the article says so.
- Build gotcha found: `[...shares]` at the start of a code line was turned into a /contact link by build.mjs; the code uses `shares.slice()` instead.

## Deliberately not claimed

- No search volumes, difficulty, CPC or rankings.
- No market-size figures, returns, appreciation, build-time or cost figures (cost links to the existing cost guide).
- No client names, case studies or platform performance results.
- No claim that a token conveys legal title, or that software makes an offering compliant.
- No Reg D 506(c) minimum amounts (staff did not state them).
- Merehead's "February 2026 SEC C&DI" claim was not verified and is not used.

## Review, 28 December 2026 (second pass)

Defects reproduced with new tests, then fixed in the code package and the article:

- An idempotency key was not tied to the investor, so a second investor using the same key received the first investor's subscription.
- A reused key with a different amount was silently ignored.
- An ACH return after the close was not reported; a part refund after the close cleared the rest of the refund due.
- A cancelled subscription never closed if the bank took the money back.
- The issuance contract checked the offering maximum, not the approved total, and made the approver the role admin.

Now 16 of 16 module tests and 4 of 4 contract tests pass (Solidity 0.8.28, OpenZeppelin 5.6.1). The article now states that the contract cannot match a batch to the file hash. Audit wording changed to "recommended". Two unsourced statements were reworded: where platforms fail, and how many portals run KYC.
