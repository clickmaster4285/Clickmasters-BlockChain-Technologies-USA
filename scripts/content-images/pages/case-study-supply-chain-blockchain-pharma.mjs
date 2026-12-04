import { C, frame, box, text, pill, arrow, timeline } from "../lib.mjs";

const K = "Case study · Pharma DSCSA traceability";

export default {
  slug: "case-studies",
  contentDir: "case-study-supply-chain-blockchain-pharma-seo",
  images: [
    {
      file: "pharma-dscsa-deadline-timeline.webp",
      placement: 'H2 "The Regulatory Driver"',
      alt: "DSCSA timeline: law passed November 2013; enhanced drug distribution security requirements effective 27 November 2023; FDA stabilization period to 27 November 2024; exemptions ended 27 May 2025 for manufacturers and repackagers, 27 August 2025 for wholesale distributors and 27 November 2025 for larger dispensers; small dispensers exempt to 27 November 2027",
      svg: () => {
        const steps = [
          { title: "Nov 2013", sub: "DSCSA passed; ten-year phase-in begins" },
          { title: "27 Nov 2023", sub: "Enhanced electronic, package-level tracing takes effect" },
          { title: "27 Nov 2024", sub: "FDA stabilization period ends" },
          { title: "27 May 2025", sub: "Exemption ends: manufacturers and repackagers" },
          { title: "27 Aug 2025", sub: "Exemption ends: wholesale distributors", accent: true },
          { title: "27 Nov 2025", sub: "Exemption ends: dispensers with 26+ FTE" },
          { title: "27 Nov 2027", sub: "Small dispenser exemption ends (extended Aug 2026)" },
        ];
        let body = timeline(steps, { y: 330, cardH: 220 });
        body += text(80, 700, "Distributors: answer FDA or state requests within 1 business day, no later than 48 hours.", { size: 22, fill: C.muted });
        body += text(80, 745, "Source: FDA DSCSA exemptions page (current as of August 2026); 21 U.S.C. 360eee-1.", { size: 17, fill: C.dim });
        return frame({ kicker: K, title: "DSCSA deadlines that shaped the project", body });
      },
    },
    {
      file: "pharma-dscsa-fabric-network.webp",
      placement: 'H2 "What We Built"',
      alt: "Hyperledger Fabric network for DSCSA lot tracing: 8 nodes (one distributor, four suppliers and three pharmacy chains) on one shared channel with a Raft ordering service; each member keeps a full copy of lot creation, receipt and dispense events",
      svg: () => {
        let body = pill(80, 190, "4 SUPPLIER NODES", { size: 15, w: 400, ls: 2 });
        body += pill(1120, 190, "3 PHARMACY CHAIN NODES", { size: 15, w: 400, ls: 2 });
        for (let i = 0; i < 4; i++) body += box(80, 250 + i * 135, 400, 115, { title: `Supplier ${i + 1}`, sub: "Writes lot creation events", titleSize: 22, subSize: 17 });
        for (let i = 0; i < 3; i++) body += box(1120, 260 + i * 175, 400, 145, { title: `Pharmacy chain ${i + 1}`, sub: "Sees every lot shipped to its stores", titleSize: 22, subSize: 17 });
        body += box(580, 250, 440, 180, { title: "Distributor node", sub: "Writes receipt and dispense events; answers FDA and recall queries", titleSize: 26, subSize: 18, accent: true });
        body += box(580, 480, 440, 120, { title: "Raft ordering service", sub: "One agreed order of events", titleSize: 22, subSize: 17 });
        body += box(580, 650, 440, 120, { title: "One shared channel", sub: "Every node keeps a full copy", titleSize: 22, subSize: 17, stroke: C.green });
        body += arrow(486, 340, 574, 340);
        body += arrow(1114, 340, 1026, 340);
        body += arrow(800, 436, 800, 474);
        body += arrow(800, 606, 800, 644);
        return frame({ kicker: K, title: "8-node Hyperledger Fabric network", body });
      },
    },
    {
      file: "pharma-dscsa-recall-lot-query.webp",
      placement: 'H2 "The Recall Test"',
      alt: "Recall lot query: lot creation, receipt and dispense events are linked by lot number, so one query returned every affected pharmacy out of 4,200 accounts in 2.3 seconds, against 3 business days before the ledger; recall notices went out within 4 hours of the FDA alert",
      svg: () => {
        const ev = [["Lot creation", "Manufacturer → distributor: lot, GTIN, NDC, expiry, quantity"], ["Receipt", "Distributor confirms condition, quantity, time"], ["Dispense", "Shipped to pharmacy: quantity, destination, date, carrier"]];
        let body = "";
        ev.forEach(([t, s], i) => {
          body += box(80 + i * 500, 230, 440, 170, { title: t, sub: s, titleSize: 24, subSize: 18, accent: i === 2 });
          if (i < 2) body += arrow(80 + i * 500 + 446, 315, 80 + (i + 1) * 500 - 6, 315);
        });
        body += text(800, 470, "Query: which pharmacies received the recalled lot?", { size: 24, weight: 600, anchor: "middle" });
        body += box(80, 530, 680, 200, { title: "Before: 3 business days", sub: "Coordinators searched shipping records and invoices for 4,200 accounts by hand", titleSize: 30, subSize: 20, stroke: C.red });
        body += box(840, 530, 680, 200, { title: "After: 2.3 seconds", sub: "One lot query on the ledger; notices sent within 4 hours of the FDA alert", titleSize: 30, subSize: 20, stroke: C.green, accent: true });
        return frame({ kicker: K, title: "The recall test, three months after go-live", body });
      },
    },
  ],
};
