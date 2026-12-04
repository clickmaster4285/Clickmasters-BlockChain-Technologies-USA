import { C, frame, box, text, pill, arrow } from "../lib.mjs";

const K = "Case study · Government procurement";

export default {
  slug: "case-studies",
  contentDir: "case-study-blockchain-government-procurement-seo",
  images: [
    {
      file: "procurement-fabric-oversight-network.webp",
      placement: 'H2 "The Network We Built"',
      alt: "Hyperledger Fabric procurement network with five nodes: the state procurement office submits bid records, while the state auditor, federal auditor and inspector general hold read-only copies and an independent anti-corruption watchdog holds an oversight copy of the same ledger",
      svg: () => {
        let body = box(560, 200, 480, 150, { title: "State procurement office", sub: "Administers the network · writes bid hashes and timestamps", titleSize: 26, subSize: 18, accent: true });
        const nodes = [
          ["State auditor", "Read-only copy"],
          ["Federal auditor", "Read-only copy"],
          ["Inspector general", "Read-only copy"],
          ["Anti-corruption watchdog", "Independent oversight copy"],
        ];
        nodes.forEach(([t, s], i) => {
          const x = 80 + i * 370;
          body += box(x, 560, 330, 140, { title: t, sub: s, titleSize: 22, subSize: 18 });
          body += arrow(800, 356, x + 165, 552, { color: C.muted });
        });
        body += pill(800, 728, "SAME HASH-CHAINED LEDGER ON EVERY NODE", { size: 15, w: 520, ls: 1.5, anchor: "middle", color: C.green, fill: "rgba(52,211,153,0.08)" });
        body += text(800, 812, "A change to a past entry on one copy would no longer match the other four.", { size: 20, fill: C.muted, anchor: "middle" });
        return frame({ kicker: K, title: "Five organizations, one shared bid record", body });
      },
    },
    {
      file: "procurement-sealed-bid-hash-lifecycle.webp",
      placement: 'H2 "How a Sealed Bid Is Recorded"',
      alt: "Sealed bid lifecycle: the vendor submits a bid through the portal, the portal computes a SHA-256 hash, the hash and submission time are written to the ledger, the documents stay encrypted off-chain, and at opening the bid is hashed again and matched against the ledger",
      svg: () => {
        const steps = [
          ["1 · Submit", "Vendor uploads sealed bid to the portal"],
          ["2 · Hash", "Portal computes SHA-256 of the bid documents"],
          ["3 · Record", "Hash + timestamp written to the ledger"],
          ["4 · Open", "Bid re-hashed at opening; must match the ledger"],
        ];
        let body = "";
        steps.forEach(([t, s], i) => {
          const x = 80 + i * 370;
          body += box(x, 240, 330, 190, { title: t, sub: s, titleSize: 26, subSize: 19, accent: i === 3 });
          if (i < 3) body += arrow(x + 336, 335, x + 364, 335);
        });
        body += box(80, 540, 680, 170, { title: "Off-chain: bid documents", sub: "Stay in the procurement system, encrypted until the opening time. Confidential until award.", align: "left", titleSize: 22, subSize: 19, pad: 28, stroke: C.blue });
        body += box(840, 540, 680, 170, { title: "On-chain: fingerprints and events", sub: "SHA-256 hash, submission time, \"bid opened\", \"award published\". Nobody can edit them afterwards.", align: "left", titleSize: 22, subSize: 19, pad: 28, stroke: C.green });
        return frame({ kicker: K, title: "What happens to a sealed bid", body });
      },
    },
    {
      file: "procurement-investigation-cost-before-after.webp",
      placement: 'H3 "Why complaints fell rather than disappeared"',
      alt: "Bid manipulation complaints fell from 34 to an average of 7.5 a year, a 78% reduction, cutting annual investigation cost at $85,000 per case from $2.89 million to $637,500, a saving of about $2.25 million a year against a $318,000 build cost",
      svg: () => {
        let body = text(80, 220, "Annual investigation cost at $85,000 per complaint", { size: 20, fill: C.muted });
        const maxW = 960;
        const bars = [
          ["Before", "34 complaints", 2890000, "$2.89M", C.red],
          ["After (24-month avg)", "7.5 complaints", 637500, "$637,500", C.green],
        ];
        bars.forEach(([lab, sub, v, val, col], i) => {
          const y = 290 + i * 190;
          const w = Math.round((v / 2890000) * maxW);
          body += text(80, y + 30, lab, { size: 22, weight: 700 });
          body += text(80, y + 62, sub, { size: 18, fill: C.muted });
          body += `<rect x="340" y="${y}" width="${w}" height="90" rx="12" fill="${col}" fill-opacity="0.25" stroke="${col}" stroke-width="2"/>`;
          body += text(340 + w + 20, y + 58, val, { size: 30, weight: 700, fill: col });
        });
        body += box(80, 690, 680, 110, { title: "−78% complaints", sub: "34 → 7.5 a year", titleSize: 30, subSize: 19, accent: true });
        body += box(840, 690, 680, 110, { title: "$2.25M saved a year", sub: "$318,000 build · paid back in 1.7 months", titleSize: 30, subSize: 19, stroke: C.green });
        return frame({ kicker: K, title: "Investigation cost before and after", body });
      },
    },
  ],
};
