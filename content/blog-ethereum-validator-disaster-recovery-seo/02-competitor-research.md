# 02 · Competitor and SERP research

Searches run 16 Dec 2026 (web search tool, US results): "ethereum validator disaster recovery failover slashing protection", "move validator to new machine slashing protection EIP-3076 export import", "ethereum validator backup and recovery keystore mnemonic failover best practices", "validator signing key compromised cannot be changed voluntary exit ethereum". No rank positions or traffic figures are available; none are claimed.

## What ranks

| Result type | Examples | Depth | Gap |
|---|---|---|---|
| Client docs | Prysm move-to-new-machine, Teku slashing-protection file, Lighthouse book, Nimbus migration | High, single client | Each covers one client; no cross-client view, no test matrix |
| Community guides | EthStaker "Safely migrating validator keys" (655 words), ethstaker "uptime at scale", Ethereum on ARM, Gnosis migration | Short checklists | No EIP-3076 field detail, no missing-history decision path |
| Staking providers | Lido CSM "Slashing prevention" (757 words) | Short | Policy-level |
| Vendor blogs | OVHcloud "validator HA without slashing risk" (3,516 words), Chainscore "How to design a disaster recovery plan for validator nodes" (7,364 words) | Medium, generic | Chainscore is generic DR (RTO/RPO, 3-2-1 backups, automated failover); automated failover framing is risky for validators. OVH is product-oriented |
| Standards | EIP-3076, consensus specs, ethereum.org rewards-and-penalties | Authoritative | Not operational |

Chainscore headings (sample): Core Disaster Recovery Concepts; Implementing Automated Failover; Validator Key and Data Backup Strategy; Implementing a 3-2-1 Backup Strategy; DR Plan Testing and Validation; Incident Response Checklist; FAQ.

## Gap

No result combines: field-level EIP-3076 with its five signer conditions and import validation; a decision path for missing/stale history (Teku repair floor, Web3Signer low watermark, Lighthouse `--init-slashing-protection`, Prysm "old machine gone"); a cross-client command table with release versions; and a per-scenario test matrix with signing blockers and evidence.
