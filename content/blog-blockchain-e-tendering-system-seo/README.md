# Blog package: Blockchain E-Tendering System

- **URL:** /blogs/blockchain-e-tendering-system
- **Primary keyword:** blockchain e-tendering system
- **Supports:** /services/enterprise-blockchain-solutions, /services/hyperledger-fabric-network-setup, /services/smart-contract-development
- **Angle:** what really keeps a bid sealed. A ledger proves the rules were followed; encryption and split keys do the sealing; people decide.
- **Status:** implemented locally on 30 December 2026. Not deployed when written.

Files: `00-research-report.md`, `06-fact-check-and-evidence.md`, `10-images.md`, `11-page-content.md`, `code/` (`.txt` so the site's tsc ignores them; needs solc 0.8.28, ganache 7.9.2, ethers 6, @noble/curves 1.2). Run `compile.cjs`, then `seal.test.mjs`, then `ledger.test.mjs` with `GROUP=a`, `b` and `c`.
