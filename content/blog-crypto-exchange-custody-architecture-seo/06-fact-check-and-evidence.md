# Fact check and evidence

Every factual claim in 11-page-content.md, with its source. Checked 21 Dec 2026.

| Claim in article | Source | Status |
|---|---|---|
| FBI attributed theft of "approximately $1.5 billion USD in virtual assets" from Bybit (about 21 Feb 2025) to North Korea | FBI PSA I-022625-PSA, 26 Feb 2025, https://www.ic3.gov/PSA/2025/PSA250226 | Quoted verbatim. No addresses or technique details reproduced. |
| Offline reserves are "endangered on access"; model of the optimal ceiling on online reserves | Jain, Felten, Goldfeder, WEIS 2016, https://weis2016.econinfosec.org/wp-content/uploads/sites/2/2016/05/WEIS_2016_paper_68-2.pdf | Quote from abstract (text extracted from the PDF). |
| NYDFS expects custodians to "separately account for and segregate customer virtual currency from the corporate assets"; treat it "as belonging solely to customers"; omnibus wallets "that contain only virtual currency of customers"; "a clear internal audit trail"; never "treated as collateral for the proprietary obligations"; DFS approval before sub-custody arrangements | NYDFS industry letter, 30 Sep 2025, https://www.dfs.ny.gov/industry-guidance/industry-letters/il20250930-updated-guidance-custodial-structures | Quoted fragments verbatim; replaces Jan 2023 guidance. |
| "Traditional cold storage operates on a dangerous premise: if you control the keys, you control the funds"; "purpose-built contracts that perform only specific, predefined actions"; time-locks that "can be used by monitoring infrastructure to reconcile on-chain activity" | Trail of Bits, Safer cold storage on Ethereum, 5 Sep 2025, https://blog.trailofbits.com/2025/09/05/safer-cold-storage-on-ethereum/ | Quoted verbatim (first quote's capital T lowered in running text). |
| Hot/warm/cold roles, signing-technology trade-offs, withdrawal routing, reconciliation, separation of duties | General custody engineering practice; no figures | Written as design guidance. Routing table is labelled illustrative; no thresholds given. |

## Deliberately excluded

- Vendor percentage splits (e.g. "95–99% cold", "10–20% warm"): inconsistent between vendors and unsourced.
- The cold storage service's "2% of total assets" trigger: unsourced; replaced site-wide on owner approval (see README).
- NCC Group custody material: page returned 403, not cited.
- Attack mechanics of the Bybit incident: out of scope for a defensive article.
