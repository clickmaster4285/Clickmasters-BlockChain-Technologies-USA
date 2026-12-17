# 05 — Cannibalization Audit

| Page | Its target | Risk | Handling |
|---|---|---|---|
| /services/cosmos-sdk-appchain-development | Cosmos SDK appchain development, IBC integration services (commercial) | Low: the blog is diagnostic and informational | The blog does not use "Cosmos SDK appchain development" in its title, H1 or H2s; it links to the service page twice with descriptive anchors |
| /technologies/cosmos-blockchain-development | Cosmos tech overview | Low | Linked under Related; no overview content duplicated |
| /process/cross-chain-bridge-architecture | Bridge architecture | None | Linked under Related |
| /howto/how-to-set-up-blockchain-monitoring | EVM monitoring | None (no IBC) | Linked once from the monitoring section |
| Other /blogs posts | — | None | No IBC or Cosmos posts exist |

A grep of content/, data/, app/ and components/ for "stuck packet", "hermes", "ibc relayer" and "relayer troubleshoot" (16 Dec 2026), excluding the Cosmos service package and this package, found only unrelated uses of "Hermes": a Knoxville nuclear test reactor, Pyth's Hermes price service, and the React Native Hermes engine. No IBC troubleshooting content exists elsewhere.
