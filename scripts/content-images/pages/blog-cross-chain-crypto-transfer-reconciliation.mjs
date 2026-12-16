import { C, frame, box, text, pill, rect, arrow, path } from "../lib.mjs";

// Blog post: /blogs/cross-chain-crypto-transfer-reconciliation
// Images are written to public/images/blogs/cross-chain-crypto-transfer-reconciliation/.
// Diagrams only: hypothetical amounts and shortened hashes, no logos.
const K = "Guide · Cross-Chain Transfer Reconciliation";

export default {
  slug: "blogs/cross-chain-crypto-transfer-reconciliation",
  contentDir: "blog-cross-chain-crypto-transfer-reconciliation-seo",
  images: [
    // 1 ─ Hero
    {
      file: "cross-chain-transfer-reconciliation-hero.webp",
      placement: "Hero",
      alt: "Cross-chain crypto transfer reconciliation: a source-chain burn or lock and a destination-chain mint or release are linked by a bridge message ID, checked against a token mapping and recorded fee, and joined by a reconciliation engine into one transfer that carries the original cost-basis lot",
      svg: () => {
        let body = "";
        body += text(80, 200, "Cross-chain transfer", {
          size: 52,
          weight: 700,
        });
        body += text(80, 264, "reconciliation", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 322, "Bridge matching, fees and cost basis", {
          size: 23,
          fill: C.muted,
        });
        [
          "Protocol message IDs",
          "Token mapping",
          "Fee and finality checks",
          "Cost-basis provenance",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 300, 380 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 280,
          });
        });
        body += text(
          80,
          560,
          "Two transactions, two chains, one position to account for.",
          { size: 19, fill: C.muted },
        );
        const nodes = [
          ["Source chain", "Burn or lock · tx 0xa1…"],
          ["Bridge message", "Message ID links both legs"],
          ["Destination chain", "Mint or release · tx 0xd4…"],
          ["Reconciliation", "One transfer, lot L1 carried"],
        ];
        nodes.forEach(([t, s], i) => {
          const y = 150 + i * 165;
          body += box(1010, y, 420, 120, {
            title: t,
            sub: s,
            titleSize: 24,
            subSize: 17,
            accent: i === 3,
          });
          if (i < 3) body += arrow(1220, y + 124, 1220, y + 161);
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Matching flow
    {
      file: "cross-chain-matching-flow.webp",
      placement: 'H2 "How Cross-Chain Crypto Transfer Matching Works"',
      alt: "Hypothetical cross-chain matching flow: on the source chain, lot L1 is burned in transaction 0xa1 for 1,000,000,000 base units with message ID m-71 and a recorded fee of 200,000; on the destination chain, transaction 0xd4 mints 999,800,000 base units with the same message ID; the reconciliation engine checks the shared message ID, the approved token mapping between the two contracts, that sent minus fee equals received, and that both legs are final, then records a confirmed match that carries lot L1 with both transaction references; without a message ID the result is only probable, and conflicting evidence goes to human review",
      svg: () => {
        let body = "";
        const B = (x, y, w, t, s, o = {}) =>
          box(x, y, w, 110, {
            title: t,
            sub: s,
            titleSize: 20,
            subSize: 16,
            ...o,
          });
        body += text(80, 205, "SOURCE CHAIN · eip155:1", {
          size: 14,
          weight: 700,
          fill: C.blue,
          ls: 2,
        });
        body += B(
          80,
          220,
          400,
          "Burn · tx 0xa1… · lot L1",
          "1,000,000,000 units · fee 200,000",
        );
        body += text(80, 425, "DESTINATION CHAIN · eip155:8453", {
          size: 14,
          weight: 700,
          fill: C.green,
          ls: 2,
        });
        body += B(
          80,
          440,
          400,
          "Mint · tx 0xd4…",
          "999,800,000 units received",
        );
        body += rect(560, 220, 400, 330, {
          r: 14,
          fill: "rgba(255,255,255,0.02)",
          stroke: C.stroke,
          sw: 1.5,
        });
        body += text(580, 250, "RECONCILIATION CHECKS", {
          size: 14,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        [
          "Same message ID: m-71",
          "Token mapping v12 approves pair",
          "Sent − fee = received (integers)",
          "Both legs final",
        ].forEach((l, i) => {
          body += `<circle cx="592" cy="${300 + i * 62}" r="8" fill="${C.green}"/>`;
          body += text(612, 306 + i * 62, l, { size: 18, fill: C.text });
        });
        body += path(
          [
            [484, 275],
            [520, 275],
            [520, 385],
            [556, 385],
          ],
          {},
        );
        body += path(
          [
            [484, 495],
            [520, 495],
            [520, 385],
          ],
          { noHead: true },
        );
        body += arrow(964, 385, 1036, 385);
        body += box(1040, 220, 480, 150, {
          title: "Confirmed match",
          sub: "Lot L1 carried with 0xa1 and 0xd4 references, fee recorded",
          titleSize: 22,
          subSize: 16,
          accent: true,
        });
        body += box(1040, 400, 480, 70, {
          title: "No message ID → probable only",
          titleSize: 18,
        });
        body += box(1040, 490, 480, 70, {
          title: "Conflicting evidence → human review",
          titleSize: 18,
          stroke: C.red,
          dash: "6 5",
        });
        body += text(
          80,
          660,
          "Similar amounts and nearby timestamps are weak signals. They never prove common ownership or a completed bridge.",
          { size: 19, fill: C.text, maxWidth: 1440 },
        );
        body += text(
          80,
          760,
          "Hypothetical example in base units for a 6-decimal token. Tax treatment comes from the customer's advisers, not from the match.",
          { size: 17, fill: C.muted, maxWidth: 1440 },
        );
        return frame({
          kicker: K,
          title: "Matching two legs with protocol evidence",
          body,
        });
      },
    },
    // 3 ─ OG
    {
      file: "og-cross-chain-transfer-reconciliation.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "How to reconcile cross-chain crypto transfers for tax reporting: bridge matching, fees and cost basis",
      svg: () => {
        let body = text(80, 200, "Cross-chain transfer", {
          size: 54,
          weight: 700,
        });
        body += text(80, 266, "reconciliation", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 326, "Bridge matching, fees and cost basis", {
          size: 22,
          fill: C.muted,
        });
        ["Message IDs", "Token mapping", "Cost basis"].forEach((l, i) => {
          body += pill(80 + i * 300, 390, l, { size: 15, w: 280 });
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
