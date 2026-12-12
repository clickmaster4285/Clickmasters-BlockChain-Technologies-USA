# 02 — Competitor Research (SERP review, 12 December 2026)

Queries reviewed: "smart contract admin keys", "multisig governance smart contracts", "smart contract multisig best practices", "timelock smart contract admin", "who should hold admin keys smart contract". Rankings are not recorded as positions; they change by location and day.

| Source | Type | What it covers | Gaps |
|---|---|---|---|
| Trail of Bits, "Maturing your smart contracts beyond private key risk" (June 2025) | Audit firm blog | Four maturity levels (single EOA → centralised multisig → timelocks and role separation → immutability); core, operations, pause guardian and cancel guardian roles; Chainalysis 43.8% figure; Bybit, WazirX, Radiant | No handover from a dev team, no example configurations by project type, no hardware-wallet or signer-verification guidance |
| Recon (blog) | Security tooling | Risk tiers, threshold guidance, non-signer canceller, owner guard, hardware wallets, rotation | Opinionated thresholds presented as defaults |
| OpenZeppelin blog (2021) | Library vendor | Multisig and timelock basics, majority threshold rule of thumb, examples | Dated; pre-AccessManager, pre-EIP-7702 |
| Halborn (2022) | Audit firm blog | Key management basics | Generic, little on roles |
| nhimg | Content site (appears AI-generated) | Role matrix, migration order, decode calldata on a second tool | Thin sourcing |
| Nadcab | Development agency | Tiers and statistics | Unsourced statistics |

**Gaps this post fills:** an admin powers inventory table; example starting configurations labelled as non-universal; the handover from developer deployer key to client multisig with an on-chain-verified record; EIP-7702 implications for signers; when renouncing is safe; questions to ask a development team.
