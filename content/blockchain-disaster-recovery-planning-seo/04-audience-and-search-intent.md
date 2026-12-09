# 04 — Audience and Search Intent

## Segments

| Segment | What they search | What they need from the page |
|---|---|---|
| CTO / head of infrastructure at a DeFi protocol or token issuer | "blockchain disaster recovery plan", "smart contract emergency pause runbook" | Which components need targets, how pause and roles should be split, what to rehearse |
| Security lead / multisig signers | "lost multisig signer", "MPC key backup recovery" | Signer recovery mechanics, thresholds that survive a loss, stale permission and interface risks |
| Exchange or custodian operations / compliance | "crypto business continuity plan", "BitLicense BCDR" | NY 200.17 / 500.16 requirements, testing cadence, off-chain data RPO |
| Validator or appchain operator | "validator disaster recovery", "chain halt restart" | Failover without double signing, coordinated restarts, inactivity leak |
| Enterprise / consortium network owner | "Hyperledger Fabric disaster recovery" | Raft quorum, snapshots vs backups, identity/CA backups |
| Team with an inherited system | "blockchain DR audit", "recovery plan review" | Takeover or rescue; due diligence first |

## Intent

Commercial with a strong informational layer. Searchers want proof the builder understands how blockchain systems actually fail (dated incidents, standards) before booking a call. They are not looking for live incident help (routed to the support page) or for using blockchain as a DR tool for other data (different intent, not served).

## Objections to answer

- "The chain is replicated, why plan?" → FAQ 2 and the component table: you lose signing, off-chain data and time, not the ledger.
- "Just tell us the RTO." → No standard number; set from a business impact analysis (NIST SP 800-34).
- "We have a multisig, we're fine." → Threshold diagram; Ronin, Multichain and Bybit.
- "Our provider handles uptime." → Infura 2020 and AWS 2025.
- "How much?" → No DR planning figure in any cost guide; running costs linked as starting points; written scope and estimate after a first call.
