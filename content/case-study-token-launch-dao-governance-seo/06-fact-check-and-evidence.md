# 06 — Fact Check and Evidence

## 1. Client figures (from the existing study; company confirms studies are real)

| Claim | Status |
|---|---|
| 100M fixed supply; Community 40%, Treasury 25%, Team 15% (4-year vest / 12-month cliff), Investors 15% (3-year vest / 6-month cliff), Ecosystem 5% | From the body and featured answer; sums to 100% |
| Community split: airdrop 60% (usage points), liquidity mining 20% over 24 months, grants 20% in treasury | From the body; token amounts computed (24M / 8M / 8M) |
| ERC20Votes; OpenZeppelin Governor, 3-day voting, 4% quorum, 0.1% threshold; 48-hour TimelockController | From the body; token amounts computed (4M, 100,000) |
| Stress test: at −60% price, investor selling ≈ 3× daily buy demand; mitigations 6-month post-cliff lock on 50% of investor allocation, buy-back fund (2% of treasury USDC) below 30-day VWAP × 0.6 | From the body (timing wording changed, see §2) |
| $12M private round (pre-token); 12,000 airdrop addresses; 3,400 holders at 90 days; 8 proposals in 6 months; 7 of 8 reached quorum; +18% at 6 months | From the results table |
| Governance live 90 days after launch | From the featured answer |
| $78,000; 14 weeks | From the body |

## 2. Data conflicts flagged (not repeated on the page)

1. **Team vesting.** Excerpt: "18-month team vesting". Body and featured answer: 4-year vest with a 12-month cliff. Page uses the body.
2. **Emission.** Excerpt: "4-year emission schedule". Body: "No inflationary emission. Fixed supply." Page uses fixed supply. (The only time-based distribution is liquidity mining over 24 months.)
3. **Governance timing.** Title: "Governance Live in 6 Months". Featured answer: "DAO governance live 90 days post-launch". Page uses 90 days; results table covers six months.
4. **Stress-test timing.** Source says investor selling would exceed demand "in month 2", but investors had a 6-month cliff, so no investor tokens unlock in month 2 after launch. Page says "once investor tokens began to unlock". **Company to confirm** whether "month 2" means month 2 after the cliff, or whether some investor tokens were liquid at launch.
5. The $12M raise is the client's own funding, not a project outcome; moved from the title to context and labeled "client's own raise".

All three conflicting phrases (1–3) are still in `data/case-studies.js` (excerpt, title, hero) and the current meta description; coordinator to replace with the registration metadata.

## 3. Process detail added (company to confirm)

- Brief wording (three requirements).
- Airdrop claim tooling: amounts computed from usage points, recipients claim on-chain.
- DAO interface features (delegate, read proposals, vote).
- Reasons given for the 0.1% threshold, 4% quorum and VWAP-based trigger.

## 4. Public facts

| Claim | Status | Source (HTTP) |
|---|---|---|
| Up to 66% of tokens in some airdrops are rapidly sold, often in the first post-claim transaction | Supported (abstract, current version; earlier versions give other figures) | arXiv 2312.02752 (200) |
| Governor, ERC20Votes and TimelockController work together; quorum as a fraction of supply | Supported | OpenZeppelin governance docs 5.x (200) |
