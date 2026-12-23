# 07 Content strategy

**Positioning:** the site's engineering-grade page on staking smart contracts. It is useful to a developer and convincing to a founder, because every claim is either sourced or measured.

**Split from related pages:**

- **The DeFi development company page** sells the whole protocol practice and points here for staking depth.
- **The veToken page** covers vote-escrow economics.
- **The vesting page** covers vesting.
- **This page** covers how a staking contract pays rewards correctly, what each design costs in gas, and how we build and audit one.

**Outline:**

1. Answer-first intro, CTA, approved credibility bullets, summary box.
2. What a staking contract must get right (four promises; MasterChef `migrator` as the admin-power example).
3. Three ways to distribute rewards (comparison table; ve as a weighting layer).
4. How the accumulator works (paper quote, three steps, worked example from the test, flash-staking property).
5. What each pattern costs in gas (measured table, conditions, correction of the legacy claim).
6. Five accounting bugs we test for (each with a measured result; code excerpt).
7. Merkle rewards (cumulative design, code excerpt, trust controls).
8. Reward economics (link to the DeFi page for emissions; contract-level controls).
9. Security, admin controls and audits.
10. Tax and legal questions (Rev. Rul. 2023-14 scope; counsel).
11. How we build it; Cost; Related; FAQ (7); CTA.

**Images:**

- hero (the accumulator);
- worked example (H2 accumulator);
- measured gas chart (H2 gas);
- precision result (H3 bug 1);
- OG image.
