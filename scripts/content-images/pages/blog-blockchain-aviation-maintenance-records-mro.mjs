import { C, frame, box, text, pill, arrow } from "../lib.mjs";

// Blog post: /blogs/blockchain-aviation-maintenance-records-mro
// Images are written to public/images/blogs/blockchain-aviation-maintenance-records-mro/.
// Diagrams only: no logos, authority badges or real forms. Numbers match the tested example in code/.
const K = "Guide · Aviation maintenance records";

const heading = (y, size = 54) =>
  text(80, y, "Blockchain in", { size, weight: 700 }) +
  text(80, y + 68, "Aviation Maintenance", {
    size,
    weight: 700,
    fill: C.amber,
  });

const card = (x, y, w, h, title, sub, accent) =>
  box(x, y, w, h, { title, sub, titleSize: 24, subSize: 17, accent });

const cap = (x, y, s) =>
  text(x, y, s, { size: 17, fill: C.muted, anchor: "middle" });

export default {
  slug: "blogs/blockchain-aviation-maintenance-records-mro",
  contentDir: "blog-blockchain-aviation-maintenance-records-mro-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-aviation-maintenance-architecture.webp",
      placement: "Hero",
      alt: "Blockchain in aviation maintenance architecture in seven parts: manufacturer, airline, repair shop and supplier feed events through an integration layer to a shared component ledger, while certificates and task cards stay in document storage",
      svg: () => {
        let body = heading(230);
        body += text(80, 362, "Aircraft records, part histories and MRO work", {
          size: 23,
          fill: C.muted,
        });
        ["Release", "Install", "Remove", "Repair"].forEach((l, i) => {
          body += pill(80 + i * 180, 530, l, { size: 15, w: 160 });
        });
        [
          ["Manufacturer", "New parts and certificates"],
          ["Airline or operator", "Usage, installation, removal"],
          ["Repair shop", "Inspection, repair, release"],
          ["Parts supplier", "Receipts and shipments"],
          ["Integration layer", "Maintenance, ERP, flight data"],
          ["Shared component ledger", "Events, totals, corrections"],
          ["Document storage", "Certificates and task cards"],
        ].forEach(([t, s], i) => {
          body += card(900, 118 + i * 93, 600, 82, t, s, i === 5);
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Component life
    {
      file: "aircraft-component-history-cycle-count.webp",
      placement: 'H2 "Following One Component Through Its Life"',
      alt: "Aircraft component history example: a disk starts at 0 cycles, gains 6,210 on engine A, is released by a repair shop, gains 4,985 on engine B and totals 11,195, while its paperwork says 10,195, so a query opens",
      svg: () => {
        let body = "";
        [
          ["New disk", "0 cycles"],
          ["Engine A", "1,200 to 7,410"],
          ["Repair shop", "Inspect and release"],
          ["Engine B", "15,020 to 20,005"],
        ].forEach(([t, s], i) => {
          const x = 80 + i * 380;
          body += card(x, 220, 300, 130, t, s);
          if (i < 3) body += arrow(x + 300, 285, x + 370, 285);
        });
        ["Total 0", "+6,210", "Total 6,210", "+4,985"].forEach((l, i) => {
          body += pill(130 + i * 380, 380, l, { size: 16, w: 200 });
        });
        body += card(80, 560, 420, 130, "History adds up to", "11,195 cycles");
        body += card(590, 560, 420, 130, "Paperwork says", "10,195 cycles");
        body += card(
          1100,
          560,
          420,
          130,
          "Query opened",
          "Do not install",
          true,
        );
        body += arrow(1010, 625, 1088, 625);
        body += cap(545, 632, "vs");
        return frame({
          kicker: K,
          title: "One disk, two engines, one running total",
          body,
        });
      },
    },
    // 3 ─ Certificate check
    {
      file: "aircraft-release-certificate-check.webp",
      placement: 'H2 "FAA Form 8130-3: How to Check a Release Certificate"',
      alt: "Aircraft release certificate check in four questions: did the issuer record it, do the fields match, is quantity left, and is it still valid; any no sends the part to quarantine and a person contacts the issuer",
      svg: () => {
        let body = "";
        [
          ["1. Known to issuer?", "Number is on record"],
          ["2. Fields match?", "Signatory, part, quantity"],
          ["3. Quantity left?", "Not used for other sales"],
          ["4. Still valid?", "Not withdrawn"],
        ].forEach(([t, s], i) => {
          const y = 170 + i * 150;
          body += card(80, y, 560, 120, t, s);
          if (i < 3) body += arrow(360, y + 120, 360, y + 148);
        });
        body += card(
          1040,
          245,
          480,
          150,
          "Any no",
          "Quarantine, contact issuer",
          true,
        );
        body += card(
          1040,
          575,
          480,
          150,
          "All yes",
          "Continue normal inspection",
        );
        [0, 1, 2, 3].forEach((i) => {
          body += arrow(640, 215 + i * 150, 1028, 290 + i * 20);
        });
        body += arrow(640, 700, 1028, 660);
        return frame({
          kicker: K,
          title: "Four questions for a release certificate",
          body,
        });
      },
    },
    // 4 ─ OG
    {
      file: "og-blockchain-aviation-maintenance-records-mro.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain in aviation maintenance: aircraft records, component histories and MRO workflows",
      svg: () => {
        let body = heading(200, 52);
        body += text(80, 334, "Aircraft records, part histories and MRO work", {
          size: 23,
          fill: C.muted,
        });
        ["Component life", "Release certificates", "Corrections"].forEach(
          (l, i) => {
            body += pill(80 + i * 320, 400, l, { size: 15, w: 300 });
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
