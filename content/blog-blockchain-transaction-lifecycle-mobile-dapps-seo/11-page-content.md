<!--
PAGE METADATA (for implementation — not visible copy)
Source: research in 00-research-report.md (site overlap, keyword evidence, SERP and competitor review, gap); fact-check in 06-fact-check-and-evidence.md
Page type: blog post (engineering guide for Web3 founders, product managers, mobile and blockchain engineers, CTOs), category Guides
SEO title: Blockchain Transaction Lifecycle in dApps (renders as "Blockchain Transaction Lifecycle in dApps | ClickMasters", 56 chars, 504px)
Meta description: Blockchain transaction lifecycle in mobile dApps: track pending, replaced, dropped, reverted and reorged transactions with one status for app and push.
URL: /blogs/blockchain-transaction-lifecycle-mobile-dapps
Breadcrumb: Home › Blog › Blockchain Transaction Lifecycle in Mobile dApps
Primary keyword: blockchain transaction lifecycle; secondary: Ethereum transaction lifecycle, dApp architecture, dropped and replaced transaction, Ethereum transaction stuck pending, transaction finality in blockchain, Ethereum reorg, web3 wallet integration
Supports: /services/web3-mobile-app-development (keeps "Web3 mobile app development"), /services/dapp-development (keeps "dApp development"), /services/crypto-wallet-push-notifications (keeps "crypto wallet push notifications")
Not targeted (owned elsewhere): the wallet handoff and deep links (/blogs/walletconnect-deep-link-testing), push delivery, privacy and the webhook handler (/services/crypto-wallet-push-notifications), transaction-state copy and pre-signing UX (/services/dapp-development), wallet recovery and authentication (/blogs/seedless-crypto-wallet-architecture), the UserOperation lifecycle (/blogs/ethereum-account-abstraction-erc-4337), indexer correctness (/blogs/blockchain-indexer-testing)
Code: content/blog-blockchain-transaction-lifecycle-mobile-dapps-seo/code/ (7 node:test integration tests pass against a Hardhat 2.26.3 node through viem 2.58.15). Not audited; not run on a public network.
-->

# Blockchain Transaction Lifecycle in Mobile dApps: Pending, Replaced, Dropped, Reverted and Reorged

A user taps "Swap", approves in their wallet, comes back to your app and locks the phone. Twenty seconds later the transaction is in a block. Two minutes later they open a push notification that says it went through. What the app shows at each of those moments depends on how it tracks the transaction after the wallet hands back a hash.

Most Web3 wallet integration guides stop when the wallet returns a hash. That is where tracking starts, and where mobile dApps most often get things wrong:

- A user speeds up a transaction in their wallet, and the app shows "Pending" forever, because it is watching the old hash.
- A transaction is dropped from the mempool, and the app still shows a spinner.
- A block is reorganized, and the app keeps saying "Confirmed".
- A push notification says "Received" while the in-app activity feed still says "Pending".

This guide covers the blockchain transaction lifecycle from the app's side. It explains each state a transaction can reach, how to detect each one reliably, and how to keep the screen, the activity feed and push notifications in agreement on a phone that is often asleep. The code comes from a small tracker we wrote for this article and tested against a real Ethereum development node. Three related topics have their own pages and are only linked here:

- getting the user to the wallet and back is covered in [testing WalletConnect deep links](/blogs/walletconnect-deep-link-testing);
- delivering alerts through APNs and FCM is covered on our [crypto wallet push notifications](/services/crypto-wallet-push-notifications) page;
- the screens and copy for each state are part of our [dApp development](/services/dapp-development) approach.

## Where a Transaction's Status Lives in a Mobile dApp

In a mobile dApp, at least five components each hold an opinion about a transaction's status, and they can disagree:

| Component | What it knows | Why it can be wrong |
|---|---|---|
| The wallet | That the user signed and, usually, that it broadcast the transaction | It does not reliably tell your app about later speed-ups or cancels |
| The mobile app | What it last saw | It is suspended or killed in the background, and its connection drops |
| Your backend tracker | What the chain said on its last check | Only as current as its last check |
| RPC nodes and indexers | The chain as that node currently sees it | Nodes lag behind each other, and recent blocks can be reorganized |
| Push notifications | Whatever your backend sent | Delivery is not guaranteed, notifications can arrive out of order, and the payload is old by the time the user taps it |

The design rule that follows: **one component decides the status, and every other component reads it.** In a mobile dApp, that component is a backend tracker, for a reason the phone's operating system makes for you.

Neither iOS nor Android lets an app keep a socket open to a blockchain node while it is in the background:

- **iOS** gives a backgrounded app short, system-scheduled windows. A background push launches the app when "the system decides", and the app then has up to 30 seconds to finish its work ([Apple, choosing background strategies](https://developer.apple.com/documentation/backgroundtasks/choosing-background-strategies-for-your-app)).
- **Android's Doze mode** "suspends network access" and defers jobs until maintenance windows. Android's guidance is to use Firebase Cloud Messaging if an app needs messages while idle ([Android Developers, Doze and App Standby](https://developer.android.com/training/monitoring-device-state/doze-standby)).

A `waitForTransactionReceipt` loop inside the app works while the screen is on and stops when the app is suspended. The phone can watch while it is awake, but the backend has to own the record.

This is the core of a reliable [dApp architecture](/services/dapp-development) on mobile:

- the app sends every transaction hash it receives from the wallet to your backend;
- a tracker on the backend reconciles each one against the chain until it can no longer change;
- every change is published as a versioned event;
- the screen, the activity feed and push notifications all render those same events.

It is one of the first things we design on a [mobile Web3 app](/services/web3-mobile-app-development) project, because every later screen that shows money moving depends on it.

## The Blockchain Transaction Lifecycle, as Your App Sees It

Protocol documentation describes the lifecycle from the network's side: create, sign, broadcast, validate, include, finalize. An app needs a different view. For Ethereum and other EVM chains, the transaction lifecycle ends in one of these outcomes, and your tracker has to tell them apart:

| Status | What happened | What it proves | Can it still change? |
|---|---|---|---|
| Pending | The hash is known and the sender's nonce has not been used yet | Nothing beyond "not yet" | Yes |
| Confirmed | A receipt exists with status success | The call executed in a block | Yes, until final: a reorg can remove the block |
| Reverted | A receipt exists with status reverted | The transaction was included, its execution failed, and the fee was paid | Yes, until final |
| Replaced | Another transaction with the same sender and nonce was mined | The original will never execute | Only through a reorg of the replacement's block |
| Dropped | Nodes no longer have the transaction, and its nonce is unused | Only that it is not currently pending | Yes: anyone holding the signed transaction can rebroadcast it |
| Final | Any included outcome past the chain's finality rule | The result is settled | No |

Two distinctions in that table cause most of the bugs:

- **"Reverted" is not "failed to send".** A reverted transaction was mined, appears on explorers and cost the user a fee. Showing "Transaction failed, nothing happened" is wrong. The user paid, and the screen should say so.
- **"Dropped" is not final on EVM chains.** Nothing makes a dropped transaction invalid. If the user, a wallet or anyone else rebroadcasts the same signed bytes, it can return to the pool and be mined. It becomes impossible only once its nonce has been used by another transaction. Our tests include this case: a transaction removed from the pool, marked dropped, then rebroadcast, becomes pending again and is confirmed.

"Final" is a property of the other states, not a separate state. On Ethereum, a block becomes finalized when it is part of a chain with "a supermajority link between two checkpoints", and a finalized block cannot be reverted "without a majority slashing of stakers" ([ethereum.org, proof-of-stake](https://ethereum.org/developers/docs/consensus-mechanisms/pos/)). JSON-RPC exposes this through the `safe` and `finalized` block tags ([ethereum.org JSON-RPC](https://ethereum.org/developers/docs/apis/json-rpc/)). On chains without finality tags, you choose a confirmation depth per chain and per type of action.

## Detecting Dropped and Replaced Transactions by Nonce

On an EVM chain, every transaction from an account carries a nonce. Each nonce can be used once, in order. When a user taps "Speed up" or "Cancel" in their wallet, the wallet sends a new transaction with the same nonce and a higher fee, and only one of the two can ever be mined. The two transactions have different hashes, so an app that watches only the original hash never sees an outcome. Its spinner keeps turning after the user's money has already moved.

[EIP-2831](https://eips.ethereum.org/EIPS/eip-2831) proposed a wallet event that would announce replacements, because, in its own words, a replaced transaction "is near impossible to track". The proposal is marked Stagnant, so you cannot rely on wallets sending it. Your tracker has to work it out from the chain, in this order:

1. **Look for a receipt for the original hash.** If one exists, the transaction was confirmed or reverted, and nothing else matters.
2. **Compare the account's mined nonce with the transaction's nonce.** Call `eth_getTransactionCount` at `latest`. If the count is greater than our nonce, some transaction used that nonce. Since it was not ours (step 1), ours was replaced.
3. **Find the replacement** with that sender and nonce. viem uses `eth_getTransactionBySenderAndNonce` where the node supports it. Otherwise it scans blocks from the one where tracking started ([viem, waitForTransactionReceipt](https://viem.sh/docs/actions/public/waitForTransactionReceipt)). Then read the replacement's receipt, because the user's real outcome is whether the replacement succeeded.
4. **Classify the replacement.** Our tracker uses the same rules as viem's source:
   - **repriced:** same recipient, value and calldata; a speed-up.
   - **cancelled:** a zero-value transaction to the sender's own address.
   - **replaced:** anything else.
5. **If the nonce is unused, ask whether any node still has the transaction.** If one does, it is pending. If none has for longer than a grace period, mark it dropped, but keep checking it at a lower frequency.

Two wallet errors that users screenshot and send to support come straight from this nonce model:

- **"nonce too low"**: the wallet tried to send with a nonce that is already used;
- **"replacement transaction underpriced"**: a replacement was sent without a high enough fee increase.

Both are worth translating in your app's error handling. They do not mean the user's funds are lost.

## Reverted Transactions: Included, Failed and Paid For

A transaction that runs out of gas or hits a `revert` in a contract is still included in a block. Its receipt has `status` `0x0`, the fee is charged, and the state changes are rolled back ([Alchemy, pending, mined, dropped and replaced transactions](https://www.alchemy.com/docs/ethereum-transactions-pending-mined-dropped-replaced)). Three practical points for mobile apps:

- **Simulate before the wallet opens.** Most reverts can be caught before signing: an expired quote, a slippage limit, an insufficient allowance. The [dApp development](/services/dapp-development) page covers pre-signing simulation and fee previews. Simulation cannot catch everything, because state changes between simulation and inclusion.
- **Decode the reason on the backend.** Re-running the call at the parent block, or using a tracing method where your provider offers one, gives the revert reason. Map known contract errors to messages a user can act on.
- **Show the fee that was spent.** "Your swap didn't go through because the price moved more than your 0.5% limit. The network fee of $0.42 was still charged." That is honest, and it heads off the support ticket.

## Reorgs and Finality: When "Confirmed" Can Change

Recent blocks can be replaced. Geth's documentation notes that its `newHeads` subscription "can emit multiple headers on the same height" when the chain reorganizes ([Geth, real-time events](https://geth.ethereum.org/docs/interacting-with-geth/rpc/pubsub)). If your tracker saw a receipt in block 1,000 and that block is later replaced, the receipt may be gone, or the transaction may be in block 1,001 with a different result.

The check is cheap:

- **Store the block hash** with every confirmed, reverted or replaced status, not only the block number.
- **On each check, compare it** with the canonical hash at that height. If the hashes differ, emit a `reorged` event, clear the inclusion data and evaluate the transaction again from the start.
- **Stop checking only at finality.** Use the `finalized` tag where the chain supports it, or your confirmation depth where it does not.

On the phone, this means "Confirmed" and "Final" can be two different labels, or one label that waits. The [push notifications](/services/crypto-wallet-push-notifications) page sets out which alerts can go out on inclusion and which should wait for finality. The rule that matters for tracking is simpler: **anything your business acts on, such as crediting a balance, shipping an order or unlocking content, waits for the final status, never the first receipt.** Rollups and other chains each define their own finality, so set the rule per chain from that chain's documentation rather than using one confirmation count everywhere.

## The Tracker: One Function for Every Status

The reference tracker is a single function. It takes a stored record, reads the chain through an injected RPC adapter and returns the updated record plus any events. It has no framework dependency, so it can run in a backend worker, a serverless job or, for a quick check while the screen is open, in the app itself. Abridged:

```js
export async function reconcile(rec, rpc, rules, now = Date.now()) {
  if (rec.final) return { rec, events: [] }; // nothing can change any more
  const events = [];
  let next = { ...rec };
  const head = await rpc.blockNumber();
  const finalized = await rpc.finalizedNumber(); // null if the chain has no tag
  const isFinal = (n) =>
    finalized != null ? n <= finalized : head - n + 1 >= rules.confirmations;

  // 1. Reorg: is the block we recorded still the canonical one?
  if (next.blockHash && (await rpc.blockHash(next.blockNumber)) !== next.blockHash) {
    events.push(event(next, "reorged", { lostBlock: next.blockNumber }));
    next = { ...next, state: S.PENDING, blockNumber: null, blockHash: null, replacedBy: null, reason: null };
  }

  // 2. Our own hash has a receipt: confirmed or reverted.
  const own = await rpc.receipt(next.hash);
  if (own) {
    next = { ...next, state: own.status === "success" ? S.CONFIRMED : S.REVERTED,
      blockNumber: own.blockNumber, blockHash: own.blockHash, final: isFinal(own.blockNumber) };
    return finish(rec, next, events);
  }

  // 3. Our nonce was used by another transaction: speed-up, cancel or other.
  if ((await rpc.minedNonce(next.from)) > next.nonce) {
    const tx = await rpc.findBySenderNonce(next.from, next.nonce, next.firstBlock, head);
    const rr = tx ? await rpc.receipt(tx.hash) : null;
    next = { ...next, state: S.REPLACED, replacedBy: tx?.hash ?? null,
      reason: tx ? replacementReason(next, tx) : "unknown", outcome: rr?.status ?? null,
      blockNumber: rr?.blockNumber ?? null, blockHash: rr?.blockHash ?? null,
      final: rr ? isFinal(rr.blockNumber) : false };
    return finish(rec, next, events);
  }

  // 4. Nonce unused: still pending, or dropped (which is never final).
  if (await rpc.transaction(next.hash)) next = { ...next, state: S.PENDING, lastSeenAt: now };
  else if (now - (next.lastSeenAt ?? next.submittedAt) > rules.dropAfterMs) next = { ...next, state: S.DROPPED };
  else next = { ...next, state: S.PENDING };
  return finish(rec, next, events);
}
```

`finish` raises the record's `version` whenever the status, block hash, replacement, outcome or finality changes, and emits an event. Each event carries a key built from the record id, the event type, the hash and the block hash. Two workers, a retry or a reconnect that observe the same transition produce the same key. This is what keeps notifications from duplicating, as the next section shows.

Three details matter in production:

- **Don't use a cached chain head.** viem caches `eth_blockNumber` for up to the polling interval by default ([viem, public client](https://viem.sh/docs/clients/public)). Our first test run reported a transaction as not yet final after two more blocks had been mined, because the tracker was reading a cached head. Set `cacheTime: 0` on the client the tracker uses.
- **Read from one node per check.** Providers can briefly disagree about the latest block. Read the head, receipts and block hashes for one record from the same node, so a check does not mix two views of the chain. Fail over between providers between checks, not during one.
- **Check pending transactions more often than old ones.** Check every block while a transaction is pending, then back off once it is included, and check dropped records occasionally. Stop once the record is final.

## Getting the Status to the Phone: Foreground, Background and Resume

The backend now holds the true status. The app needs it through three channels, one for each state the phone can be in:

| Phone state | Channel | What it carries |
|---|---|---|
| App open, screen on | A WebSocket or server-sent events stream from **your backend**, not from a node | Versioned status events for this user's transactions |
| App in background or killed | A push notification through APNs and FCM | A short alert or a silent wake; never the source of truth |
| App resumed or relaunched | One request to your API: "changes since version N" | Every record that changed while the app was away |

The resume request is the one that guarantees correctness. A suspended phone misses foreground events, and push notifications can be delayed, collapsed or never delivered. So whenever the app comes to the foreground, it asks for everything newer than the last version it has. With that in place, the other two channels only make updates faster.

On the phone, apply an update only if its version is newer than the one on screen:

```js
export function applyServerUpdate(local, incoming) {
  return !local || (incoming.version ?? 0) > (local.version ?? 0) ? incoming : local;
}
```

This one comparison prevents a common bug: a delayed "Pending" event arrives after "Confirmed" and moves the screen backwards.

Before sending a push, the notification service checks whether it has already sent that event's key:

```js
export function createDeduper(seen = new Set()) {
  return (evt) => (seen.has(evt.key) ? false : (seen.add(evt.key), true));
}
```

In production, `seen` is a table with a unique index on the key, not an in-memory set, so that two workers cannot both send. The reorged event has its own key, and that is deliberate: if you notified the user that a transaction was confirmed and it was then reorganized out, they should hear about the correction too.

**Battery and cost.** Keeping a socket open costs battery, so open the foreground stream only while a screen that shows transaction status is visible, and close it when the app goes to the background. Don't have the app poll RPC nodes directly in a loop. It drains the battery, exposes your RPC key, and multiplies your provider bill by the number of users. One backend tracker reading the chain once per block serves every user. Push delivery rules (priority, collapse keys, silent pushes) and the privacy of what Apple and Google can see are covered on the [crypto wallet push notifications](/services/crypto-wallet-push-notifications) page.

## Never Let a Push or a Wallet Decide the Status

Many tracking bugs are trust bugs. Each of these sources can say "done" when the transaction is not:

- **The wallet's response.** A signature or hash proves the user approved. It does not prove inclusion. Treat a wallet's "success" as "submitted".
- **A push notification payload.** Notifications can be delayed, replayed from cache or, if your sending keys leak, forged. When a user taps a notification, open the screen and fetch the current status from your API. Never render the status from the push payload alone.
- **A single node's answer.** One node may still be on the old branch of a reorg. The block-hash check handles this. For high-value actions, read the final status rather than the first receipt.
- **Client-side storage.** A status cached on the device is a display hint. A rooted or jailbroken device can change it. Anything that grants value, such as a reward, a credit or access, is decided on the server from the tracker's record.

The tracker's API needs the same care as any account API:

- authenticate the user (Sign-In with Ethereum is common in Web3 apps);
- return only that user's transactions;
- rate-limit registration of new hashes so one client cannot make your tracker poll millions of junk hashes;
- validate that a registered hash really comes from an address the user controls before you notify anyone about it.

The security side of signing, key storage and nonce handling is covered in our [crypto wallet security testing checklist](/blogs/crypto-wallet-security-testing-checklist).

## Smart Accounts and Solana Need Different Rules

The EVM nonce model above applies to ordinary accounts. Two common setups in mobile apps change the rules.

**ERC-4337 smart accounts.** The wallet returns a UserOperation hash, not a transaction hash. You track it through the bundler:

- `eth_getUserOperationReceipt` returns `null` until the operation is included.
- After inclusion, it returns a receipt with a `success` flag, a revert reason when execution failed, and the receipt of the bundle transaction that carried it ([ERC-7769](https://eips.ethereum.org/EIPS/eip-7769)).
- The bundle transaction can be reorganized like any other, so the block-hash check still applies to the bundle's block.
- "Replaced" means another UserOperation used the same smart-account nonce.

Our [ERC-4337 account abstraction](/blogs/ethereum-account-abstraction-erc-4337) guide covers the UserOperation lifecycle in detail.

**Solana.** There are no account nonces in the EVM sense. Every transaction carries a recent blockhash instead, and the rules differ:

- **Expiry is provable.** Solana's documentation says a transaction that has not landed before its blockhash is more than 150 blocks old, "about 30 seconds at 200ms slots", is dropped and "can never be processed". That makes a retry safe once the blockhash has expired ([Solana docs, confirmation and finality](https://github.com/solana-foundation/solana-com/blob/main/apps/docs/content/docs/en/core/transactions/confirmation.mdx), checked 23 December 2026). Unlike on EVM chains, a dropped Solana transaction can be shown as definitely not executed once that height has passed.
- **Status comes from `getSignatureStatuses`**, which returns each signature's `confirmationStatus`.
- **Commitment levels have changed.** The current documentation describes `confirmed` as the same as `finalized`, with finalization in under a second. Anza's documentation explains that this is how the Alpenglow consensus works, whereas under the older Tower BFT the two levels differed ([Anza, commitments](https://docs.anza.xyz/consensus/commitments)). Check which applies to the cluster you use.
- **Durable nonces are the exception.** They let a transaction be signed now and submitted later without expiring, so the expiry rule does not apply to them.

Keep one status model in the app (pending, confirmed, reverted, replaced or expired, final) and write one adapter per chain family behind it.

## What to Tell the User at Each Status

Every status maps to one message on screen and a decision about whether to notify. A starting point for a mobile app:

| Status | On screen | Notify when the app is in the background? |
|---|---|---|
| Pending | "Waiting for the network", with elapsed time and an explorer link; safe to leave the app | No |
| Pending for longer than usual | The fee may be too low for current demand; how to speed it up in the wallet | Optional, once |
| Confirmed (not final) | The outcome in plain words | Yes, for actions the user is waiting on |
| Final | The same outcome; anything gated on finality unlocks now | Only if something was waiting for it |
| Reverted | Why it failed, the fee spent, and what to change | Yes |
| Replaced, repriced | Follow the new hash and show its outcome as the result | No separate alert; send the outcome |
| Replaced, cancelled | "Cancelled in your wallet. Nothing was sent." The cancel transaction's fee was still paid | Yes, if the user may not have meant to cancel |
| Dropped | "This transaction isn't on the network any more. You can try again." | Yes |
| Reorged | A correction: the earlier result is not settled; we're checking again | Yes, if you had already notified them |

Let users choose which of these they receive. Notification settings, spam filtering and address-poisoning rules are covered on the [push notifications page](/services/crypto-wallet-push-notifications).

## Testing the Lifecycle Before Launch

Most of these cases never happen on a quiet testnet when you try them by hand, so test them deliberately. Our reference tracker has seven integration tests. They run against a real Hardhat node (Hardhat 2.26.3, through viem 2.58.15) using its documented test methods ([Hardhat Network reference](https://hardhat.org/hardhat-network/docs/reference)):

| Case | How the test produces it | What the tracker must report |
|---|---|---|
| Confirmation and finality | Send with automine on, then mine two more blocks with `hardhat_mine` | Confirmed, then confirmed and final; no further reads once final |
| Speed-up | Turn automine off with `evm_setAutomine`, then send the same call at the same nonce with a higher fee | Replaced, repriced, with the new hash and its success |
| Cancel | Same nonce, zero-value transaction to the sender's own address | Replaced, cancelled |
| Dropped, then rebroadcast | `hardhat_dropTransaction`, wait past the grace period, then resend the same signed bytes | Pending, dropped, pending, confirmed |
| Revert | Call a contract whose code always reverts | Reverted, with a block hash |
| Reorg | `evm_snapshot`, confirm the transaction, `evm_revert`, then mine new blocks | A reorged event; back to pending with no block |
| Duplicates and stale updates | Two workers reconcile the same record; replay an older version | Same event key, second push suppressed, older version ignored |

All seven pass. The code is in this article's package and is a reference design, not an audited library. Before launch, add tests on a public testnet with a real wallet and run them on both iOS and Android, including the app being killed while a transaction is pending. Our [indexer testing guide](/blogs/blockchain-indexer-testing) covers checking reorg handling in the indexing pipeline that feeds your activity feed.

## Frequently Asked Questions

### What is the blockchain transaction lifecycle?

It is the path a transaction takes from creation to a settled result: it is signed, broadcast to nodes, waits in a mempool, is included in a block, and finally becomes irreversible. From an app's point of view, it ends in one of a few outcomes: confirmed, reverted, replaced or dropped. Each can still change until the chain's finality rule is met.

### How do mobile dApps handle blockchain transactions?

The wallet signs and usually broadcasts the transaction, then returns a hash to the app. The app sends that hash to its backend, where a tracker checks it against the chain until it is final. The app shows the tracker's status through a live stream while open, push notifications while in the background, and a catch-up request when the user returns.

### Why is my transaction stuck as pending?

Usually its fee is too low for current demand, or an earlier transaction from the same account with a lower nonce is still pending and blocking it. Speeding it up sends a replacement with the same nonce and a higher fee. If your app still shows "Pending" after a speed-up, it is watching the old hash instead of the account's nonce.

### What does "dropped and replaced" mean?

It means another transaction from the same account with the same nonce was mined, usually a speed-up or cancel sent from the wallet. The original transaction will never execute. The result the user cares about is the replacement's.

### Can a confirmed transaction be reversed?

Before finality, yes: a chain reorganization can remove the block it was in. Once it is in a finalized block, or past the confirmation depth you set for chains without finality, it is treated as settled. Apps should wait for the final status before crediting balances or releasing goods.

### Should push notifications show transaction status?

They should tell the user that something changed, but they should not be the source of truth. When the user taps a notification, the app should fetch the current status from its own API. That status may have changed since the notification was sent.

## Sources

- ethereum.org: [Proof-of-stake (finality)](https://ethereum.org/developers/docs/consensus-mechanisms/pos/) and [JSON-RPC API (block tags)](https://ethereum.org/developers/docs/apis/json-rpc/).
- Geth documentation, [Real-time events (`newHeads` during reorganizations)](https://geth.ethereum.org/docs/interacting-with-geth/rpc/pubsub).
- viem documentation: [waitForTransactionReceipt (replacement handling)](https://viem.sh/docs/actions/public/waitForTransactionReceipt) and [public client (`cacheTime`)](https://viem.sh/docs/clients/public).
- Alchemy, [Ethereum transactions: pending, mined, dropped and replaced](https://www.alchemy.com/docs/ethereum-transactions-pending-mined-dropped-replaced).
- [EIP-2831: Transaction Replacement Message Type](https://eips.ethereum.org/EIPS/eip-2831) (Stagnant) and [ERC-7769: JSON-RPC API for ERC-4337](https://eips.ethereum.org/EIPS/eip-7769).
- Solana, [Confirmation and finality (documentation source)](https://github.com/solana-foundation/solana-com/blob/main/apps/docs/content/docs/en/core/transactions/confirmation.mdx); Anza, [Commitments](https://docs.anza.xyz/consensus/commitments).
- Apple, [Choosing background strategies for your app](https://developer.apple.com/documentation/backgroundtasks/choosing-background-strategies-for-your-app); Android Developers, [Optimize for Doze and App Standby](https://developer.android.com/training/monitoring-device-state/doze-standby).
- Hardhat, [Hardhat Network reference](https://hardhat.org/hardhat-network/docs/reference).

## Related Guides and Services

- [Web3 mobile app development](/services/web3-mobile-app-development): iOS and Android apps with wallet connection, signing and on-chain data
- [dApp development services](/services/dapp-development): contracts, frontends, indexing and transaction UX
- [Crypto wallet push notifications](/services/crypto-wallet-push-notifications): transaction and security alerts through APNs, FCM and web push
- [How to test WalletConnect deep links](/blogs/walletconnect-deep-link-testing): the handoff to the wallet and back
- [ERC-4337 account abstraction](/blogs/ethereum-account-abstraction-erc-4337): UserOperations, bundlers and paymasters
- [Crypto wallet security testing checklist](/blogs/crypto-wallet-security-testing-checklist): signing, nonces, RPC failures and reorgs

## Plan Your Mobile dApp

If you are building a mobile dApp or adding on-chain features to an existing app, we can design the transaction tracking, backend and notifications with you, starting from the chains and wallets your users already have. We build and test the software. Product decisions and any regulatory questions stay with you and your advisers.

**[Book a Free Strategy Call](/contact)**
