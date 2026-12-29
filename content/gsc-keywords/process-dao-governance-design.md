---
path: /process/dao-governance-design
keywords:
label: Next step
---

## From Governance Parameters to a Working Platform

The settings above take effect only through the contracts that enforce them. Before you deploy, check three points where the parameters and the platform meet:

- **Quorum is measured against total supply** in the common OpenZeppelin setup, and undelegated treasury tokens count in that total. Compare your quorum with the votes that are delegated today.
- **Time settings use the token's clock.** Some tokens count blocks and others count seconds, so confirm the unit before you enter a voting period.
- **The timelock should be the only owner of what the DAO controls.** A leftover admin role lets someone act without a vote.

Our guide to [DAO voting and execution architecture](/blogs/dao-governance-platform-architecture) follows one proposal through the token, Governor, timelock and interface.
