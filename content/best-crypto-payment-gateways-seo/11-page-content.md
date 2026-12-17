<!--
PAGE METADATA (for implementation, not visible copy)
Page type: listicle (editorial comparison), rendered as a content page with Article schema (no Service schema)
SEO title: Best Crypto Payment Gateway for US Business | Clickmasters (unchanged: GSC queries use the singular)
Meta description: Compare crypto payment gateways for US businesses, including fees, supported cryptocurrencies, fiat settlement, custody, integrations and custom options.
URL: /listicles/best-crypto-payment-gateways (unchanged)
Author: ClickMasters Team · Published 23 June 2025 · Updated 11 December 2026
Facts: every provider fact is sourced in 06-fact-check-and-evidence.md. Checked 11 December 2026.
Company claims: approved "since 2022" and "1,000+ projects" only. No product testing is claimed.
-->

# Best Crypto Payment Gateways for US Businesses

**For most US businesses the shortlist is BitPay, Coinbase Business, Stripe's stablecoin payments and PayPal's Pay with Crypto if you want a hosted service that pays you in dollars; BTCPay Server if you want to keep bitcoin and run the software yourself; OpenNode for bitcoin and Lightning with dollar settlement; and a custom gateway only when volume or workflow requirements justify building one. None of them is best for every business.**

A crypto payment gateway takes a customer's cryptocurrency payment, confirms it on the blockchain and tells your store or invoicing system the order is paid. The options differ in who holds the funds, which coins and networks they accept, whether you end up with dollars or crypto, and what they charge. This guide compares seven crypto payment processors and setups on those points, using each provider's published documentation, pricing and terms, checked on 11 December 2026.

**[Jump to the comparison table](#crypto-payment-gateways-compared)** · [Talk through your payment setup](/contact)

> - **Decide on settlement first:** dollars in the bank, stablecoins, or bitcoin. That choice narrows the field more than fees do.
> - **Custody is the real trade-off:** hosted custodial services are simpler; self-hosted and non-custodial setups move key security, refunds and reconciliation onto you.
> - **Headline fees are not the full cost:** conversion, network and payout costs apply too, and some providers only quote fees inside the account.
> - **Method:** an editorial comparison built from public documentation. We did not open merchant accounts or run test payments.

---

## Crypto Payment Gateways Compared

Verified facts in this table come from the provider sources linked in each review below. "Fit" and "Main limitation" are our editorial judgement. Fees are published list prices on 11 December 2026 and may differ for your account.

| Option | Model | Custody | Customers can pay with | Settlement |
|---|---|---|---|---|
| BitPay | Hosted processor | BitPay holds funds until it settles to you | Bitcoin, major altcoins and stablecoins | USD by ACH to US banks, or crypto |
| Coinbase Business | Hosted business account | Custodial (Coinbase holds the balance) | USDC; USDT on Ethereum | USDC balance; optional auto-convert to USD and ACH withdrawal |
| Stripe stablecoin payments | Payment method inside Stripe | Stripe handles the stablecoin and settles fiat | USDC on several networks; USDP and USDG (US only) | USD to your Stripe balance |
| PayPal Pay with Crypto | Payment method inside PayPal Checkout | PayPal converts the crypto and settles fiat | About 100 cryptocurrencies, from exchanges such as Coinbase or wallets such as MetaMask | USD to your PayPal balance |
| BTCPay Server | Self-hosted, open-source software | Non-custodial: funds go to your wallet | Bitcoin on-chain and Lightning; some altcoins by community plugin | You keep bitcoin; fiat only through plugins |
| OpenNode | Hosted bitcoin processor | OpenNode holds funds until withdrawal or settlement | Bitcoin on-chain and Lightning | Bitcoin, or USD to a US bank account |
| Custom gateway | Software you own | You choose: your wallets, a custodian or a partner | Whatever you build for (usually USDC and bitcoin) | You design it (keep stablecoins, or convert through a partner) |

**Cost and fit**

| Option | Published fee | Fits | Main limitation |
|---|---|---|---|
| BitPay | 2% + 25¢ below $500,000 a month, falling to 1% + 25¢ from $1M a month | Online stores that want dollars and plugins | Fee schedule is tiered and some pages disagree |
| Coinbase Business | 1% per completed payment in Coinbase's migration table; current rate shown in the dashboard | US businesses already using Coinbase, USDC-first | US and Singapore entities only; conversion to USD has a separate fee |
| Stripe stablecoin payments | 1.5% list price; Stripe's pricing also shows a 0.8% promotional rate through 1 January 2027 | Existing Stripe merchants | $10,000 per-transaction limit; refunds go back in stablecoin |
| PayPal Pay with Crypto | 0.99% until 31 July 2027, then 1.5% | US merchants already on PayPal Business | US merchants only; Orders v2 integration; no recurring payments |
| BTCPay Server | No processing fee; you pay hosting and network fees | Businesses that want to hold bitcoin and can run a server | You run the server, the wallet, refunds and support |
| OpenNode | Processing fee not published; conversion free; on-chain bitcoin withdrawal 1% | Bitcoin-only merchants who want dollars | Bitcoin only; fee only available on request |
| Custom gateway | No processing fee, but you pay build, running and conversion costs | High volume, B2B stablecoin flows or requirements no provider meets | Costs more than a hosted service at most volumes |

**NOWPayments** is not in the main comparison: its merchant terms say the services are not provided to residents or citizens of the United States. CoinGate, Strike, Crypto.com Pay and Circle are also covered in [Options we left out](#options-we-left-out).

---

## How We Chose and Checked These Options

This is an editorial comparison. We read each provider's official documentation, pricing page, help center and terms on 11 December 2026. We did not open merchant accounts, run test payments or measure settlement times, so nothing here is a hands-on test result. There are no scores or rankings: the right choice depends on your settlement, custody and volume needs.

We considered an option if it is available to US merchants and published enough information to compare. We then compared:

- availability to US businesses and any eligibility limits
- payment methods, supported coins and blockchain networks
- how clearly fees are published, and what they include
- settlement options: fiat, stablecoins or crypto
- custody: who holds funds and keys
- integrations: plugins, payment links, invoices and API
- the security and operational work left with the merchant
- which kinds of business each option suits

Two official sites, BitPay and Coinbase, block automated reading, so their facts come from their own pages as returned by search on the same date. We mark where official pages disagree. Fees, supported coins and eligibility change often. We aim to review this page every quarter, and you should confirm current terms in your own account before you sign up.

We also read the comparison pages that rank for these searches. Several are written by gateway vendors that rank themselves first, some still recommend Coinbase Commerce after it closed, and they quote different fees for the same provider. We used them only to check what buyers ask about, never as a source for facts.

ClickMasters builds custom payment gateways, so we have an interest in that option. We've tried to show when it does not make sense. None of the providers below is on our [partners list](/partners).

---

## Five Kinds of Crypto Payment Setup

The providers above are not interchangeable. They fall into five models:

| Model | Who holds the funds | What you manage | Examples |
|---|---|---|---|
| Hosted custodial processor | The provider, until it pays you out | Your account, settlement settings and refunds through the provider | BitPay, Coinbase Business, OpenNode |
| Non-custodial hosted processor | Nobody: payments are forwarded to your wallet | Your wallet keys and reconciliation | NOWPayments by default (not available to US residents) |
| Crypto payment method in a card or wallet processor | The processor, which settles you in fiat | The same dashboard as your card payments | Stripe stablecoin payments, PayPal Pay with Crypto |
| Self-hosted payment software | You | The server, wallet keys, backups, updates, refunds and support | BTCPay Server |
| Custom-built gateway | You, a custodian or a licensed partner, by design | Everything you build, plus its security and operations | Built for you, or in-house |

**Non-custodial does not mean less work.** It removes your dependence on a third party holding customer funds, but it moves wallet security, key backups, reconciliation and access controls onto your team. If a key is lost or stolen, nobody can reverse it. Our [custodial vs non-custodial wallet guide](/comparison/custodial-vs-non-custodial-wallet) covers the trade-off in more depth.

---

## The Options in Detail

### BitPay

BitPay is a hosted processor that accepts crypto from customers and settles to merchants in dollars, other fiat currencies or crypto.

- **Fees:** BitPay's [pricing page](https://www.bitpay.com/pricing) lists tiers by monthly volume: 2% + 25¢ per transaction below $500,000, 1.5% + 25¢ from $500,000 to $999,999, and 1% + 25¢ from $1,000,000, with higher rates for high-risk industries. Its [help article on fees](https://support.bitpay.com/hc/en-us/articles/203324073-What-fees-will-I-pay-to-use-BitPay-for-payment-processing) summarises this as 1–2% + 25¢. The fee is deducted from your balance.
- **Network costs:** BitPay can add a [network cost](https://support.bitpay.com/hc/en-us/articles/115002990803-What-is-the-Network-Cost-fee-on-BitPay-invoices-and-why-is-BitPay-charging-it) to the shopper's invoice.
- **Settlement:** USD to US bank accounts by ACH on business days, or settlement in crypto, including stablecoins ([settlement options](https://support.bitpay.com/hc/en-us/articles/201890513-What-are-my-options-for-settlement)). Merchants registered in New York have a narrower list of settlement currencies.
- **Integrations:** plugins for common e-commerce platforms, plus an API.
- **Onboarding:** we could not read BitPay's onboarding requirements; expect business verification, as with the other hosted processors here.
- **Fits:** online stores that want customers to pay in crypto while the business receives dollars.
- **Limitations:** at lower volume the 2% + 25¢ tier costs more than some alternatives. BitPay's own pages differ in age and detail, so confirm the tier and settlement list for your account. We could not read BitPay's refund documentation; ask how refunds and underpayments are handled before you sign up.

### Coinbase Business

Coinbase Business replaced Coinbase Commerce. Coinbase told Commerce merchants to [move to Coinbase Business by 31 March 2026](https://help.coinbase.com/en/transitioning-from-coinbase-commerce-to-coinbase-business). The new product is a different model: Commerce was self-custodial, Coinbase Business is a custodial account.

- **Eligibility:** businesses with a legal entity in the United States or Singapore, with a business bank account.
- **Payments:** checkouts, [payment links](https://www.coinbase.com/business/features-payment-links) and invoices. Customers pay in USDC, or USDT on Ethereum, and funds arrive as USDC in your Coinbase Business account ([Coinbase Business payments](https://www.coinbase.com/business/payments)).
- **Fees:** Coinbase's migration comparison lists 1% per completed payment; its product pages say the current rate is shown in the dashboard. Converting USDC to USD carries a separate fee.
- **Fiat settlement:** optional [automatic conversion to USD and scheduled ACH withdrawals](https://help.coinbase.com/en/coinbase/other-topics/business/automate-withdrawals-liquidation) daily, weekly or monthly; ACH withdrawals take 1–3 business days.
- **Integrations:** plugins for WooCommerce, Magento (Adobe Commerce) and WHMCS ([checkouts](https://www.coinbase.com/business/features-checkouts)). Coinbase also says USDC payments are live on Shopify through a separate Coinbase Payments product; confirm availability for your store.
- **Fits:** US businesses that want to receive USDC and already use Coinbase.
- **Limitations:** stablecoins only, not bitcoin; you depend on a Coinbase account. Don't assume Commerce features or fees carried over.

### Stripe Stablecoin Payments

Stripe lets eligible businesses accept stablecoins as a payment method alongside cards. Customers pay from their crypto wallet on a Stripe-hosted page; the business is paid in its local currency ([Stripe docs](https://docs.stripe.com/crypto/stablecoin-payments)).

- **Eligibility:** businesses in supported countries, including the US; enable it in the Stripe Dashboard.
- **Assets and networks:** USDC on Ethereum, Solana, Polygon, Base and Tempo; USDP and USDG are listed as US-only. Stripe's own page describes the supported tokens in two slightly different ways, so check the list in your Dashboard.
- **Fee:** 1.5% of the transaction amount in USD, which Stripe says includes conversion to fiat, screening and network (gas) costs ([Stripe pricing](https://stripe.com/pricing)).
- **Settlement:** USD to your Stripe balance; payout timing varies by network.
- **Limits:** $10,000 per customer transaction.
- **Refunds and disputes:** refunds are sent back as stablecoins to the customer's original wallet. Stablecoin payments have no card-style dispute process.
- **Integrations:** Checkout, Elements, Billing, Connect, Invoicing and Payment Links.
- **Fits:** businesses already on Stripe that want one dashboard for cards and stablecoins.
- **Limitations:** stablecoins only; the per-transaction limit rules out large B2B invoices.

### PayPal Pay with Crypto

PayPal lets US merchants accept crypto at checkout and receive dollars. Customers anywhere can pay without a PayPal account ([PayPal developer docs](https://developer.paypal.com/docs/checkout/apm/crypto/)).

- **Eligibility:** US merchants only, with a verified US PayPal Business account.
- **Assets:** about 100 cryptocurrencies, including bitcoin, ether, USDC, USDT and PayPal USD (PYUSD), paid from exchanges such as Coinbase or self-custody wallets such as MetaMask.
- **Fee:** PayPal's [Pay with Crypto page](https://www.paypal.com/us/campaign/pay-with-crypto) lists a 0.99% promotional rate until 31 July 2027 and 1.5% after that. PayPal blocks automated reading, so confirm the current rate in your account.
- **Settlement:** PayPal converts the crypto and settles to your PayPal balance in your account's primary currency.
- **Integration:** PayPal Checkout through the Orders v2 API. Recurring payments, billing agreements, authorize-and-capture, vaulting and multi-seller setups are not supported.
- **Refunds and disputes:** refunds are issued in PYUSD. Chargebacks are not supported, and blockchain transactions are irreversible once recorded.
- **Fits:** US businesses already selling through PayPal that want crypto as one more checkout option.
- **Limitations:** no subscriptions; PayPal's July 2025 launch notice said New York availability needed NYDFS approval, so check availability for New York customers.

### BTCPay Server

BTCPay Server is free, open-source payment software you host yourself. Payments go straight to your own wallet, with no processing fee and no company in the middle ([BTCPay FAQ](https://docs.btcpayserver.org/FAQ/General/)).

- **Assets:** bitcoin on-chain and over the Lightning Network. Some altcoins, including USDT on Tron, are available through plugins maintained by their own communities, which BTCPay may remove if they aren't maintained ([altcoin FAQ](https://docs.btcpayserver.org/FAQ/Altcoin/)).
- **Costs:** no processing fee. You pay for hosting (your own hardware, a cloud server or a third-party host) and blockchain network fees, plus the staff time to run it.
- **Fiat:** BTCPay does not convert to dollars itself; conversion is only available through plugins and external services, which charge their own fees.
- **Integrations:** WooCommerce, Shopify and others, plus the Greenfield API, invoices and payment requests.
- **Refunds:** a refund is a new outgoing payment. You issue it from the invoice, the customer supplies an address, and you approve, sign and broadcast it ([refund docs](https://docs.btcpayserver.org/Refund/)).
- **Support:** BTCPay is "an open-source project, not a company", so there is no vendor support desk.
- **Fits:** businesses that want to hold bitcoin and have someone to run a server and secure a wallet.
- **Limitations:** a hot wallet kept on the server exposes funds if the server is compromised. You carry security, backups, updates and accounting.

### OpenNode

OpenNode is a hosted bitcoin processor focused on the Lightning Network ([OpenNode](https://opennode.com/)).

- **Assets:** bitcoin, on-chain and over Lightning only.
- **Settlement:** bitcoin, or local currency. US-based businesses can connect a USD bank account ([supported currencies](https://help.opennode.com/en/articles/2564069-supported-currencies)). Bank withdrawals are processed daily or on demand.
- **Fees:** the [pricing page](https://www.opennode.com/pricing) says conversion is free but does not publish the processing fee. High-risk merchants get custom quotes. Bitcoin withdrawals are free over Lightning and cost 1% on-chain ([settlement page](https://www.opennode.com/bitcoin-transfer-settlement/)).
- **Custody:** you can keep bitcoin on OpenNode, but OpenNode recommends withdrawing to your own wallet.
- **Integrations:** Shopify, BigCommerce, WooCommerce, Magento, PrestaShop, OpenCart, plus an API ([integrations](https://www.opennode.com/integrations/)).
- **Onboarding:** KYB/KYC is required.
- **Fits:** bitcoin-only merchants who want Lightning payments and dollars in the bank.
- **Limitations:** no stablecoins; you need to ask for the processing fee. We could not find OpenNode's refund process in its public documentation.

### Custom Payment Gateway

A custom gateway is software built for your business: invoices, address generation, blockchain monitoring, webhooks to your systems, and settlement rules you choose. It can send funds to your own wallets, a qualified custodian, or a licensed partner that converts to dollars.

- **Costs:** there's no per-transaction processing fee to a gateway provider, but there are costs: development, hosting and monitoring, maintenance, wallet and key management, network fees, conversion fees if you convert to dollars, accounting and reconciliation, and compliance tooling where your model needs it. See [Fees and Total Cost](#fees-and-total-cost).
- **Fits:** high volume, B2B stablecoin invoicing, several brands or entities, or workflows no provider supports.
- **Limitations:** a longer launch, ongoing engineering, and full responsibility for security. At most volumes it costs more than a hosted service; see the [break-even calculation](#custom-gateway-vs-hosted-processor-the-break-even-math).

Our [crypto payment gateway development](/services/crypto-payment-gateway-development) page describes how we build these.

---

## Options We Left Out

- **NOWPayments.** It offers 300+ coins, a 1% service fee and non-custodial payouts by default. However, its [merchant terms](https://nowpayments.io/doc/fd-tos.pdf?v=1.7) (FD Transfers LLC, updated 8 December 2026) say the services are not provided to residents or citizens of the United States, among other jurisdictions. We do not recommend it to US businesses.
- **CoinGate.** A MiCA-authorised EU processor with a 1% standard fee and weekly settlement in EUR, GBP, USD or crypto ([pricing](https://coingate.com/pricing)). The United States is not on its [supported countries list](https://coingate.com/supported-countries).
- **Strike.** Accepts bitcoin on-chain and over Lightning for businesses, but [settles to USDT or bitcoin](https://strike.me/business/), not dollars, and doesn't publish merchant fees. Worth a look only if you want to keep bitcoin.
- **Crypto.com Pay.** Advertises cash and crypto settlement and Shopify and WooCommerce plugins, but its [merchant page](https://crypto.com/en/pay-merchant) says settlement options depend on jurisdiction and publishes no fees, so we couldn't confirm the terms for US merchants.
- **Circle.** Circle's payment products, such as the Circle Payments Network, are for banks, payment companies and enterprises, and Circle Mint is for institutions only ([Circle](https://www.circle.com/cpn/managed-payments)). They aren't a checkout for a typical merchant.

### What Happened to Coinbase Commerce?

Coinbase Commerce is closed. Coinbase told merchants to [move to Coinbase Business by 31 March 2026](https://help.coinbase.com/en/transitioning-from-coinbase-commerce-to-coinbase-business). Merchants who settled to a Coinbase Exchange account were moved automatically; others had to apply. Coinbase Business is custodial and open only to US and Singapore entities, so a former Commerce merchant looking for a Coinbase Commerce alternative should compare it with BitPay and Stripe for dollar settlement, or BTCPay Server for self-custody.

---

## How Crypto Checkout Works

Every gateway, hosted or custom, does the same jobs:

1. **Create an invoice** with an amount, a currency and an expiry window, so the exchange rate is fixed for a short time.
2. **Give the customer a unique payment address** or payment request, so each payment can be matched to its order.
3. **Watch the blockchain** and mark the order paid once the payment meets the provider's confirmation policy.
4. **Convert or hold** the funds, according to your settlement settings.
5. **Notify your systems**, usually with a webhook, so your store or accounting system updates.

**Confirmation is not one fixed window.** A Lightning payment settles in seconds; a bitcoin on-chain payment is usually treated as final after one or more block confirmations; stablecoins depend on the network they're sent on. Providers set their own rules by network, amount and risk.

The hard cases are underpayments, overpayments, payments after an invoice expired, and coins sent on the wrong network. Ask each provider how it handles them. Our guide on [how to accept crypto payments](/howto/how-to-accept-crypto-payments) covers the integration steps.

---

## Bitcoin or Stablecoins?

Start with the currencies your customers actually use, and add more only when they ask.

**Stablecoins such as USDC** are designed to hold a steady value against the dollar, so the price risk between payment and settlement is small. Small is not zero. A stablecoin can lose its peg, and it carries issuer, reserve, redemption and custody risk, plus the network it's sent on. The GENIUS Act (July 2025) creates a federal framework for US payment stablecoin issuers, with implementing rules still being finalized. For how stablecoins compare with other digital money, see [CBDC vs stablecoin vs cryptocurrency](/comparison/cbdc-vs-stablecoin-vs-cryptocurrency).

- Options: Stripe, Coinbase Business, BitPay, or a custom gateway receiving USDC directly.
- Watch for: the network. USDC on Base and USDC on Ethereum are different transfers, and a payment on an unsupported network is a support case.

**Bitcoin** is the most widely held cryptocurrency, but its price moves. If you don't want price exposure, use a processor that converts to dollars when the payment is made.

- Options: BitPay or OpenNode for dollar settlement; BTCPay Server to keep bitcoin.
- Lightning payments are fast and low-cost, but your customers need a Lightning-capable wallet.

---

## Fees and Total Cost

The headline processing fee is one of several costs:

| Cost | What it is | Who usually pays |
|---|---|---|
| Processing fee | The provider's percentage, sometimes plus a fixed fee per transaction | The merchant |
| Conversion fee or spread | The cost of turning crypto into dollars, as a fee or in the exchange rate | The merchant (some providers include it) |
| Network fee | The blockchain fee to move the payment | The customer, the merchant, or the provider, depending on the setup |
| Payout or withdrawal fee | Fees to send funds to your bank or wallet | Varies by provider and method |
| Your own costs | Reconciliation, accounting, support for failed payments, refunds | The merchant |

### Crypto Payment Processor Fees at Small-Business Volumes

What the published processing fee adds up to each month, assuming every order is $100. This counts only the provider's processing fee, at list price, on 11 December 2026.

| Monthly crypto sales | BitPay (2% + 25¢) | Stripe stablecoins (1.5%) | PayPal Pay with Crypto (1.5%) | Coinbase Business (1%) | BTCPay Server |
|---|---|---|---|---|---|
| $5,000 (50 orders) | $112.50 | $75 | $75 | $50 | $0, plus hosting |
| $20,000 (200 orders) | $450 | $300 | $300 | $200 | $0, plus hosting |
| $50,000 (500 orders) | $1,125 | $750 | $750 | $500 | $0, plus hosting |

- BitPay's fixed 25¢ matters more on small orders: on a $20 order its fee is 3.25%.
- If Stripe's 0.8% promotional rate applies to your account, Stripe's figures fall to $40, $160 and $400 until 1 January 2027.
- At PayPal's 0.99% promotional rate, which runs until 31 July 2027, PayPal's figures are $49.50, $198 and $495.
- Coinbase Business charges a separate fee to convert USDC to dollars, which isn't included here.
- OpenNode doesn't publish its processing fee, so it isn't in the table.
- BTCPay Server has no processing fee, but you pay for hosting, network fees and the time to run it.

For a direct answer on the cheapest option, see the [FAQ on lowest fees](#frequently-asked-questions).

---

## Which Gateways Work With Shopify and WooCommerce

| Option | Shopify | WooCommerce | Other ways to take payment |
|---|---|---|---|
| BitPay | Check with BitPay | Check with BitPay | Invoices, API |
| Coinbase Business | USDC on Shopify through Coinbase Payments, per Coinbase | Plugin | Payment links, invoices, Magento and WHMCS plugins |
| Stripe stablecoin payments | Not stated in Stripe's stablecoin docs | Not stated in Stripe's stablecoin docs | Checkout, Elements, Billing, Invoicing, Payment Links |
| PayPal Pay with Crypto | Not stated | Not stated | PayPal Checkout (Orders v2 API) |
| BTCPay Server | Listed | Listed | Greenfield API, invoices, payment requests |
| OpenNode | Listed | Listed | BigCommerce, Magento, PrestaShop, OpenCart, API |

"Listed" means the provider names the integration on its own site. Check that the plugin is current for your store version before you rely on it.

---

## Security, Custody and Refunds

**Chargebacks.** A confirmed blockchain payment generally can't be reversed by the payer, so there is no card-style chargeback. That doesn't remove disputes. Customers still ask for refunds, report non-delivery and complain to their payment app or bank, and fraud can still happen through account takeover or social engineering.

**Refunds are new payments.** A crypto refund is an outgoing transaction, not a reversal. You need a verified refund address, a decision on whether to refund the crypto amount or its dollar value, and a record linking the refund to the original payment. Hosted services handle this inside their dashboards; Stripe, for example, returns stablecoins to the original wallet.

**Key management.** With a hosted custodial provider, the provider secures the keys and you secure your account: strong login, two-factor authentication, limited user roles and withdrawal approvals. With self-hosted or custom setups, you secure the keys themselves: keep a small hot wallet, move the rest to cold or multisignature storage, back up keys and test recovery.

**Reconciliation.** Match every payment, conversion, payout and refund to your accounting system, including network fees.

---

## US Compliance Considerations

This is general information, not legal or tax advice. Requirements depend on your business model, who holds funds, how money flows and where you and your customers are.

| Your situation | What usually applies |
|---|---|
| You accept crypto for your own goods through a hosted processor | The processor handles its own licensing and AML program. You complete its business verification, keep records and account for the income |
| You accept crypto for your own goods into your own wallets | FinCEN treats a business accepting crypto as payment for its own goods as a user, not a money transmitter ([FIN-2019-G001](https://www.fincen.gov/resources/statutes-regulations/guidance/application-fincens-regulations-certain-business-models)). You carry custody, sanctions screening and record-keeping |
| You hold crypto for customers, or exchange it for fiat as a service | Generally money transmission: FinCEN registration as a money services business, an AML program, and state licences. New York and California have crypto-specific licensing |
| You process payments for other merchants | Generally money transmission, with the same federal and state obligations; get qualified legal advice before you build |

**Sanctions.** OFAC's rules apply to crypto the same way they apply to dollars. OFAC's [guidance for the virtual currency industry](https://ofac.treasury.gov/media/913571/download?inline=) recommends a risk-based program, including screening and blockchain analytics. If you receive payments directly, screen incoming addresses.

**Tax.** The IRS treats digital assets as property. A business that receives crypto as payment includes its fair market value in US dollars, at the time received, in income ([IRS digital assets FAQ](https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-digital-asset-transactions)). Keep records of the dollar value of every payment; [crypto tax reporting integration](/services/crypto-tax-reporting-integration) can automate this.

---

## Custom Gateway vs Hosted Processor: The Break-Even Math

A custom gateway removes the provider's processing fee, but it adds costs a hosted service already covers. It is not automatically cheaper, even at high volume.

**The formula:**

- Annual savings = Annual volume × (hosted fee − your variable cost per dollar) − your fixed annual running costs
- Break-even period in years = Build cost ÷ Annual savings, only if annual savings are positive

Variable costs are conversion fees and network fees. Fixed running costs are hosting and monitoring, maintenance, security and compliance tools, and the staff time to operate it.

**The assumptions below are illustrative.** They are not ClickMasters pricing, and real conversion and hosting costs depend on your providers and volume. Build costs use the indicative ranges on our [service page](/services/crypto-payment-gateway-development): $15,000–$40,000 for a focused gateway and $40,000–$80,000 for a more complex one.

| | Example A: online store | Example B: high-volume store | Example C: B2B USDC invoicing |
|---|---|---|---|
| Annual crypto volume | $2,000,000 | $20,000,000 | $10,000,000 |
| Hosted fee (assumed) | 1% = $20,000 | 1% = $200,000 | 1% = $100,000 |
| Build cost (assumed) | $40,000 | $80,000 | $40,000 |
| Conversion (assumed 0.3%) | $6,000 | $60,000 | $0, kept as USDC |
| Network fees (assumed) | Paid by customers | Paid by customers | $2,000 |
| Hosting and monitoring | $6,000 | $12,000 | $8,000 |
| Maintenance (15% of build a year) | $6,000 | $12,000 | $6,000 |
| Screening and compliance tools | $3,000 | $10,000 | $8,000 |
| Extra staff time | None counted | $50,000 (half a role) | $25,000 (a quarter of a role) |
| **Custom running cost a year** | **$21,000** | **$144,000** | **$49,000** |
| **Annual savings** | **−$1,000** | **$56,000** | **$51,000** |
| **Break-even** | Never | 1.4 years | About 9 months |

What the examples show:

- **At $2 million a year, custom loses money** even before paying back the build, because running costs are higher than the fee saved.
- **At $20 million a year, custom pays back in about 17 months**, but only because the fee difference is large enough to cover $84,000 of fixed running costs. With these assumptions, volume has to reach about $12 million a year just to cover running costs, and about $15.8 million to repay the build within three years.
- **B2B stablecoin invoicing is often the strongest case**, because there's no conversion cost if you keep USDC, invoices are large and few, and Stripe's $10,000 per-transaction limit rules out larger invoices.

You may see a claim that a $15,000 gateway "breaks even at $2.1 million" a year. That figure only covers the build cost over one year at a 0.7% fee saving and leaves out running costs entirely, which is why the examples above include them.

**A hosted provider is usually better when** you want to launch in days, have no engineering team for payments, process modest volume, or want dollars in the bank with no crypto on your books.

**A custom gateway may be justified when** you need integrations or payment flows no provider supports, want stablecoin settlement to your own treasury, invoice B2B customers above provider limits, run several brands or entities, or need architectural control that a hosted service can't give. Run the numbers with your own volume and quotes first.

---

## Which Option Fits Your Business

| Business | Start with | Why |
|---|---|---|
| Small online store, dollars only | Stripe or PayPal if you already use them; otherwise BitPay or Coinbase Business | No crypto handling; plugins or payment links |
| Store whose customers pay in bitcoin | BitPay or OpenNode for dollars; BTCPay Server to keep bitcoin | Bitcoin and Lightning support |
| SaaS or subscriptions | Stripe stablecoin payments | Recurring payments sit with your card billing |
| B2B invoicing in USDC | Coinbase Business, or a custom gateway at volume | Large invoices; keep or convert USDC |
| Business that wants to hold bitcoin | BTCPay Server | No processing fee; funds go to your wallet |
| Platform paying other merchants | Legal advice first, then a licensed partner or custom build | You may be a money transmitter |

---

## Frequently Asked Questions

### Which crypto payment gateway suits a small US business?

A hosted service that pays you in dollars: Stripe or PayPal if you already use them, otherwise BitPay or Coinbase Business. You don't need to run software or hold crypto. Compare the fee at your volume: BitPay's entry tier is 2% + 25¢, and Stripe and PayPal list 1.5%.

### Which providers offer automatic fiat settlement?

BitPay settles USD to US bank accounts by ACH. Stripe settles stablecoin payments to your Stripe balance in USD, and PayPal settles Pay with Crypto payments to your PayPal balance. Coinbase Business can auto-convert USDC to USD and withdraw by ACH on a schedule, for a conversion fee. OpenNode can pay USD to a US bank account. BTCPay Server doesn't convert to fiat without plugins.

### Can a business accept USDC?

Yes. Stripe, Coinbase Business and BitPay all accept USDC, and a custom gateway can receive it directly to your wallet. Check which networks are supported, because customers must send USDC on a network the provider accepts.

### What is the difference between custodial and non-custodial processing?

With a custodial processor, the provider holds the funds until it pays you. With a non-custodial setup, payments go straight to a wallet you control. Non-custodial removes the third party but makes you responsible for key security, backups, refunds and reconciliation.

### Does BTCPay Server charge processing fees?

No. BTCPay Server is free and open-source with no processing fee. You pay for hosting and blockchain network fees, and you need someone to run and secure the server and wallet.

### What costs should a business include when building a custom gateway?

Development, hosting and monitoring, maintenance, wallet and key management, network fees, conversion fees if you convert to dollars, accounting and reconciliation, compliance tooling such as sanctions screening, and the staff time to run it. See the break-even examples above.

### Does a merchant need to manage private keys?

Not with a hosted custodial service such as BitPay, Coinbase Business, Stripe or OpenNode; you secure your account instead. With BTCPay Server or a custom gateway sending funds to your own wallets, yes, unless you use a custodian.

### Do crypto payments eliminate chargebacks?

Confirmed blockchain payments generally can't be reversed by the payer, so there are no card-style chargebacks. You still handle refund requests, delivery disputes and fraud attempts, and a refund is a new payment you send.

### Which crypto payment gateway has the lowest fees?

BTCPay Server has no processing fee, but you pay for hosting and run it yourself. Among hosted services, Coinbase Business lists 1%, Stripe and PayPal 1.5%, and BitPay 2% + 25¢ below $500,000 a month. Conversion and payout costs come on top.

### Does Stripe accept crypto payments?

Stripe accepts stablecoins, not bitcoin: USDC on several networks, plus USDP and USDG for US businesses. Payments settle in dollars to your Stripe balance, with a $10,000 limit per transaction.

### Can a business accept crypto through PayPal?

Yes, if it's a US business with a verified PayPal Business account. Pay with Crypto accepts about 100 cryptocurrencies and settles in dollars to your PayPal balance. It doesn't support recurring payments.

### What happened to Coinbase Commerce?

It closed. Merchants had to move to Coinbase Business by 31 March 2026. Coinbase Business is custodial and only for US and Singapore entities; BitPay, Stripe, PayPal and BTCPay Server are the main alternatives.

### Which crypto payment gateways work with Shopify?

BTCPay Server and OpenNode list Shopify integrations, and Coinbase says USDC payments are live on Shopify through Coinbase Payments. Check the current plugin for your store before you commit.

### Is NOWPayments available to US businesses?

Its merchant terms, updated 8 December 2026, say the services are not provided to residents or citizens of the United States. That's why it isn't in our main comparison.

### What should a business check before choosing a provider?

Eligibility for your business type and state, supported coins and networks, the fee at your volume including conversion and payout fees, settlement currency and timing, who holds funds, refund handling, plugins for your platform, and what verification you'll need to complete.

---

## Next Steps

If a hosted provider fits, start with its sign-up and test mode, and confirm fees in your account. If you're weighing a custom gateway, run the break-even numbers with your own volume and provider quotes first.

Our [crypto payments FAQ](/faqs/crypto-payment-gateway-faq) answers common setup and tax questions. If your requirements go beyond what the providers offer, ClickMasters has built blockchain software since 2022, and we can talk through whether a custom gateway makes sense for you.

**[Talk Through Your Payment Setup](/contact)**
