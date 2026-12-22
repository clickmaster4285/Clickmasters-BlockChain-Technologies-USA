<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research in 01–07; fact-check in 06)
Page type: core service page (Web3 and Digital Assets cluster). Footer "Crypto Payment Gateway", /solution ("Crypto payment gateways") and the Web3 & Digital Assets pillar link here; the fintech and small-business industry pages link here for merchant gateway builds.
SEO title: Crypto Payment Gateway Development | ClickMasters
Meta description: Crypto payment gateway development for US merchants and platforms: stablecoin checkout, confirmation rules, refunds, fiat settlement and reconciliation.
URL: /services/crypto-payment-gateway-development
Breadcrumb: Home › Services › Crypto Payment Gateway Development
Primary keyword: crypto payment gateway development (secondary: crypto payment gateway development company, custom crypto payment gateway, stablecoin payment gateway development, USDC payment gateway, build a crypto payment gateway, crypto checkout API, crypto invoicing)
Not targeted (owned elsewhere): "how to accept crypto payments" (/howto/how-to-accept-crypto-payments), "best crypto payment gateways" (/listicles/best-crypto-payment-gateways), crypto payment definitions (/faqs/crypto-payment-gateway-faq), "blockchain for small business" / accept crypto as a small business (/industries/blockchain-for-small-business), "blockchain development for fintech" / stablecoin payouts and remittances (/industries/blockchain-development-fintech), "crypto exchange AML compliance" / transaction monitoring (/services/crypto-exchange-aml-compliance), "crypto wallet development" (/services/crypto-wallet-development), "crypto tax reporting integration" (/services/crypto-tax-reporting-integration), "GENIUS Act explained" (/news/us-stablecoin-legislation), "CBDC vs stablecoin" (/comparison/cbdc-vs-stablecoin), "blockchain development cost" (/cost/blockchain-development-cost), stablecoin payroll and cross-border rail case studies.
Company claims: approved "since 2022", "1,000+ projects", US focus, one project lead, client owns code/keys/accounts, independent audit of a frozen commit before launch, four ways to work; partners Trail of Bits, Certora, OpenZeppelin, Chainlink, Magic & Privy, Fireblocks, Alchemy, AWS, Cooley LLP (real, /partners). Owner to confirm: accounting-system integrations (QuickBooks, Xero, NetSuite) and Bitcoin UTXO watching (file 10 §5). Not used: client names, prices beyond the published cost pages, team size, or any claim on the excluded list in file 06 §4. We are engineers, not a payment processor, money services business or law firm. Not legal or tax advice. External facts are dated and sourced (file 06).
-->

# Crypto Payment Gateway Development: Stablecoin Checkout, Settlement

**Crypto payment gateway development is building the software that lets a business quote a price, take payment in a stablecoin or cryptocurrency, confirm it on-chain, settle it to dollars or a treasury wallet, handle refunds and keep the books straight. We build that software for US merchants, marketplaces and payment companies, and we start by asking whether you should build at all, because for most single merchants a processor is cheaper.**

**[Book a Free Strategy Call](/contact)** · [See the US rules that shape the build](#us-rules-that-shape-the-build)

- Building blockchain systems since 2022
- 1,000+ projects delivered
- You own the code, contracts, keys and vendor accounts

> - **Who this is for:** platforms and marketplaces that want to take stablecoin payments for many sellers, payment companies adding stablecoin rails, and merchants with volumes or flows that off-the-shelf processors do not cover.
> - **The short version:** choose the legal model first (merchant-direct, licensed partner or your own licences), then the payment flow. Price in dollars, accept a short list of stablecoins on a few chains, set a confirmation rule per chain, treat refunds as new payments, and reconcile every payment to an order and a ledger entry.
> - **What we are not:** a payment processor, a money services business or a law firm. We do not hold your funds or your customers' funds, and nothing on this page is legal or tax advice.

---

## What Crypto Payment Gateway Development Covers

A gateway is several systems, not one integration. A vendor should tell you which of these you need and which a processor or partner already sells.

| Workstream | What you get | Go deeper |
|---|---|---|
| Model and fit check | A written recommendation: use a processor, build on a licensed partner, or run your own licensed gateway, with the costs and obligations of each | This page, "Buy, Integrate or Build" |
| Checkout, invoices and payment links | Hosted checkout, invoices with expiry, payment links, an API and webhooks for your order system | This page, "How a Stablecoin Checkout Works" |
| Address and contract layer | Per-invoice deposit addresses with sweeping, or a checkout contract that pays your treasury directly | [Smart contract development](/services/smart-contract-development) |
| Chain watchers and confirmation rules | Indexers per chain, a confirmation rule per chain and amount, reorg handling and replay-safe webhooks | This page, "Confirmations and Finality by Chain" |
| Quotes and payment exceptions | Dollar pricing, rate locks for non-stablecoins, rules for underpayment, overpayment, late and wrong-chain payments | This page, "Quotes, Underpayments, Refunds and Settlement" |
| Settlement and off-ramp | Integration with a licensed partner that converts to dollars and pays out by ACH or wire, or treasury wallets you control | [Blockchain development for fintech](/industries/blockchain-development-fintech) |
| Refunds and support tools | Refund requests, address checks, approvals and payout from a refund wallet, with an audit trail | This page |
| Screening and AML data | Address screening, Travel Rule data where it applies, alerts and case records through a screening provider | [Crypto exchange AML compliance](/services/crypto-exchange-aml-compliance) |
| Accounting and tax records | Payment-level ledger entries, fair market value at receipt, exports for your accounting system and, for brokers, Form 1099-DA data | [Crypto tax reporting integration](/services/crypto-tax-reporting-integration) |
| Keys and treasury | Treasury and refund wallets in MPC or HSM custody with spending policies and approvals | [Crypto wallet key management](/process/crypto-wallet-key-management) |
| Security, audit and launch | Threat model, tests, independent audit of a frozen commit, a staged launch with low limits, monitoring and pause runbooks | [Smart contract audit process](/process/smart-contract-audit-process) |

If you only need one piece, for example a checkout contract and chain watcher behind an existing processor, we scope that alone.

## Buy, Integrate or Build: Choose the Model First

The first decision is legal, not technical: who receives the customer's crypto, and who pays the merchant? Under FinCEN's 2019 guidance, a business that accepts crypto for its own goods is a user, but a company that accepts crypto from customers and pays merchants is generally a money transmitter. That one question decides whether you need licences, so it comes before any architecture.

| Model | Who holds funds | Fits | What it means for you |
|---|---|---|---|
| Use a processor (Stripe, Shopify, BitPay, Coinbase Business) | The processor | A single merchant that wants stablecoin payments settled in dollars | No build beyond a plugin or API call. Fees, supported coins and limits are the processor's. Compare them in our [crypto payment gateway guide](/listicles/best-crypto-payment-gateways) |
| Merchant-direct gateway | The merchant, in its own wallets | A merchant with high volume, custom invoicing, B2B payments or several brands | You are still a user, not a money transmitter, because you are paid for your own goods. You carry key custody, refunds, accounting and screening |
| Platform on a licensed partner | A licensed partner (an MSB or trust company) | Marketplaces, SaaS platforms and PSPs that take payments for other sellers | You build the experience, routing and ledger; the partner holds funds, converts and pays out under its licences |
| Your own licensed gateway | You | Payment companies that hold or will obtain FinCEN registration and state licences | You run an AML program, licensing in each state you serve, audits and reporting. Licensing takes months and is a legal project, not an engineering one |

Most merchants we talk to should start with a processor. We build when the processor's coins, chains, limits, fees, settlement timing or data access do not fit, or when you are a platform paying out to others.

## How a Stablecoin Checkout Works, Step by Step

This is the flow we build most often: a dollar price paid in a stablecoin, confirmed on-chain and settled to the merchant.

1. **Quote.** Your order system calls the gateway with a dollar amount. The gateway creates an invoice with an ID, the accepted coins and chains, an exact token amount and an expiry, usually 15 to 30 minutes.
2. **Pay.** The customer pays from a wallet by scanning a QR code or connecting, or from an exchange account by sending to a deposit address. Payment links and emailed invoices use the same invoice object.
3. **Detect.** A chain watcher sees the transfer and matches it to the invoice by deposit address or by the invoice ID in the contract event.
4. **Screen.** The sending address is checked against sanctions data and risk rules before the order is released.
5. **Confirm.** The gateway waits for the confirmation rule for that chain and amount, then marks the invoice paid and sends a signed, retry-safe webhook.
6. **Fulfil.** Your order system ships, grants access or marks the invoice settled. The customer sees a receipt with the transaction hash.
7. **Settle.** Funds go to the merchant's treasury wallet, or a licensed partner converts them to dollars and pays out by ACH or wire on a schedule.
8. **Reconcile.** Each payment becomes a ledger entry with the token, amount, dollar value at receipt, fees and the payout it was settled in, ready for accounting and tax reporting.

Exceptions branch off steps 3 and 5: underpaid, overpaid, late, wrong coin or wrong chain. Each has a written rule, set out below, so support staff are not deciding case by case.

## Deposit Addresses or a Checkout Contract

There are two ways to receive a payment, and many gateways run both.

| | Per-invoice deposit address | Checkout contract |
|---|---|---|
| How it works | A fresh address per invoice, derived from a key the merchant or partner controls; funds are swept to treasury later | The customer's wallet calls a contract that checks a signed quote and moves the exact amount to the treasury |
| Works with exchange withdrawals | Yes. Exchanges can only send plain transfers | No. The customer needs a wallet that can call a contract |
| Exact amounts | No. Customers can send too little or too much | Yes. The contract moves the quoted amount or nothing |
| Extra cost | Sweeping gas on every address, and a key that controls many addresses | One contract to audit; approval or permit step for the customer |
| Matching | By address | By invoice ID in the event |
| Typical use | Retail checkout, Bitcoin, payers who use exchanges | B2B invoices, platform checkouts, wallets with smart accounts |

### A checkout contract that never holds funds

The sketch below shows the pattern we use for contract checkout. The merchant's backend signs each quote with a key held in an HSM; the contract accepts each invoice once, rejects expired quotes and sends the payment straight to the merchant's treasury, so the contract never holds a balance.

```solidity
// Sketch, not audited. OpenZeppelin Contracts v5.
pragma solidity ^0.8.24;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {EIP712} from "@openzeppelin/contracts/utils/cryptography/EIP712.sol";
import {ECDSA} from "@openzeppelin/contracts/utils/cryptography/ECDSA.sol";

contract InvoiceCheckout is EIP712 {
    using SafeERC20 for IERC20;

    bytes32 private constant INVOICE_TYPEHASH = keccak256(
        "Invoice(bytes32 invoiceId,address token,uint256 amount,uint256 expiresAt)"
    );

    address public immutable quoteSigner; // merchant backend key, held in an HSM
    address public immutable treasury;    // merchant wallet; funds never rest here
    mapping(bytes32 => bool) public paid; // one payment per invoice

    event InvoicePaid(bytes32 indexed invoiceId, address indexed payer, address token, uint256 amount);

    constructor(address signer, address treasury_) EIP712("InvoiceCheckout", "1") {
        quoteSigner = signer;
        treasury = treasury_;
    }

    function pay(bytes32 invoiceId, IERC20 token, uint256 amount, uint256 expiresAt, bytes calldata sig) external {
        require(block.timestamp <= expiresAt, "quote expired");
        require(!paid[invoiceId], "already paid");
        bytes32 digest = _hashTypedDataV4(
            keccak256(abi.encode(INVOICE_TYPEHASH, invoiceId, address(token), amount, expiresAt))
        );
        require(ECDSA.recover(digest, sig) == quoteSigner, "bad quote");
        paid[invoiceId] = true;
        token.safeTransferFrom(msg.sender, treasury, amount); // exact amount or revert
        emit InvoicePaid(invoiceId, msg.sender, address(token), amount);
    }
}
```

Because the treasury address is fixed in the contract, a stolen quote key can create fake invoices but cannot redirect a customer's money. Platforms that pay many sellers replace the fixed treasury with a registry of approved seller wallets behind a multisig and timelock. Customers avoid a separate approval transaction where the token supports a signed permit, as USDC does.

## Confirmations and Finality by Chain (December 2026)

A payment is safe to act on when reversing it would take a chain reorganisation your rule makes unlikely. Set the rule per chain and per amount: a coffee can ship on inclusion, a car cannot.

| Chain | What "final" means | Rule we start from |
|---|---|---|
| Bitcoin | Probabilistic; each new block makes reversal costlier ([Bitcoin developer guide](https://developer.bitcoin.org/devguide/block_chain.html)). Exchanges publish their own counts; Coinbase currently lists 2 confirmations for BTC ([Coinbase](https://help.coinbase.com/en/coinbase/getting-started/crypto-education/glossary/confirmations)) | 1–2 confirmations for small orders, more for large ones; never release on an unconfirmed transaction |
| Ethereum | Finalized after two epochs of 32 twelve-second slots, about 13 minutes ([ethereum.org](https://ethereum.org/developers/docs/consensus-mechanisms/pos/)) | Wait for the finalized block for large amounts; a few blocks for small ones |
| Base | Since the Denim upgrade on 5 November 2026, a full block every 200 milliseconds; Flashblocks preconfirmations were retired ([Base docs](https://docs.base.org/base-chain/flashblocks/overview)). Final on Ethereum once the batch is finalized there | Block inclusion for small amounts; Ethereum finality for large ones |
| Solana | Commitment levels processed, confirmed and finalized; the Alpenglow upgrade, live on 21 October 2026, brought finalization well under a second ([Solana docs](https://solana.com/developers/docs/core/transactions/confirmation)) | Finalized commitment for every payment |
| Polygon PoS | About 5-second finality since the Heimdall v2 upgrade in July 2025 ([Polygon](https://www.polygon.technology/blog/polygon-5-second-fast-finality-upgrade)) | Wait for the finalized checkpoint (milestone) |
| Tron | A block is solidified once 19 of the 27 Super Representatives have built on it, roughly a minute ([TRON docs](https://developers.tron.network/docs/super-representatives)) | Solidified block |

Your rule also needs a reorg plan: if a payment disappears after the webhook, the gateway reverses the invoice status, alerts staff and holds fulfilment, and the order system must accept that message.

## Quotes, Underpayments, Refunds and Settlement

Card payments either succeed for the exact amount or fail. Crypto payments arrive late, short, long or on the wrong chain, and a gateway needs a rule for each before launch.

| Situation | Rule we usually recommend |
|---|---|
| Price moves during checkout | Price in dollars. For stablecoins the token amount is fixed; for BTC or ETH, lock the rate for the quote window and re-quote after expiry |
| Underpayment | Hold the order; ask for the balance within the window, or refund the amount received, minus network fees if your terms say so |
| Overpayment | Fulfil the order and refund the excess to an address the customer confirms, or credit the account |
| Late payment after expiry | Accept at the current rate if within tolerance; otherwise refund |
| Wrong coin or chain | Recover where the key controls the same address on that chain; publish which coins and chains you accept on the checkout |
| Refund request | A new outbound payment from a refund wallet, to an address the customer confirms, after screening and approval |
| Chargeback | None. On-chain payments cannot be reversed by a card network. Stripe's stablecoin docs list no dispute support and return refunds to the customer's wallet ([Stripe](https://docs.stripe.com/crypto/stablecoin-payments)) |

No chargebacks is not a reason to accept crypto. It means refunds and disputes become your process, consumer protection law still applies, and a refund sent to the wrong address is lost. We build refund tooling with address confirmation, limits and approvals for that reason.

**Settlement.** Merchant-direct gateways settle to treasury wallets the merchant controls. Platforms usually settle through a licensed partner that converts to dollars and pays out by ACH or wire; Stripe settles stablecoin payments to the merchant's balance in fiat, and Shopify pays merchants in local currency by default with a USDC option ([Shopify, June 2025](https://www.shopify.com/news/stablecoins-on-shopify)). Holding stablecoins carries issuer risk: issuers can freeze addresses, and Treasury's proposed GENIUS Act rule would require permitted issuers to be able to block and freeze transactions.

## Reference Architecture: What Runs Where

The chain moves money and records that it moved. Prices, customers, orders and books stay in your systems.

| Layer | What it does | Typical choices (December 2026) |
|---|---|---|
| Checkout | Shows the quote, QR code, wallet connect and status; never holds keys | Hosted page or embedded component; embedded wallets from [Magic and Privy](/partners/blockchain-partner-magic-privy) for customers without a wallet |
| Gateway API | Invoices, quotes, payment links, webhooks, refunds; the source of truth for payment status | Your cloud account, for example on [AWS](/partners/partners-aws-blockchain), with signing keys in a cloud HSM |
| Chain watchers | Detect transfers, apply confirmation rules, handle reorgs | Your own nodes or a provider such as [Alchemy](/partners/blockchain-partner-alchemy), one watcher per chain |
| Contracts | Checkout contract, seller registry, refund wallet policy | Solidity on EVM chains using [OpenZeppelin](/partners/blockchain-partner-openzeppelin) libraries; programs on Solana |
| Price data | Rates for non-stablecoin quotes and dollar values for the books | An exchange or partner rate at quote time; [Chainlink](/partners/blockchain-partner-chainlink) price feeds as an on-chain cross-check |
| Keys and treasury | Treasury, sweep and refund wallets with spending policies | MPC custody such as [Fireblocks](/partners/blockchain-partner-fireblocks), or HSM-backed keys with multisig approval |
| Screening | Sanctions and risk checks on sending and refund addresses | A screening provider's API, with case records |
| Ledger and reporting | Payment-level entries, fees, dollar value at receipt, payouts, tax data | Your ledger or ERP, fed by the gateway's export |

Three rules hold across builds. Customer personal data never goes on-chain. No hot key can move more than its daily limit. And every payment is matched to exactly one invoice and one ledger entry, or it is flagged.

## What Changed in 2025 and 2026

Stablecoin payments moved from crypto-native processors into mainstream payment companies, and US law caught up. These are the dated changes that affect a gateway build. Not legal advice.

| Date | Change | What it changes in the build |
|---|---|---|
| 4 Feb 2025 | Stripe completed its acquisition of stablecoin platform Bridge ([Stripe](https://stripe.com/newsroom/news/stripe-completes-bridge-acquisition)) | Processors now offer stablecoin acceptance and accounts; compare before building |
| 10 Apr 2025 | Congress voided the IRS DeFi broker rule ([Pub. L. 119-5](https://www.govinfo.gov/content/pkg/PLAW-119publ5/html/PLAW-119publ5.htm)) | The custodial broker rules, including payment processors, still apply |
| 6 May 2025 | Coinbase launched x402, a protocol for paying over HTTP with stablecoins ([Coinbase](https://www.coinbase.com/developer-platform/discover/launches/x402)) | APIs and content can charge software agents per request |
| 7 May 2025 | Stripe announced stablecoin financial accounts for businesses in 101 countries ([Stripe](https://stripe.com/newsroom/news/sessions-2025)) | Holding USDC balances without running wallets is an option |
| 12 Jun 2025 | Shopify announced USDC payments on Base with Coinbase and Stripe ([Shopify](https://www.shopify.com/news/stablecoins-on-shopify)) | Shopify merchants can accept USDC without a custom gateway |
| 18 Jul 2025 | The GENIUS Act became law ([text](https://www.govinfo.gov/content/pkg/BILLS-119s1582enr/html/BILLS-119s1582enr.htm)) | Choose stablecoins from issuers that will be permitted |
| 29 Sep 2025 | Stripe and OpenAI launched the Agentic Commerce Protocol with Instant Checkout in ChatGPT ([Stripe](https://stripe.com/newsroom/news/stripe-openai-instant-checkout)) | Agent-initiated checkout arrives through existing processors first |
| 16 Dec 2025 | Visa launched USDC settlement in the US with Cross River and Lead Bank on Solana ([Visa](https://usa.visa.com/about-visa/newsroom/press-releases.releaseId.21951.html)) | Card networks settle with banks in stablecoins; consumer card checkout is unchanged |
| 27 Jan 2026 | Tether launched USAT, a US stablecoin issued by Anchorage Digital Bank ([Decrypt](https://decrypt.co/356045/tether-launches-us-regulated-stablecoin-issued-anchorage-digital)) | A US-issued alternative to USDT for American customers |
| 31 Mar 2026 | Coinbase Commerce's self-managed product ended; merchants moved to Coinbase Business ([Coinbase](https://help.coinbase.com/transitioning-from-coinbase-commerce-to-coinbase-business)) | Plugins built on the old product need replacing |
| 3 Jun 2026 | Mastercard announced settlement in regulated stablecoins ([Mastercard](https://www.mastercard.com/us/en/news-and-trends/press/2026/june/mastercard-expands-settlement-capabilities-to-include-stablecoin.html)); it completed its BVNK acquisition on 3 Aug 2026 | Both card networks now settle in stablecoins |
| 1 Jul 2026 | California's Digital Financial Assets Law licensing took effect, with a merchant exemption ([DFPI](https://dfpi.ca.gov/financial-services/digital-financial-assets-law/)) | Processors serving Californians need a licence or pending application |
| 14 Jul 2026 | The x402 Foundation began operating under the Linux Foundation ([Linux Foundation](https://www.linuxfoundation.org/press/linux-foundation-announces-operational-launch-of-x402-foundation-to-standardize-internet-native-payments-for-ai-agents-and-applications)) | Agent payment standards have neutral governance |
| 21 Oct 2026 | The OCC issued the first final GENIUS Act rule, effective 18 Jan 2027 ([OCC Bulletin 2026-50](https://occ.gov/news-issuances/bulletins/2026/bulletin-2026-50.html)); Solana's Alpenglow upgrade went live the same day | Issuer rules take shape; Solana payments finalize in under a second |
| 5 Nov 2026 | Base's Denim upgrade moved to 200-millisecond blocks ([Base](https://docs.base.org/base-chain/flashblocks/overview)) | Faster confirmation on Base; preconfirmation code must be updated |
| 9 Nov 2026 | FinCEN and the Federal Reserve withdrew the 2020 proposal to cut the Travel Rule threshold to $250 ([Federal Register](https://www.federalregister.gov/d/2026-22809)) | The Travel Rule threshold stays at $3,000 |
| 18 Jan 2027 | GENIUS Act takes effect; from 18 Jul 2028 US platforms may offer only stablecoins from permitted issuers | Plan coin support and migration now |

## US Rules That Shape the Build

These rules decide what your gateway must record, check and report. They are a map for engineering, not legal advice; your counsel decides how they apply to you.

### FinCEN: user, money transmitter or exempt processor

A business that accepts crypto for its own goods or services is a user and is not a money transmitter ([FinCEN, 2019 guidance](https://www.fincen.gov/system/files/2019-05/FinCEN%20Guidance%20CVC%20FINAL%20508.pdf)). A company that accepts crypto from customers and pays merchants is different. FinCEN's payment processor exemption ([31 CFR 1010.100(ff)(5)(ii)(B)](https://www.law.cornell.edu/cfr/text/31/1010.100)) requires, among other conditions, that the processor operate through clearance and settlement systems that admit only BSA-regulated financial institutions. FinCEN's 2019 guidance says crypto payment processors "are not eligible for the payment processor exemption because they do not satisfy all the required conditions", and a 2014 ruling reached the same result for a company paying merchants in bitcoin ([FIN-2014-R012](https://www.fincen.gov/system/files/administrative_ruling/FIN-2014-R012.pdf)). A money transmitter registers with FinCEN within 180 days, runs a written AML program and files reports. For transfers of $3,000 or more, the Travel Rule requires passing sender and recipient information.

### State money transmission licences

States license separately. The Conference of State Bank Supervisors counts 31 states that have adopted its Money Transmission Modernization Act in full or in part ([CSBS, November 2026](https://www.csbs.org/node/231461)), and treatment of crypto still varies by state. New York's BitLicense exempts merchants and consumers that use virtual currency solely to buy or sell goods or services ([23 NYCRR 200.3](https://www.law.cornell.edu/regulations/new-york/23-NYCRR-200.3)), but not the processor in between. California's Digital Financial Assets Law has required a licence or a pending application since 1 July 2026 and exempts a merchant that accepts digital assets as payment. A platform paying sellers in several states either holds licences or works through a licensed partner; see [blockchain development for fintech](/industries/blockchain-development-fintech#money-transmission-and-virtual-currency-licensing).

### Stablecoins under the GENIUS Act

The Act takes effect on 18 January 2027. Payment stablecoins from permitted issuers are not securities or commodities, and issuers may not pay holders interest or yield. From 18 July 2028 a digital asset service provider may not offer or sell a payment stablecoin in the US unless a permitted issuer issued it ([GENIUS Act, sec. 3](https://www.govinfo.gov/content/pkg/BILLS-119s1582enr/html/BILLS-119s1582enr.htm)). For a gateway that means three things: choose coins whose issuers are on a path to permission, design the coin list so one can be removed without a rebuild, and do not promise customers a yield on balances. Treasury's AML rule for issuers was proposed on 10 April 2026 and is not final.

### Sanctions screening

OFAC can impose civil penalties on a strict liability basis, and its SDN list includes digital currency addresses ([OFAC guidance, 15 October 2021](https://ofac.treasury.gov/recent-actions/20211015)). Gateways screen sending addresses before fulfilment and refund addresses before payout. Lists change: Treasury removed Tornado Cash in March 2025 and designated the Grinex exchange and the issuer of the A7A5 ruble stablecoin in August 2025 ([Treasury](https://home.treasury.gov/news/press-releases/sb0225)).

### Tax records and Form 1099-DA

The IRS treats digital assets as property. A customer who pays with crypto disposes of it, and a business that receives it has income equal to its dollar value when received ([IRS FAQ](https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-digital-asset-transactions)). Brokers report on Form 1099-DA: gross proceeds for sales from 1 January 2025 and basis for assets acquired from 1 January 2026 ([IRS instructions](https://www.irs.gov/instructions/i1099da)). A processor of digital asset payments that pays other merchants is a broker; it does not report a customer's payments of $600 or less a year, and it may skip qualifying stablecoin sales of $10,000 or less under an optional method. IRS Notice 2025-33 removed backup withholding penalties for 2025 and 2026 sales. A merchant paid for its own goods is not a processor. Sales tax is still calculated on the dollar value of the sale; Washington's Department of Revenue, for example, says so for bitcoin ([Washington DOR](https://dor.wa.gov/laws-rules/interim-statement-regarding-bitcoin-payments-mining-and-investment-income)).

### Card data

PCI DSS applies to systems that store, process or transmit cardholder data. A crypto-only checkout is outside it. If your gateway also lets customers buy crypto with a card, that card flow falls under PCI DSS v4.0.1, whose future-dated requirements became mandatory on 31 March 2025 ([PCI SSC](https://blog.pcisecuritystandards.org/just-published-pci-dss-v4-0-1)); most teams keep card data with the on-ramp provider so it stays out of their systems.

## How We Work

We work in four ways: a full build, team extension inside your engineering team, architecture and specification only, or takeover and rescue of a gateway that is already live. Every engagement has one project lead.

1. **Model and fit check.** Who holds funds, which licences or partners apply, and whether a processor already does the job. Your counsel reviews the model; [Cooley LLP](/partners/partners-blockchain-legal-counsel) is one of our partners if you need an introduction.
2. **Specification.** Coins, chains, confirmation rules, exception rules, refund policy, settlement path, ledger format and the data your accountants and tax advisers need.
3. **Build.** Gateway API, checkout, chain watchers, contracts, partner integrations, screening and exports, with tests against each chain's test network and recorded reorg scenarios.
4. **Audit.** An independent audit of a frozen commit before launch, for example by [Trail of Bits](/partners/partners-trail-of-bits) or [Certora](/partners/partners-certora); findings fixed and re-checked.
5. **Staged launch.** Low per-payment and daily limits, a small set of coins and chains, monitoring of mismatches and stuck payments, and a pause runbook.
6. **Operate.** Chain upgrades, coin list changes, partner changes and key rotation; see [blockchain maintenance and support](/services/blockchain-post-launch-support).

You own the code, the contracts, the keys and the vendor accounts throughout, including node, custody, screening and partner accounts.

## Cost and Timeline

Our [blockchain development cost guide](/cost/blockchain-development-cost) lists a crypto payment gateway from $15,000 at entry level, $40,000–$80,000 in the mid range and $150,000 or more for enterprise builds. The [Web3 development cost guide](/cost/web3-development-cost) puts crypto payment acceptance added to an existing product at $15,000–$40,000 over 5–10 weeks. Both are indicative ranges reviewed in December 2026, not quotes.

| Scope | What sets the cost |
|---|---|
| Processor integration with custom checkout and reconciliation | Number of order systems and the depth of the ledger export |
| Merchant-direct gateway, a few stablecoins on two or three chains | Chain watchers, exception handling, refund tooling, treasury keys |
| Platform gateway on a licensed partner, many sellers | Seller onboarding, routing, partner API, payouts, reporting per seller |
| Licensed payment company gateway | Everything above plus AML program tooling, Travel Rule, regulatory reporting and audits |

Running costs come on top: node or indexer services, custody, screening, partner and processor fees, and gas for sweeps and refunds. Licensing costs, where they apply, are separate from engineering.

## Questions to Ask Any Crypto Payment Gateway Developer

Ask these of every vendor, including us.

| Question | A good answer | A warning sign |
|---|---|---|
| Should we use a processor instead? | Yes for some cases, with the reasons | Every merchant "needs" a custom gateway |
| Who holds the funds, and does that make us a money transmitter? | A clear model and a referral to counsel | "Crypto is unregulated" |
| How many confirmations before we ship, per chain? | A rule per chain and amount, with reorg handling | One number for every chain |
| What happens when a customer underpays or sends the wrong coin? | Written rules and support tooling | "That rarely happens" |
| How do refunds work? | New outbound payments with address confirmation, screening and approval | "Crypto has no refunds" |
| How is each payment reconciled? | One invoice, one ledger entry, with dollar value at receipt | Wallet balances checked by hand |
| What can a stolen key do? | A bounded amount, with spending limits and approvals they can show you | "Our keys are secure" |
| Who owns the contracts, keys and accounts? | You do, from day one | Keys or accounts held by the vendor |
| What is audited, and when? | An independent audit of a frozen commit before launch | Audit after launch, or internal review only |

## When We Will Tell You Not to Build

- You are a single merchant and a processor supports your coins, volumes and settlement needs. Its fee is usually less than building and running your own.
- The plan relies on holding customer or seller funds without licences or a licensed partner.
- The business case depends on avoiding chargebacks. Refunds, disputes and consumer protection still apply.
- You want to accept every coin on every chain. Each one adds watchers, refund paths, accounting work and risk.
- No one will own refunds, screening alerts and reconciliation after launch.
- Few of your customers hold stablecoins and you have no plan to change that. A payment option nobody uses still costs money to run.

## Related

- [How to accept crypto payments](/howto/how-to-accept-crypto-payments) for the processor-first setup most merchants need.
- [Best crypto payment gateways](/listicles/best-crypto-payment-gateways) to compare processors before building.
- [How crypto payment processing works](/blogs/crypto-payment-processing) for the invoice state machine, failure handling and who carries each regulated function.
- [Blockchain for small business](/industries/blockchain-for-small-business#accepting-crypto-and-stablecoin-payments) for stablecoin payments at small-business scale.
- [Blockchain development for fintech](/industries/blockchain-development-fintech) for stablecoin payouts, remittances and licensing in depth.
- [Crypto wallet development](/services/crypto-wallet-development) for customer and treasury wallets.
- [Crypto exchange AML compliance](/services/crypto-exchange-aml-compliance) for monitoring, screening and Travel Rule systems.
- [USDC payment rail case study](/case-studies/case-study-cross-border-payment-blockchain) (illustrative) for a cross-border settlement design.
- [Crypto payment gateway FAQ](/faqs/crypto-payment-gateway-faq) for short definitions.

## FAQ

### What does crypto payment gateway development include?

It covers the software between a customer's payment and a merchant's books: checkout, invoices and payment links, deposit addresses or a checkout contract, chain watchers with confirmation rules, rules for underpayments and refunds, settlement through treasury wallets or a licensed partner, sanctions screening, and ledger and tax exports. It starts with a decision on who holds funds, because that decides which licences apply.

### Should we build our own gateway or use Stripe, Shopify, BitPay or Coinbase?

Use a processor if you are a single merchant and it supports your coins, chains, limits and settlement needs; it is faster and usually cheaper. Build when you are a platform taking payments for other sellers, when you need flows a processor does not offer such as B2B invoicing or multi-entity settlement, or when your volume makes processor fees larger than running costs.

### Do we need a money transmitter licence to accept crypto payments?

A merchant accepting crypto for its own goods or services is a user under FinCEN guidance, not a money transmitter, and New York and California exempt merchants too. A gateway that receives customers' crypto and pays other merchants is generally a money transmitter: FinCEN says crypto payment processors do not qualify for the payment processor exemption. Such a gateway needs FinCEN registration and state licences, or a licensed partner. Ask your counsel.

### How much does crypto payment gateway development cost?

Our published cost guides list a crypto payment gateway from $15,000 at entry level, $40,000–$80,000 mid range and $150,000 or more for enterprise builds, and crypto payment acceptance added to an existing product at $15,000–$40,000. These are indicative ranges, not quotes. Node, custody, screening and partner fees, gas and any licensing costs are extra.

### How long does it take to build a crypto payment gateway?

Adding crypto payment acceptance to an existing product typically takes 5–10 weeks according to our Web3 cost guide. A merchant-direct or platform gateway with several chains, refunds, settlement and reporting takes longer, and the independent audit and a staged launch add time. Partner onboarding and any licensing run on their own schedules, often longer than the engineering.

### Which coins and chains should a US gateway accept in 2026?

Start with dollar stablecoins whose issuers are on a path to permission under the GENIUS Act, such as USDC or PYUSD, on two or three chains your customers already use, such as Ethereum, Base, Solana or Polygon. Add bitcoin if your customers ask for it. Every extra coin or chain adds watchers, refund paths and accounting work, so add them from customer demand, not by default.

### How many confirmations should we wait for before shipping an order?

Set a rule per chain and per amount. As of December 2026, Solana finalizes in under a second after the Alpenglow upgrade, Polygon PoS in about 5 seconds, Tron in about a minute and Ethereum in about 13 minutes. Base produces blocks every 200 milliseconds and is final once its batch is finalized on Ethereum. Bitcoin needs one or more blocks of about ten minutes each.

### How do refunds work without chargebacks?

A refund is a new outbound payment from a refund wallet to an address the customer confirms, after sanctions screening and an approval step. On-chain payments cannot be reversed, so there are no card-style chargebacks, but refund policies, disputes and consumer protection law still apply. A gateway should record each refund against the original invoice and ledger entry.

### How do we avoid crypto price volatility?

Price in dollars and accept dollar stablecoins, so the amount the customer pays is the amount you receive. For bitcoin or ether, lock the rate for a short quote window and convert on receipt through a licensed partner. Stablecoins still carry issuer risk, including the issuer's ability to freeze addresses, so choose issuers deliberately and do not hold more than you need.

### What tax reporting applies to crypto payments?

The IRS treats digital assets as property: the customer has a disposal and the business has income equal to the dollar value received. A processor that pays other merchants is a broker and files Form 1099-DA, with a $600 per-customer threshold for payment sales and an optional $10,000 threshold for qualifying stablecoins. Sales tax is calculated on the dollar value of the sale. Ask your tax adviser.

### Can AI agents pay through our gateway?

Yes, if you add a machine-readable payment path. The x402 protocol, launched by Coinbase in May 2025 and governed by the x402 Foundation since July 2026, lets an API answer a request with payment terms and accept a signed stablecoin payment in reply. Agent checkout through card processors runs on protocols such as Stripe and OpenAI's Agentic Commerce Protocol. The same limits, screening and records apply.

### Who owns the code, contracts and keys?

You do. The repositories, deployed contracts, treasury and refund keys, and vendor accounts such as nodes, custody, screening and settlement partners are in your name from the start. We work with access you grant and hand everything over at the end of the engagement.

## Plan Your Payment Gateway

Tell us what you sell, who pays you and how you want to be paid out. A solution architect will tell you whether a processor already does the job, which model fits if it does not, and what it will cost to build and run.

**[Book a Free Strategy Call](/contact)**
