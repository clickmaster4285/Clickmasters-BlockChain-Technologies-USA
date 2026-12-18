import { C, frame, box, text, rect, pill, arrow } from "../lib.mjs";

const K = "Case study · US–Philippines payment rail";

export default {
  slug: "case-studies",
  contentDir: "case-study-cross-border-payment-blockchain-seo",
  images: [
    {
      file: "ph-rail-monthly-friction-cost.webp",
      placement: 'H2 "The Client and the Problem"',
      alt: "Monthly friction cost of paying 200 contractors in the Philippines about $600,000: by wire, $6,000 in wire fees plus about $18,000 in exchange-rate spread, $24,000 in total; by USDC on Polygon with Coins.ph cash-out, $1,400, a 94% reduction",
      svg: () => {
        const base = 760, sc = 420 / 24000;
        let body = text(80, 210, "Monthly cost of paying ~$600,000 to 200 contractors", { size: 22, fill: C.muted });
        // Before: stacked bar
        const hFx = 18000 * sc, hFee = 6000 * sc;
        body += rect(240, base - hFee, 300, hFee, { fill: "rgba(248,113,113,0.35)", stroke: C.red, r: 6 });
        body += rect(240, base - hFee - hFx, 300, hFx, { fill: "rgba(248,113,113,0.6)", stroke: C.red, r: 6 });
        body += text(390, base - hFee / 2 + 8, "Wire fees $6,000", { size: 20, weight: 600, anchor: "middle" });
        body += text(390, base - hFee - hFx / 2 + 8, "FX spread ~$18,000", { size: 22, weight: 600, anchor: "middle" });
        body += text(390, base - hFee - hFx - 20, "$24,000", { size: 34, weight: 700, anchor: "middle", fill: C.red });
        body += text(390, base + 44, "International wire", { size: 22, weight: 600, anchor: "middle" });
        // After
        const hA = 1400 * sc;
        body += rect(760, base - hA, 300, hA, { fill: "rgba(52,211,153,0.6)", stroke: C.green, r: 6 });
        body += text(910, base - hA - 20, "$1,400", { size: 34, weight: 700, anchor: "middle", fill: C.green });
        body += text(910, base + 44, "USDC + Coins.ph", { size: 22, weight: 600, anchor: "middle" });
        body += `<line x1="160" y1="${base}" x2="1140" y2="${base}" stroke="${C.stroke}" stroke-width="2"/>`;
        body += box(1180, 290, 340, 170, { title: "−94%", sub: "monthly friction cost", titleSize: 56, subSize: 20, accent: true });
        body += box(1180, 500, 340, 170, { title: "$271,200", sub: "saved a year", titleSize: 44, subSize: 20, stroke: C.green });
        return frame({ kicker: K, title: "The spread cost three times the wire fees", body });
      },
    },
    {
      file: "ph-rail-payment-route-before-after.webp",
      placement: 'H2 "How the Rail Works"',
      alt: "Payment route before and after: by wire, the US company's bank sends through a correspondent bank to the contractor's Philippine bank in 3 to 5 business days for $30 plus a 3% spread; by USDC, the company sends USDC on Polygon to the contractor's Coins.ph account, which converts it to pesos at about 0.2%, in about 15 minutes",
      svg: () => {
        let body = pill(80, 190, "BEFORE: INTERNATIONAL WIRE", { size: 15, w: 340, ls: 1.5, color: C.red, fill: "rgba(248,113,113,0.08)" });
        const before = [["US company bank", "Sends the wire"], ["Correspondent bank", "Routes and converts"], ["Philippine bank", "Credits pesos"]];
        before.forEach(([t, s], i) => {
          const x = 80 + i * 390;
          body += box(x, 240, 330, 120, { title: t, sub: s, titleSize: 22, subSize: 17 });
          if (i < 2) body += arrow(x + 336, 300, x + 384, 300, { color: C.red });
        });
        body += box(1250, 240, 270, 120, { title: "3–5 days", sub: "$30 + ~3% spread", titleSize: 30, subSize: 18, stroke: C.red });
        body += pill(80, 450, "AFTER: USDC RAIL", { size: 15, w: 230, ls: 1.5, color: C.green, fill: "rgba(52,211,153,0.08)" });
        const after = [["US company", "Sends USDC on Polygon"], ["Contractor's Coins.ph", "USDC credited in minutes"], ["Pesos", "Converted by the off-ramp"]];
        after.forEach(([t, s], i) => {
          const x = 80 + i * 390;
          body += box(x, 500, 330, 120, { title: t, sub: s, titleSize: 22, subSize: 17, accent: i === 1 });
          if (i < 2) body += arrow(x + 336, 560, x + 384, 560, { color: C.green });
        });
        body += box(1250, 500, 270, 120, { title: "Minutes, not days", sub: "network fee + off-ramp spread", titleSize: 28, subSize: 18, stroke: C.green });
        body += text(80, 700, "Coins.ph is the BSP-licensed exchange the contractors used to cash out; it was not the client.", { size: 19, fill: C.muted });
        return frame({ kicker: K, title: "Wire route compared with the USDC rail", body });
      },
    },
  ],
};
