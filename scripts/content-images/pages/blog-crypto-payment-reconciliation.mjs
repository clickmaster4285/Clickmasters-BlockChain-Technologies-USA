import { C, frame, box, text, pill, rect, numCircle } from "../lib.mjs";

// Blog post: /blogs/crypto-payment-reconciliation
// Images are written to public/images/blogs/crypto-payment-reconciliation/.
const K = "Guide · Crypto Payment Reconciliation";

export default {
  slug: "blogs/crypto-payment-reconciliation",
  contentDir: "blog-crypto-payment-reconciliation-seo",
  images: [
    // 1 ─ Hero
    {
      file: "crypto-payment-reconciliation-hero.webp",
      placement: "Hero",
      alt: "Crypto payment reconciliation connects five records that must agree: the customer order, the payment invoice, the blockchain transaction, the wallet or settlement record, and the accounting entry",
      svg: () => {
        let body = "";
        body += text(80, 220, "Crypto payment", { size: 56, weight: 700 });
        body += text(80, 288, "reconciliation", { size: 56, weight: 700, fill: C.amber });
        body += text(80, 346, "Match blockchain transactions to orders", { size: 23, fill: C.muted });
        body += text(80, 378, "and accounting records", { size: 23, fill: C.muted });
        ["Matching", "Webhooks", "Exceptions", "Accounting"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 300, 440 + Math.floor(i / 2) * 56, l, { size: 15, w: 280 });
        });
        body += text(80, 680, "A transaction hash is not an order number.", { size: 19, fill: C.muted });
        const recs = ["Customer order", "Payment invoice", "Blockchain transaction", "Wallet or settlement", "Accounting entry"];
        recs.forEach((t, i) => {
          const y = 160 + i * 124;
          body += numCircle(910, y + 42, i + 1);
          body += rect(960, y, 540, 86, { r: 14, fill: C.card, stroke: i === 2 ? C.amber : undefined, sw: 2 });
          body += text(990, y + 53, t, { size: 23, weight: 700 });
          if (i < recs.length - 1) body += `<path d="M 910 ${y + 72} l 0 50" stroke="${C.amber}" stroke-width="2.5" stroke-dasharray="4 5"/>`;
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Ten-step workflow
    {
      file: "crypto-payment-reconciliation-workflow.webp",
      placement: 'H2 "How to Match Blockchain Payments to Customer Orders"',
      alt: "Ten-step crypto payment reconciliation workflow: create the order, create the payment invoice, assign a unique address or reference, watch the right network, detect incoming transactions, verify network, token, destination and amount, apply the confirmation policy, link the transaction to the invoice and order, notify the merchant backend with a signed webhook, and record the receipt in the ledger. Detection, confirmation, settlement and reconciliation are separate states",
      svg: () => {
        let body = "";
        const steps = [
          "Create the order", "Create the invoice", "Unique address or reference", "Watch the right network", "Detect transactions",
          "Verify network, token, amount", "Apply confirmation rule", "Link hash to invoice and order", "Signed webhook to backend", "Record in the ledger",
        ];
        steps.forEach((s, i) => {
          const col = i < 5 ? 0 : 1;
          const row = i % 5;
          const x = 80 + col * 730;
          const y = 190 + row * 110;
          const hi = i === 5 || i === 6;
          body += numCircle(x + 34, y + 40, i + 1);
          body += rect(x + 80, y, 610, 80, { r: 12, fill: C.card, stroke: hi ? C.amber : undefined, sw: 2 });
          body += text(x + 108, y + 50, s, { size: 22, weight: 600 });
        });
        const states = [["Detected", C.blue], ["Confirmed", C.green], ["Settled", C.amber], ["Reconciled", C.text]];
        states.forEach(([s, col], i) => {
          body += pill(80 + i * 260, 770, s, { size: 16, w: 240 });
        });
        body += text(1150, 798, "Four separate states", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Matching a payment to an order in 10 steps", body });
      },
    },
    // 3 ─ Webhook to ledger
    {
      file: "crypto-payment-webhook-to-ledger.webp",
      placement: 'H2 "How Webhooks Automate Crypto Payment Reconciliation"',
      alt: "Safe webhook handling for crypto payment reconciliation: receive the event, verify the signature on the raw body, re-fetch the payment status from the gateway API, skip duplicate event IDs, apply only forward status changes, update the order, then post to the ledger in a separate retryable job; a scheduled comparison catches webhooks that never arrived. A 2xx response means the event was received, not that it was booked",
      svg: () => {
        let body = "";
        const steps = [
          ["Receive event", "Return 2xx quickly"],
          ["Verify signature", "Raw body, timestamp window"],
          ["Re-fetch status", "Gateway API is the source"],
          ["Skip duplicates", "Store processed event IDs"],
          ["Forward-only update", "Events can arrive out of order"],
          ["Update the order", "Fulfil only when confirmed"],
        ];
        steps.forEach(([t, s], i) => {
          const x = 80 + (i % 3) * 485;
          const y = 200 + Math.floor(i / 3) * 210;
          body += box(x, y, 455, 170, { kicker: `STEP ${i + 1}`, title: t, sub: s, titleSize: 24, subSize: 18, top: true, accent: i === 1 });
        });
        body += rect(80, 640, 700, 150, { r: 14, fill: "#16301f", stroke: C.green, sw: 2 });
        body += text(110, 690, "Separate ledger job", { size: 24, weight: 700, fill: C.green });
        body += text(110, 730, "Idempotent, retryable, visible when it fails", { size: 18, fill: C.muted });
        body += rect(820, 640, 700, 150, { r: 14, fill: C.card, stroke: C.amber, sw: 2 });
        body += text(850, 690, "Scheduled comparison", { size: 24, weight: 700, fill: C.amber });
        body += text(850, 730, "Catches webhooks that never arrived", { size: 18, fill: C.muted });
        body += text(80, 840, "A 2xx response means the event was received, not that it was booked.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "From webhook to ledger, safely", body });
      },
    },
    // 4 ─ Architecture
    {
      file: "crypto-payment-reconciliation-architecture.webp",
      placement: 'H2 "How to Automate Crypto Payment Reconciliation"',
      alt: "Automated crypto payment reconciliation architecture with six parts: payment gateway, blockchain monitoring, wallet infrastructure, webhook and event system, merchant backend, and accounting or ERP connector, with a reconciliation job across all six that compares records on a schedule, assigns exceptions and produces audit evidence",
      svg: () => {
        let body = "";
        const parts = [
          ["Payment gateway", "Invoices, addresses, rules"],
          ["Blockchain monitoring", "Nodes, indexers, reorgs"],
          ["Wallet infrastructure", "Custody, sweeps, refunds"],
          ["Webhook and events", "Signed, retried, idempotent"],
          ["Merchant backend", "Orders and fulfilment"],
          ["Accounting / ERP", "Receipts, fees, payouts"],
        ];
        parts.forEach(([t, s], i) => {
          const x = 80 + (i % 3) * 485;
          const y = 190 + Math.floor(i / 3) * 200;
          body += box(x, y, 455, 160, { title: t, sub: s, titleSize: 25, subSize: 18 });
        });
        body += rect(80, 610, 1425, 170, { r: 16, fill: "#1f2033", stroke: C.amber, sw: 2 });
        body += text(110, 664, "Reconciliation job across all six", { size: 26, weight: 700, fill: C.amber });
        body += text(110, 708, "Compares orders, invoices, on-chain receipts, wallet balances and ledger entries on a schedule", { size: 19, fill: C.text });
        body += text(110, 744, "Assigns exceptions to people · Produces audit evidence", { size: 18, fill: C.muted });
        [0, 1, 2].forEach((i) => {
          body += `<path d="M ${307 + i * 485} 550 l 0 58" stroke="${C.amber}" stroke-width="2.5" stroke-dasharray="4 5"/>`;
        });
        return frame({ kicker: K, title: "Automated reconciliation: the six parts", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-crypto-payment-reconciliation.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Crypto payment reconciliation: how to match blockchain transactions to orders and accounting records",
      svg: () => {
        let body = text(80, 210, "Crypto payment", { size: 58, weight: 700 });
        body += text(80, 280, "reconciliation", { size: 58, weight: 700, fill: C.amber });
        body += text(80, 340, "Match blockchain transactions to orders and accounting records", { size: 21, fill: C.muted });
        ["Matching", "Webhooks", "Exceptions"].forEach((l, i) => {
          body += pill(80 + i * 300, 400, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain · Guide", body });
      },
    },
  ],
};
