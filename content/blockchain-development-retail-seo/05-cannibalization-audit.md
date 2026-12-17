# 05 — Cannibalization Audit

**Checked:** 3 December 2026 against the 521-path live sitemap list and live fetches of the pages below.

## 1. Related pages

| Page | Title (live) | Overlap with this page | Status |
|---|---|---|---|
| `/services/blockchain-development-retail` | Blockchain for Retail: Loyalty & Payments \| Clickmasters | **High.** Same three topics plus supply chain; the same two FAQs word for word; "340% repeat visit increase documented" | Duplicate intent (see §3) |
| `/services/crypto-payment-gateway-development` | Crypto Payment Gateway \| Clickmasters | Medium: payment acceptance; says plugin fees are 1–2% | Different intent (service) |
| `/services/nft-development-company` | NFT development | Low–medium: loyalty and passport token contracts | Different intent |
| `/howto/how-to-build-blockchain-loyalty-program` | How to Build a Blockchain Loyalty Program \| Clickmasters | Medium: loyalty design | Different intent (how-to) |
| `/howto/how-to-accept-crypto-payments` | How-to | Medium: payments | Different intent |
| `/case-studies/case-study-nft-loyalty-program-retail` | NFT Loyalty Program \| Clickmasters | Was the live page's case study source; labelled illustrative; 14-location restaurant group | Supporting page |
| `/case-studies/case-study-luxury-goods-authentication-blockchain` | Luxury Goods Authentication \| Clickmasters | Authentication; labelled illustrative | Supporting page |
| `/industries/blockchain-development-supply-chain` | Blockchain Development for Supply Chain \| Clickmasters | Low: links to this page for consumer loyalty and payments; owns multi-tier traceability | Clear boundary |
| `/industries/blockchain-development-logistics` | Logistics industry page | Low: freight | Clear boundary |
| `/industries/blockchain-for-small-business` | Blockchain for Small Business \| Clickmasters | Low: small merchants and payments | Clear boundary |
| `/cost/nft-development-cost`, `/cost/enterprise-blockchain-cost` | Cost guides | Cost figures used on this page | Supporting |
| `/listicles/best-crypto-payment-gateways`, `/faqs/crypto-payment-gateway-faq` | Lists / FAQ | Low | Supporting |

## 2. Keyword-to-page ownership

| Keyword / topic | Owner | Reason |
|---|---|---|
| blockchain development for retail; blockchain in retail; retail blockchain solutions | **This page** | Industry hub; exact-match slug and title |
| blockchain for retail (short service phrase), retail blockchain services | Currently contested with `/services/blockchain-development-retail` | Recommend the service page stops competing (§3) |
| crypto payment gateway development | `/services/crypto-payment-gateway-development` | Service; linked from the checkout use case |
| how to build a blockchain loyalty program | `/howto/...loyalty-program` | How-to; linked |
| how to accept crypto payments | `/howto/how-to-accept-crypto-payments` | How-to; linked |
| supply chain traceability, FSMA 204 multi-tier design | `/industries/blockchain-development-supply-chain` | This page covers the retailer's end only and links there |
| freight tracking | `/industries/blockchain-development-logistics` | Linked |

## 3. Duplicate service page: `/services/blockchain-development-retail`

1. **Owner:** this industry page should own the broad retail keyword set. The service page is thin (~540 words of copy, a generic 3-stage timeline, no retail-specific content beyond a one-paragraph overview).
2. **Different intent?** Barely. Both answer "who builds retail blockchain solutions and what do they build". The service page's FAQs are identical to the old industry FAQs, so Google sees two near-duplicate answers.
3. **What stays here:** use cases, evidence, architecture, regulation, cost, method and FAQs.
4. **What to change there (not edited in this task):**
   - Remove or label the "340% repeat visit increase documented" and "counterfeit detection in seconds" claims; the source case study is illustrative.
   - Replace the two duplicated FAQs with service-specific ones (engagement models, deliverables) or remove them.
   - Retitle toward a service intent, for example "Retail Blockchain Development Services | Clickmasters", and add a prominent link to this page.
5. **Consolidation:** a 301 from the service page to this page is an option if the service page has no distinct links or traffic; check Search Console first. No new pages are recommended.

## 4. Other notes

- The industry page now links to the service page once ("Retail blockchain services overview"), so the relationship is explicit; anchors are not exact-match.
- The illustrative case studies are linked with "illustrative" in the anchor text so no result is implied.
- The supply chain page already links to this page with the anchor "blockchain development for retail"; keep it.
