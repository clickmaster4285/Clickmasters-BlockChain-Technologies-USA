# 06 — Fact check (12 Dec 2026)

| Claim | Source | Status |
|---|---|---|
| SLIP-0010: Ed25519 supports only hardened derivation | github.com/satoshilabs/slips slip-0010.md | Verified |
| BIP-39 / BIP-32 publish test vectors | BIP-39, BIP-32 | Verified (standard documents) |
| Secure Enclave supports only NIST P-256 keys | Apple developer docs (search result text, DTS forum) | Verified |
| StrongBox supports P-256 among a subset of algorithms; no secp256k1 | developer.android.com/privacy-and-security/keystore | Verified |
| EIP-712 domain includes chainId and verifyingContract | EIP-712 | Verified (earlier session) |
| ERC-4337 is Final; EntryPoint singleton; handleOps; validateUserOp; validatePaymasterUserOp | eips.ethereum.org/EIPS/eip-4337 | Verified |
| EntryPoint versions v0.6–v0.9 deployed | github.com/eth-infinitism/account-abstraction/releases | Verified |
| Solana transactions expire with their recent blockhash (~150 blocks) | solana.com/docs/core/transactions/confirmation | Verified (seconds vary; post gives no seconds) |
| Nodes require a minimum fee increase for EVM replacement | Client behaviour (Geth price bump) | Stated generally, no figure |
| Malicious wallet-connection library update drained users | Public incident (Dec 2023 npm compromise of a wallet connect kit) | Stated generally, no names or amounts |

No benchmarks, test results, client names or outcomes are claimed.
