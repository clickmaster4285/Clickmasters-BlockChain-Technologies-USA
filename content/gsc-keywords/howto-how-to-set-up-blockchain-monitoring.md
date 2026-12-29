---
path: /howto/how-to-set-up-blockchain-monitoring
keywords:
label: Beyond contracts
---

## Monitoring Nodes and Validators, Not Only Contracts

The three layers above watch transactions and contracts. If you run your own infrastructure, add alerts for the machines behind it:

- **Nodes:** sync status, peer count, disk space, and whether the consensus client can reach its execution client.
- **Clocks:** time offset on every host. Consensus duties depend on accurate time.
- **Validators:** missed attestations and proposals, a change in slashed status, and any refusal by the client to sign.
- **Old hosts:** a validator process appearing on a machine that should not have one.

A validator alert needs a different response from a contract alert. Restarting on a spare server is the obvious reaction, and it can put two signers on the network with one key. Before anyone acts on a missed-attestation alert, agree on the [checks to run before a validator failover](/blogs/ethereum-validator-disaster-recovery).
