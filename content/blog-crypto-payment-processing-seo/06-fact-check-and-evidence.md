# 06 — Fact Check and Evidence

Checked 22 December 2026. Two research agents fetched the primary sources and quoted them. Every external link in the published page returned HTTP 200 on the local build (42 links), with two exceptions:

- EUR-Lex returns 202, a bot challenge. The text was checked through the EU Publications Office OJ text and ESMA's single rulebook.
- GitHub returned 429 on the burst check and 200 on individual recheck.

## Corrections made before publishing

| Draft assumption | Correction | Source |
|---|---|---|
| FinCEN 2019 calls a merchant accepting crypto a "user" | The guidance defines "user" as someone obtaining CVC to buy goods. The article instead cites the exemption for funds "integral to the sale of goods or the provision of services" | FIN-2019-G001 §2, §3 |
| Ethereum finality "12.8 minutes" | ethereum.org says "about 15 minutes" | [single-slot finality](https://ethereum.org/en/roadmap/single-slot-finality/) |
| Solana "32 slots / ~13 s" | Out of date. Anza docs: under Alpenglow, confirmed and finalized both mean the transaction cannot be rolled back. No timing figure published | [Anza commitments](https://docs.anza.xyz/consensus/commitments) |
| 5-minute webhook tolerance is part of Standard Webhooks | The spec gives no number. 5 minutes is the Stripe and Coinbase library default; the article says so | [spec](https://github.com/standard-webhooks/standard-webhooks/blob/main/spec/standard-webhooks.md), [Stripe](https://docs.stripe.com/webhooks) |
| Stripe idempotency keys kept 24h | "For API v1 … at least 24 hours old"; article says "keeps v1 keys for at least 24 hours" | [Stripe](https://docs.stripe.com/api/idempotent_requests) |
| TFR: CASP must "verify" self-hosted address ownership | Text: "take adequate measures to assess whether that address is owned or controlled by" the customer | Reg. (EU) 2023/1113 Art. 14(5) |
| CARF: US exchanges from 2027 | The US is in the 2029 group | [OECD commitments](https://www.oecd.org/tax/transparency/documents/commitments-carf.pdf) |
| "Some processors judge lateness by mempool first-seen" | No source found. Rewritten as a design decision the merchant must make; the example code uses first sighting | — |
| "Many merchants settle to fiat and keep a stablecoin float" | No source. Rewritten as "one option" | — |
| Auto-refund of flagged payment "is a prohibited transaction" | Softened: returning funds to a sanctioned party "can itself be a prohibited dealing"; ask counsel how to handle and report | OFAC guidance (strict liability) |

## Claims and evidence

| Claim in article | Evidence (verbatim where quoted) | URL |
|---|---|---|
| BitPay states and 15-minute window; fulfil on confirmed | States new/paid/confirmed/complete/expired/invalid; "the 15 minute payment window has elapsed"; confirmed is "the invoice status to be monitored by merchants in order to fulfill orders" | developer.bitpay.com/docs/invoice-states |
| BitPay paidPartial/paidOver not credited, refunded; funds count at complete | Invoice-states doc (SERP agent) | same |
| BitPay IPN is a trigger; unsigned by default | "The IPN shall be used as a trigger to verify the status of a specific invoice"; "BitPay does not sign IPNs by default" | developer.bitpay.com/docs/invoice-webhooks |
| NOWPayments statuses; expiry after 7 days | Nine statuses listed; expired: "didn't send the funds … within 7 days after payment creation" | nowpayments.io/help/dashboard/how-to-view-past-payments-and-purchases |
| Stripe 10–15 min rate lock | "10–15 minutes) during checkout" (fetched on the live page) | stripe.com/us/resources/more/how-to-accept-crypto-payments |
| Stripe settles in local currency; refunds to original wallet | "settle in your Stripe balance in your local currency"; "Refunds are always returned as stablecoins to the customer's original wallet" | docs.stripe.com/crypto/stablecoin-payments |
| Standard Webhooks signs id.timestamp.payload with HMAC-SHA256 | "msg_id.timestamp.payload"; "HMAC-SHA256 of the signed content" | standard-webhooks spec |
| BIP-32 for webshop address generation; BIP-44 gap limit 20 | "permits for example a webshop business to let its webserver generate fresh addresses"; "Address gap limit is currently set to 20" | BIP-32, BIP-44 |
| Bitcoin: cost of modifying a block rises with depth | "the cost to modify a particular block increases with every new block added to the block chain" | developer.bitcoin.org/devguide/block_chain.html |
| Full RBF default since Bitcoin Core 28.0 | "-mempoolfullrbf … changed from 0 to 1" | bitcoincore.org/en/releases/28.0/ |
| Refunding to the source is unsafe | "simply to return the satoshis to the pubkey script from which they came … very unsafe" (fetched) | developer.bitcoin.org/devguide/payment_processing.html |
| Ethereum `safe`/`finalized` tags | "for the latest safe head block" / "for the latest finalized block" | ethereum.org JSON-RPC |
| TRON solidified, 19 SRs, about 1 minute | "fully confirmed when the containing block is solidified"; "at least 19 distinct active SRs"; "typically takes about 1 minute" | developers.tron.network/docs/tron-protocol-transaction |
| Circle can block addresses and freeze USDC | "Circle reserves the right to "block" certain USDC addresses" and "freeze associated USDC" | circle.com/legal/usdc-terms |
| FinCEN: CVC payment processors are money transmitters, not exempt (§4.6); hosted wallet providers are money transmitters (§4.2.1) | "CVC payment processors fall within the definition of a money transmitter and are not eligible for the payment processor exemption"; "Hosted wallet providers are account-based money transmitters" | FIN-2019-G001 PDF |
| Payment processor exemption: clearance and settlement condition | "through a clearance and settlement system by agreement with the creditor or seller" | 31 CFR 1010.100(ff)(5)(ii)(B) |
| MTMA adopted by 31 states | "thirty-one states have enacted the law in full or in part" (17 Nov 2026) | csbs.org/node/231461 |
| California DFAL licensing from 1 July 2026 | Goodwin (Apr 2026): "submit a complete DFAL license application by July 1, 2026, to continue serving California residents". DFPI returned 403, so this is a secondary source | goodwinlaw.com |
| MiCA Art. 3(1)(16), Art. 59, Art. 143(3) end date | Service list verbatim; "A person shall not provide crypto-asset services, within the Union, unless…"; "until 1 July 2026 or until they are granted or refused an authorisation … whichever is sooner" | ESMA single rulebook |
| TFR applies from 30 Dec 2024, no de minimis, EUR 1,000 self-hosted | Recital 30 "regardless of their amount"; Art. 40 "It shall apply from 30 December 2024"; Art. 14(5) | Reg. (EU) 2023/1113 |
| FATF R.16 revised June 2025, in effect no later than 2030 | Treasury: "will go into effect no later than 2030" | home.treasury.gov/news/press-releases/sb0172 |
| OFAC strict liability, risk-based, geolocation | "strict liability legal standard"; "OFAC strongly encourages a risk-based approach"; "Incorporate geolocation tools and IP address blocking controls" | OFAC guidance PDF |
| Travel Rule $3,000; 2020 $250 proposal withdrawn | "$3,000 or more"; "The Agencies will not take further action on this NPRM" (FR Doc 2026-22809, 9 Nov 2026) | 31 CFR 1010.410; federalregister.gov/d/2026-22809 |
| BSA records kept five years | "shall be retained for a period of five years" | 31 CFR 1010.430(d) |
| IRS: FMV in USD at receipt | FAQ: "fair market value … in U.S. dollars, when received" | IRS virtual currency FAQ |
| PDAP is a broker; $600 de minimis; optional $10,000 stablecoin method | Processor definition; "less than or equal to $600 for the year"; designated sales not reported if "aggregate gross proceeds … do not exceed $10,000 for the year" | irs.gov/instructions/i1099da (page now shows the 2027 instructions, updated 15 Dec 2026; same rules) |
| Form 8300 excludes digital assets until regulations | "until the Treasury Department and the IRS publish regulations under section 6050I" | IRS Announcement 2024-4; none found as of Dec 2026 |
| DAC8 from 1 Jan 2026; CARF waves 2027/2028/2029, US 2029 | EU Commission DAC8 page; OECD list updated 15 Dec 2026 | — |
| OWASP API2/API4; NIST SP 800-57 r5 (May 2020), SP 800-61 r3 (Apr 2025); IETF Idempotency-Key draft -09 (Internet-Draft, not RFC) | Agent-verified pages | see Sources |

## Things deliberately not claimed

- No speed, cost-saving or "secure" guarantees. The security table says "none of them makes a system secure on its own".
- No claim that any gateway performs every regulated function. The responsibility table says "typical … not universal".
- No claim that custodial or non-custodial is better: "Neither model is better in general".
- No volumes, rankings or client results. "Kestrel Supply" is fictional and labelled as such twice.
- No legal conclusions. There is a disclaimer under the key points, and the regulatory section says "summaries, not conclusions about your business".
- Tether freeze policy: not cited, because no Tether policy page could be fetched.
