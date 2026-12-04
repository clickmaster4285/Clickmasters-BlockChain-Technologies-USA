# 06 — Fact Check and Evidence

## 1. Client figures (from `data/case-studies.js`; company confirms studies are real)

| Claim | Status |
|---|---|
| US distributor, 4,200 pharmacy accounts | Consistent across excerpt, featured answer and recall test |
| FDA query 3–5 business days → 200ms | Consistent |
| Audit preparation $84,000 → $8,400 (−90%) | Consistent; the "90% audit cost reduction" in the old title is correct |
| 3.0 → 0.3 FTE; 47 → 0.8 discrepancies/month; 2 near-misses → 0; recall scope 3 days → 45 minutes | From the 18-month results table |
| 8 nodes (1 distributor, 4 suppliers, 3 pharmacy chains), Raft, single channel | From "What We Built" |
| Recall: 2.3-second query, notices within 4 hours | From "The Recall Test" |
| $246,000 project cost; 10.7-month payback | From the featured answer. Implied annual saving ≈ $276,000 (not stated in the source); company to confirm the breakdown |
| **$84,000 "before" audit cost is identical to the automotive study's** | Coincidence or copy error; company to check both studies |
| Timeline | Not stated in the source; no `**Timeline:**` line on the page |

## 2. Corrections to the source

| Source wording | Page wording | Reason |
|---|---|---|
| "respond to FDA traceability requests within 24 hours" | Distributor must respond within 1 business day, no more than 48 hours (582(c)(1)(C)) | Statute text (govinfo). The statute also sets a 24-hour timeline for certain requests under the enhanced system; the distributor rule is the safer general statement |
| "required by November 2023 (enforcement delayed to November 2024 …)" | Effective 27 Nov 2023; stabilization to 27 Nov 2024; exemptions to 27 May 2025 / 27 Aug 2025 / 27 Nov 2025; small dispensers to 27 Nov 2027 | FDA pages, current as of Aug 2026 |
| "the FDA issued a voluntary recall" | "a voluntary recall was announced" | Voluntary recalls are firm-initiated |
| "DSCSA-compliant lot-level traceability" | Lot-level tracing; lesson notes package-level identifiers are required | Enhanced requirements are package-level. **Company to confirm whether serial numbers are recorded** |
| "Blockchain is the most practical architecture" | "one way to meet the requirement" | Unsupported superlative |

## 3. Added process detail (company to confirm)

1. Suppliers write lot creation events; the distributor writes receipt and dispense events.
2. Quantity mismatches are caught at write time, the source of most former discrepancies.
3. The 45-minute recall figure covers query, list check and notice preparation.
4. Cost scope: network, data model, integrations, onboarding of 7 partner nodes.
5. Savings mostly from audit preparation and 2.7 FTE redeployed.
6. Governance rules for node operation and membership; smaller pharmacies can connect via an API.

## 4. Public facts

| Claim | Source | HTTP |
|---|---|---|
| Enhanced requirements effective 27 Nov 2023; package-level, interoperable, electronic | [21 U.S.C. 360eee-1 (govinfo)](https://www.govinfo.gov/content/pkg/USCODE-2021-title21/html/USCODE-2021-title21-chap9-subchapV-partH-sec360eee-1.htm) | 200 |
| Distributor response: 1 business day, ≤ 48 hours | Same, 582(c)(1)(C) | 200 |
| Stabilization period to 27 Nov 2024 | [FDA drug alert](https://www.fda.gov/drugs/drug-alerts-and-statements/dscsa-compliance-policies-establish-1-year-stabilization-period-implementing-electronic-systems) | 200 |
| Exemptions: manufacturers/repackagers 27 May 2025, distributors 27 Aug 2025, dispensers 26+ FTE 27 Nov 2025 | [FDA exemption letter, Oct 2024](https://www.fda.gov/media/182584/download) | 200 |
| Small dispenser exemption extended to 27 Nov 2027 (FDA letter 6 Aug 2026; page current as of 26 Aug 2026) | [FDA exemptions page](https://www.fda.gov/drugs/drug-supply-chain-security-act-dscsa/exemptions-under-drug-supply-chain-security-act); [letter](https://www.fda.gov/media/194424/download) | 200 / 200 |
| Raft ordering in Fabric | [Fabric docs](https://hyperledger-fabric.readthedocs.io/en/latest/orderer/ordering_service.html) | 200 |

Time-sensitive: re-check the FDA exemptions page before each review; FDA extended the small dispenser date in August 2026.
