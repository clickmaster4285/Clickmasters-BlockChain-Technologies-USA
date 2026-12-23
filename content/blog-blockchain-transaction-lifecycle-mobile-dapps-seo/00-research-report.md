# Research report: Blockchain Transaction Lifecycle in Mobile dApps

Prepared 23 December 2026. This report covers:

- the site audit and cannibalization check;
- keyword evidence;
- the SERP and competitor review;
- the content gap and the angle chosen;
- how the technical content was verified;
- what this research could not establish.

## 1. Site audit and cannibalization

The three target service pages are content pages:

- **`/services/web3-mobile-app-development`** (`content/web3-mobile-app-seo/05-…`) owns "Web3 mobile app development". It already covers, at summary level:
  - wallet connection and embedded wallets;
  - signing UX, with a one-paragraph "Honest status" bullet;
  - reading on-chain data;
  - multi-chain setup;
  - the backend's role, including push for on-chain events;
  - frameworks, security, store readiness and cost.
- **`/services/dapp-development`** owns "dApp development". Its "Transactions Users Can Follow" section has a state-to-copy table (preview, awaiting signature, pending, replaced, confirmed, failed) and a short paragraph on per-network confirmation.
- **`/services/crypto-wallet-push-notifications`** owns "crypto wallet push notifications". It covers:
  - which alerts to send;
  - "When to Alert: Pending, Confirmed and Final";
  - push privacy;
  - APNs/FCM delivery rules;
  - Web3 notification protocols;
  - a webhook-to-push handler.

Existing posts close to this topic, and what each one keeps:

| Page | Keeps | How this post differs |
|---|---|---|
| /blogs/walletconnect-deep-link-testing | The wallet handoff: deep links, cold starts, persisting pending requests, a 17-case failure matrix; one bullet says to watch the nonce | Linked; this post starts where that one ends (a hash exists) and builds the nonce, reorg and sync logic that post names in one line |
| /blogs/seedless-crypto-wallet-architecture | Wallet recovery, passkeys, biometrics, social recovery | Not repeated (the brief excludes recovery and authentication) |
| /blogs/ethereum-account-abstraction-erc-4337 | The UserOperation lifecycle, bundlers, paymasters | Linked; this post only covers how to track a UserOperation's status |
| /blogs/crypto-wallet-security-testing-checklist | Testing nonce handling, replacement, RPC failures and reorgs from a security-testing angle | Linked; this post is the build side |
| /blogs/blockchain-indexer-testing | Indexer correctness, parent hashes, replays | Linked for the activity-feed pipeline |
| /blogs/crypto-payment-reconciliation | Matching payments to orders | Not linked in the body; different intent |

No page targets "blockchain transaction lifecycle", "transaction lifecycle", "dropped and replaced transaction" or "stuck transaction".

The phrase "transaction lifecycle" appears only in planning files for `/services/web3-development-company` (an image and a section label), not as a target keyword.

**Intent split:**

- the service pages answer "who can build my mobile dApp, and what does it involve?";
- the deep-link post answers "why doesn't the wallet return to my app?";
- the push page answers "which alerts should we send, and how?";
- this post answers "how does my app know what really happened to a transaction, and keep every screen and alert consistent?".

## 2. Keyword evidence

No volume tool was available and no GSC export was provided. The evidence is presence-only autocomplete data plus Google Trends relative interest. **No volumes, difficulty or CPC figures are claimed.**

### Autocomplete: Google (US), YouTube and DuckDuckGo, 23 December 2026

| Candidate | Google | YouTube | DDG |
|---|---|---|---|
| **blockchain transaction lifecycle** | Yes, plus "diagram", "bitcoin transaction lifecycle", "blockchain transaction process" | "blockchain transaction life cycle" | Yes |
| transaction lifecycle in blockchain | Yes, plus "diagram", "in private blockchain" | Yes | Yes |
| ethereum transaction lifecycle | Yes | — | — |
| dapp architecture | Yes, plus "diagram" | Yes | Yes, plus "web3 dapp architecture" |
| dropped and replaced transaction | Yes | — | — |
| stuck transaction | Yes, plus "metamask", "transaction stuck in mempool" | "metamask transaction stuck" | — |
| ethereum transaction stuck | "stuck pending" | — | — |
| transaction finality | "in blockchain", "ethereum transaction finality", "solana transaction finality" | — | — |
| ethereum reorg | Yes, plus "history", "tracker", "block reorg" | — | — |
| replacement transaction underpriced / nonce too low | Yes, with wallet-name variants | Yes (underpriced) | Yes (underpriced) |
| track ethereum transaction | Yes, plus variants | Yes | Yes |
| web3 wallet integration | Yes | — | — |
| web3 mobile app development | Yes (owned by the service page) | — | — |
| blockchain mobile app development | Yes, plus "company" | — | Yes |
| mobile dapp development | Only generic "mobile app development" | Generic | Generic |
| web3 app architecture, mobile dapp architecture, web3 mobile app architecture, mobile crypto wallet integration, blockchain transaction notifications, web3 push notifications | None or generic | None | Generic |

### Google Trends (US, 5 years, relative 0–100 within each comparison)

- **Set 1:**
  - stuck transaction 11.1
  - web3 mobile app development 0.1
  - dapp architecture 0.0
  - blockchain transaction lifecycle 0.0
  - ethereum transaction status 0.0
- **Set 2:**
  - transaction lifecycle 4.5
  - web3 app development 1.3
  - how to build a dapp 0.0
  - react native web3 0.0
  - dropped and replaced transaction 0.0

"stuck transaction" includes non-crypto meanings (banking and games appear in its autocomplete). A 0 or 0.1 means too little volume to register against the stronger terms. It is not proof of zero searches.

### Keyword decision

- **Primary: blockchain transaction lifecycle.** It is confirmed on all three autocomplete sources (with "diagram" variants that suggest learning intent), it matches the article's core, and no page on the site owns it. The brief's primary candidates were rejected:
  - "Web3 mobile app development" is owned by the service page, which would be cannibalized;
  - "mobile dApp development" has no specific autocomplete;
  - "Web3 app architecture" has no autocomplete.
- **Secondary (7):**
  - Ethereum transaction lifecycle;
  - dApp architecture;
  - dropped and replaced transaction;
  - Ethereum transaction stuck pending;
  - transaction finality in blockchain;
  - Ethereum reorg;
  - Web3 wallet integration.
- **Long-tail (7), used as FAQ and section questions:**
  - how do mobile dApps handle blockchain transactions;
  - handling pending and failed transactions in mobile dApps;
  - why is my transaction stuck as pending;
  - what does dropped and replaced mean;
  - can a confirmed transaction be reversed;
  - should push notifications show transaction status;
  - mobile app architecture for decentralized applications.

  Most long-tail phrasings come from the brief and showed no autocomplete demand. "Why is my transaction stuck" and "dropped and replaced" are supported by the related autocomplete above.
- **Semantic entities:** nonce, mempool, receipt status, `eth_getTransactionCount`, `eth_getTransactionReceipt`, `safe`/`finalized` block tags, reorg, viem `waitForTransactionReceipt`, EIP-2831, ERC-4337/ERC-7769 UserOperation receipts, Solana `getSignatureStatuses`/commitment/blockhash expiry, APNs, FCM, Doze, background tasks, idempotency key, versioned events.
- **Search intent:** informational and technical: a developer or product lead learning how transactions progress and how to handle each state in an app. There is a commercial follow-on for teams that want it built.

## 3. SERP and competitor review

Searches run 23 December 2026 (US web search) for:

- "blockchain transaction lifecycle";
- "handling dropped and replaced transactions dapp pending transaction tracking nonce";
- "web3 mobile app architecture wallet transaction status push notifications";
- "dapp transaction status UX pending confirmed failed best practices";
- "web3 mobile app development architecture transaction status wallet integration guide".

**What ranks for "blockchain transaction lifecycle":** mostly protocol documentation, each describing its own chain's lifecycle from the network's side. Examples:

- Avalanche: https://docs.avax.network/academy/blockchain/blockchain-fundamentals/04-tx-ordering-through-consensus/xx-tx-lifecycle
- Sui: https://docs.sui.io/develop/transactions/transaction-lifecycle
- Cosmos: https://docs.cosmos.network/main/learn/beginner/tx-lifecycle
- Substrate, Monad, Linea and Starknet docs.

The rest is tutorial sites (https://www.tpointtech.com/blockchain-transaction-lifecycle, 200, about 3,200 words, generic and conceptual) and course pages (Cyfrin Updraft returned 429).

Pages reviewed for the app-side intent:

| URL | Status 23 Dec | What it is | Gap |
|---|---|---|---|
| https://www.alchemy.com/docs/ethereum-transactions-pending-mined-dropped-replaced | 200 | Vendor doc (about 1,500 words): mempool, nonce, pending/mined/dropped, dropped & replaced; ends with a Mempool Watcher pitch | No app architecture, reorgs, mobile, or keeping status in sync |
| https://viem.sh/docs/actions/public/waitForTransactionReceipt | 200 | API reference: `onReplaced` (repriced/cancelled/replaced), `replacement`, confirmations | A client-side wait loop; does not address background suspension, server ownership or notifications |
| https://eips.ethereum.org/EIPS/eip-2831 | 200 | Proposal for wallet replacement events (Stagnant) | Not adopted; confirms the problem |
| https://www.chainscorelabs.com/guides/core-blockchain-concepts-and-architecture/transaction-lifecycle/how-to-design-transaction-confirmation-ux | 200 | About 5,600 words on pre-signing confirmation UX: simulation, risk, gas | Pre-signing only; nothing after the hash (replacement, reorg, mobile sync) |
| https://docs.walletconnect.com/wallets/more/best-practices | 200 | Wallet-side checklist: messages, mobile linking, latency | Wallet builders, not dApp transaction tracking |
| https://medium.com/tanooki-labs/web3-ux-transaction-statuses-b828afe8d7af | 200 | About 1,000 words of design notes on status visuals | No engineering |
| https://docs.metamask.io/sdk/guides/handle-transactions | 200 | SDK guide: send, then poll the receipt status | No replacement, reorg or mobile background handling |

Three URLs surfaced by search were not fetchable and are not cited:

- the Blocknative cancelled-transactions and lifecycle posts (404);
- the Stackademic transaction UX post (403; its headline statistic was unsourced);
- the Etherscan dropped & replaced FAQ (404).

**Gap:** no reviewed page covers:

- server ownership of status, forced by iOS and Android background limits;
- nonce-based replacement detection combined with reorg detection in one reconcile step;
- "dropped" not being final on EVM chains (while it is provable on Solana);
- versioned events with idempotency keys, so the screen, the feed and push cannot disagree or go backwards;
- the three delivery channels (foreground stream, push, resume catch-up);
- tests that reproduce speed-up, cancel, drop with rebroadcast, revert and reorg on a real node.

**The structure is original.** It follows the transaction's path after the hash (status owners → states → detection → tracker → delivery → trust → other chains → UX → tests), not any competitor's outline.

## 4. Verification of the technical content

`code/tracker.mjs` has no dependencies. `code/tracker.test.mjs` runs 7 node:test integration tests against a real Hardhat 2.26.3 node through viem 2.58.15. All 7 pass:

- confirmation reaching finality;
- speed-up (repriced);
- cancel;
- drop, then rebroadcast;
- revert;
- reorg (via `evm_snapshot` / `evm_revert`);
- duplicate and stale-update guards.

The replacement classification matches viem's `getReplacementReason`, read from the installed `viem@2.58.15` source. viem's default `cacheTime` was also read from its source. It caused a real failure in the first test run, which the article reports.

## 5. Limitations

- No search volumes. Search Console or a paid tool is needed to confirm demand.
- SERP positions were not recorded, because personalised results are unreliable. The competitor list reflects pages found for the target terms.
- The tracker was tested on a local development node, not on a public network or with real wallets. The article recommends testnet and device testing before launch.
- Solana and ERC-4337 sections are based on documentation only. They are not covered by the tests.
- solana.com rate-limited fetches (429), so the Solana documentation was read from its published GitHub source. That source describes `confirmed` as equal to `finalized`. Anza's docs attribute this to Alpenglow, and the article tells readers to check which consensus their cluster runs.
