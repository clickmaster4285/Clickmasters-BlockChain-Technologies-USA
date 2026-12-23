# 05 Cannibalization audit

Checked 23 December 2026 against every registered content page, legacy service, blog and data file mentioning staking.

| Page | Owns | Overlap | Resolution |
|---|---|---|---|
| /services/defi-development-company | "DeFi development company"; a 3-paragraph "Staking and liquid staking" section that points to this page for depth | Summary only | Keep; this page is the deep page it links to (anchor "staking reward distribution") |
| /services/vetoken-governance-economics (legacy) | Vote-escrow locks, gauges, bribes | The legacy page's ve section | This page keeps one short ve paragraph and links there |
| /services/defi-vesting-attack-vectors (legacy) | Vesting schedules and attacks | Lockups with linear release | Linked, not covered |
| /services/defi-yield-strategy-optimization (legacy) | Allocation across protocols | None in substance | Linked |
| /services/smart-contract-design-patterns | General patterns (access control, pull payments, cost table with "staking contract from $18,000") | Pattern names only | Linked; price mismatch flagged for the owner (file 10) |
| /cost/defi-development-cost, /cost/smart-contract-development-cost | Prices | This page quotes the DeFi cost page | Quoted and labelled a starting point |
| /blogs/how-to-scope-a-defi-protocol-mvp | When to include staking in an MVP | Decision only | Linked |
| /comparison/eigenlayer-restaking-analysis, /comparison/ethereum-staking-yields-2025, PoW vs PoS comparisons | Protocol and validator staking | Different intent | Not linked; out of scope |

**Decision:** distinct; keep the URL. No other page targets "staking smart contract" or explains reward-accounting design, so there is no redirect candidate.
