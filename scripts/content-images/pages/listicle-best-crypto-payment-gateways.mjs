import { C, frame, text, pill, rect, linesOf } from "../lib.mjs";

// Listicle: /listicles/best-crypto-payment-gateways
// Images are written to public/images/listicles/best-crypto-payment-gateways/.
// Facts checked 11 Dec 2026 against provider documentation (file 06).
const K = "Listicle · Crypto Payment Gateways";

const card = (x, y, w, h, col, head, sub, rows, size = 19) => {
  let b = rect(x, y, w, h, { r: 16, stroke: col, sw: 2, fill: C.card });
  b += text(x + 24, y + 44, head, { size: 23, weight: 700, fill: col, maxWidth: w - 48, lh: 30 });
  let yy = y + 48 + linesOf(head, w - 48, 23) * 30;
  if (sub) {
    b += text(x + 24, yy, sub, { size: 16, fill: C.muted, maxWidth: w - 48, lh: 22 });
    yy += linesOf(sub, w - 48, 16) * 22 + 18;
  }
  rows.forEach((r) => {
    b += `<circle cx="${x + 30}" cy="${yy - 6}" r="4" fill="${col}"/>`;
    b += text(x + 44, yy, r, { size, maxWidth: w - 74, lh: size * 1.3 });
    yy += linesOf(r, w - 74, size) * size * 1.3 + 10;
  });
  return b;
};

export default {
  slug: "listicles/best-crypto-payment-gateways",
  contentDir: "best-crypto-payment-gateways-seo",
  images: [
    // 1 ─ Hero
    {
      file: "best-crypto-payment-gateways-hero.webp",
      placement: "Hero",
      alt: "Best crypto payment gateways for US businesses, checked 11 December 2026: hosted processors that settle in dollars (BitPay, Coinbase Business, Stripe stablecoin payments, PayPal Pay with Crypto), a bitcoin and Lightning processor (OpenNode), self-hosted software that keeps bitcoin (BTCPay Server), and a custom gateway for high volume or B2B stablecoin flows",
      svg: () => {
        let body = "";
        body += text(80, 200, "Crypto Payment Gateways", { size: 56, weight: 700 });
        body += text(80, 266, "for US businesses", { size: 44, weight: 700, fill: C.amber });
        body += text(80, 336, "Fees, custody, settlement and integrations,\nchecked against each provider's documentation.", { size: 23, fill: C.muted, lh: 34 });
        ["Dollars", "Stablecoins", "Bitcoin"].forEach((l, i) => {
          body += pill(80 + i * 190, 420, l, { size: 16, w: 170, fill: C.card2 });
        });
        body += text(80, 690, "Last reviewed 11 December 2026. No product testing claimed.", { size: 18, fill: C.muted });
        body += card(860, 120, 330, 300, C.blue, "Hosted, pays dollars", null, ["BitPay", "Coinbase Business", "Stripe stablecoins", "PayPal Pay with Crypto"]);
        body += card(1210, 120, 330, 300, C.amber, "Bitcoin-focused", null, ["OpenNode (hosted)", "BTCPay Server (self-hosted)"]);
        body += card(860, 450, 680, 250, C.green, "Custom gateway", "Only when volume or workflows justify it", ["Your wallets, a custodian or a licensed partner", "You carry build, running and security costs"]);
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Models
    {
      file: "crypto-payment-setup-models.webp",
      placement: 'H2 "Five Kinds of Crypto Payment Setup"',
      alt: "Five kinds of crypto payment setup: a hosted custodial processor holds funds until it pays you; a non-custodial hosted processor forwards payments to your wallet; a crypto payment method inside a card or wallet processor (Stripe, PayPal) settles you in fiat; self-hosted software sends funds to your own wallet and leaves the server and keys to you; a custom gateway is built to your design and you carry its security and operations",
      svg: () => {
        let body = text(80, 120, "Who holds the funds, and what you manage", { size: 34, weight: 700 });
        const cols = [
          [C.blue, "Hosted custodial", "Provider holds funds until payout", ["You manage your account and settlement settings", "BitPay, Coinbase Business, OpenNode"]],
          [C.blue, "Non-custodial", "Hosted, forwarded to your wallet", ["You manage keys and reconciliation", "NOWPayments (not for US residents)"]],
          [C.amber, "Card or wallet processor", "Crypto settled to you in fiat", ["Same dashboard as card payments", "Stripe stablecoins, PayPal Pay with Crypto"]],
          [C.green, "Self-hosted", "Software you run; funds go to your wallet", ["You run the server, keys, refunds and support", "BTCPay Server"]],
          [C.green, "Custom", "A gateway built to your design", ["You carry build, security and operations", "Built for you or in-house"]],
        ];
        cols.forEach(([c, h, s, r], i) => {
          body += card(80 + i * 292, 190, 276, 400, c, h, s, r, 18);
        });
        return frame({ kicker: K, body });
      },
    },
    // 3 ─ OG
    {
      file: "og-best-crypto-payment-gateways.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Best crypto payment gateways for US businesses compared on fees, custody, settlement and integrations: BitPay, Coinbase Business, Stripe stablecoin payments, PayPal Pay with Crypto, BTCPay Server, OpenNode and custom gateways",
      svg: () => {
        let body = text(80, 196, "Best Crypto Payment", { size: 52, weight: 700 });
        body += text(80, 258, "Gateways for US Businesses", { size: 44, weight: 700, fill: C.amber });
        body += text(80, 312, "Fees, custody, settlement and integrations", { size: 23, fill: C.muted });
        ["Dollars", "Stablecoins", "Bitcoin"].forEach((l, i) => {
          body += pill(80 + i * 180, 372, l, { size: 15, w: 165 });
        });
        [["BitPay · Coinbase Business", C.blue], ["Stripe · PayPal", C.amber], ["BTCPay Server · OpenNode", C.green], ["Custom gateway", C.green]].forEach(([n, c], i) => {
          const y = 110 + i * 82;
          body += rect(760, y, 360, 64, { r: 14, stroke: c, sw: 2, fill: C.card });
          body += text(784, y + 41, n, { size: 20, weight: 700 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain · Listicles", body });
      },
    },
  ],
};
