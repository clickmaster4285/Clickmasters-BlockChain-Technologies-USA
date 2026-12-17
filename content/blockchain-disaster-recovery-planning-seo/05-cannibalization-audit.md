# 05 — Cannibalization Audit

**Decision: distinct, keep the URL and write the full package. No redirect.**

Checked 9 December 2026: `data/industries.js`, `data/hire.js`, `data/comparisons.js`, `data/process.js`, `data/howtos.js`, `data/tools.js`, `data/costs.ts`, `data/services.ts`, all registered content pages (`scripts/content-pages/pages.mjs`, `data/content-pages/paths.json`) and `config/content-redirects.json` (no entry for this slug, and no key or target mentioning disaster recovery or incident response).

## Is there a twin?

| Candidate | Overlap | Verdict |
|---|---|---|
| `/services/blockchain-post-launch-support` | Owns "blockchain maintenance and support"; has H2s on monitoring, incident response (six-step runbook), upgrades. "Recovery time" appears once as a measure | Different job: live operations and incident handling vs restoring keys, contracts, infrastructure and data after a major failure, plus the preparation and drills. This page links to it for incident response and does not target "incident response", "monitoring" or "maintenance". Not a 301 candidate: different head keyword and intent |
| `/services/blockchain-advisory-security` (pillar) | H2 "Monitoring, Incident Response and Recovery" with one bullet "A recovery plan … See blockchain disaster recovery planning" linking here; also routes "How will we notice an attack, and what then?" here | Parent pillar that already delegates recovery to this URL. Keep; this page links back |
| `/process/crypto-wallet-key-management` | Key generation, custody, signing | Design of custody; this page covers recovery after loss or compromise and links there |
| `/comparison/multisig-vs-hardware-vs-mpc-wallet` | Choosing a signing setup | Linked; no comparison on this page |
| `/howto/how-to-set-up-blockchain-monitoring` | Alerting tools | Linked from the nodes H2 |
| `/process/defi-protocol-security` | Pause, limits, timelocks as design controls | Linked from the contract runbook section |
| `/comparison/upgradeable-vs-immutable-smart-contracts`, legacy `/services/smart-contract-upgrade-patterns`, `/services/defi-protocol-upgradeability` | Upgrade mechanics | This page only states upgrade-or-migrate as a recovery decision and links the comparison |
| `/process/cross-chain-bridge-architecture`, legacy `/services/defi-bridge-security-advanced` | Bridge design and security | Linked for limits/caps; this page only covers bridges as a third-party dependency |
| legacy `/services/social-recovery-wallet` | End-user wallet recovery (guardians) | Different audience (consumers); not linked, not targeted |
| `/howto/how-to-set-up-hyperledger-fabric`, `/services/enterprise-blockchain-solutions` | Fabric networks | Linked; this page covers Fabric recovery only |
| `/tools/...`, `/hire/...`, `/industries/...` | No disaster recovery page (legacy link `/tools/blockchain-incident-response/` does not exist) | No twin |

## Keyword ownership

| Keyword | Owner |
|---|---|
| blockchain disaster recovery (planning), blockchain BCDR, RTO/RPO for blockchain, signer/key recovery, RPC failover, chain halt response, DR drills | **This page** |
| blockchain maintenance and support, monitoring, incident response | Post-launch support page |
| blockchain advisory and security | Pillar |
| key management, multisig vs MPC | Process / comparison pages |

## Inbound links

Already live: `/services/blockchain-advisory-security` (2), `/services/blockchain-engineering`, `/solution` hub, `/services/cosmos-sdk-appchain-development`. Recommended (not applied, other packages): `/services/blockchain-post-launch-support` could link "recovery plan" here from its incident response H2 or the "What to Agree Before Launch" list. Owner to approve.

## Duplicate entries

`data/services.ts` has one `blockchain-disaster-recovery-planning` entry (checked). It is shadowed by the content page once registered; the file is not edited.
