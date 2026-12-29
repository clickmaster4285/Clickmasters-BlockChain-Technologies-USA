---
path: /process/crypto-wallet-key-management
keywords:
label: A special case
---

## Validator Signing Keys Need a Different Plan

The controls above protect keys that move funds. Ethereum validator keys work differently. A validator has a signing key, which stays online to sign blocks and attestations, and separate withdrawal credentials, which control where the stake goes ([ethereum.org](https://ethereum.org/developers/docs/consensus-mechanisms/pos/keys/)).

| Question | Wallet key | Validator signing key |
|---|---|---|
| Is a second live copy safe? | It widens the theft risk, but two copies can sign | No. Two active copies can sign conflicting messages and get the validator slashed |
| Is a key backup enough to recover? | Yes, if the backup is complete and protected | No. The new signer also needs the record of what the key has already signed |
| What should failover do? | Switch to a standby signer under your approval policy | Prove the old signer is off, then start one replacement |

If you hold both kinds of key, write separate recovery procedures for them. Our guide to [validator key recovery and signing history](/blogs/ethereum-validator-disaster-recovery) covers the second column in detail.
