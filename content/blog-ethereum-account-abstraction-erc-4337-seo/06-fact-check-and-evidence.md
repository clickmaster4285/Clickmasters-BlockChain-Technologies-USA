# Fact check and evidence: Ethereum account abstraction (checked 17 Dec 2026)

Every technical statement in 11-page-content.md maps to a row here. Sources are primary (EIP/ERC text and the
eth-infinitism reference implementation) unless marked as vendor documentation.

| Claim in article | Source |
|---|---|
| ERC-4337 Final, created 2021-09-29, requires EIP-712 and EIP-7702; title "Account Abstraction Using Alt Mempool" | https://eips.ethereum.org/EIPS/eip-4337 |
| EIP-7702 Final (Core), "Set Code for EOAs", tx type 0x04, authorization list [chain_id, address, nonce, y_parity, r, s], delegation indicator 0xef0100 || address, chain ID 0 = any chain, zero address clears code, delegated EOAs can still originate transactions | https://eips.ethereum.org/EIPS/eip-7702 |
| EIP-7702 security notes: storage collisions (ERC-7201), front-running initialization (sign initial calldata), tx.origin assumptions break, poorly implemented delegate can give near complete control | EIP-7702 Security Considerations |
| Pectra activated on mainnet 7 May 2025 | https://ethereum.org/en/roadmap/pectra/ |
| ERC-7562 status Review; validation scope rules enforced off-chain by bundlers; blocked opcodes (e.g. TIMESTAMP, NUMBER, BLOCKHASH, ORIGIN); storage rules; reputation (OK/THROTTLED/BANNED); unstaked paymaster may not return a context (EREP-050); MIN_UNSTAKE_DELAY 1 day; alternate mempool definition | https://eips.ethereum.org/EIPS/eip-7562 |
| UserOperation (RPC) fields and PackedUserOperation on-chain fields; accountGasLimits and gasFees packing; factory may be 0x7702 flag | EIP-4337 |
| validateUserOp signature; validationData = authorizer (0 valid, 1 failed, or address), validUntil, validAfter; SHOULD return SIG_VALIDATION_FAILED on mismatch; missingAccountFunds; userOpHash covers userOp (except signature), EntryPoint and chainId | EIP-4337 |
| Nonce = 192-bit key + 64-bit sequence, validated by EntryPoint; new key can start at any time | EIP-4337 |
| handleOps: verification loop then execution loop; failed validation skips at least that op and may revert entirely | EIP-4337 |
| Unused gas penalty 10% of unused callGasLimit and paymasterPostOpGasLimit, only when ≥ 40,000 unused | EIP-4337; v0.8.0 release notes |
| Execution revert: UserOperationEvent success=false, actualGasCost paid by account or paymaster; PostOpMode "paymaster still has to pay for gas" | eth-infinitism IEntryPoint.sol; EIP-4337 |
| Factory uses CREATE2; counterfactual address via getSenderAddress; factory must check calls come from senderCreator | EIP-4337; v0.8.0 notes |
| Paymaster interface validatePaymasterUserOp / postOp; deposit separate from stake; stake never slashed, enforced by bundlers | EIP-4337 |
| Bundler: handleOps(ops, beneficiary), beneficiary paid gas fees; MUST drop op if simulation reverts; preVerificationGas "Extra gas to pay the bundler" | EIP-4337 |
| Bundler RPC methods eth_sendUserOperation, eth_estimateUserOperationGas, eth_getUserOperationByHash, eth_getUserOperationReceipt, eth_supportedEntryPoints (ERC-7769, Draft) | https://eips.ethereum.org/EIPS/eip-7769 |
| eip7702Auth accepted alongside UserOperation; bundler adds authorizations to a type 0x04 bundle; 7702-delegated EOA only as sender | EIP-4337; ERC-7562 AUTH rules |
| EntryPoint versions: v0.6 (Apr 2023), v0.7 (Feb 2024, packed struct, unused-gas penalty), v0.8 (Mar 2025, native 7702, EIP-712 userOpHash, 40k threshold), v0.9 (Nov 2025, latest, ABI-compatible with v0.8/v0.7, paymasterSignature, block-number validity, initCode ignored if account exists) | https://github.com/eth-infinitism/account-abstraction/releases |
| ERC-1271 isValidSignature (Final); ERC-7579 modular accounts (Draft) | eips.ethereum.org 1271, 7579 |
| OpenZeppelin Contracts: Account (5.4.0), ERC-7821 batch execution, signers incl. P256/WebAuthn (5.5.0), default EntryPoint v0.9 (5.6.0), Paymaster implementations (5.7.0) | OpenZeppelin CHANGELOG (vendor/library docs) |
| Pimlico: still need bundler and paymaster with 7702; social recovery/multisig limits under 7702 | https://docs.pimlico.io/guides/eip7702/erc4337-vs-eip7702 (vendor) |
| Alchemy gas policies: spending limits per sender/transaction, sender allowlist, webhook approval | Alchemy docs (vendor) |
| Provider network and EntryPoint support published per provider (e.g. Pimlico supported chains) | https://docs.pimlico.io/guides/supported-chains |
| Foundry fuzz and invariant testing | https://getfoundry.sh/forge/fuzz-testing ; /invariant-testing |

## Not verified, therefore not used
- Adoption counts (ethereum.org's "26 million smart accounts", "170 million UserOperations") — unverified, not used.
- Bundler profit from priority-fee spread — only beneficiary reimbursement is stated.
- Explicit official sentence that an EOA key "keeps full control" after 7702 — article states only what follows from the spec (the key still signs transactions and can sign a new authorization).
- A "recommended" EntryPoint version — article says v0.9 is the latest release and to check what your providers support.
- EntryPoint bytecode/addresses — no addresses printed; readers pointed to release notes and audit reports.
- Stackup's service status — not mentioned.

## Phase 8 re-verification (17 December 2026, after the article was written)

14 high-risk claims re-checked on the primary sources (EIP-4337, EIP-7702, ERC-7562, ERC-7769, eth-infinitism releases, docs.erc4337.io, Pimlico, EIP-7951), plus the GitHub releases API and ethereum.org.

| Claim | Result | Change made |
|---|---|---|
| postOp gas not estimated | Supported, but the sentence is in ERC-7769, not ERC-4337 | Article now attributes it to the bundler API specification (ERC-7769) |
| Unused-gas penalty | v0.7 notes: 10% on unused execution gas; v0.8: not below 40,000; current EIP-4337 also covers paymasterPostOpGasLimit | Table row reworded to separate version history from current spec |
| postOp revert outcome | v0.7 notes: if postOp reverts, the account's callData also reverts and the paymaster still pays for execution. "Bundler still paid / deposit" wording was not supported | Table row corrected |
| tx.origin caution | EIP-7702 says the "msg.sender is an EOA" use is NOT affected; the sandwich-attack and reentrancy uses break. Earlier record above overstated this | Bullet corrected to sandwich/reentrancy |
| EntryPoint release years | GitHub API published_at: v0.6 2023-04-24, v0.7 2024-02-22, v0.8 2025-03-26, v0.9 2025-11-16 | None |
| Fusaka date | ethereum.org: "Fusaka went live on December 3, 2025" | None |
| ERC-4337 Final + requires EIP-7702; userOpHash; 2D nonces; ERC-7562 Review, banned opcodes, 1-day unstake delay, no slashing, unstaked paymaster context; ERC-7769 Draft + methods; shared mempool on Ethereum/Arbitrum/Optimism; Pimlico 7702 statements; EIP-7951 Final; v0.8/v0.9 features | Supported | None (v0.8 factory senderCreator check is a SHOULD; article already says "should") |
