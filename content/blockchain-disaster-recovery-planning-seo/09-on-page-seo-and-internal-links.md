# 09 — On-Page SEO and Internal Links

## Metadata (applied)

| Field | Value | Where |
|---|---|---|
| Title | Blockchain Disaster Recovery Planning \| Clickmasters (52 chars) | `config/title-overrides-2026.ts`, `pages.mjs` meta.title |
| Description | Blockchain disaster recovery planning: recovery targets for nodes and data, signer and key recovery, pause runbooks, RPC failover and tested drills. (148 chars) | `config/description-overrides.ts`, `pages.mjs` |
| H1 | Blockchain Disaster Recovery Planning: Keys, Nodes, Contracts and Drills | `pages.mjs` h1 and file 11 |
| Canonical | /services/blockchain-disaster-recovery-planning | Route default |
| OG image | og-blockchain-disaster-recovery-planning.webp (1200×630) | `pages.mjs` og |

## Heading tree

- H1 Blockchain Disaster Recovery Planning: Keys, Nodes, Contracts and Drills
  - H2 What Blockchain Disaster Recovery Covers (hero CTA anchor `#what-blockchain-disaster-recovery-covers`)
  - H2 Recovery Targets: RTO and RPO for Each Component (image)
  - H2 Key and Signer Recovery (image)
  - H2 Contract Pause and Upgrade Runbooks
    - H3 A role split that keeps recovery possible (compiled sketch)
  - H2 Nodes, RPC Providers and Failover
  - H2 When the Chain Itself Stops: Halts, Finality Loss and Reorgs (image)
  - H2 Bridges, Custodians and Other Third Parties
  - H2 Testing the Plan: Tabletop Exercises and Restore Drills
  - H2 Standards and Rules We Plan Against
  - H2 Mistakes We Correct
  - H2 Who Does What
  - H2 How We Build It
  - H2 Cost
  - H2 FAQ (10 H3 questions)
  - H2 Plan Your Recovery Before You Need It
  - Template: "Related services and guides" (from the Related section)

## Internal links (outbound)

| Anchor | Destination | Section |
|---|---|---|
| blockchain maintenance and support | /services/blockchain-post-launch-support | Key points, How We Build It, Related |
| crypto wallet key management | /process/crypto-wallet-key-management | Signer H2, Related |
| multisig vs hardware vs MPC wallet comparison | /comparison/multisig-vs-hardware-vs-mpc-wallet | Signer H2, Related |
| upgradeable vs immutable smart contracts | /comparison/upgradeable-vs-immutable-smart-contracts | Runbook H2 |
| DeFi protocol security | /process/defi-protocol-security | Runbook H3 |
| blockchain monitoring and alerting | /howto/how-to-set-up-blockchain-monitoring | Nodes H2 |
| setting up Hyperledger Fabric | /howto/how-to-set-up-hyperledger-fabric | Nodes H2 |
| cross-chain bridge architecture | /process/cross-chain-bridge-architecture | Third parties H2 |
| blockchain technical due diligence | /tools/blockchain-technical-due-diligence | How We Build It |
| blockchain development cost guide | /cost/blockchain-development-cost | Cost |
| enterprise blockchain cost guide | /cost/enterprise-blockchain-cost | Cost |
| DeFi development cost guide | /cost/defi-development-cost | Cost |
| Blockchain advisory and security | /services/blockchain-advisory-security | Related |
| Smart contract audit process | /process/smart-contract-audit-process | Related |
| Enterprise blockchain solutions | /services/enterprise-blockchain-solutions | Related |
| Book a Free Strategy Call | /contact | Hero, closing |

All destinations exist (`seo-validate --static`: 767 passed, 0 failed). Dead legacy links (`/hyperledger-fabric-development/`, `/tools/blockchain-incident-response/`, legacy-path `/enterprise-blockchain-solutions/`) are gone.

## External links (primary first)

NIST (SP 800-34 Rev. 1, CSF 2.0 release, SP 800-61 Rev. 3), New York regulations via Cornell LII (23 NYCRR 200.17, 500.16), FBI IC3 PSA, Safe Ecosystem Foundation statement, ethereum.org, Infura status page, AWS post-event summary, Anza/Solana outage report and restart guide, CISA, Sigma Prime; secondary where the primary is gone or unavailable: The Record (Ronin), The Block (Multichain, Arbitrum, Holesky), Thomas Thiery analysis (Ethereum finality).

## Inbound links

Existing: `/services/blockchain-advisory-security` (2), `/services/blockchain-engineering`, `/solution`, `/services/cosmos-sdk-appchain-development`.

Recommended (not applied): `/services/blockchain-post-launch-support` → "recovery plan" in its incident response H2 or "What to Agree Before Launch" list (anchor "blockchain disaster recovery planning"). Owner approval; edits another page.

## Schema

Expected: Service, FAQPage (10 Questions), one BreadcrumbList (Home › Services › Blockchain Disaster Recovery Planning), Organization/WebSite from the layout, ImageObject for hero and OG. Confirmed in the render check (file 10).
