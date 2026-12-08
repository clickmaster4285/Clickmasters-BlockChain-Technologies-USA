import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Crypto Payment Gateway Development";

export default {
  slug: "crypto-payment-gateway-development",
  contentDir: "crypto-payment-gateway-development-seo",
  images: [
    // 1 ─ Hero
    {
      file: "crypto-payment-gateway-development-hub.webp",
      placement: "Hero",
      alt: "Crypto payment gateway development: dollar quotes and invoices, deposit addresses or a checkout contract, chain watchers with a confirmation rule per chain, refunds as new payments, settlement through treasury wallets or a licensed partner, and a ledger entry for every payment; the legal model of who holds funds is decided first",
      svg: () => {
        let body = "";
        body += text(80, 236, "Quote in dollars.", { size: 48, weight: 700 });
        body += text(80, 296, "Reconcile every payment.", { size: 48, weight: 700, fill: C.amber });
        body += text(80, 352, "Stablecoin checkout, confirmation rules,\nrefunds, settlement and the books.\nWho holds funds is decided first.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "You own code + keys"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 280 });
        });
        const b = [
          ["Model first", "Processor, licensed partner or own licences"],
          ["Checkout + invoices", "Quotes, payment links, API, webhooks"],
          ["Addresses or contract", "Deposit + sweep, or exact-amount checkout"],
          ["Confirmation rules", "Per chain and amount, reorg handling"],
          ["Refunds + exceptions", "Short, late, wrong chain, new payouts"],
          ["Settle + reconcile", "Treasury or partner, ledger, 1099-DA data"],
        ];
        b.forEach(([t, s], i) => {
          const x = 680 + (i % 2) * 430;
          const y = 170 + Math.floor(i / 2) * 165;
          body += box(x, y, 400, 140, { title: t, sub: s, titleSize: 24, subSize: 17, accent: i === 0 });
        });
        body += text(680, 690, "Engineers, not a payment processor, MSB or law firm. For most\nsingle merchants a processor is the cheaper answer, and we say so.", { size: 16, fill: C.dim, lh: 24 });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Model choice
    {
      file: "crypto-payment-gateway-model-choice.webp",
      heading: "Buy, Integrate or Build: Choose the Model First",
      placement: 'H2 "Buy, Integrate or Build: Choose the Model First"',
      alt: "Four crypto payment gateway models compared by who holds the funds: a processor such as Stripe, Shopify, BitPay or Coinbase Business holds funds and the merchant builds little; a merchant-direct gateway pays the merchant's own wallets, so the merchant is a user and not a money transmitter; a platform on a licensed partner lets the partner hold, convert and pay out funds; an own licensed gateway holds funds and needs FinCEN registration, state licences and an AML program",
      svg: () => {
        let body = "";
        const cols = [
          ["USE A PROCESSOR", "Processor holds funds", "Stripe · Shopify · BitPay ·\nCoinbase Business", "Plugin or API call.\nTheir coins, limits and fees.", "Single merchant", C.green],
          ["MERCHANT-DIRECT", "Merchant's own wallets", "Your gateway, your\ntreasury keys", "A user, not a money\ntransmitter. You run keys,\nrefunds, books, screening.", "High volume, B2B, brands", C.amber],
          ["PLATFORM + PARTNER", "Licensed partner holds", "MSB or trust company\nconverts and pays out", "You build checkout,\nrouting and ledger.\nPartner's licences.", "Marketplaces, SaaS, PSPs", C.blue],
          ["OWN LICENCES", "You hold funds", "FinCEN MSB registration\n+ state licences", "AML program, Travel Rule,\nreports, audits. A legal\nproject before code.", "Payment companies", C.red],
        ];
        const w = 340, gap = 26;
        cols.forEach(([k, who, how, what, fit, col], i) => {
          const x = 80 + i * (w + gap);
          body += rect(x, 200, w, 520, { r: 16, stroke: col, fill: i === 1 ? "#1f2033" : C.card });
          body += text(x + 24, 240, k, { size: 15, weight: 700, fill: col, ls: 2 });
          body += text(x + 24, 292, who, { size: 23, weight: 700, maxWidth: w - 48, lh: 29 });
          body += text(x + 24, 352, how, { size: 17, fill: C.text, lh: 25 });
          body += `<line x1="${x + 24}" y1="420" x2="${x + w - 24}" y2="420" stroke="${C.stroke}" stroke-width="1.5"/>`;
          body += text(x + 24, 460, what, { size: 17, fill: C.muted, lh: 25 });
          body += pill(x + 24, 640, fit, { size: 14, w: w - 48, color: col, fill: "rgba(255,255,255,0.03)" });
        });
        body += text(80, 775, "FinCEN 2019 guidance: a merchant paid in crypto for its own goods is a user; a crypto payment processor paying merchants is generally a money transmitter.", { size: 17, fill: C.text, weight: 600 });
        return frame({ kicker: K, title: "Who holds the funds decides the model", subtitle: "Settle the legal model before the architecture. Not legal advice.", body });
      },
    },
    // 3 ─ Checkout flow
    {
      file: "stablecoin-checkout-flow-quote-to-reconcile.webp",
      heading: "How a Stablecoin Checkout Works, Step by Step",
      placement: 'H2 "How a Stablecoin Checkout Works, Step by Step"',
      alt: "Stablecoin checkout in eight steps: the order system requests a dollar quote and the gateway creates an invoice with an expiry; the customer pays from a wallet or an exchange account; a chain watcher detects the transfer and matches it to the invoice; the sending address is screened; the gateway waits for the chain's confirmation rule and sends a signed webhook; the order is fulfilled; funds settle to the treasury or through a licensed partner to dollars; and the payment is reconciled to one ledger entry. Underpayment, overpayment, late and wrong-chain payments follow written rules, and refunds are new outbound payments",
      svg: () => {
        let body = "";
        const steps = [
          ["Quote", "Dollar price,\ntoken amount,\nexpiry"],
          ["Pay", "Wallet QR or\nconnect, or an\nexchange send"],
          ["Detect", "Watcher matches\nby address or\ninvoice ID"],
          ["Screen", "Sanctions and\nrisk check on\nthe sender"],
          ["Confirm", "Rule per chain\nand amount;\nsigned webhook"],
          ["Fulfil", "Ship or grant\naccess; receipt\nwith tx hash"],
          ["Settle", "Treasury wallet\nor partner to\nUSD by ACH"],
          ["Reconcile", "One invoice,\none ledger entry,\nUSD at receipt"],
        ];
        const w = 162, gap = 20, y = 250;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          body += numCircle(x + w / 2, y - 8, i + 1, { r: 21 });
          body += box(x, y + 30, w, 190, { title: t, sub: s, titleSize: 20, subSize: 15, accent: i === 4 || i === 7, pad: 12 });
          if (i < steps.length - 1) body += arrow(x + w + 2, y + 125, x + w + gap - 2, y + 125, { sw: 2 });
        });
        body += rect(80, 540, 700, 180, { r: 14, stroke: "rgba(248,113,113,0.55)", fill: "#1d1a2a" });
        body += text(110, 578, "EXCEPTIONS NEED WRITTEN RULES", { size: 14, weight: 700, fill: C.red, ls: 2 });
        body += text(110, 616, "Underpaid: hold, collect balance or refund.\nOverpaid: fulfil and refund the excess.\nLate or wrong chain: re-quote, recover or refund.", { size: 17, fill: C.muted, lh: 26 });
        body += rect(820, 540, 700, 180, { r: 14, stroke: C.stroke, fill: C.card });
        body += text(850, 578, "REFUNDS ARE NEW PAYMENTS", { size: 14, weight: 700, fill: C.amber, ls: 2 });
        body += text(850, 616, "No chargebacks: refunds leave a refund wallet to an\naddress the customer confirms, after screening and\napproval, linked to the original invoice.", { size: 17, fill: C.muted, lh: 26 });
        body += text(80, 775, "A reorg after the webhook reverses the status and holds fulfilment; the order system must accept that message.", { size: 16, fill: C.dim });
        return frame({ kicker: K, title: "From dollar quote to ledger entry", subtitle: "The stablecoin checkout flow we build most often", body });
      },
    },
    // 4 ─ Changes 2025–2026
    {
      file: "crypto-payments-changes-2025-2026.webp",
      heading: "What Changed in 2025 and 2026",
      placement: 'H2 "What Changed in 2025 and 2026"',
      alt: "Crypto payment changes in 2025 and 2026: Stripe completed the Bridge acquisition on 4 February 2025; Coinbase launched x402 on 6 May 2025; Shopify announced USDC on Base on 12 June 2025; the GENIUS Act became law on 18 July 2025; Visa launched US USDC settlement on 16 December 2025; Coinbase Commerce's self-managed product ended on 31 March 2026; Mastercard announced stablecoin settlement on 3 June 2026; California DFAL licensing began on 1 July 2026; the OCC issued its GENIUS Act final rule on 21 October 2026; FinCEN kept the Travel Rule threshold at 3,000 dollars on 9 November 2026; the GENIUS Act takes effect on 18 January 2027",
      svg: () => {
        let body = "";
        const ev = [
          ["4 Feb 2025", "Stripe closes Bridge", "Processors sell stablecoin accounts"],
          ["6 May 2025", "x402 launched", "HTTP payments for software agents"],
          ["12 Jun 2025", "Shopify USDC", "On Base, with Coinbase and Stripe"],
          ["18 Jul 2025", "GENIUS Act law", "Federal payment stablecoin regime"],
          ["16 Dec 2025", "Visa USDC (US)", "Bank settlement on Solana"],
          ["31 Mar 2026", "Commerce ends", "Self-managed Coinbase Commerce"],
          ["3 Jun 2026", "Mastercard", "Settlement in regulated stablecoins"],
          ["1 Jul 2026", "California DFAL", "Licences; merchants exempt"],
          ["21 Oct 2026", "OCC final rule", "First GENIUS rule; Solana Alpenglow"],
          ["9 Nov 2026", "Travel Rule $3,000", "$250 proposal withdrawn"],
        ];
        ev.forEach(([d, t, s], i) => {
          const col = i % 5;
          const row = Math.floor(i / 5);
          const x = 80 + col * 292;
          const y = 200 + row * 250;
          const hi = i === 3 || i === 8;
          body += rect(x, y, 272, 220, { r: 14, stroke: hi ? C.amber : C.stroke, fill: hi ? "#1f2033" : C.card });
          body += text(x + 22, y + 44, d, { size: 17, weight: 700, fill: C.amber, ls: 1 });
          body += text(x + 22, y + 92, t, { size: 21, weight: 700, maxWidth: 232, lh: 27 });
          body += text(x + 22, y + 160, s, { size: 16, fill: C.muted, maxWidth: 232, lh: 22 });
        });
        body += text(80, 728, "Next: GENIUS Act effective 18 January 2027. From 18 July 2028, US platforms may offer only stablecoins from permitted issuers.", { size: 17, fill: C.text, weight: 600 });
        return frame({ kicker: K, title: "What changed in 2025 and 2026", subtitle: "Sources: Stripe, Coinbase, Shopify, Congress, Visa, Mastercard, California DFPI, OCC, FinCEN", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-crypto-payment-gateway-development.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Crypto payment gateway development: stablecoin checkout, confirmation rules, refunds, settlement and reconciliation, audited before launch",
      svg: () => {
        let body = text(80, 220, "Crypto Payment Gateway", { size: 54, weight: 700 });
        body += text(80, 286, "Development", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Stablecoin checkout, settlement and the books, for US merchants", { size: 22, fill: C.muted });
        ["Model first", "Stablecoin checkout", "Confirmation rules", "Refunds + settlement", "Audited launch"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
