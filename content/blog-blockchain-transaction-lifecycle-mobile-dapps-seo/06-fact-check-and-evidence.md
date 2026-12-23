# Fact-check and evidence: Blockchain Transaction Lifecycle in Mobile dApps

Checked 23 December 2026. Every factual claim on the page has a source below, or is the output of the article's own code in `code/`.

## Claims and sources

| Claim on the page | Source | Status |
|---|---|---|
| iOS: the system decides when a background push launches the app, which then has up to 30 seconds | Apple, "Choosing background strategies for your app" (read via the documentation JSON API) | Verified |
| Android Doze "suspends network access"; use FCM for messages while idle | Android Developers, "Optimize for Doze and App Standby" | Verified |
| Finalized: "supermajority link between two checkpoints"; reverting requires "a majority slashing of stakers" | ethereum.org, proof-of-stake | Verified (quoted) |
| JSON-RPC block tags include `safe` and `finalized` | ethereum.org JSON-RPC API | Verified |
| Geth `newHeads` "can emit multiple headers on the same height" during a reorg | Geth docs, real-time events | Verified (quoted) |
| EIP-2831 proposed replacement events; replaced transactions are "near impossible to track"; status Stagnant | eips.ethereum.org/EIPS/eip-2831 | Verified (quoted) |
| viem classifies replacements as repriced, cancelled or replaced, and uses `eth_getTransactionBySenderAndNonce` where supported, otherwise scanning blocks | viem docs page and the installed viem@2.58.15 source (`getReplacementReason`) | Verified |
| viem caches `eth_blockNumber` for up to the polling interval by default | viem source: `cacheTime = parameters.cacheTime ?? Math.min(pollingInterval, floor(blockTime / 2))`; docs page for the public client | Verified; reproduced as a real test failure |
| A reverted transaction is included, has status `0x0` and is charged | Alchemy, pending, mined, dropped and replaced | Verified |
| A dropped transaction can be rebroadcast and mined | Test "dropped is not final" (Hardhat `hardhat_dropTransaction`, then `sendRawTransaction` of the same bytes) | Own test, passing |
| `eth_getUserOperationReceipt` returns null until included; the receipt has `success`, a revert reason and the bundle `receipt` | ERC-7769 | Verified |
| Solana: expiry after the blockhash is more than 150 blocks old, "about 30 seconds at 200ms slots", "can never be processed"; `getSignatureStatuses` returns `confirmationStatus`; `confirmed` equals `finalized`; durable nonces avoid expiry | solana-foundation/solana-com GitHub source `apps/docs/content/docs/en/core/transactions/confirmation.mdx` (solana.com returned 429) | Verified (quoted) |
| Under Alpenglow, confirmed and finalized are equivalent; Tower BFT differed | Anza docs, commitments | Verified |
| Hardhat methods `evm_setAutomine`, `hardhat_dropTransaction`, `evm_snapshot`, `evm_revert`, `hardhat_mine` | Hardhat Network reference; used in the passing tests | Verified |
| "Nonce too low" and "replacement transaction underpriced" are common wallet errors | Google autocomplete (wallet-name variants), 23 Dec 2026 | Shows the phrases are searched; their meaning follows from the EVM nonce rules above |

## Claims deliberately not made

- No latency, battery, cost or reliability figures for any approach.
- No claim that any named wallet or SDK has a specific bug.
- No statement of how long any specific L2 takes to finalize. The article says to set the rule per chain from that chain's documentation.
- No client case studies or results.
- No statistics from the Stackademic post (unsourced, and the page returned 403).

## Owner flags

1. The tracker is a tested reference design. It is not audited and has not been run on a public network or with real wallets.
2. The dApp development page's back-link sentence says pending transactions "survive the app being closed" on mobile. This describes the recommended design and matches the existing "Pending transactions survive a page refresh" claim.
