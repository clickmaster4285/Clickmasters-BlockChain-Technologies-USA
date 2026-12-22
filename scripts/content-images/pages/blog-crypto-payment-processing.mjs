import { C, frame, box, text, pill, arrow, path, sequence } from "../lib.mjs";

// Blog post: /blogs/crypto-payment-processing
// Images are written to public/images/blogs/crypto-payment-processing/.
// Diagrams only: no provider logos. The sequence diagram is the article's
// fictional "Kestrel Supply" example.
const K = "Guide · Crypto Payment Processing";

export default {
  slug: "blogs/crypto-payment-processing",
  contentDir: "blog-crypto-payment-processing-seo",
  images: [
    // 1 ─ Hero
    {
      file: "crypto-payment-processing-hero.webp",
      placement: "Hero",
      alt: "Crypto payment processing from checkout to settlement: quote and invoice, detect the transfer, confirm it under a per-chain rule, settle in crypto, stablecoins or fiat, and record it for accounting, compliance and tax",
      svg: () => {
        let body = "";
        body += text(80, 200, "Crypto payment", { size: 54, weight: 700 });
        body += text(80, 266, "processing", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 324, "From checkout to settlement and accounting", {
          size: 23,
          fill: C.muted,
        });
        [
          "Detected is not paid",
          "Every message can arrive twice",
          "Plan for reorgs",
          "Who controls the funds?",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 360, 384 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 340,
          });
        });
        body += text(
          80,
          568,
          "Payment software, exchange, custody and money transmission are different roles.",
          { size: 19, fill: C.muted },
        );
        const steps = [
          ["Quote + invoice", "Fiat price, token amount, unique address"],
          ["Detect", "Chain watcher sees the transfer"],
          ["Confirm + screen", "Per-chain rule, sanctions check"],
          ["Settle", "Crypto, stablecoin or fiat payout"],
          ["Record", "Ledger, compliance and tax data"],
        ];
        steps.forEach(([t, s], i) => {
          const y = 140 + i * 128;
          body += box(1000, y, 480, 92, {
            title: t,
            sub: s,
            titleSize: 22,
            subSize: 15,
            accent: i === 2,
          });
          if (i < steps.length - 1) body += arrow(1240, y + 96, 1240, y + 124);
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ State machine
    {
      file: "crypto-payment-state-machine.webp",
      placement: 'H2 "The Payment Lifecycle as a State Machine"',
      alt: "Crypto payment invoice state machine: awaiting payment moves to confirming when the full amount is seen and to paid when the confirmation rule is met and screening is clear, then the order is released and settled in a separate batch. Branches: partially paid, then underpaid if the window closes short; expired if nothing arrives, then late payment if funds arrive later; on hold when screening needs review, back to paid when cleared; reversed when a reorg drops a transaction counted as paid",
      svg: () => {
        let body = "";
        const col = [80, 460, 840, 1220];
        const W = 280;
        const W4 = 300;
        const r1 = 230,
          r2 = 450,
          r3 = 670,
          H = 90;
        const st = (x, y, t, s, o = {}) =>
          box(x, y, o.w ?? W, H, {
            title: t,
            sub: s,
            titleSize: 20,
            subSize: 14,
            subMono: false,
            ...o,
          });
        body += st(
          col[0],
          r1,
          "awaiting_payment",
          "Quote issued, nothing received",
        );
        body += st(
          col[1],
          r1,
          "confirming",
          "Full amount seen, rule not yet met",
        );
        body += st(col[2], r1, "paid / paid_over", "Final, screened: fulfil", {
          accent: true,
        });
        body += st(
          col[3],
          r1,
          "Fulfil + settle",
          "Settlement batch has its own status",
          {
            w: W4,
            stroke: C.green,
          },
        );
        body += st(
          col[0],
          r2,
          "partially_paid",
          "Balance due; top-up → confirming",
        );
        body += st(col[1], r2, "expired", "Close; keep watching the address");
        body += st(col[2], r2, "on_hold", "Compliance reviewer decides", {
          stroke: C.blue,
        });
        body += st(col[3], r2, "reversed", "Hold fulfilment, alert staff", {
          w: W4,
          stroke: C.red,
        });
        body += st(col[0], r3, "underpaid", "Apply the underpayment policy", {
          stroke: C.red,
        });
        body += st(col[1], r3, "late_payment", "Re-quote or refund", {
          stroke: C.red,
        });
        body += box(col[2], r3, 680, H, {
          title: "Fulfil only in paid or paid_over",
          sub: "Every event is deduplicated by ID; amounts are integer token units",
          titleSize: 20,
          subSize: 15,
          dash: "6 6",
        });
        // main path
        const ay = r1 + H / 2;
        body += arrow(360, ay, 456, ay, { label: "seen", lsize: 14 });
        body += arrow(740, ay, 836, ay, { label: "final", lsize: 14 });
        body += arrow(1120, ay, 1216, ay, { label: "release", lsize: 14 });
        // branches
        const lbl = (x, y, s, c = C.muted, a = "start") =>
          text(x, y, s, { size: 14, fill: c, weight: 500, anchor: a });
        body += arrow(220, r1 + H, 220, r2 - 4, { color: C.muted });
        body += lbl(232, r1 + H + 66, "short");
        body += arrow(220, r2 + H, 220, r3 - 4, { color: C.red });
        body += lbl(232, r2 + H + 66, "window closes short");
        body += path(
          [
            [330, r1 + H],
            [330, 385],
            [600, 385],
            [600, r2 - 4],
          ],
          { color: C.muted },
        );
        body += lbl(470, 375, "nothing by expiry", C.muted, "middle");
        body += arrow(600, r2 + H, 600, r3 - 4, { color: C.red });
        body += lbl(612, r2 + H + 66, "funds arrive later");
        body += path(
          [
            [700, r1 + H],
            [700, 400],
            [930, 400],
            [930, r2 - 4],
          ],
          { color: C.blue },
        );
        body += lbl(815, 392, "screening review", C.blue, "middle");
        body += arrow(1040, r2, 1040, r1 + H + 4, { color: C.green });
        body += lbl(1052, r2 - 30, "cleared", C.green);
        body += path(
          [
            [1100, r1 + H],
            [1100, 400],
            [1370, 400],
            [1370, r2 - 4],
          ],
          { color: C.red },
        );
        body += lbl(1240, 392, "reorg drops the tx", C.red, "middle");
        return frame({
          kicker: K,
          title: "The invoice as a state machine",
          subtitle:
            "Underpaid, expired, late, on hold and reversed are normal states with written rules",
          body,
        });
      },
    },
    // 3 ─ Responsibility split
    {
      file: "crypto-payment-responsibility-split.webp",
      placement:
        'H2 "Who Does What: Gateway, Merchant, Exchange, Custodian and Compliance Provider"',
      alt: "A typical, not universal, split of crypto payment responsibilities: gateway software quotes, invoices, watches chains and sends webhooks; the merchant sets prices and refund policy, fulfils and keeps books; the exchange or off-ramp converts and pays out and verifies its own customers; the custodian holds keys and signs under policy; the compliance provider supplies screening and identity tools while the obligation stays with the regulated party",
      svg: () => {
        let body = "";
        const cols = [
          {
            t: "Gateway software",
            does: [
              "Quotes + invoices",
              "Address derivation",
              "Chain watching",
              "Confirmation rules",
              "Signed webhooks",
            ],
            dep: "Whether it ever controls funds",
          },
          {
            t: "Merchant",
            does: [
              "Prices + policies",
              "Fulfilment",
              "Refund terms",
              "Own screening policy",
              "Books + records",
            ],
            dep: "What it does beyond selling its own goods",
          },
          {
            t: "Exchange / off-ramp",
            does: [
              "Crypto → fiat",
              "Bank payouts",
              "KYC on its customers",
              "Its own AML programme",
            ],
            dep: "Exchange, transmission or CASP licences",
          },
          {
            t: "Custodian",
            does: [
              "Holds keys for others",
              "Signs under policy",
              "Wallet tiers + limits",
            ],
            dep: "Custody rules in each jurisdiction",
          },
          {
            t: "Compliance provider",
            does: [
              "Sanctions + risk data",
              "Identity tools",
              "Case management",
            ],
            dep: "A vendor: the duty stays with the regulated party",
          },
        ];
        const w = 272,
          g = 20;
        cols.forEach((c, i) => {
          const x = 80 + i * (w + g);
          body += box(x, 200, w, 76, {
            title: c.t,
            titleSize: 20,
            accent: i === 0,
          });
          body += box(x, 290, w, 330, {});
          body += text(x + 18, 326, "TYPICALLY DOES", {
            size: 12,
            weight: 700,
            fill: C.amber,
            ls: 2,
          });
          c.does.forEach((d, j) => {
            body += text(x + 18, 368 + j * 48, "• " + d, {
              size: 17,
              maxWidth: w - 36,
            });
          });
          body += box(x, 634, w, 128, {
            subKicker: "STATUS DEPENDS ON",
            sub: c.dep,
            subSize: 15,
            dash: "6 6",
          });
        });
        body += text(
          80,
          810,
          "A typical split, not a universal one. Contracts and licences decide who carries each obligation.",
          { size: 17, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Who does what in a crypto payment",
          subtitle: "Outsourcing a check is not outsourcing the obligation",
          body,
        });
      },
    },
    // 4 ─ Sequence diagram
    {
      file: "crypto-payment-hypothetical-sequence.webp",
      placement: 'H2 "A Hypothetical End-to-End Flow, Step by Step"',
      alt: "Sequence diagram of the fictional Kestrel Supply example: the merchant checkout creates an invoice with an idempotency key, the gateway returns a 250 USDC quote and address valid for 30 minutes, the customer sends USDC on-chain, the gateway's watcher sees the transfer, screens the sender and waits 12 blocks, then sends a signed invoice.paid webhook; the merchant verifies, deduplicates, re-fetches and fulfils; a daily batch sweeps, converts and pays out by ACH through a settlement partner and the payout reference is recorded in the ledger",
      svg: () => {
        const parts = [
          { id: "cust", label: "Customer", sub: "Wallet" },
          { id: "shop", label: "Merchant", sub: "Checkout + orders" },
          { id: "gw", label: "Gateway", sub: "API + watcher", accent: true },
          { id: "chain", label: "Blockchain", sub: "USDC transfer" },
          { id: "lp", label: "Settlement partner", sub: "Convert + ACH" },
        ];
        const msgs = [
          {
            from: "shop",
            to: "gw",
            label: "1 · Create invoice (idempotency key)",
          },
          {
            from: "gw",
            to: "cust",
            label: "Quote: 250 USDC · fresh address · 30 min",
            dash: "6 6",
            color: C.muted,
          },
          { from: "cust", to: "chain", label: "2 · Send 250 USDC" },
          {
            from: "chain",
            to: "gw",
            label: "3 · Transfer seen → confirming",
            dash: "6 6",
            color: C.muted,
          },
          {
            from: "gw",
            self: true,
            label: "4–5 · Screen sender · wait 12 blocks → paid",
          },
          { from: "gw", to: "shop", label: "Signed webhook: invoice.paid" },
          {
            from: "shop",
            self: true,
            label: "6 · Verify, dedupe, re-fetch, fulfil",
            color: C.green,
          },
          {
            from: "gw",
            to: "lp",
            label: "7 · Daily batch: sweep, convert, pay out",
          },
          {
            from: "lp",
            to: "shop",
            label: "8–9 · Payout reference → ledger and records",
            dash: "6 6",
            color: C.muted,
          },
        ];
        let body = sequence(parts, msgs, {
          x0: 210,
          x1: 1390,
          y: 190,
          rowH: 52,
          headH: 76,
        });
        body += text(
          80,
          812,
          "Fictional merchant · illustrative rules and timings · failure handling is in the table below",
          { size: 17, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Hypothetical flow: Kestrel Supply, $250 in USDC",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-crypto-payment-processing.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "How crypto payment processing works: from checkout to settlement and accounting",
      svg: () => {
        let body = text(80, 200, "Crypto payment", { size: 54, weight: 700 });
        body += text(80, 266, "processing", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 326, "From checkout to settlement and accounting", {
          size: 22,
          fill: C.muted,
        });
        ["State machine", "Settlement", "Who does what"].forEach((l, i) => {
          body += pill(80 + i * 320, 390, l, { size: 15, w: 300 });
        });
        return frame({
          w: 1200,
          h: 630,
          kicker: "ClickMasters Blockchain · Guide",
          body,
        });
      },
    },
  ],
};
