import { C, frame, box, text, pill, arrow } from "../lib.mjs";

const K = "Case study · Specialty coffee traceability";

export default {
  slug: "case-studies",
  contentDir: "case-study-supply-chain-transparency-coffee-seo",
  images: [
    {
      file: "coffee-origin-farm-to-bag-flow.webp",
      placement: 'H2 "What We Built"',
      alt: "Coffee origin registry flow: origin data from the farm (GPS coordinates, farm name, elevation, process method, harvest date) is registered as one batch token per lot on Polygon PoS, the roaster links the lot to retail bags, and a QR code on each bag opens a web page that reads the on-chain record, with no wallet or app needed",
      svg: () => {
        const steps = [
          ["Farm and origin partner", "GPS, farm name, elevation, process, harvest date"],
          ["Batch token on Polygon PoS", "One record per coffee lot, changes visible"],
          ["Roaster", "Links the lot to roasted retail bags"],
          ["QR code on the bag", "Opens a web page that reads the record"],
        ];
        let body = "";
        steps.forEach(([t, s], i) => {
          body += box(80 + i * 370, 280, 330, 230, { title: t, sub: s, titleSize: 23, subSize: 18, accent: i === 1 });
          if (i < 3) body += arrow(80 + i * 370 + 336, 395, 80 + (i + 1) * 370 - 6, 395);
        });
        body += pill(80, 600, "WHO CHECKS IT", { size: 15, w: 1440, ls: 2 });
        body += box(80, 660, 700, 120, { title: "Coffee drinkers", sub: "4,200 scans in 3 months · 52% scan rate", titleSize: 22, subSize: 18, stroke: C.green });
        body += box(820, 660, 700, 120, { title: "Wholesale buyers", sub: "Same link on spec sheets and invoices · 7 new accounts", titleSize: 22, subSize: 18, stroke: C.green });
        return frame({ kicker: K, title: "From farm to bag: the origin record", body });
      },
    },
    {
      file: "coffee-origin-premium-economics.webp",
      placement: 'H3 "The premium"',
      alt: "Coffee origin premium economics reported by the client: an average wholesale premium of $3.50 per pound across 50,000 pounds a year gives about $175,000 of additional annual revenue, 3.9 times the $45,000 build cost in the first year",
      svg: () => {
        let body = box(80, 280, 380, 260, { title: "$3.50 / lb", sub: "Average wholesale premium (range $3–5/lb)", titleSize: 54, subSize: 19 });
        body += text(520, 425, "×", { size: 64, weight: 700, anchor: "middle", fill: C.amber });
        body += box(580, 280, 380, 260, { title: "50,000 lb", sub: "Wholesale volume per year", titleSize: 54, subSize: 19 });
        body += text(1020, 425, "=", { size: 64, weight: 700, anchor: "middle", fill: C.amber });
        body += box(1080, 280, 440, 260, { title: "$175,000", sub: "Additional revenue per year", titleSize: 54, subSize: 19, accent: true });
        body += box(80, 620, 1440, 130, { title: "3.9× the $45,000 build cost in year one", sub: "Client's calculation, based on revenue. Build: 14 weeks.", titleSize: 30, subSize: 19, stroke: C.green });
        return frame({ kicker: K, title: "What the origin premium is worth", body });
      },
    },
  ],
};
