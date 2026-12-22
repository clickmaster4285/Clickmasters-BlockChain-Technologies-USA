<!--
PAGE METADATA (for implementation — not visible copy)
Source: research in 00-research-report.md (keywords, SERP, competitors, overlap); fact-check in 06-fact-check-and-evidence.md
Page type: blog post (engineering and operations guide for merchants, platforms, payment companies and their finance/compliance teams), category Guides
SEO title: Crypto Payment Processing: Checkout to Settlement | ClickMasters (override: "Crypto Payment Processing, End to End | ClickMasters")
Meta description: How crypto payment processing works end to end: invoices, confirmations and reorgs, underpayments, settlement, refunds, compliance roles and security.
URL: /blogs/crypto-payment-processing
Breadcrumb: Home › Blog › Crypto Payment Processing
Primary keyword: crypto payment processing; secondary: how crypto payment processing works, how crypto payment gateways work, crypto payment processor, crypto payment flow / process, crypto payment confirmation, crypto payment status, crypto payment settlement
Supports: /services/crypto-payment-gateway-development (keeps "crypto payment gateway development"), /services/crypto-exchange-kyc-aml (keeps "crypto exchange KYC"), /services/crypto-tax-reporting-integration (keeps "crypto tax reporting integration", "Form 1099-DA")
Not targeted (owned elsewhere): crypto payment reconciliation, webhook-to-ledger matching and exception tracking (/blogs/crypto-payment-reconciliation); dated per-chain confirmation table, checkout contract, US rule-change timeline (/services/crypto-payment-gateway-development); best gateways (/listicles/best-crypto-payment-gateways); accept crypto payments (/howto/how-to-accept-crypto-payments); stablecoin payment system (separate draft package)
Example: "Kestrel Supply" is fictional; amounts, rules and timings are illustrative, not client data. Code: content/blog-crypto-payment-processing-seo/code/ (9 node:test tests passing, Node 24.21).
No legal, tax or accounting conclusions. Author: ClickMasters Blockchain Team · Published 22 December 2026
-->

# How Crypto Payment Processing Works: From Checkout to Settlement and Accounting

**Crypto payment processing is the chain of steps between a customer clicking "pay with crypto" and a merchant holding money it can book: quote a price, issue an invoice with a unique address, detect the transfer, wait until it is final enough to act on, screen it, tell the merchant, settle the funds in crypto, stablecoins or fiat, and keep records that compliance and tax teams can use. Each step can fail on its own. Payments arrive late, short or twice, blocks get reorganised, webhooks are delivered more than once and payouts bounce. A processor that works in production is mostly a set of rules for those failures, plus a clear answer to who holds the keys and who is responsible for each regulated function.**

This guide is for product, engineering, finance and compliance teams at merchants, marketplaces and payment companies who are choosing or building a crypto payment flow. It walks through the lifecycle as a state machine, with tested example code, and shows where technical processing ends and regulated activity (exchange, custody, money transmission) begins. Matching payments to orders and posting them to the ledger have their own guide: [crypto payment reconciliation](/blogs/crypto-payment-reconciliation).

> - **Detected is not paid.** A transfer seen in a block, or in the mempool, can still be replaced or reorganised away. Act on your confirmation rule, not on the first sighting.
> - **Write the state machine first.** Underpaid, overpaid, expired, late, on hold and reversed are normal states, not edge cases.
> - **Every message can arrive twice.** Sign webhooks, record event IDs and make every handler and payout idempotent.
> - **"Gateway" is not one legal role.** Software, exchange, custody and money transmission can sit with different companies. Which ones you take on depends on who controls the funds.

*Educational content, not legal, tax or accounting advice. Whether an activity needs a licence or registration depends on the facts and the jurisdiction; ask qualified counsel. Sources are dated December 2026.*

## What Crypto Payment Processing Covers

A card payment has one authorisation and one capture, and the card network and acquirer handle most of what happens in between. A crypto payment is a push transfer the customer sends from their own wallet or an exchange, so the processor has to do work that card rails do for you:

| Stage | What happens | Where it usually fails |
|---|---|---|
| 1. Quote | Convert the fiat price to a token amount and fix it for a window | Rate moves; the customer pays after the window closes |
| 2. Invoice and address | Create an invoice with a unique deposit address, memo or contract reference | Address reuse, missing memo, wrong network |
| 3. Detection | A chain watcher sees a transfer to that address | Missed blocks during a node outage; wrong token contract |
| 4. Confirmation | Wait until reversal is unlikely enough for the amount | Slow blocks, replaced transactions, reorgs |
| 5. Screening | Check the sending address against sanctions and risk rules | Hits on a payment that has already arrived |
| 6. Notification | Tell the merchant's system, usually by signed webhook | Duplicates, out-of-order delivery, spoofed calls |
| 7. Settlement | Sweep to treasury, convert to fiat, pay out | Conversion or bank payout fails; batch partly fails |
| 8. Refunds | Send a new outbound payment | Wrong address, wrong network, refund after conversion |
| 9. Records | Ledger, compliance and tax records | Missing rate source, missing timestamps, no audit trail |

## The Payment Lifecycle as a State Machine

The most useful design document for a crypto processor is a list of invoice states and what the merchant is allowed to do in each. Hosted processors publish their own. [BitPay's invoice states](https://developer.bitpay.com/docs/invoice-states) are new, paid, confirmed, complete, expired and invalid, with a 15-minute payment window, and BitPay tells merchants to fulfil on confirmed rather than paid. [NOWPayments](https://nowpayments.io/help/dashboard/how-to-view-past-payments-and-purchases) uses waiting, confirming, confirmed, sending, partially_paid, finished, failed, refunded and expired. The names differ, so map your provider's states to your own before you write order logic.

A state set that covers the failures above looks like this:

| State | Meaning | Merchant may |
|---|---|---|
| `awaiting_payment` | Quote issued, nothing received | Show the payment page |
| `partially_paid` | Less than the amount due, window still open | Ask for the balance |
| `confirming` | Full amount seen, confirmation rule not yet met | Show "payment received, confirming"; not ship |
| `on_hold` | Confirmed, but screening needs review | Wait for compliance |
| `paid` | Confirmed, screened, exact amount | Fulfil |
| `paid_over` | Confirmed, more than due | Fulfil and handle the excess |
| `underpaid` | Window closed short | Apply the underpayment policy |
| `expired` | Window closed, nothing received | Close; keep watching the address |
| `late_payment` | Funds first seen after the window | Re-quote or refund |
| `reversed` | A payment counted as final disappeared after a reorg | Hold fulfilment, alert staff |

### Example code: an invoice reducer that tolerates duplicates and reorgs

The module below derives the invoice state from the transfers seen so far, instead of moving a status flag forward one step at a time. Duplicate events are ignored, a transaction dropped by a reorg is taken out of the total, and fulfilment is allowed only in `paid` or `paid_over`. It also verifies a signed webhook using the [Standard Webhooks](https://github.com/standard-webhooks/standard-webhooks/blob/main/spec/standard-webhooks.md) scheme: HMAC-SHA256 over `id.timestamp.body`.

```js
// Illustrative only: not production code, not audited. Node.js 20+, no dependencies.
import { createHmac, timingSafeEqual } from "node:crypto";

// Amounts are integer token units (USDC uses 6 decimals). Never use floats for money.
export function createInvoice({ id, amountDue, quoteExpiresAt, requiredConfs }) {
  return { id, amountDue, quoteExpiresAt, requiredConfs, txs: {}, seen: new Set(),
           hold: false, everPaid: false, status: "awaiting_payment", history: [] };
}

const live = (inv) => Object.values(inv.txs).filter((t) => !t.dropped);
const sum = (txs) => txs.reduce((s, t) => s + t.amount, 0n);

function deriveStatus(inv, now) {
  const txs = live(inv);
  const total = sum(txs);
  const final = sum(txs.filter((t) => t.confs >= inv.requiredConfs));
  if (total === 0n) return inv.everPaid ? "reversed" : now > inv.quoteExpiresAt ? "expired" : "awaiting_payment";
  if (Math.min(...txs.map((t) => t.seenAt)) > inv.quoteExpiresAt) return "late_payment";
  if (total < inv.amountDue) return now > inv.quoteExpiresAt ? "underpaid" : "partially_paid";
  if (final < inv.amountDue) return "confirming";
  if (inv.hold) return "on_hold";
  return total > inv.amountDue ? "paid_over" : "paid";
}

// Apply one chain-watcher or compliance event. Safe to call twice with the same event.
export function applyEvent(inv, ev) {
  if (inv.seen.has(ev.eventId)) return { changed: false, duplicate: true };
  inv.seen.add(ev.eventId);
  const tx = inv.txs[ev.txHash];
  if (ev.type === "transfer_seen") inv.txs[ev.txHash] = { amount: ev.amount, confs: ev.confs, seenAt: ev.at, dropped: false };
  if (ev.type === "confirmations" && tx) tx.confs = Math.max(tx.confs, ev.confs);
  if (ev.type === "tx_dropped" && tx) tx.dropped = true; // reorg or replacement
  if (ev.type === "screening") inv.hold = ev.result !== "clear";
  const next = deriveStatus(inv, ev.at);
  if (next === "paid" || next === "paid_over") inv.everPaid = true;
  const changed = next !== inv.status;
  if (changed) inv.history.push({ from: inv.status, to: next, at: ev.at, cause: ev.eventId });
  inv.status = next;
  return { changed, duplicate: false };
}

export const canFulfil = (inv) => inv.status === "paid" || inv.status === "paid_over";

// Verify a signed webhook: HMAC-SHA256 over "id.timestamp.rawBody", with a replay window.
export function verifyWebhook(secret, headers, rawBody, nowSec, toleranceSec = 300) {
  const { id, timestamp, signature } = headers;
  if (!id || !timestamp || !signature) return false;
  if (Math.abs(nowSec - Number(timestamp)) > toleranceSec) return false;
  const expected = createHmac("sha256", secret).update(`${id}.${timestamp}.${rawBody}`).digest();
  const given = Buffer.from(signature, "base64");
  return given.length === expected.length && timingSafeEqual(given, expected);
}
```

We ran this module against nine `node:test` cases on Node.js 24, and all passed:

- delayed confirmation (no fulfilment at 0 or 5 of 12 confirmations);
- a duplicate event;
- an underpayment topped up inside the window;
- an underpayment when the window closes;
- an expired invoice followed by a late payment;
- an overpayment;
- a reorg after `paid`;
- a screening hold that is later cleared;
- a valid, a tampered and a replayed webhook.

The 300-second replay window matches the default in Stripe's and Coinbase's verification code; the Standard Webhooks spec leaves the tolerance to you. A production system also needs persistence, locking per invoice, a per-chain confirmation rule rather than one number, and processing of the clock tick that closes the window.

## Invoices, Quotes and Payment Addresses

**Quote in fiat, then fix the token amount.** For a stablecoin the token amount is the dollar amount at the token's decimals. For BTC or ETH, the processor fixes a rate for a short window: 15 minutes at BitPay, while [Stripe's merchant guide](https://stripe.com/us/resources/more/how-to-accept-crypto-payments) describes 10 to 15 minutes as typical. After the window, the quote is void and a new one is needed. Store the rate, its source and the timestamp with the invoice, because the same numbers feed the tax record later.

**Use integers.** USDC has 6 decimals, ETH 18 and BTC 8. Store token amounts as integers in the smallest unit and convert only for display. A floating-point rounding error in a 250 USDC invoice becomes a false underpayment.

**Give every invoice its own address or reference.** Three patterns are common:

- **Per-invoice addresses derived from an extended public key.** [BIP-32](https://github.com/bitcoin/bips/blob/master/bip-0032.mediawiki) was written for this: it lets a webshop's server generate fresh addresses without holding any private key. The catch is the wallet gap limit. [BIP-44](https://github.com/bitcoin/bips/blob/master/bip-0044.mediawiki) sets it at 20, and many unpaid invoices in a row can create gaps that standard wallet software will not scan. The processor must track derived indexes itself, or the funds still arrive but your wallet software does not show them.
- **A shared address plus a memo or tag** on chains that support one. This is simpler to custody, but customers forget the memo, and those payments need manual matching.
- **A checkout contract** that accepts a signed quote and moves the exact amount. It removes underpayments but needs a wallet that can call contracts, so it does not work for payments sent from an exchange. We compare it with deposit addresses on our [crypto payment gateway development](/services/crypto-payment-gateway-development) page.

Show the accepted token and network on the payment page, and reject or quarantine transfers of any other token contract sent to the address. A token with the right symbol and the wrong contract address is not the asset you priced.

## Detection, Confirmations and Finality

Detection means your watcher saw a transfer. Confirmation means you decided it is final enough to act on. Keep them as separate states, because a payment can be detected and never become final.

How much waiting is enough depends on the chain:

- **Bitcoin is probabilistic.** The [developer guide](https://developer.bitcoin.org/devguide/block_chain.html) explains that the cost of changing a block rises with every block built on top of it. It sets no universal number, so the count is a business rule. Unconfirmed transactions are weaker than they used to be. Since [Bitcoin Core 28.0](https://bitcoincore.org/en/releases/28.0/), full replace-by-fee is on by default, so a sender can more easily replace an unconfirmed payment with one that pays someone else. Do not release goods on a mempool sighting.
- **Ethereum has explicit finality.** Blocks finalise after about two epochs. ethereum.org puts it at [about 15 minutes](https://ethereum.org/en/roadmap/single-slot-finality/), and the JSON-RPC API exposes [`safe` and `finalized` block tags](https://ethereum.org/en/developers/docs/apis/json-rpc/), so the watcher can ask for them directly instead of counting blocks.
- **Solana uses commitment levels.** Its levels are processed, confirmed and finalized. The [Anza validator docs](https://docs.anza.xyz/consensus/commitments) describe how the Alpenglow consensus change makes confirmed and finalized both mean the transaction cannot be rolled back. Check which consensus version your RPC provider runs.
- **TRON has solidified blocks.** A transaction is fully confirmed when its block is solidified, after at least 19 distinct super representatives have built on it, which [typically takes about a minute](https://developers.tron.network/docs/tron-protocol-transaction). Before that it may still be removed from the chain.
- **Layer 2 networks give fast inclusion.** Final settlement on Ethereum comes later, so a large payment may justify waiting for it.

Most processors set the rule per chain and per amount: a small digital order can ship on a lower threshold than a large wholesale order. Our dated per-chain table, with the rule we start from on each network, is on the [crypto payment gateway development](/services/crypto-payment-gateway-development#confirmations-and-finality-by-chain-december-2026) page.

**Plan for reorgs even when they are rare.** If a transaction your system counted disappears, the invoice moves to `reversed` (the code above does this), the merchant receives a "payment reversed" event, and fulfilment stops if it has not happened yet. If goods have already shipped, it becomes a collections or loss case, which is why large orders wait longer. Your watcher should also re-check recent blocks after a node outage, because a missed block looks the same as no payment.

## Underpayment, Overpayment, Expired and Late Payments

Push payments arrive short, long and late because the customer types the amount, pays from an exchange that deducts a withdrawal fee, or pays after lunch. Processors handle this differently. BitPay marks invoices `paidPartial` or `paidOver`, does not credit them, and refunds them. NOWPayments has a `partially_paid` status and expires unpaid payments after seven days. Decide your rules before launch:

| Case | Common rule | Decision to make |
|---|---|---|
| Underpaid, window open | Show the balance due on the same address | How long the top-up stays open |
| Underpaid, window closed | Refund, or accept within a small tolerance | The tolerance, and who pays the refund network fee |
| Overpaid | Fulfil and return or credit the excess | Refund threshold below which you credit instead |
| Expired, nothing received | Close the invoice, keep watching the address | How long to keep watching |
| Late payment | Re-quote at the current rate, or refund | Whether staff can approve exceptions |
| Wrong token or network | Quarantine; do not credit automatically | Whether recovery is possible and who decides |

A payment broadcast just before expiry that confirms just after it is a common support case. Decide whether lateness is judged by when the transfer was first seen or by when it confirmed, and publish the rule. The example code judges by first sighting, so a transfer seen before the deadline is not marked late even if it confirms afterwards. Tracking each exception through to the ledger is covered in [crypto payment reconciliation](/blogs/crypto-payment-reconciliation#handling-payment-exceptions).

## Settlement: Crypto, Stablecoin or Fiat

Confirmed on-chain and available to the merchant are different moments. BitPay counts funds toward settlement only when the invoice is complete. Settlement models differ mainly in who converts and who pays out:

| Model | How the merchant is paid | Trade-offs |
|---|---|---|
| Keep the crypto | Funds stay in or are swept to the merchant's treasury wallet | No conversion step; the merchant carries price risk and custody work |
| Keep stablecoins | Stablecoins swept to treasury | Less price risk; issuer risk remains. Circle's [USDC terms](https://www.circle.com/legal/usdc-terms) reserve the right to block addresses and freeze USDC |
| Convert to fiat | A licensed exchange or processor converts and pays out by bank transfer | Familiar accounting; adds fees, cut-off times and a regulated counterparty. [Stripe](https://docs.stripe.com/crypto/stablecoin-payments) settles stablecoin payments to the merchant's balance in local currency |

**Batch settlement, not payment by payment.** Sweeping every deposit address costs network fees each time, so most processors sweep and pay out on a schedule or above a threshold. A batch record should list the invoices it contains, the gross amount, conversion rate, fees netted and the payout reference. When a batch fails, the invoices stay `paid`. Only the batch is retried, which keeps payment status and settlement status separate.

## Custodial and Non-Custodial Designs

Who controls the private keys between payment and settlement is the most consequential design choice. It shapes security, operations and the regulatory analysis. Neither model is better in general:

| | Custodial (processor holds keys) | Non-custodial (merchant holds keys) |
|---|---|---|
| Merchant effort | Low: no wallets, sweeps or key ceremonies | Higher: key management, sweeps, gas funding |
| Conversion and payout | Built in | Separate exchange or off-ramp relationship |
| Counterparty risk | Funds sit with the processor until payout | Merchant bears its own key-loss and theft risk |
| Refunds | Processor sends them from pooled funds | Merchant sends them from its own refund wallet |
| Regulatory exposure | The processor's licensing and AML programme apply to the flow | Shifts toward the merchant, who still screens and keeps records |
| Fits | Merchants that want fiat settlement and little operational work | Platforms with treasury teams, or merchants holding crypto on purpose |

Many production systems are hybrids. The merchant's software derives addresses from a key it controls, and a licensed partner is used only to convert and pay out. Our [crypto exchange custody architecture](/blogs/crypto-exchange-custody-architecture) guide covers hot, warm and cold wallet tiers in more depth.

## Refunds

There is no chargeback on an on-chain transfer, so a refund is a new outbound payment with its own risks:

- **Ask the customer for a refund address and confirm it.** Bitcoin's [developer documentation](https://developer.bitcoin.org/devguide/payment_processing.html) warns against refunding to the sending address, which may belong to an exchange or shared wallet. Never copy an address from transaction history without checking every character, because look-alike addresses are a known fraud pattern.
- **Decide the refund amount basis.** Common bases are the original token amount, the original fiat value at today's rate, or the fiat amount after conversion. Write it into your terms. Stripe returns stablecoin refunds to the customer's original wallet.
- **Screen the refund address** before sending, and require approval above a limit.
- **Refunds after conversion** need funds bought back or sent from a stablecoin float. Record the new rate and fees.
- **Link the refund to the original invoice** in the ledger, with its own transaction hash.

Consumer protection rules still apply even though chargebacks do not. The refund process is part of your terms, not a courtesy.

## Who Does What: Gateway, Merchant, Exchange, Custodian and Compliance Provider

"Payment gateway" covers products that do very different things. Some are only software. Others hold funds, convert currencies and pay out, which are regulated activities in most jurisdictions. Split the functions out before you choose providers. The table shows a typical division. It is not universal, and your contracts decide the real one.

| Party | Typically does | Typically does not | Regulatory status depends on |
|---|---|---|---|
| **Gateway software** | Quotes, invoices, address derivation, chain watching, confirmation rules, webhooks, dashboards | Hold keys or funds, if it is non-custodial software only | Whether it controls funds at any point |
| **Merchant** | Sets prices and policies, fulfils orders, owns refund terms, screens its own counterparties as its programme requires, keeps books | Operate an exchange or hold customer funds for others | What it does beyond selling its own goods or services |
| **Exchange or off-ramp** | Converts crypto to fiat, pays out to bank accounts, KYC on its own customers | Decide the merchant's refund or fulfilment policy | Licences for exchange, money transmission or crypto services where it operates |
| **Custodian** | Holds keys or funds on behalf of others, signs transfers under policy | Set prices or run checkout | Custody rules and licences in each jurisdiction |
| **Compliance provider** | Sanctions and risk screening data, identity verification tools, case management | Make the regulated entity's decisions or carry its obligations | It is a vendor; the obligation stays with the regulated party |

Two consequences follow:

- **Outsourcing a check is not outsourcing the obligation.** A screening API returns a risk score. The regulated business still decides, documents the decision and files any reports.
- **The KYC duty follows the relationship.** An exchange verifies its own account holders. A platform that pays out to sellers verifies those sellers. A merchant selling its own goods usually does not run exchange-grade KYC on every buyer, but may verify business customers or large orders under its own policy. Our [crypto exchange KYC integration](/services/crypto-exchange-kyc-aml) page covers building onboarding for platforms that do carry that duty.

## Where Payment Processing Ends and Regulated Activity Begins

Writing code that watches a blockchain and sends a webhook is software work. Accepting a customer's crypto and paying a merchant, exchanging crypto for money, or holding keys for others can be regulated in their own right. The sources below are the starting points counsel will use. They are summaries, not conclusions about your business.

**United States, federal.**

- **Money transmission.** FinCEN's [2019 guidance on convertible virtual currency (FIN-2019-G001)](https://www.fincen.gov/system/files/2019-05/FinCEN%20Guidance%20CVC%20FINAL%20508.pdf) treats a CVC payment processor that receives crypto from customers and pays merchants as a money transmitter (section 4.6). Under the business model it describes, such a processor is not eligible for the payment processor exemption. One of the exemption's conditions in [31 CFR 1010.100(ff)(5)(ii)(B)](https://www.law.cornell.edu/cfr/text/31/1010.100) is operating through clearance and settlement systems that admit only BSA-regulated financial institutions.
- **Wallets.** The same guidance treats hosted wallet providers as money transmitters. It says people who use unhosted wallets to buy goods or services on their own behalf are not (section 4.2.1).
- **Merchants.** The guidance's exemptions also cover a person who accepts and transmits funds only as an integral part of selling goods or services. That is why a merchant selling its own goods is analysed differently from a processor in the middle.

**United States, states.** States license money transmission separately. The Conference of State Bank Supervisors says [31 states](https://www.csbs.org/node/231461) have enacted its Money Transmission Modernization Act in full or in part (November 2026). Crypto coverage still varies by state. California's Digital Financial Assets Law licensing requirement has applied since [1 July 2026](https://www.goodwinlaw.com/en/insights/publications/2026/04/alerts-finance-dcb-california-dfal-license-application-open).

**European Union.**

- **MiCA.** [MiCA (Regulation (EU) 2023/1114)](https://eur-lex.europa.eu/eli/reg/2023/1114/oj) lists crypto-asset services in [Article 3(1)(16)](https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-3-definitions). They include custody and administration of crypto-assets on behalf of clients, exchange of crypto-assets for funds, and transfer services on behalf of clients. [Article 59](https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-59-authorisation) requires authorisation to provide them in the Union. The transitional period for providers already operating under national law ended no later than [1 July 2026](https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-143-transitional-measures), and earlier in some member states.
- **Transfer of Funds Regulation.** The [Transfer of Funds Regulation (EU) 2023/1113](https://eur-lex.europa.eu/eli/reg/2023/1113/oj) has applied since 30 December 2024. It requires originator and beneficiary information on crypto-asset transfers between providers regardless of amount. For transfers over EUR 1,000 to a self-hosted address, the provider must take adequate measures to assess whether the address is owned or controlled by its customer.

**International.** The FATF standards apply anti-money-laundering obligations to virtual asset service providers, including the Travel Rule. FATF revised its payment transparency standard, Recommendation 16, in June 2025, with changes due to take effect [no later than 2030](https://home.treasury.gov/news/press-releases/sb0172).

The practical question for a build is simple: at any point, does your company control funds that belong to someone else, or exchange one currency for another for them? If yes, involve counsel before you write the settlement code.

## Compliance Operations: Screening, Escalation and Record Retention

Whoever carries the obligation, the processing system has to produce the evidence:

- **Sanctions screening.** OFAC's [compliance guidance for the virtual currency industry](https://ofac.treasury.gov/media/913571/download?inline) (October 2021) notes that civil liability is strict, meaning it applies even without knowledge. It encourages a risk-based programme, including screening and geolocation and IP controls. In practice, screen the sending address when a payment is detected and the refund or payout address before any outbound transfer.
- **Escalation.** A screening hit moves the invoice to `on_hold`, opens a case with the alert reference, and blocks fulfilment and refunds until a named reviewer decides. Do not auto-refund a flagged payment: returning funds to a sanctioned party can itself be a prohibited dealing, so ask counsel how held or rejected funds must be handled and reported. Typical red flags are listed in our [crypto AML red flags](/blogs/crypto-aml-red-flags) guide.
- **Travel Rule.** Under US Bank Secrecy Act rules, financial institutions record and pass on originator and beneficiary information for transmittals of $3,000 or more ([31 CFR 1010.410](https://www.law.cornell.edu/cfr/text/31/1010.410)). In November 2026 FinCEN and the Federal Reserve [withdrew the 2020 proposal](https://www.federalregister.gov/d/2026-22809) to lower that threshold to $250. See our [crypto Travel Rule implementation](/blogs/crypto-travel-rule-implementation) guide for the message flow.
- **Record retention.** BSA records are generally kept for [five years](https://www.law.cornell.edu/cfr/text/31/1010.430). Keep the quote, invoice, every transfer and status change, screening results, reviewer decisions, refunds and settlement batches. Keep them in an append-only store, linked by invoice ID.

## Tax Reporting Considerations

Tax rules shape what the processor must record at each state change. A brief US summary, as of December 2026:

- **Receipt is income at fair market value.** The IRS treats digital assets as property. A business paid in digital assets includes their fair market value in US dollars, [measured when received](https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-virtual-currency-transactions), so the processor must store the rate, source and timestamp used. Decide which timestamp counts as receipt, such as detection, confirmation or crediting, and use it consistently.
- **Processors can be brokers.** The [Form 1099-DA instructions](https://www.irs.gov/instructions/i1099da) define a processor of digital asset payments as a broker that regularly facilitates payments by receiving digital assets from one party and paying them to another. A customer's sales through such a processor are not reported if they total $600 or less for the year. An optional method also lets brokers skip reporting qualifying stablecoin sales whose aggregate gross proceeds do not exceed $10,000 for the year.
- **Form 8300 does not yet cover digital assets.** Businesses are not required to include digital assets on Form 8300 until Treasury and the IRS publish regulations ([Announcement 2024-4](https://www.irs.gov/pub/irs-drop/a-24-04.pdf)). We found none as of December 2026.
- **Outside the US.** The EU's DAC8 has applied since 1 January 2026, and the OECD's Crypto-Asset Reporting Framework starts exchanges in [waves from 2027](https://www.oecd.org/tax/transparency/documents/commitments-carf.pdf); the United States is in the 2029 group.

Cost basis, 1099-DA record layout and correction workflows are covered on our [crypto tax reporting integration](/services/crypto-tax-reporting-integration) page. How you account for crypto and stablecoins in your financial statements is a question for your accountants.

## Security Controls a Crypto Processor Needs

Payment systems move money on a signal, so most attacks aim at forging or replaying the signal or at the keys that move funds. These controls are standard practice. None of them makes a system secure on its own.

| Control | What it prevents | Reference |
|---|---|---|
| Key management with HSM or MPC, split roles, rotation and tested recovery | Single-person theft, lost keys | NIST [SP 800-57 Part 1 Rev. 5](https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final) |
| Hot wallet limits: low balances, per-transfer and daily caps, sweeps to colder storage, payout address allowlists | A compromised server draining treasury | Internal policy; enforced by the custody platform |
| API authentication: scoped keys or OAuth, separate keys for read, invoice and payout, IP allowlists for payouts | Stolen keys creating payouts | OWASP [API2:2023 Broken Authentication](https://api-security.owasp.org/editions/2023/en/0xa2-broken-authentication) |
| Webhook signatures over the raw body, timestamp check, constant-time compare, secret rotation | Spoofed "paid" events, replays | [Standard Webhooks](https://github.com/standard-webhooks/standard-webhooks/blob/main/spec/standard-webhooks.md); [Stripe](https://docs.stripe.com/webhooks); [Coinbase Business](https://docs.cdp.coinbase.com/coinbase-business/checkout-apis/webhooks) |
| Re-fetch status from the API or your own node before acting | Acting on a forged or stale notification | BitPay [webhook guidance](https://developer.bitpay.com/docs/invoice-webhooks) |
| Idempotency keys on invoice creation, refunds and payouts; event-ID dedupe on webhooks | Double refunds, double payouts on retry | [Stripe idempotent requests](https://docs.stripe.com/api/idempotent_requests); IETF [Idempotency-Key draft](https://datatracker.ietf.org/doc/draft-ietf-httpapi-idempotency-key-header/) |
| Rate limiting on invoice creation, quotes and status polling | Address-pool exhaustion, quote scraping, cost spikes | OWASP [API4:2023](https://api-security.owasp.org/editions/2023/en/0xa4-unrestricted-resource-consumption) |
| Append-only audit trail of state changes, approvals and key use | Disputes nobody can reconstruct | Also needed for record retention |
| Incident response runbook: pause payouts, rotate secrets, freeze invoice creation, notify partners | Slow, improvised responses | NIST [SP 800-61 Rev. 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final) |

Two rules prevent most expensive mistakes. A webhook is a trigger to check, not proof of payment. Any retried outbound transfer must reuse the same idempotency key, so a timeout never becomes a second payment. Stripe, for example, keeps v1 idempotency keys for at least 24 hours and returns the saved response to a retry. Some hosted processors do not sign their notifications by default (BitPay's IPNs are unsigned unless configured), which makes re-fetching the status mandatory.

## A Hypothetical End-to-End Flow, Step by Step

*Hypothetical example. "Kestrel Supply" is a fictional US online retailer; the amounts, timings and rules are illustrative, not data from a client project.*

Kestrel sells a $250.00 tool kit. Its rules: USDC on one EVM network, a 30-minute quote window, 12 blocks before fulfilment for orders under $1,000, and a licensed partner that converts and pays out by ACH once a day.

1. **Order and invoice.** The checkout calls the gateway API with an idempotency key. The gateway creates invoice `inv_1` for 250.000000 USDC, derives a fresh deposit address and sets the expiry 30 minutes ahead.
2. **Customer pays.** The customer sends 250 USDC from a wallet. Kestrel's page shows "waiting for payment".
3. **Detection.** The watcher sees the transfer in a new block. The invoice moves to `confirming`, and Kestrel's page shows "payment received, confirming".
4. **Screening.** The sending address is screened and returns clear.
5. **Confirmation.** After 12 blocks, the invoice becomes `paid`. The gateway sends a signed `invoice.paid` webhook.
6. **Merchant handling.** Kestrel verifies the signature, records the event ID, re-fetches `inv_1`, confirms `paid`, and releases the order.
7. **Sweep and settlement.** Overnight, the deposit address is swept to the settlement wallet. The day's batch is converted by the partner and paid out by ACH, minus fees.
8. **Ledger.** The receipt is booked at $250.00 with the rate source and time. The conversion, fees and payout reference are linked to the batch.
9. **Records.** The quote, transfer, screening result, webhook deliveries and batch are retained and appear in the next reconciliation run.

### What goes wrong, and what the system does

| Failure | What the system does |
|---|---|
| **Delayed confirmation**: blocks slow down at step 5 | Invoice stays `confirming`; the customer sees the status. Because the transfer was seen before expiry, it is not marked late. An alert fires if it is still unconfirmed after the internal time limit |
| **Duplicate webhooks**: step 5's webhook times out and is retried, so Kestrel receives it twice | The second delivery has the same event ID and is skipped. The order is released once |
| **Underpayment**: the customer's exchange deducts a fee and 249.50 USDC arrives | Invoice is `partially_paid`; the page shows 0.50 USDC still due. If the window closes first, it becomes `underpaid` and the underpayment policy applies |
| **Expired invoice**: the customer pays 40 minutes later | Invoice is `late_payment`, not `paid`. Kestrel re-quotes or refunds to a confirmed address, and nothing ships automatically |
| **Failed settlement**: the ACH payout is rejected at step 7 | `inv_1` stays `paid`; only the batch is marked failed. The payout is retried with the same idempotency key after the bank details are fixed, and finance sees the batch on an exceptions report |

## Common Design Mistakes

- Releasing orders on detection or a mempool sighting.
- Using one status field for both payment and settlement, so a failed payout looks like an unpaid order.
- Floating-point token amounts.
- Treating webhooks as proof, or processing them without event-ID dedupe.
- Retrying payouts or refunds without an idempotency key.
- Refunding to the sending address, or to an address copied from history.
- No reorg path, so a reversed payment cannot be represented.
- Buying a "compliance API" and assuming the obligation moved with it.
- Holding customer funds in a hot wallet without limits, or without a documented answer to who legally holds them.
- Recording the fiat value at the wrong time, or not recording the rate source.

## Frequently Asked Questions

### How does crypto payment processing work?

The processor quotes a fiat price as a token amount, issues an invoice with a unique address or reference, watches the blockchain for the transfer, waits for a confirmation rule, screens the payment, notifies the merchant, and settles the funds in crypto, stablecoins or fiat. Records of each step feed accounting, compliance and tax reporting.

### How many confirmations does a crypto payment need?

There is no universal number. It depends on the chain's finality model and the amount at risk. Ethereum has explicit finality after about 15 minutes, TRON blocks solidify in about a minute, and Bitcoin finality is probabilistic, so merchants choose a block count. Set the rule per chain and per amount.

### What happens if a customer underpays a crypto invoice?

A typical processor marks it partially paid while the window is open, asks for the balance, and holds fulfilment. If the window closes short, it applies a written policy: refund, accept within a tolerance, or ask for a new payment.

### Does a crypto payment gateway handle KYC and AML?

Some do, some do not. A custodial processor or exchange that converts and pays out usually runs KYC and AML on its own customers. Non-custodial gateway software may provide screening integrations but does not carry those obligations. The regulated party, not the vendor, carries the duty.

### Is a crypto payment processor a money transmitter?

In the US, FinCEN's 2019 guidance treats a processor that accepts crypto from customers and pays merchants as a money transmitter. A merchant accepting crypto for its own goods is analysed differently. State licensing and other countries' rules apply separately, so get legal advice for your model.

### Should merchants settle in crypto, stablecoins or fiat?

It depends on what the business needs. Keeping crypto adds price risk, stablecoins add issuer risk, and fiat settlement adds a conversion partner, fees and cut-off times. One option is a mix: settle most volume to fiat and keep a small stablecoin float for refunds.

### How are crypto payment refunds handled?

As new outbound payments, to an address the customer confirms, after screening and approval, with an idempotency key so a retry cannot send twice. The refund amount basis (token, original fiat or current fiat) should be in your terms.

### What records should a crypto payment processor keep?

Keep the quote and rate source, invoice, every transfer with hash and timestamps, each status change, screening results and decisions, webhook deliveries, refunds and settlement batches. US BSA records are generally kept for five years, and tax records need the dollar value at receipt.

## Sources

- FinCEN, [FIN-2019-G001, Application of FinCEN's Regulations to Certain Business Models Involving Convertible Virtual Currencies](https://www.fincen.gov/system/files/2019-05/FinCEN%20Guidance%20CVC%20FINAL%20508.pdf) (May 2019); [31 CFR 1010.100](https://www.law.cornell.edu/cfr/text/31/1010.100), [1010.410](https://www.law.cornell.edu/cfr/text/31/1010.410), [1010.430](https://www.law.cornell.edu/cfr/text/31/1010.430); Federal Register, [withdrawal of the 2020 threshold proposal](https://www.federalregister.gov/d/2026-22809) (9 November 2026).
- OFAC, [Sanctions Compliance Guidance for the Virtual Currency Industry](https://ofac.treasury.gov/media/913571/download?inline) (October 2021).
- CSBS, [Money Transmission Modernization Act adoption](https://www.csbs.org/node/231461) (November 2026).
- EU, [MiCA, Regulation (EU) 2023/1114](https://eur-lex.europa.eu/eli/reg/2023/1114/oj), with ESMA's single rulebook for [Article 3](https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-3-definitions), [Article 59](https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-59-authorisation) and [Article 143](https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-143-transitional-measures); [Transfer of Funds Regulation (EU) 2023/1113](https://eur-lex.europa.eu/eli/reg/2023/1113/oj).
- US Treasury, [statement on the FATF Recommendation 16 revision](https://home.treasury.gov/news/press-releases/sb0172) (June 2025); OECD, [CARF commitments](https://www.oecd.org/tax/transparency/documents/commitments-carf.pdf) (December 2026).
- IRS, [virtual currency FAQs](https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-virtual-currency-transactions), [Form 1099-DA instructions](https://www.irs.gov/instructions/i1099da), [Announcement 2024-4](https://www.irs.gov/pub/irs-drop/a-24-04.pdf).
- Bitcoin, [developer guide: block chain](https://developer.bitcoin.org/devguide/block_chain.html), [Bitcoin Core 28.0 release notes](https://bitcoincore.org/en/releases/28.0/), [BIP-32](https://github.com/bitcoin/bips/blob/master/bip-0032.mediawiki), [BIP-44](https://github.com/bitcoin/bips/blob/master/bip-0044.mediawiki).
- ethereum.org, [single-slot finality](https://ethereum.org/en/roadmap/single-slot-finality/), [JSON-RPC API](https://ethereum.org/en/developers/docs/apis/json-rpc/); Anza, [commitment levels](https://docs.anza.xyz/consensus/commitments); TRON, [transactions](https://developers.tron.network/docs/tron-protocol-transaction).
- BitPay, [invoice states](https://developer.bitpay.com/docs/invoice-states) and [invoice webhooks](https://developer.bitpay.com/docs/invoice-webhooks); NOWPayments, [payment statuses](https://nowpayments.io/help/dashboard/how-to-view-past-payments-and-purchases); Coinbase Developer Platform, [Coinbase Business webhooks](https://docs.cdp.coinbase.com/coinbase-business/checkout-apis/webhooks); Stripe, [stablecoin payments](https://docs.stripe.com/crypto/stablecoin-payments), [webhooks](https://docs.stripe.com/webhooks), [idempotent requests](https://docs.stripe.com/api/idempotent_requests); Circle, [USDC terms](https://www.circle.com/legal/usdc-terms).
- [Standard Webhooks specification](https://github.com/standard-webhooks/standard-webhooks/blob/main/spec/standard-webhooks.md); IETF, [The Idempotency-Key HTTP Header Field](https://datatracker.ietf.org/doc/draft-ietf-httpapi-idempotency-key-header/) (Internet-Draft); OWASP, [API Security Top 10 2023](https://api-security.owasp.org/editions/2023/en/0xa4-unrestricted-resource-consumption); NIST, [SP 800-57 Part 1 Rev. 5](https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final) and [SP 800-61 Rev. 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final).

## Related Guides and Services

- [Crypto payment gateway development](/services/crypto-payment-gateway-development): checkout, per-chain confirmation rules, settlement and the US rules that shape the build
- [Crypto exchange KYC integration](/services/crypto-exchange-kyc-aml): identity verification and onboarding for platforms that carry KYC duties
- [Crypto tax reporting integration](/services/crypto-tax-reporting-integration): Form 1099-DA records, cost basis and tax data pipelines
- [Crypto payment reconciliation](/blogs/crypto-payment-reconciliation): matching payments to orders and the ledger
- [Best crypto payment gateways](/listicles/best-crypto-payment-gateways): hosted processors compared
- [Crypto exchange custody architecture](/blogs/crypto-exchange-custody-architecture): wallet tiers and key controls

## Plan Your Payment Flow

If you are deciding between a hosted processor and your own gateway, or need the state machine, confirmation rules and responsibility split written down before you build, we can work through them with you. We build the software; licensing and legal conclusions stay with you and your counsel.

**[Book a Free Strategy Call](/contact)**
