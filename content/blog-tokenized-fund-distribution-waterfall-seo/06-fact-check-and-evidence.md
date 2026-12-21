# Fact check and evidence: Tokenized Fund Distribution Waterfalls

Checked 21 December 2026.

## Claims and sources

| Claim in the article | Source | Status |
|---|---|---|
| Hurdle often "a base hurdle rate of between 7% to 9% IRR" | CMS, Back to Basics: Funds and Waterfall Structures (23 May 2024) | Verified, quoted |
| "100% rates of catch up are not uncommon in certain private equity and venture capital funds"; real estate more commonly 50/50 | CMS | Verified |
| Whole-fund waterfall "is applied cumulatively in respect of contributions to, and distributions from, all investments"; deal-by-deal "applied separately in respect of each investment"; investors "will often expect greater protection in the form of escrow, clawback or guarantees" | CMS | Verified, quoted |
| Hybrid: deal-by-deal carry converting to whole-fund once capital and pref are recovered | CMS (hybrid waterfall structures) | Verified, paraphrased |
| Labels are structural, not geographic | General practice (consistent with Goodwin summary in search results; Goodwin body not extractable) | Stated without attribution |
| ILPA: non-whole-fund distributions "should be based on return of all realized cost for a given investment with continuous makeup of partial unrealized impairments and write-offs, and return of all fees and expenses to date" | ILPA Principles 3.0 (2019), Waterfall Structure | Verified, quoted (decoded from PDF text) |
| ILPA: clawback situations "should be avoided whenever possible"; "all capital back" structure is the best approach; liabilities disclosed "as of the end of every reporting period" | ILPA Principles 3.0, Clawback | Verified, quoted |
| ILPA: clawback gross of taxes paid, paid back no later than two years after recognition | ILPA Principles 3.0, Clawback | Verified, paraphrased |
| ILPA: carry "on an after-tax basis, i.e., foreign or other taxes imposed on the fund should not be treated as distributions to the partners" | ILPA Principles 3.0, Calculation of Carried Interest | Verified, quoted |
| Skadden: commitment "fully contributed before the issuance of tokens"; "11th-hour token transfer" disputes | Skadden, Geoffrey Chan, 13 January 2026 | Verified, quoted |
| KKR (Health Care Strategic Growth Fund II) and Hamilton Lane used tokenized feeders with Securitize in 2022 | Hamilton Lane press release; TechCrunch/CoinDesk 2022 coverage | Verified (consistent with the PE/VC service page) |
| SEC private fund adviser rules (incl. quarterly statements) vacated by the Fifth Circuit on 5 June 2024 | Morgan Lewis, Mayer Brown, Holland & Knight alerts (June 2024) | Verified; later appeal status not checked, article only states the vacatur |
| Leaf format matches OpenZeppelin standard Merkle tree | Test builds the tree with @openzeppelin/merkle-tree and claims succeed | Verified by test |

## Numbers

Every figure in the worked example comes from `code/example.ts` (bigint cents, 8% compounded annually on whole years, 100% catch-up, 80/20):

- Whole fund: pref $24,955,847.68, catch-up $6,238,961.92, LP 80% $43,044,152.32, GP 20% $10,761,038.08; GP total $17,000,000.00; LPs $168,000,000.00.
- Deal by deal: GP carry $9,333,333.33 after A, $0 on B (LP capital loss $18,333,333.33), $11,333,333.33 on C; total $20,666,666.66 (24.31% of $85M); clawback $3,666,666.66.
- Feeder: 10% of C's LP tiers ($73,000,000.00) = $7,300,000.00, less $25,000 illustrative feeder costs = $7,275,000.00 (`code/feeder.ts`).

## Code validation

- Waterfall engine and allocator: 11/11 node:test cases pass (conservation, no early carry, exact catch-up at 100% and 80%, partial catch-up, missed hurdle, rounding, worked example, allocation within one unit, order independence, empty record date). An earlier version failed the 80% catch-up test by 1–2 cents; the published cumulative-rounding fix came from that failure.
- DistributionClaims.sol: the article's code block is byte-identical to the tested file; compiled with solc 0.8 and OpenZeppelin Contracts 5; 13/13 runtime checks pass on ganache, each failure asserting the named custom error.

## Deliberately not claimed

- No claim that KKR, Hamilton Lane or any fund pays distributions in stablecoins on-chain (no evidence found).
- No market statistics, AUM figures, adoption numbers or client case studies.
- No claim that a smart contract can enforce a clawback guarantee or replace the administrator.
- No legal or tax advice; the LPA and counsel are named as the deciders throughout.

## Consistency with other pages

- PE/VC page: administrator calculates; fully funded feeder; payment "in cash or stablecoin where the documents allow" — matched.
- Asset tokenization platform: off-chain calculation, Merkle pull claims, eligibility re-checked at claim time — the article names eligibility re-checks as a platform responsibility outside the contract.
- Multi-tranche page: owns debt payment waterfalls; the article links there instead of repeating them.
