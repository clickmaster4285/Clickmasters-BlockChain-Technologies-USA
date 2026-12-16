import { C, frame, box, text, pill, rect, arrow } from "../lib.mjs";

// Blog post: /blogs/crypto-travel-rule-implementation
// Images are written to public/images/blogs/crypto-travel-rule-implementation/.
// Diagrams only: no coins, no vendor logos, no personal data shown.
const K = "Guide · Crypto Travel Rule Implementation";

export default {
  slug: "blogs/crypto-travel-rule-implementation",
  contentDir: "blog-crypto-travel-rule-implementation-seo",
  images: [
    // 1 ─ Hero
    {
      file: "crypto-travel-rule-implementation-hero.webp",
      placement: "Hero",
      alt: "Crypto Travel Rule implementation: an exchange classifies the destination, identifies the counterparty, validates and screens originator and beneficiary data, sends it through a secure messaging layer, then releases the on-chain transfer and reconciles it to the compliance record",
      svg: () => {
        let body = "";
        body += text(80, 200, "Crypto Travel Rule", { size: 52, weight: 700 });
        body += text(80, 264, "implementation", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          322,
          "How exchanges share originator and beneficiary data",
          { size: 23, fill: C.muted },
        );
        [
          "Classify destination",
          "Identify counterparty",
          "Send data securely",
          "Reconcile on-chain",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 300, 380 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 280,
          });
        });
        body += text(
          80,
          560,
          "Compliance data travels off-chain; value moves on-chain",
          { size: 19, fill: C.muted },
        );
        const nodes = [
          ["Withdrawal request", "Address, asset, amount"],
          ["Policy decision", "Jurisdiction, threshold, risk"],
          ["Travel Rule message", "Sent, acknowledged, logged"],
          ["On-chain transfer", "Broadcast and reconciled"],
        ];
        nodes.forEach(([t, s], i) => {
          const y = 150 + i * 165;
          body += box(1010, y, 420, 120, {
            title: t,
            sub: s,
            titleSize: 24,
            subSize: 17,
            accent: i === 2,
          });
          if (i < 3) body += arrow(1220, y + 124, 1220, y + 161);
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Data exchange vs value transfer
    {
      file: "travel-rule-data-exchange-architecture.webp",
      placement: 'H2 "The Travel Rule Transfer Lifecycle"',
      alt: "Travel Rule data exchange architecture: in the off-chain compliance lane, the originating exchange passes customer data to compliance validation and screening, then a secure messaging layer delivers it to the beneficiary exchange. In the separate on-chain lane, the signed withdrawal is broadcast to the blockchain and detected as a deposit. A reconciliation step links the internal transfer ID, the message ID and the transaction hash; the hash alone does not prove the data was exchanged",
      svg: () => {
        let body = "";
        body += text(80, 196, "COMPLIANCE DATA · OFF-CHAIN", {
          size: 15,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        const top = [
          ["Originating exchange", "Verified customer data"],
          ["Compliance validation", "Policy, completeness, screening"],
          ["Secure messaging layer", "IVMS101 data, encrypted, tracked"],
          ["Beneficiary exchange", "Checks data, matches deposit"],
        ];
        top.forEach(([t, s], i) => {
          const x = 80 + i * 373;
          body += box(x, 215, 320, 140, {
            title: t,
            sub: s,
            titleSize: 22,
            subSize: 16,
            accent: i === 2,
          });
          if (i < 3) body += arrow(x + 324, 285, x + 369, 285);
        });
        body += text(453, 446, "VALUE TRANSFER · ON-CHAIN", {
          size: 15,
          weight: 700,
          fill: C.blue,
          ls: 2,
        });
        body += box(80, 465, 320, 110, {
          title: "Signed withdrawal",
          sub: "Broadcast only when authorised",
          titleSize: 22,
          subSize: 16,
        });
        body += box(453, 465, 693, 110, {
          title: "Public blockchain",
          sub: "Addresses, amounts and the transaction hash. No personal data.",
          titleSize: 22,
          subSize: 16,
        });
        body += box(1199, 465, 320, 110, {
          title: "Deposit detected",
          sub: "Credited, held or returned",
          titleSize: 22,
          subSize: 16,
        });
        body += arrow(404, 520, 449, 520);
        body += arrow(1150, 520, 1195, 520);
        // Lane links
        body += arrow(240, 359, 240, 461, {
          dash: "6 6",
          color: C.dim,
          label: "authorise",
          lx: 52,
          ly: 4,
        });
        body += arrow(1359, 359, 1359, 461, {
          dash: "6 6",
          color: C.dim,
          label: "match",
          lx: 40,
          ly: 4,
        });
        body += arrow(240, 579, 240, 641);
        body += arrow(1359, 579, 1359, 641);
        body += rect(80, 645, 1440, 120, {
          r: 14,
          fill: "#1f2033",
          stroke: C.amber,
          sw: 2,
        });
        body += text(
          115,
          692,
          "Reconciliation: transfer_id ↔ message_id ↔ tx_hash",
          { size: 24, weight: 700, fill: C.amber },
        );
        body += text(
          115,
          730,
          "Internal references join the two lanes. A transaction hash alone does not prove the data was exchanged.",
          { size: 18, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Two separate systems, joined by internal records",
          body,
        });
      },
    },
    // 3 ─ Components
    {
      file: "travel-rule-system-components.webp",
      placement:
        'H2 "Travel Rule System Architecture: Components Developers Need to Build"',
      alt: "Travel Rule system components: sanctions and address screening feeds a versioned compliance policy engine, customer identity feeds the transfer orchestration service, and a counterparty directory supplies endpoints to a messaging adapter that reaches external Travel Rule networks; orchestration asks the policy engine for decisions and writes holds, decisions and records to case management, an audit log, encrypted storage and monitoring",
      svg: () => {
        let body = "";
        [
          ["Sanctions and address screening", "Names, entities, addresses"],
          ["Customer identity", "Verified originator data"],
          ["Counterparty directory", "Discovery and endpoints"],
        ].forEach(([t, s], i) => {
          const x = 80 + i * 520;
          body += box(x, 185, 400, 100, {
            title: t,
            sub: s,
            titleSize: 21,
            subSize: 16,
          });
          body += arrow(x + 200, 289, x + 200, 361, { color: C.dim });
        });
        body += box(80, 365, 400, 140, {
          title: "Compliance policy engine",
          sub: "Versioned rules: jurisdiction, threshold, counterparty, risk",
          titleSize: 21,
          subSize: 16,
        });
        body += box(600, 365, 400, 140, {
          title: "Transfer orchestration",
          sub: "Owns state from request to settlement",
          titleSize: 22,
          subSize: 16,
          accent: true,
        });
        body += box(1120, 365, 240, 140, {
          title: "Messaging adapter",
          sub: "One per network",
          titleSize: 21,
          subSize: 16,
        });
        body += box(1400, 365, 120, 140, {
          title: "Networks",
          titleSize: 17,
          dash: "6 6",
        });
        body += arrow(596, 435, 484, 435, {
          both: true,
          label: "decision",
          ly: -12,
        });
        body += arrow(1004, 435, 1116, 435, { label: "send", ly: -12 });
        body += arrow(1364, 435, 1396, 435);
        body += arrow(800, 509, 800, 581, {
          label: "holds, decisions, records",
          lx: 130,
          ly: 4,
        });
        [
          ["Case management", "Holds and reviews"],
          ["Audit log", "Write-once"],
          ["Secure storage", "Encrypted, role-based"],
          ["Monitoring", "Failures, queues, gaps"],
        ].forEach(([t, s], i) => {
          body += box(80 + i * 370, 585, 330, 100, {
            title: t,
            sub: s,
            titleSize: 21,
            subSize: 16,
          });
        });
        body += text(
          80,
          760,
          "Keep the policy engine and the messaging adapter separate: rules change faster than networks.",
          { size: 19, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Components of a Travel Rule system",
          body,
        });
      },
    },
    // 4 ─ OG
    {
      file: "og-crypto-travel-rule-implementation.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Crypto Travel Rule implementation: how exchanges share originator and beneficiary data before on-chain transfers",
      svg: () => {
        let body = text(80, 200, "Crypto Travel Rule", {
          size: 54,
          weight: 700,
        });
        body += text(80, 266, "implementation", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          326,
          "How exchanges share originator and beneficiary data",
          { size: 22, fill: C.muted },
        );
        ["Counterparty checks", "Secure messaging", "Reconciliation"].forEach(
          (l, i) => {
            body += pill(80 + i * 300, 390, l, { size: 15, w: 280 });
          },
        );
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
