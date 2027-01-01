# Blog package: Blockchain Land Registry Development

- **URL:** /blogs/blockchain-land-registry-development
- **Primary keyword:** blockchain land registry
- **Supports:** /services/enterprise-blockchain-solutions, /services/enterprise-blockchain-governance, /services/blockchain-consulting
- **Angle:** the registry's own work. A ledger proves what was decided; it does not decide who owns land.
- **Status:** implemented locally on 30 December 2026. Not deployed when written.

Files: `00-research-report.md`, `06-fact-check-and-evidence.md`, `10-images.md`, `11-page-content.md`, `code/` (`.txt` so the site's tsc ignores them; needs solc 0.8.28, ganache 7.9.2, ethers 6). Run `compile.cjs`, then `migrate.test.mjs`, then `ledger.test.mjs` with `GROUP=a` and `GROUP=b`.
