# 06 — Fact Check and Evidence

## 1. Client figures (from the existing study; company confirms studies are real)

| Claim | Status |
|---|---|
| ERC-4626 vault; pluggable Aave, Compound, Morpho strategies; Chainlink Automation keepers; UUPS proxy with 48-hour timelock; 3-of-5 Safe; emergency pause with 1-hour timelock | From the study architecture section. **Company to confirm:** whether the 1-hour timelock applies to the pause itself or to unpausing (emergency pauses usually act immediately) |
| 22 weeks; $195,000 development + $45,000 audit ($240,000 total) | From the study; total computed |
| TVL $2.1M / $7.4M / $15.2M; depositors 189 / 412 / 847; cumulative revenue $8,400 / $29,600 / $76,000; APY 5.8% / 6.2% / 5.9% at days 30/60/90 | From the results table |
| Aggregator listing in week 6 drove $3.2M of the $7.4M day-60 TVL | From the study ("Convex-equivalent protocol"; page says "a yield aggregator") |
| Weekly oracle health reports; daily TVL on Dune | From the study |
| Morpho circuit breaker monitoring oracle health, pausing allocation to Morpho only | From the study FAQ |

## 2. Data issues flagged

1. **Audit firm named in source ("Trail of Bits audit")** in excerpt, credibility list and featured answer. Page says "an independent audit firm". Do not name the firm without written permission from the client and the firm; the existing data and meta description still name it (coordinator to replace).
2. **Revenue vs yield.** Cumulative revenue of $76,000 against roughly $84,000 of net yield paid to users over 90 days (estimated from average TVL × ~6% APY) implies the protocol kept about 45–50% of gross yield; at day 30, revenue ($8,400) exceeds the estimated user yield. Typical vault performance fees are far lower. **Company to confirm** the fee structure and what "protocol revenue" includes. The page reports the figures as given and does not state a fee rate.
3. "Yearn-compatible interface" and "Convex-equivalent protocol" in source: replaced with "ERC-4626" and "a yield aggregator", which is what the source describes.

## 3. Process detail added (company to confirm)

- Brief wording (four requirements, "under six months").
- Strategy interface described as deploy / withdraw / report balance / harvest; new strategies added through the timelock.
- Share-math testing against the ERC-4626 inflation attack and rounding before the audit.
- "Arbitrum One: low fees for frequent harvests and small deposits" (rationale).

## 4. Public facts

| Claim | Status | Source (HTTP) |
|---|---|---|
| ERC-4626 standardizes vault deposits, withdrawals and share conversion | Supported | EIP-4626, eips.ethereum.org (200) |
| Inflation (donation) attack on ERC-4626 vaults; virtual-offset defense | Supported | OpenZeppelin ERC-4626 docs (200) |
| Morpho Blue markets are permissionless and immutable after deployment, oracle included | Supported ("immutable (cannot be changed after deployment)") | docs.morpho.org/learn/concepts/blue/ (200) |
| Morpho Blue has no pause | Supported by search (DeepWiki summary of contracts; Morpho docs on removing governance ability to halt markets); not directly quoted on the linked page | Search, 4 Dec 2026 |
