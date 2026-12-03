import { C, frame, box, arrow, text, pill, rect, numCircle, stack, timeline } from "../lib.mjs";

const K = "Blockchain for Retail";

/** Card with numbered badge and labelled text sections, stacked top-down. */
function sectionCard(x, y, w, h, n, title, sections) {
  let s = rect(x, y, w, h, { r: 18 });
  s += numCircle(x + 46, y + 46, n, { r: 22 });
  s += text(x + 84, y + 54, title, { size: 24, weight: 700, maxWidth: w - 110, lh: 30 });
  let cy = y + 140;
  for (const [label, body, col] of sections) {
    s += text(x + 28, cy, label.toUpperCase(), { size: 14, weight: 700, fill: col ?? C.amber, ls: 2 });
    const t = text(x + 28, cy + 32, body, { size: 19, fill: C.text, maxWidth: w - 56, lh: 27 });
    s += t;
    cy += 32 + (t.match(/<tspan/g) || []).length * 27 + 34;
  }
  return s;
}

export default {
  slug: "blockchain-development-retail",
  contentDir: "blockchain-development-retail-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-development-retail-tag-ledger-checkout-architecture.webp",
      placement: "Hero",
      alt: "Retail blockchain stack: customers, resellers and partner brands on top, a shared ledger of product identities, loyalty tokens and payment references, a verification and integration layer for tags, POS, ecommerce and payment processors, and the brand's own systems holding customer and product data",
      svg: () => {
        let body = "";
        body += text(80, 260, "Blockchain development", { size: 44, weight: 700 });
        body += text(80, 314, "for retail", { size: 44, weight: 700, fill: C.amber });
        body += text(
          80,
          368,
          "A shared record of product identity,\nrewards and payments, with customer\ndata kept in your own systems.",
          { size: 20, fill: C.muted, lh: 29 },
        );
        ["Product passports", "Authenticated resale", "Tokenized loyalty", "Stablecoin checkout"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 290, 500 + Math.floor(i / 2) * 56, l, { size: 15, w: 270 });
        });
        body += stack(
          [
            { title: "Customers, resellers, partner brands", sub: "Tap to verify, earn and redeem, pay", kicker: "WHO CHECKS THE RECORD" },
            { title: "Shared ledger", sub: "Product identities, loyalty tokens, payment references", kicker: "ON-CHAIN · NO PERSONAL DATA", accent: true },
            { title: "Verification and integration", sub: "Secure tags, POS, ecommerce, payment processor", kicker: "INTEGRATION" },
            { title: "Brand and retailer systems", sub: "Product data, customers, orders, refunds", kicker: "MASTER RECORDS · OFF-CHAIN" },
          ],
          { x: 820, y: 170, w: 700, h: 120, gap: 40, arrows: false },
        );
        for (let i = 0; i < 3; i++) {
          const gy = 170 + (i + 1) * 120 + i * 40;
          body += arrow(1460, gy + 6, 1460, gy + 34, { both: true, sw: 2.2 });
        }
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Program status
    {
      file: "retail-blockchain-programs-status-board.webp",
      placement: 'H2 "What Happened to Retail Blockchain Programs"',
      alt: "Retail blockchain programs by status in December 2026: Aura Blockchain Consortium, De Beers Tracr and Walmart Canada freight invoices operating; Shopify USDC checkout and PayPal Pay with Crypto as newer payment options and Walmart's food traceability program with current scope unconfirmed; Starbucks Odyssey closed and Nike RTFKT wound down",
      svg: () => {
        const cols = [
          {
            label: "OPERATING",
            col: C.green,
            items: [
              ["Aura Consortium", "Luxury product passports; 40M+ products reported in 2024"],
              ["De Beers Tracr", "5M+ rough diamonds registered; GIA 30% stake, May 2026"],
              ["Walmart Canada", "Carrier invoices on a shared ledger since 2020"],
            ],
          },
          {
            label: "NEWER OR STATUS UNCONFIRMED",
            col: C.amber,
            items: [
              ["Shopify USDC", "USDC on Base with Coinbase and Stripe, from June 2025"],
              ["PayPal Pay with Crypto", "US merchants paid in dollars, from July 2025"],
              ["Walmart food trace", "Leafy-green supplier rule, 2018; current scope unconfirmed"],
            ],
          },
          {
            label: "CLOSED",
            col: C.red,
            items: [
              ["Starbucks Odyssey", "NFT loyalty beta, Sept 2022; closed 31 March 2024"],
              ["Nike RTFKT", "Wind-down from Dec 2024; buyer suit sent to arbitration"],
              ["Lesson", "Tokens sold on resale value lost it when programs ended"],
            ],
          },
        ];
        let body = "";
        cols.forEach((c, i) => {
          const x = 80 + i * 490;
          body += pill(x, 200, c.label, { size: 15, color: c.col, fill: "rgba(255,255,255,0.03)", w: 460, ls: 2 });
          c.items.forEach(([t, sub], j) => {
            body += box(x, 258 + j * 183, 460, 165, {
              title: t,
              sub,
              align: "left",
              titleSize: 22,
              subSize: 18,
              pad: 24,
              stroke: c.col === C.amber ? C.stroke : c.col,
            });
          });
        });
        body += text(80, 826, "Pattern: programs between businesses lasted; consumer tokens sold on collectability did not.", {
          size: 17,
          fill: C.muted,
          maxWidth: 1240,
        });
        return frame({ kicker: K, title: "Retail blockchain programs: what lasted and what closed", body });
      },
    },
    // 3 ─ Failure modes
    {
      file: "retail-blockchain-project-failure-modes.webp",
      placement: 'H2 "Three Failure Modes in Retail Blockchain Projects"',
      alt: "Three failure modes of retail blockchain projects: a tag that can be copied so the record proves nothing, tokens customers do not want or want for resale value, and checkout the back office cannot refund, tax or reconcile",
      svg: () => {
        const cards = [
          [
            "The tag is not the product",
            [
              ["What happens", "A QR code is copied onto fakes, or a basic NFC tag is cloned."],
              ["Result", "The ledger confirms an identity that a fake now carries.", C.red],
              ["Prevention", "Secure tags with a new signed message on every tap.", C.green],
            ],
          ],
          [
            "Tokens customers don't want",
            [
              ["What happens", "Wallet set-up adds friction; tokens are sold on resale value."],
              ["Example", "Starbucks Odyssey closed in March 2024.", C.red],
              ["Prevention", "Hidden wallets, in-store rewards, an end-of-program plan.", C.green],
            ],
          ],
          [
            "Checkout the back office can't run",
            [
              ["What happens", "Refunds, tax, price swings and accounting were not planned."],
              ["Result", "No chargebacks, so refunds need their own process.", C.red],
              ["Prevention", "Settle in dollars; reconcile to the ERP the same day.", C.green],
            ],
          ],
        ];
        let body = "";
        cards.forEach(([t, secs], i) => {
          body += sectionCard(80 + i * 490, 250, 460, 500, i + 1, t, secs);
        });
        return frame({ kicker: K, title: "Three failure modes in retail blockchain projects", body });
      },
    },
    // 4 ─ Passport scan flow
    {
      file: "digital-product-passport-scan-flow.webp",
      placement: 'H2 "How a Product Passport Scan Works"',
      alt: "Seven steps of a digital product passport scan: the item is tagged at the factory, the brand signs the identity and records it, distribution and sale events are added, the customer taps the tag, the verification service checks the one-time message, the result and history are shown, and resale transfers or duplicate-scan alerts follow",
      svg: () =>
        frame({
          kicker: K,
          title: "How a product passport scan works",
          subtitle: "The weak points are the tag and the tap check, not the ledger.",
          body: timeline(
            [
              { kicker: "FACTORY", title: "Tag fitted", sub: "Linked to GTIN and serial" },
              { kicker: "BRAND", title: "Sign and record", sub: "Identity and data hash on-chain", accent: true },
              { kicker: "CHANNEL", title: "Ship and sell", sub: "Events added by partners" },
              { kicker: "CUSTOMER", title: "Tap", sub: "One-time signed link, no app" },
              { kicker: "SERVICE", title: "Check", sub: "Message, counter, ledger" },
              { kicker: "RESULT", title: "Show", sub: "Genuine, passport, history" },
              { kicker: "AFTER SALE", title: "Transfer or flag", sub: "Resale, theft, duplicate scans" },
            ],
            { y: 360, cardH: 200 },
          ) + text(80, 700, "A static QR code can be copied with a photo. Secure NFC tags make each tap unique, and repeats are rejected.", { size: 18, fill: C.muted, maxWidth: 1440 }),
        }),
    },
    // 5 ─ On-chain vs off-chain
    {
      file: "retail-blockchain-on-chain-vs-off-chain-data.webp",
      placement: 'H2 "Reference Architecture: What Goes On-Chain and What Stays Off-Chain"',
      alt: "Retail blockchain reference architecture: what goes on-chain and what stays off-chain for product identity, ownership and resale, loyalty, payments, supplier records and tag keys",
      svg: () => {
        const rows = [
          ["Product identity", "Signed identity, data hash, status", "Full product data in the brand's PIM"],
          ["Ownership", "Holder reference, transfer events", "Owner names, addresses, contacts"],
          ["Loyalty", "Token balances, tier, redemptions", "Member profiles, purchase history, consent"],
          ["Payments", "Stablecoin transfers, payment references", "Orders, refunds, card data, tax entries"],
          ["Suppliers", "Lot codes, shipping events, hashes", "Contracts, prices, certificates"],
          ["Tags", "Nothing", "Tag keys in a key service; tap counters"],
        ];
        let body = "";
        body += pill(360, 192, "ON-CHAIN · NO PERSONAL DATA", { size: 14, w: 560, ls: 2 });
        body += pill(960, 192, "OFF-CHAIN · YOUR SYSTEMS", { size: 14, w: 560, color: C.blue, fill: "rgba(96,165,250,0.1)", ls: 2 });
        rows.forEach(([layer, on, off], i) => {
          const y = 246 + i * 92;
          body += box(80, y, 260, 80, { title: layer, titleSize: 19, align: "left", pad: 20 });
          body += box(360, y, 560, 80, { sub: on, subSize: 17, align: "left", pad: 22, accent: i === 0 });
          body += box(960, y, 560, 80, { sub: off, subSize: 17, align: "left", pad: 22, stroke: "rgba(96,165,250,0.45)" });
        });
        return frame({
          kicker: K,
          title: "What goes on-chain and what stays off-chain",
          subtitle: "The ledger holds what several parties must check. Customer data and tag keys stay off-chain.",
          body,
        });
      },
    },
    // 6 ─ Rules by date
    {
      file: "retail-blockchain-us-and-eu-rules-by-date.webp",
      placement: 'H2 "US Regulatory and Compliance Requirements"',
      alt: "Rules affecting retail blockchain projects by date: FinCEN virtual currency guidance in 2019, the INFORM Consumers Act in 2023, IRS Form 8300 digital asset deferral in 2024, the GENIUS Act in 2025, the OCC stablecoin rule effective January 2027, EU battery passports from February 2027, GS1 Sunrise 2027 and FSMA 204 compliance from July 2028",
      svg: () =>
        frame({
          kicker: K,
          title: "US and EU rules, by date",
          subtitle: "Current to 3 December 2026. Not legal advice; confirm with your counsel.",
          body: timeline(
            [
              { kicker: "MAY 2019", title: "FinCEN", sub: "Virtual currency business model guidance" },
              { kicker: "JUN 2023", title: "INFORM Act", sub: "Marketplace seller checks in effect" },
              { kicker: "JAN 2024", title: "IRS", sub: "Form 8300 digital assets deferred" },
              { kicker: "JUL 2025", title: "GENIUS Act", sub: "Federal payment stablecoin law" },
              { kicker: "JAN 2027", title: "OCC rule", sub: "Stablecoin issuer rule effective", accent: true },
              { kicker: "FEB 2027", title: "EU passport", sub: "Battery passports mandatory" },
              { kicker: "END 2027", title: "GS1 Sunrise", sub: "POS reads 2D barcodes" },
              { kicker: "JUL 2028", title: "FSMA 204", sub: "Food traceability compliance" },
            ],
            { y: 360, cardH: 200 },
          ) + text(80, 700, "None of these rules requires a blockchain. They set the records, claims and payment duties a design must meet.", { size: 18, fill: C.muted, maxWidth: 1440 }),
        }),
    },
    // 7 ─ Delivery method
    {
      file: "retail-blockchain-four-stage-delivery-method.webp",
      placement: 'H2 "The CART Delivery Method"',
      alt: "Four-stage retail blockchain delivery: chart the program; assess fit and rails; build and integrate; test, pilot and launch",
      svg: () =>
        frame({
          kicker: K,
          title: "Four stages, each ending with a document your team can review",
          body: timeline(
            [
              { kicker: "WEEKS 1–3", title: "Chart the program", sub: "Program and Obligations Map" },
              { kicker: "WEEKS 2–7", title: "Assess fit and rails", sub: "Fit and Architecture Assessment, with a no-build option" },
              { kicker: "6–20 WEEKS", title: "Build and integrate", sub: "Tested release and integration test report", accent: true },
              { kicker: "FINAL 4–8 WEEKS", title: "Test, pilot, launch", sub: "Review report, pilot results, Launch Runbook" },
            ],
            { y: 360, cardH: 180 },
          ) + text(80, 680, "Each stage can end with a written decision not to continue. Launch follows a limited pilot in selected stores, products or members.", { size: 18, fill: C.muted, maxWidth: 1440 }),
        }),
    },
    // 8 ─ OG
    {
      file: "og-blockchain-development-retail.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain development for retail: product authentication, tokenized loyalty and stablecoin checkout, with customer data kept off-chain",
      svg: () => {
        let body = text(80, 220, "Blockchain Development", { size: 54, weight: 700 });
        body += text(80, 286, "for Retail", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Authentication · Loyalty · Payments", { size: 22, fill: C.muted });
        ["Brands", "Retailers", "Resale"].forEach((l, i) => {
          body += box(80 + i * 220, 400, 200, 64, { title: l, titleSize: 18, accent: i === 0 });
        });
        body += stack(
          [
            { title: "Customers and partners", titleSize: 18 },
            { title: "Shared ledger", titleSize: 18, accent: true },
            { title: "Your systems", titleSize: 18 },
          ],
          { x: 790, y: 150, w: 330, h: 84, gap: 30, both: true },
        );
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
