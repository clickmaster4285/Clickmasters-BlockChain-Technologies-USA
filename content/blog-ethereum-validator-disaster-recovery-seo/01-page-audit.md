# 01 · Page audit: /services/blockchain-disaster-recovery-planning

Source: `content/blockchain-disaster-recovery-planning-seo/11-page-content.md` (5,336 words), live at /services/blockchain-disaster-recovery-planning.

## What the service page already covers

- H1 "Blockchain Disaster Recovery Planning: Keys, Nodes, Contracts and Drills"; primary keyword "blockchain disaster recovery planning".
- H2s: What Blockchain Disaster Recovery Covers; Recovery Targets: RTO and RPO; Key and Signer Recovery; Contract Pause and Upgrade Runbooks; Nodes, RPC Providers and Failover; When the Chain Itself Stops; Bridges, Custodians…; Testing the Plan; Standards; Mistakes We Correct; Who Does What; How We Build It; Cost; Related; FAQ (10); CTA "Plan Your Recovery Before You Need It" → /contact.
- Validator coverage is three lines: the key-recovery table row ("One active signing location at a time, plus slashing protection data… Fail over only after the old machine is confirmed stopped"), the inactivity-leak note, and the mistake "Hot standby validators with live keys".
- No EIP-3076, client migration, signing-history validation, doppelganger protection or validator test scenarios.

## Gap the article fills

Ethereum validator recovery in depth: the architecture, why two signers are slashable, EIP-3076, missing/stale history, a 13-step gated workflow, client commands by version, migration, backups, an 18-scenario matrix and monitoring. The service page's generic subjects (RTO/RPO, multisig/MPC/HSM, RPC failover, chain halts) are linked to, not repeated.

## Related pages checked (16 Dec 2026, live and local)

| URL from brief | Status | Used instead |
|---|---|---|
| /services/blockchain-qa-testing-strategy | 200 | linked |
| /services/crypto-wallet-key-management | **404** | /process/crypto-wallet-key-management (200) |
| /services/blockchain-maintenance-support | **404** | /services/blockchain-post-launch-support (200; the DR page itself links it as "blockchain maintenance and support") |
| /services/blockchain-consulting | 200 | not linked (no natural context) |

Also linked: /howto/how-to-set-up-blockchain-monitoring (200).

## Repository search

Searched content/, data/ and pages.mjs for validator, staking, slashing, EIP-3076, beacon node, consensus client, doppelganger: no existing page covers validator operations. No slug conflict for `ethereum-validator-disaster-recovery`.

## URL decision

The brief proposed /blog/ethereum-validator-disaster-recovery. The site's blog route is /blogs/<slug>, so the page is **/blogs/ethereum-validator-disaster-recovery**.
