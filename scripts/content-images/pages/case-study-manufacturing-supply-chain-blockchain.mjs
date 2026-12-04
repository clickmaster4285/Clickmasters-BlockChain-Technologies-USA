import { C, frame, box, text, pill, arrow } from "../lib.mjs";

const K = "Case study · Auto parts supply chain";

export default {
  slug: "case-studies",
  contentDir: "case-study-manufacturing-supply-chain-blockchain-seo",
  images: [
    {
      file: "auto-parts-fabric-network-26-nodes.webp",
      placement: 'H2 "Technical Architecture"',
      alt: "Hyperledger Fabric network for auto parts traceability: 22 supplier nodes write component lots, the Tier 1 manufacturer node records custody and installation, 3 automaker nodes have read-only auditor access, and a Raft ordering service with 3 ordering nodes serves one shared channel without prices or commercial terms",
      svg: () => {
        let body = pill(80, 190, "22 SUPPLIER NODES", { size: 15, w: 440, ls: 2 });
        for (let i = 0; i < 22; i++) {
          const c = i % 4, r = Math.floor(i / 4);
          body += box(80 + c * 112, 245 + r * 84, 100, 68, { title: `S${i + 1}`, titleSize: 18 });
        }
        body += text(80, 790, "Write lot creation, quality test hash, custody transfer", { size: 17, fill: C.muted, maxWidth: 440 });
        body += box(620, 250, 380, 190, { title: "Tier 1 manufacturer node", sub: "Records receipt, installation by VIN and quality incidents", titleSize: 24, subSize: 18, accent: true });
        body += box(620, 490, 380, 120, { title: "Raft ordering service", sub: "3 ordering nodes", titleSize: 22, subSize: 17 });
        body += box(620, 660, 380, 130, { title: "One shared channel", sub: "No prices or commercial terms", titleSize: 22, subSize: 17, stroke: C.green });
        body += pill(1100, 190, "3 AUTOMAKER NODES", { size: 15, w: 420, ls: 2, color: C.blue, fill: "rgba(96,165,250,0.08)" });
        for (let i = 0; i < 3; i++) body += box(1100, 250 + i * 160, 420, 135, { title: `Automaker ${i + 1}`, sub: "Read-only, auditor access", titleSize: 22, subSize: 17, stroke: C.blue });
        body += arrow(532, 345, 614, 345);
        body += arrow(1006, 345, 1094, 345, { color: C.muted });
        body += arrow(810, 446, 810, 484);
        body += arrow(810, 616, 810, 654);
        return frame({ kicker: K, title: "26-node Hyperledger Fabric network", body });
      },
    },
    {
      file: "auto-parts-recall-trace-before-after.webp",
      placement: 'H3 "Data recorded on-chain"',
      alt: "Recall trace before and after: in 2022 a manual trace through 22 suppliers' paper and PDF records took 4.5 days against a 24-hour automaker SLA; on the ledger a query from vehicle VIN to installation, component lot, custody transfers and supplier batch with its quality test hash takes 5 seconds",
      svg: () => {
        let body = pill(80, 190, "BEFORE · 2022 RECALL", { size: 15, w: 1440, ls: 2, color: C.red, fill: "rgba(248,113,113,0.08)" });
        const old = ["Paper lot records", "PDF certificates", "Email with 22 suppliers", "4.5 days vs 24-hour SLA"];
        old.forEach((t, i) => {
          body += box(80 + i * 370, 250, 330, 110, { title: t, titleSize: 22, stroke: i === 3 ? C.red : undefined });
          if (i < 3) body += arrow(80 + i * 370 + 336, 305, 80 + (i + 1) * 370 - 6, 305, { color: C.muted });
        });
        body += pill(80, 420, "AFTER · ONE LEDGER QUERY", { size: 15, w: 1440, ls: 2, color: C.green, fill: "rgba(52,211,153,0.08)" });
        const nw = [["Vehicle VIN", "Recalled model"], ["Installation", "VIN → lot, date"], ["Custody transfers", "Carrier, timestamps"], ["Supplier lot", "Production date, quality test hash"]];
        nw.forEach(([t, s], i) => {
          body += box(80 + i * 370, 480, 330, 150, { title: t, sub: s, titleSize: 22, subSize: 17, accent: i === 3 });
          if (i < 3) body += arrow(80 + i * 370 + 336, 555, 80 + (i + 1) * 370 - 6, 555);
        });
        body += text(800, 720, "Trace time: 3–5 business days → 5 seconds", { size: 34, weight: 700, anchor: "middle", fill: C.green });
        body += text(800, 770, "Audit preparation: 3 weeks → 4 hours per cycle · SLA violations: 1 per year → 0", { size: 21, anchor: "middle", fill: C.muted });
        return frame({ kicker: K, title: "Tracing a recalled component", body });
      },
    },
  ],
};
