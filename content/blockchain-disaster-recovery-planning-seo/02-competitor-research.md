# 02 — Competitor Research

**Queries checked (9 December 2026):** "blockchain disaster recovery planning services", "blockchain node disaster recovery RPO RTO validator backup", "web3 business continuity plan key recovery multisig incident runbook". No rank-tracking tool was connected; results come from web search result sets.

## Who ranks

| Result type | Examples | Typical quality (rubric in file 10) |
|---|---|---|
| Programmatic agency pages | Chainscore Labs (dozens of near-identical "disaster recovery planning" service pages per vertical, plus guides) | ~35. Broad coverage of failover and key recovery, but templated, unsourced recovery-time tables and response-time promises |
| Custody vendor pages | Fireblocks "disaster recovery services" blog and backup/recovery product pages | ~45. Accurate for its own MPC product; vendor-specific, no plan for contracts, nodes or chain halts |
| Security firm guides | Cantina ("Disaster recovery is a protocol responsibility", operational resilience playbook), Halborn and Cyberscope incident response posts, Trail of Bits "secure-contracts" incident response recommendations, Oak Security incident playbook PDF | ~50. Good on incident response and runbooks; DR as a side topic; little on RTO/RPO or off-chain data |
| Platform marketing | Avalanche resource hub "Disaster Recovery and Business Continuity Planning", SettleMint high-availability docs | ~35. Product-specific; some claim replication removes the need for backups |
| Generic Q&A | Flevy, Zilliz "how does blockchain support disaster recovery" | ~25. About using blockchain *for* DR, a different intent |

## Gaps no competitor covers

1. **RTO and RPO per component** using NIST SP 800-34 definitions, with the honest point that on-chain state rarely needs restoring while off-chain data does.
2. **Signer recovery mechanics** tied to dated incidents (Ronin 2022 stale permission, Multichain 2023 single controller, Bybit 2025 interface compromise) and to how multisig thresholds actually recover (owner swap) or get stuck.
3. **Chain-level failures with dates and sources** (Ethereum finality loss 2023, Arbitrum 2023, Solana 2024, Holesky 2025) and what an application should do during each.
4. **RPC/provider failover backed by real outages** (Infura 2020, AWS us-east-1 2025) with agreement checks, not just "use two providers".
5. **A compiled role-split contract** showing pause-only guardians versus admin unpause.
6. **Regulatory testing requirements** (NY 23 NYCRR 200.17 for virtual currency licensees; 500.16) cited from the text.
7. **Who does what** and the drill catalogue.

## Positioning that follows

An engineering service page for teams that run blockchain products and need a plan they can test, written around components and dated incidents, with no promised recovery times. It sits under the advisory and security pillar and leaves live incident response and monitoring to the maintenance and support page.

## Sources

- https://www.chainscorelabs.com/services/neobanks/enterprise-blockchain-integration/blockchain-disaster-recovery-planning
- https://fireblocks.com/blog/disaster-recovery-services-new-standard-digital-asset-security/
- https://cantina.xyz/guides/disaster-recovery-for-protocols
- https://www.halborn.com/blog/post/how-to-create-a-web3-security-incident-response-plan
- https://secure-contracts.com/development-guidelines/incident_response.html
- https://www.avax.network/resource-hub/resources/disaster-recovery-and-business-continuity-planning/
- https://docs.settlemint.com/docs/architecture/self-hosting/high-availability/hot-hot
