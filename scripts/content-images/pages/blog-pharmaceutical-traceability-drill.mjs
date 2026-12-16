import { C, frame, box, text, pill, rect, arrow } from "../lib.mjs";

// Blog post: /blogs/pharmaceutical-traceability-drill
// Images are written to public/images/blogs/pharmaceutical-traceability-drill/.
const K = "Guide · Pharmaceutical Traceability Drill";

export default {
  slug: "blogs/pharmaceutical-traceability-drill",
  contentDir: "blog-pharmaceutical-traceability-drill-seo",
  images: [
    // 1 ─ Hero
    {
      file: "pharmaceutical-traceability-drill-hero.webp",
      placement: "Hero",
      alt: "Pharmaceutical traceability drill: one lot is traced from manufacturer through a 3PL distribution center and wholesaler to pharmacies, with distribution records, transaction information and EPCIS events retrieved and compared at each handoff during a simulated recall",
      svg: () => {
        let body = "";
        body += text(80, 200, "Pharmaceutical", { size: 52, weight: 700 });
        body += text(80, 264, "traceability drill", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 322, "A practical guide to recall readiness", {
          size: 23,
          fill: C.muted,
        });
        [
          "Lot records",
          "Transaction info",
          "EPCIS events",
          "Partner response",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 300, 380 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 280,
          });
        });
        body += text(80, 560, "Simulated recall · no product moved", {
          size: 19,
          fill: C.muted,
        });
        const nodes = [
          ["Manufacturer", "Lot in scope"],
          ["3PL / DC", "Cases, pallets"],
          ["Wholesaler", "Orders, TI"],
          ["Pharmacies", "Receipts"],
        ];
        nodes.forEach(([t, s], i) => {
          const y = 150 + i * 165;
          body += box(1010, y, 420, 120, {
            title: t,
            sub: s,
            titleSize: 24,
            subSize: 17,
            accent: i === 0,
          });
          if (i < 3) body += arrow(1220, y + 124, 1220, y + 161);
        });
        body += rect(900, 150, 70, 615, {
          r: 14,
          fill: "#1f2033",
          stroke: C.amber,
          sw: 2,
          dash: "6 6",
        });
        body += `<text x="944" y="460" font-family="Segoe UI, Arial" font-size="18" font-weight="700" fill="${C.amber}" text-anchor="middle" transform="rotate(-90 944 460)" letter-spacing="3">EXERCISE TRACE</text>`;
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Five steps
    {
      file: "pharmaceutical-traceability-drill-steps.webp",
      placement:
        'H2 "What Is a Pharmaceutical Supply Chain Traceability Drill?"',
      alt: "Five steps of a pharmaceutical traceability drill: select a product, lot and scenario; reconstruct the distribution history; test trading-partner data exchange; measure response and record retrieval; document gaps and corrective actions, then repeat with a different lot or partner set",
      svg: () => {
        let body = "";
        const steps = [
          ["Select", "Product, lot, scenario, recall depth"],
          ["Reconstruct", "Consignees, quantities, identifiers"],
          ["Test exchange", "TI, EPCIS events, partner records"],
          ["Measure", "Time, response rate, mismatches"],
          ["Fix and repeat", "Owners, deadlines, next drill"],
        ];
        steps.forEach(([t, s], i) => {
          const x = 80 + i * 290;
          body += box(x, 260, 260, 300, {
            kicker: `STEP ${i + 1}`,
            title: t,
            sub: s,
            titleSize: 25,
            subSize: 18,
            top: true,
            accent: i === 3,
          });
          if (i < 4) body += arrow(x + 262, 410, x + 288, 410);
        });
        body += `<path d="M 1280 570 C 1280 700, 210 700, 210 570" fill="none" stroke="${C.amber}" stroke-width="2.5" stroke-dasharray="6 6"/>`;
        body += text(745, 735, "Repeat with a different lot or partner set", {
          size: 19,
          fill: C.amber,
          anchor: "middle",
        });
        return frame({
          kicker: K,
          title: "Five steps of a traceability drill",
          body,
        });
      },
    },
    // 3 ─ Two record paths
    {
      file: "pharmaceutical-recall-two-record-paths.webp",
      placement: 'H2 "Two Record Paths a Drill Should Test"',
      alt: "Two record paths in a pharmaceutical recall drill: lot-level distribution records under 21 CFR 211.150 and 211.196 drive the recall notification list, while DSCSA transaction information with package-level identifiers must be provided to FDA or state officials on request within 1 business day and no more than 48 hours for manufacturers and wholesale distributors",
      svg: () => {
        let body = "";
        body += rect(80, 180, 700, 560, {
          r: 16,
          fill: C.card,
          stroke: C.blue,
          sw: 2,
        });
        body += text(115, 235, "1 · Lot distribution records", {
          size: 27,
          weight: 700,
          fill: C.blue,
        });
        body += text(115, 270, "CGMP · 21 CFR 211.150 and 211.196", {
          size: 17,
          fill: C.muted,
        });
        [
          "Product, strength, dosage form",
          "Consignee name and address",
          "Date and quantity shipped",
          "Lot or control number",
        ].forEach((l, i) => {
          body += text(115, 340 + i * 52, "•  " + l, { size: 21 });
        });
        body += text(115, 600, "Drives the recall", {
          size: 22,
          weight: 700,
          fill: C.blue,
        });
        body += text(115, 636, "notification list", {
          size: 22,
          weight: 700,
          fill: C.blue,
        });
        body += rect(840, 180, 680, 560, {
          r: 16,
          fill: "#1f2033",
          stroke: C.amber,
          sw: 2,
        });
        body += text(875, 235, "2 · DSCSA transaction information", {
          size: 27,
          weight: 700,
          fill: C.amber,
        });
        body += text(875, 270, "21 U.S.C. 360eee and 360eee-1", {
          size: 17,
          fill: C.muted,
        });
        [
          "NDC, lot, quantities, dates",
          "Seller and buyer names, addresses",
          "Package-level product identifier",
          "Kept at least 6 years",
        ].forEach((l, i) => {
          body += text(875, 340 + i * 52, "•  " + l, { size: 21 });
        });
        body += text(875, 600, "Provided on official request", {
          size: 22,
          weight: 700,
          fill: C.amber,
        });
        body += text(875, 636, "1 business day, max 48 hours*", {
          size: 22,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          800,
          "*Manufacturers, repackagers, wholesale distributors. Dispensers: 2 business days.",
          { size: 17, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Two record paths a drill should test",
          body,
        });
      },
    },
    // 4 ─ Ledger adds / does not
    {
      file: "pharmaceutical-traceability-ledger-role.webp",
      placement:
        'H2 "Where Blockchain Can Support Pharmaceutical Traceability"',
      alt: "Where a shared ledger fits in pharmaceutical traceability: it can add shared event evidence, document fingerprints, signed and timestamped records and a cross-organization audit trail; it does not correct source data, replace EPCIS exchange, make a company DSCSA compliant, replace the quality system or guarantee a recall succeeds",
      svg: () => {
        let body = "";
        body += rect(80, 180, 690, 600, {
          r: 16,
          fill: C.card,
          stroke: C.green,
          sw: 2,
        });
        body += text(115, 235, "A shared ledger can add", {
          size: 26,
          weight: 700,
          fill: C.green,
        });
        [
          "Shared event evidence",
          "Document fingerprints",
          "Signed, timestamped records",
          "Partner write rules",
          "Cross-company audit trail",
        ].forEach((l, i) => {
          body += text(115, 305 + i * 85, "✓", {
            size: 26,
            weight: 700,
            fill: C.green,
          });
          body += text(160, 305 + i * 85, l, { size: 22 });
        });
        body += rect(830, 180, 690, 600, {
          r: 16,
          fill: C.card,
          stroke: C.red,
          sw: 2,
        });
        body += text(865, 235, "It does not", {
          size: 26,
          weight: 700,
          fill: C.red,
        });
        [
          "Correct bad source data",
          "Replace EPCIS exchange",
          "Make you DSCSA compliant",
          "Replace your quality system",
          "Guarantee a recall succeeds",
        ].forEach((l, i) => {
          body += text(865, 305 + i * 85, "✕", {
            size: 26,
            weight: 700,
            fill: C.red,
          });
          body += text(905, 305 + i * 85, l, { size: 22 });
        });
        body += text(
          80,
          835,
          "Fix data capture and integrations first; consider a ledger when partners dispute shared evidence.",
          { size: 19, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "What a shared ledger adds, and what it does not",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-pharmaceutical-traceability-drill.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "How to run a pharmaceutical supply chain traceability drill: a practical guide to recall readiness",
      svg: () => {
        let body = text(80, 210, "Pharmaceutical", { size: 56, weight: 700 });
        body += text(80, 278, "traceability drill", {
          size: 56,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 338, "A practical guide to recall readiness", {
          size: 22,
          fill: C.muted,
        });
        ["Lot records", "DSCSA requests", "Partner response"].forEach(
          (l, i) => {
            body += pill(80 + i * 300, 400, l, { size: 15, w: 280 });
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
