# 06 — Fact-check and evidence

Checked 15 December 2026. Full notes appended.

| Claim | Source | Status |
|---|---|---|
| USDC has a different contract per chain; bridged versions may not be Circle-issued | Circle USDC contract addresses | Verified |
| One confirmation: double spend "is still a real possibility"; don't refund to the sending address | Bitcoin developer guide, payment processing | Verified |
| Ethereum blocks take about 15 minutes to finalize | ethereum.org single-slot finality | Verified |
| Circle may block USDC transfers to/from an address; Tether may freeze tokens | Circle USDC terms (15 Oct 2026); Tether terms (26 Feb 2026) | Verified |
| ERC-20 Transfer event | EIP-20 | Verified |
| BIP32 per-order addresses from an xpub; xpub + child private key exposes parent | BIP32 | Verified |
| BIP44 gap limit 20 | BIP44 | Verified |
| BIP21 superseded by BIP321; ERC-681 amount is a suggestion | BIP21/321, ERC-681 | Verified |
| Solana Pay reference keys | Solana Pay spec v1.1 | Partly verified (search excerpts; page rate-limited) — mentioned without detail |
| Stripe: HMAC signature header; duplicates; no ordering guarantee; retries up to 3 days; return 2xx before updating accounting | Stripe webhooks docs | Verified |
| Coinbase Business: signed checkout webhooks; sample rejects deliveries older than 5 minutes | CDP Coinbase Business webhooks | Verified |
| BitPay: notification is a trigger to verify invoice status; "confirmed" notification may not be sent | BitPay notifications | Verified |
| Stripe settles stablecoin payments in local currency | Stripe stablecoin payments | Verified |
| IRS: income is FMV in USD when received | IRS virtual currency FAQs (Q12) | Verified |
| ASU 2023-08 covers certain crypto assets at fair value; many fiat-backed stablecoins may fall outside | RSM summary; Deloitte/KPMG excerpts | Hedged ("may fall outside"; assess per token) |
| AICPA & CIMA practice aid is nonauthoritative; 2026 update | AICPA landing page | Verified (content of PDF not quoted) |

**Not used:** Coinbase Commerce statuses (product closed; merchants moved to Coinbase Business by 31 Mar 2026), Stripe fee percentages, any transaction volume or fee statistics, BitPay unsigned-webhook detail.
**Example:** labelled illustrative; invented IDs and amounts; not a client project. No accounting or tax conclusions.

---

# Crypto payment reconciliation blog: source facts (checked 15 Dec 2026)

Legend: VERIFIED = read on a primary/official page. SECONDARY = only from firm commentary or a third party. UNVERIFIED = could not confirm; leave out or soften.

## 1. Bitcoin

### Confirmations / double spend (VERIFIED)
URL: https://developer.bitcoin.org/devguide/payment_processing.html (section "Verifying Payment")
- "broadcasting a transaction to the network doesn't ensure that the receiver gets paid."
- "Zero confirmation transactions (unconfirmed transactions) should generally not be trusted without risk analysis."
- At 1 confirmation: "the most recent block gets replaced fairly often by accident, so a double spend is still a real possibility."
- High-value payments: software "should wait for at least six confirmations before treating a payment as accepted". The page itself calls the number "somewhat arbitrary".
- The page talks about forks, not "reorganization". It suggests a program "can go into a safe mode if the fork extends for more than two blocks."
- Refunds: do not send refunds to the originating address, because the spender may use a shared wallet. Ask the spender for a refund address.
- BIP70 payment protocol is deprecated. Merchants should provide BIP21 fallbacks.
- Private keys should not be stored on web servers.

URL: https://developer.bitcoin.org/devguide/block_chain.html
- Stale blocks: "normal peers always follow the most difficult chain" and discard stale blocks on shorter forks. This supports the general point that recent blocks can be replaced.
- This page does NOT say "6 confirmations" and does NOT say that risk falls with each confirmation. Cite payment_processing.html for that instead.

### HD wallets
- BIP32 "Hierarchical Deterministic Wallets", Status: Deployed. https://github.com/bitcoin/bips/blob/master/bip-0032.mediawiki
  - CKDpub derives child public keys from an extended public key (xpub). It works only for non-hardened indices.
  - The Motivation section gives the webshop example: a server can make a new receiving address for each order without holding spending keys.
  - The Use cases section covers auditors: give them account-level xpubs so they can see all payments without any secret keys.
  - Security: an xpub plus any non-hardened child private key is equivalent to the parent extended private key. So treat the xpub as sensitive.
- BIP44 "Multi-Account Hierarchy for Deterministic Wallets", Status: Deployed. https://github.com/bitcoin/bips/blob/master/bip-0044.mediawiki
  - Path: m / purpose' / coin_type' / account' / change / address_index
  - The external chain (change = 0) is "used for addresses that are meant to be visible outside of the wallet (e.g. for receiving payments)".
  - "Address gap limit is currently set to 20". Wallets stop scanning after 20 unused addresses in a row. Reconciliation angle: many expired, unpaid invoice addresses can push later payments past the gap limit of a standard wallet. Your watcher must track derivation indexes itself.
- BIP84 "Derivation scheme for P2WPKH based accounts", Status: Deployed. https://github.com/bitcoin/bips/blob/master/bip-0084.mediawiki
  - purpose = 84'. The first receive address is m/84'/0'/0'/0/0.
  - Native SegWit P2WPKH. The example address starts with bc1q.
  - Extended public key version 0x04b24746 gives the "zpub" prefix. The private version gives "zprv".

### Payment URIs (VERIFIED; IMPORTANT UPDATE)
- BIP21 "URI Scheme": Status is now **Closed**. The page says "This BIP has been superseded and replaced with BIP 321." https://github.com/bitcoin/bips/blob/master/bip-0021.mediawiki
  - amount: "If an amount is provided, it MUST be specified in decimal BTC." The decimal separator is a period. Commas are not allowed.
  - label: "Label for that address (e.g. name of receiver)". message: "message that describes the transaction to the user".
  - Parameters with the req- prefix are required. A client must treat the URI as invalid if it does not implement them.
- BIP321 "URI Scheme", Status: Complete, Assigned 2024-11-15, author Matt Corallo. https://github.com/bitcoin/bips/blob/master/bip-0321.mediawiki
  - It is "a modification and intended replacement of BIP 0021". It keeps amount (decimal BTC), label and message, and adds the "pop" parameter. The address may be empty if a query parameter carries a payment instruction (lightning=, lno=, sp=).
  - Wording for the blog: "bitcoin: payment URIs (BIP21, now superseded by BIP321)".

## 2. Ethereum

- Finality mechanics (VERIFIED): https://ethereum.org/en/developers/docs/consensus-mechanisms/pos/
  - "Time in proof-of-stake Ethereum is divided into slots (12 seconds) and epochs (32 slots)."
  - "The first block in each epoch is a checkpoint." A checkpoint pair needs at least 2/3 of staked ETH. The checkpoint becomes justified, and the earlier one becomes "finalized".
- Time to finality (VERIFIED): https://ethereum.org/en/roadmap/single-slot-finality/
  - "It takes about 15 minutes for an Ethereum block to finalize."
  - Use "about 15 minutes". The "~2 epochs / 12.8 min" figure is arithmetic (2 x 32 x 12 s = 12.8 min) and is not stated on ethereum.org.
- Block tags (VERIFIED): https://ethereum.org/en/developers/docs/apis/json-rpc/
  - "safe": "for the latest safe head block". "finalized": "for the latest finalized block". Others: "latest", "earliest", "pending".
  - eth_getLogs: "Returns an array of all logs matching a given filter object." Filter fields are fromBlock/toBlock (block number or tag, including "safe" and "finalized"), address (one contract or a list), topics ("order-dependent"), and blockHash.
- ERC-20 (VERIFIED): https://eips.ethereum.org/EIPS/eip-20 (Status: Final)
  - `event Transfer(address indexed _from, address indexed _to, uint256 _value)`. "MUST trigger when tokens are transferred, including zero value transfers."
  - Inference for the blog (no one quote says this): a token transfer is a call to the token contract. The transaction's `to` is the token contract, and its ETH `value` is normally 0. The recipient and amount live in the call data and in the Transfer log. So you read the logs, filtered by token contract address and by topic[2] = your address. The spec also requires a Transfer event on zero-value transfers, so ignore 0-amount "dusting" events from address-poisoning attacks.
- EIP-681 / ERC-681 "URL Format for Transaction Requests", Status: Final (VERIFIED). https://eips.ethereum.org/EIPS/eip-681
  - Syntax: `ethereum:[pay-]<target_address>[@<chain_id>][/<function_name>][?<parameters>]`
  - Token example: `ethereum:<token contract>/transfer?address=<recipient>&uint256=<amount in atomic units>`. `value` is for native ETH, in wei.
  - @chain_id makes the network explicit. The amount is only a suggestion, and the wallet user can change it. So always reconcile on the amount actually received.

## 3. Stablecoins

- Circle USDC contract addresses (VERIFIED): https://developers.circle.com/stablecoins/usdc-contract-addresses
  - Lists 38 mainnet chains, each with its own address. Examples:
    - Ethereum 0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48
    - Solana EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v
    - Base 0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913
    - Arbitrum 0xaf88d065e77c8cC2239327C5EDb3A432268e5831
    - Polygon PoS 0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359
  - Native vs bridged: the page's explicit example is X Layer. Bridged "USDC.e" there "is not issued or backed by Circle". Integrations expecting Circle-issued USDC should "use the address in the table".
- CCTP (VERIFIED): https://developers.circle.com/cctp
  - "natively transfers USDC across blockchains using burn-and-mint", "without traditional bridge liquidity pools". V2 is current, and V1 is legacy (still required on Noble, Sui and Aptos).
- Tether supported protocols (VERIFIED): https://tether.to/en/supported-protocols/
  - USDT is on Ethereum, Avalanche, Kava, Celo, Kaia, Tron, Liquid, Solana, Polkadot AssetHub, Tezos, NEAR, TON and Aptos.
  - Discontinued (no longer issued or redeemed): Kusama, Bitcoin Cash SLP, Omni, EOS, Algorand.
  - The page lists no USDT contract for BNB Smart Chain. "USDT" on BSC is not issued by Tether directly. This is an inference from the page; be careful how you word it.
- Same symbol, different contract: this follows from the Circle per-chain address table. No single official sentence says it outright.
- Freeze/block powers (VERIFIED):
  - Circle USDC Terms, last updated 15 Oct 2026: https://www.circle.com/legal/usdc-terms
    - "Circle reserves the right to “block” certain USDC addresses and, if such addresses are Circle custodied addresses, freeze associated USDC (temporarily or permanently)".
    - "Circle reserves the right to block the transfer of USDC to and from an address on chain as permitted under the blocklisting policy."
    - Circle uses "blocklisting", not "blacklist".
  - Tether Terms, last updated 26 Feb 2026: https://tether.to/en/legal/
    - Tether may "freeze any Tether Tokens held by you".
    - Sanctions may include "blacklisting any Digital Tokens Address which holds Tether Tokens".
    - Tether "reserves the right to bar transactions from or to" parties "for any reason (or for no reason)".

## 4. Solana

- Commitment levels (VERIFIED): https://docs.anza.xyz/consensus/commitments (docs.solana.com/cluster/commitments redirects here with a 308)
  - Under Tower BFT:
    - processed: the node has received the block, which is on the majority fork.
    - confirmed: processed, plus at least 66% of stake has voted on it.
    - finalized: confirmed, plus at least 31 confirmed blocks built on top.
  - Under Alpenglow (the new consensus), finalized is equivalent to confirmed. The page says both "mean that a transaction has been permanently committed to the ledger and cannot be rolled back."
  - Write carefully: "under the current Tower BFT rules ... Alpenglow changes this".
- Solana Pay reference (SECONDARY, from search excerpts of the official spec; direct fetch got 429 errors and docs.solanapay.com no longer resolves)
  - Spec: https://solana.com/docs/tools/solana-pay/specification/version1-1 (also .../version1)
  - Reference values must be included "as read-only, non-signer keys" on the transfer instruction, for SOL and SPL transfers alike. They "can be used as client IDs (IDs usable before knowing the eventual payment transaction)". Look them up with getSignaturesForAddress.
  - A reference "may or may not be unique", so validate the transaction you find.
  - Base58 32-byte encoding and multiple references allowed: UNVERIFIED in this pass (widely known, but not read).
  - getSignaturesForAddress: https://solana.com/docs/rpc/http/getsignaturesforaddress ("confirmed transaction signatures for transactions that reference the supplied address in accountKeys, newest first", quoted from a search excerpt).

## 5. Payment processors

### Coinbase Commerce: SHUT DOWN (major correction)
- Merchants had to move to Coinbase Business by **31 March 2026**. After that date the Commerce portal became inaccessible.
- Sources:
  - Coinbase help article (search excerpt only; direct fetch returned 403): https://help.coinbase.com/transitioning-from-coinbase-commerce-to-coinbase-business
  - Corroboration: MoonPay article dated 20 Mar 2026: https://www.moonpay.com/newsroom/coinbase-commerce-shutdown-guide-for-merchants
- Excerpts also said:
  - Coinbase Business is custodial. Commerce was self-custodial.
  - Coinbase Business is available in the US and Singapore.
  - Commerce API users must move to the Business Payment Link APIs.
  - Export your transaction history.
  These are SECONDARY because the Coinbase page itself could not be fetched.
- Do NOT present Commerce charge statuses (charge:created / pending / confirmed / failed / delayed / resolved; UNDERPAID / OVERPAID) as current. If you mention them, mark them as legacy. The X-CC-Webhook-Signature HMAC-SHA256 scheme is also legacy Commerce. Only secondary sources (Hookdeck) were found for it.
- Current Coinbase Business webhooks (VERIFIED): https://docs.cdp.coinbase.com/coinbase-business/checkout-apis/webhooks
  - Events: checkout.payment.success, checkout.payment.failed, checkout.payment.expired, checkout.refund.success, checkout.refund.failed.
  - Statuses in the samples: COMPLETED, FAILED, EXPIRED, REFUNDED (ACTIVE also mentioned). No underpaid or overpaid statuses.
  - Header: X-Webhook-Signature (X-Hook0-Signature is deprecated, same value). It contains t (timestamp), h (signed headers) and v1. HMAC-SHA256 over the timestamp, header names, header values and raw payload.
  - The sample code rejects deliveries older than 5 minutes "to prevent replay attacks".
  - The events endpoint shows "retry count". The page has no explicit statement on duplicates or ordering.

### BitPay (VERIFIED)
- Invoice states: https://developer.bitpay.com/reference/invoice-states
  - new: payments are applied only in this state, within a 15-minute window.
  - paid: "This status does not represent a payment guarantee for the merchant."
  - confirmed: the status to monitor for fulfilment. Timing depends on transactionSpeed.
  - complete: credited to the merchant. For BTC this needs 2 confirmations, about 20 minutes.
  - expired: no payment within the window.
  - invalid: paid, but not confirmed within 1 hour. It can later move to confirmed or complete.
  - "declined" is not defined on this page.
- IPN: https://developer.bitpay.com/reference/notifications
  - "The IPN shall be used as a trigger to verify the status of a specific invoice or payout."
  - Merchants "should only mark an order as successful once the corresponding BitPay invoice has reached the status" confirmed or complete.
  - The confirmed IPN may not always be sent, so watch for complete as well.
  - BitPay retries IPNs "multiple times until the send is either successful or the BitPay server gives up". Success means HTTP 200 with an empty body.
- Unsigned webhooks; fetch with GET /invoices/:invoiceId (SECONDARY, search excerpt of https://developer.bitpay.com/docs/invoice-webhooks): "These webhooks are unsigned, so you should always verify that a payment is completed using a new API call".

### Stripe stablecoin payments (VERIFIED): https://docs.stripe.com/payments/stablecoin-payments
- Accepted tokens:
  - USDC on Tempo, Ethereum, Solana, Polygon and Base.
  - USDP on Ethereum and Solana, US-only.
  - USDG on Ethereum, US-only.
- Business location: US. Private preview in the EU, Hong Kong, Mexico and Switzerland.
- Settlement: "completed payments settle in your Stripe balance in your local currency". Presentment currency is USD (other currencies in private preview).
- Refunds: "Refunds are always returned as stablecoins to the customer's original wallet." Partial refunds are supported.
- Disputes: not supported ("you won't have disputes that turn into chargebacks"). Manual capture: not supported.
- Limit: 10,000 USD per transaction.
- Recurring payments are supported through Billing.
- The 1.5% fee came from a search excerpt only: UNVERIFIED on the live page.

### Stripe webhooks (VERIFIED): https://docs.stripe.com/webhooks
- Retries: "Stripe attempts to deliver events to your destination for up to three days with an exponential back off in live mode." Sandbox: 3 retries over a few hours.
- Manual resend: up to 15 days in the Dashboard, or 30 days with the CLI.
- Duplicates: "Webhook endpoints might occasionally receive the same event more than once." Log processed event IDs. "In some cases, two separate Event objects are generated": use data.object id plus event.type.
- Ordering: "Stripe doesn't guarantee the delivery of events in the order that they're generated." Don't use `created` for ordering. Track event IDs and fetch objects from the API.
- Signature: the `Stripe-Signature` header has t= and v1= (HMAC-SHA256 of "timestamp.rawbody"). The raw body must not be modified. Default tolerance is 5 minutes. Use constant-time comparison.
- Response: return 2xx quickly. "you must return a 200 response before updating a customer's invoice as paid in your accounting system."
- Handle events asynchronously with a queue. Also verify the source IP (allowlist).

## 6. Accounting and tax

- AICPA & CIMA practice aid "Accounting for and Auditing of Digital Assets" (VERIFIED)
  - Landing page: https://www.aicpa-cima.com/digitalassets. It lists the "2026 Update" PDF dated Sep 02, 2026, members only, and calls it "practical, nonauthoritative guidance".
  - News, 25 Aug 2026: https://www.aicpa-cima.com/news/article/aicpa-provides-new-guidance-on-stablecoins-mining-revenue-and-current-auditing-standards
    - New chapter on accounting for stablecoin issuers.
    - Auditing of mining revenue.
    - Reflects auditing standards through SAS No. 148, with SAS No. 146 quality management revisions.
  - Earlier updates: Jan 2025 (aligned to ASU 2023-08) and Sep 2025 (crypto lending and borrowing chapter).
- FASB ASU 2023-08, Intangibles—Goodwill and Other—Crypto Assets (Subtopic 350-60)
  - fasb.org returned 403. Details come from RSM: https://www.rsmus.com/insights/financial-reporting/fasb-issues-asu-on-accounting-and-disclosure-of-certain-crypto-assets
  - Issued 12 Dec 2023. Effective for all entities for fiscal years beginning after 15 Dec 2024, including interim periods. Early adoption permitted. In practice, 1 Jan 2025 for calendar-year entities.
  - Scope, all six criteria must be met:
    1. Meets the definition of an intangible asset.
    2. "Do not provide the asset holder with enforceable rights to or claims on underlying goods, services or other assets".
    3. Created or resides on a distributed ledger.
    4. Secured through cryptography.
    5. Fungible.
    6. Not created or issued by the reporting entity or its related parties.
  - Stablecoins (SECONDARY, Deloitte DART via search excerpt; direct fetch failed): accounting "will depend on the rights and obligations" of each stablecoin. Some are financial assets or instruments and fall outside the scope. Others might be intangibles but fail a criterion such as enforceable rights. KPMG: the standard excludes a financial asset "(e.g. certain 'stablecoins')".
  - Safe blog wording: "ASU 2023-08 does not automatically cover stablecoins; fiat-redeemable stablecoins often fall outside its scope, so assess each token's rights with your auditor."
- IRS (VERIFIED)
  - https://www.irs.gov/filing/digital-assets (last reviewed 10 Dec 2026)
    - "Payment for property or services provided" requires answering Yes to the digital asset question.
    - Keep records of "fair market value as measured in U.S. dollars of all digital assets received as income".
    - Business income: ordinary income.
  - Form 1099-DA (same page):
    - Brokers report gross proceeds for transactions on or after 1 Jan 2025.
    - Basis for certain transactions on or after 1 Jan 2026.
    - Covered brokers are custodial ("take possession of the digital assets being sold by their customers").
    - Non-custodial brokers are not covered.
    - A merchant accepting crypto is not a broker. A merchant may receive a 1099-DA from its exchange or processor when it sells the crypto.
  - Virtual currency FAQs: https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-virtual-currency-transactions (last reviewed 30 Jun 2026)
    - Q12: income equals "the fair market value of the virtual currency, in U.S. dollars, when received".
    - Q13: basis equals that FMV.
    - Q26: exchange-recorded USD value.
    - Q27: for off-exchange transactions, FMV "as of the date and time the transaction is recorded" on the ledger. A blockchain explorer value is acceptable.
    - Reconciliation angle: store the USD rate at the on-chain block timestamp.

## 7. Duplicate / out-of-order webhooks
- Stripe (VERIFIED, quotes above): duplicates "more than once", and order is not guaranteed.
- BitPay (VERIFIED): retries multiple times. The confirmed IPN may not be sent, so do not depend on a single notification.
- Coinbase Business: no explicit duplicate or ordering statement found (UNVERIFIED). It does show retry counts.
