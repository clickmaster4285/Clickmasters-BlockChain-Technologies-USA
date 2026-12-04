# 06 — Fact Check and Evidence

## 1. Client figures (from the existing study; company confirms studies are real)

| Claim | Status |
|---|---|
| USDC vault → strategies → keepers; Arbitrum-native contracts | From the study |
| Harvest sequence: claim (Curve/Convex) → sell for USDC → record reinvestment | From the study |
| Critical finding: harvest() callable repeatedly in the same block before step 3, double counting rewards | From the study (mechanism wording adjusted, see §2) |
| Fix: mutex (re-entrancy guard) + 1-block minimum harvest interval; 4 hours; re-audited and confirmed clean | From the study |
| $28.4M TVL; 18.2% average net APY; 0 incidents; harvest every 4 hours; 4 strategies | From the results table |
| $148,000; 18 weeks | From the study |

## 2. Data issues flagged

1. **Mechanism wording.** The source says an attacker "could call harvest() multiple times in the same block (before the state update from step 3 was recorded)". Separate transactions in a block run one after another and see each other's state, so this is only possible if harvest can be re-entered mid-call (e.g. via a callback during the swap) or if the step-3 update is deferred. The fix (a re-entrancy guard) points to re-entry. The page says harvest "could be entered again before step 3 had been recorded, and called repeatedly within the same block". **Company to confirm** the exact path in the audit report.
2. **Strategy names.** "Curve 3pool" is Curve's main stablecoin pool on Ethereum mainnet; Curve's main stable pool on Arbitrum is usually called "2pool". The page keeps the client's names. **Company to confirm** the pool names or whether some strategies were bridged.
3. **APY.** 18.2% average net APY for a USDC aggregator is high relative to typical stablecoin lending rates; it likely includes reward-token incentives (CRV/CVX) and depends on the six-month window. Reported as "as reported by the client". **Company to confirm** period and composition.
4. "Institutional stablecoin yields" in source: page says stablecoin holders "including institutions".
5. The excerpt calls the finding an "audit finding"; the page consistently attributes it to the pre-launch audit.

## 3. Process detail added (company to confirm)

- Brief wording (three requirements).
- Regression test that fails if harvest moves the share price twice in a block.
- Unit tests and forked-Arbitrum tests against live Aave, Compound, Curve and Convex contracts before audit.
- "Frequent harvests leave less reward waiting to be captured" (rationale for the 4-hour cadence).

## 4. Public facts

| Claim | Status | Source (HTTP) |
|---|---|---|
| Harvest Finance (Oct 2020): flash loans used to move Curve pool prices; ~$24M taken from its USDT/USDC vaults | Supported ("$24 million from the FARM_USDT and FARM_USDC pools") | rekt.news/harvest-finance-rekt (200); The Block (403 to scripts) and CoinDesk (429) confirm via search |
| Depositing just before a compound/harvest call and withdrawing after captures rewards meant for existing depositors | Supported | Immunefi report #41638 (200) |
