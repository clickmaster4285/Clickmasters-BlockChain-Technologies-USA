import { C, frame, box, text, pill, arrow, path } from "../lib.mjs";

// Blog post: /blogs/medical-device-traceability-data-validation
// Images are written to public/images/blogs/medical-device-traceability-data-validation/.
// Diagrams only: no regulator, issuing agency or company logos.
const K = "Guide · Medical Device Traceability Data";

export default {
  slug: "blogs/medical-device-traceability-data-validation",
  contentDir: "blog-medical-device-traceability-data-validation-seo",
  images: [
    // 1 ─ Hero
    {
      file: "medical-device-traceability-data-validation-hero.webp",
      placement: "Hero",
      alt: "Medical device traceability data validation: UDI, supplier lot, genealogy and distribution records are checked in the systems that own them, failures go to an exception queue, and only approved records are anchored on a ledger",
      svg: () => {
        let body = "";
        body += text(80, 200, "Validate device", { size: 52, weight: 700 });
        body += text(80, 264, "traceability data first", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 322, "UDI, lot genealogy and record reconciliation", {
          size: 23,
          fill: C.muted,
        });
        [
          "DI and PI fields",
          "Supplier lots",
          "Genealogy both ways",
          "Distribution records",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 300, 380 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 280,
          });
        });
        body += text(
          80,
          560,
          "A ledger records data. It does not make it true.",
          {
            size: 19,
            fill: C.muted,
          },
        );
        const nodes = [
          ["Source records", "QMS, ERP, MES, labeling", ""],
          ["Validation rules", "Approved by your quality system", ""],
          ["Validation gate", "Failures quarantined, not anchored", "warn"],
          ["Approved events", "Only these are anchored", "on"],
        ];
        nodes.forEach(([t, s, st], i) => {
          const y = 150 + i * 165;
          body += box(1010, y, 420, 120, {
            title: t,
            sub: s,
            titleSize: 24,
            subSize: 17,
            accent: st === "on",
            ...(st === "warn" ? { stroke: C.red, dash: "6 5" } : {}),
          });
          if (i < 3) body += arrow(1220, y + 124, 1220, y + 161);
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Validation workflow
    {
      file: "medical-device-traceability-validation-workflow.webp",
      placement: 'H2 "Why Source Data Validation Comes First"',
      alt: "Medical device traceability validation workflow: supplier records pass receiving validation, then component genealogy and manufacturing records are checked, then finished-device UDI validation and distribution reconciliation; records that fail any check go to an exception queue for quarantine, review and correction at the source; only records that pass the validation gate become approved ledger events, and the ledger records them without validating the source data",
      svg: () => {
        let body = "";
        const B = (x, y, t, s, o = {}) =>
          box(x, y, 300, 120, {
            title: t,
            sub: s,
            titleSize: 20,
            subSize: 15,
            ...o,
          });
        body += text(80, 196, "YOUR SYSTEMS OF RECORD", {
          size: 14,
          weight: 700,
          fill: C.blue,
          ls: 2,
        });
        const row1 = [
          ["1 · Supplier records", "Ship notice, lot, certificate"],
          ["2 · Receiving validation", "Lot, quantity, status, mapping"],
          ["3 · Component genealogy", "Lots consumed, both directions"],
          ["4 · Manufacturing records", "Work orders, rework, release"],
        ];
        row1.forEach(([t, s], i) => {
          const x = 80 + i * 380;
          body += B(x, 215, t, s);
          if (i < 3) body += arrow(x + 304, 275, x + 376, 275);
        });
        // Row 1 to row 2
        body += path(
          [
            [1370, 339],
            [1370, 380],
            [230, 380],
            [230, 416],
          ],
          {},
        );
        const row2 = [
          ["5 · Finished-device UDI", "DI and PI parsed, checked"],
          ["6 · Distribution", "Released, shipped, consignees"],
        ];
        row2.forEach(([t, s], i) => {
          const x = 80 + i * 380;
          body += B(x, 420, t, s);
        });
        body += arrow(384, 480, 456, 480);
        body += B(
          840,
          420,
          "7 · Validation gate",
          "Approved rule set, signer, version",
          {
            stroke: C.amber,
          },
        );
        body += arrow(764, 480, 836, 480);
        body += B(
          1220,
          420,
          "8 · Approved ledger events",
          "Hashes, event type, signer",
          {
            accent: true,
          },
        );
        body += arrow(1144, 480, 1216, 480, { label: "pass", ly: -12 });
        // Exception queue
        body += box(80, 640, 1060, 110, {
          title: "Exception queue",
          sub: "Quarantine · reject to source · manual review · supplier correction · supersession event · reprocess all rules",
          titleSize: 20,
          subSize: 15,
          stroke: C.red,
          dash: "6 5",
        });
        [230, 610, 990].forEach((x) => {
          body += arrow(x, 544, x, 636, { color: C.red });
        });
        body += text(1000, 600, "fail", { size: 15, weight: 700, fill: C.red });
        body += text(1220, 600, "The ledger records approved", {
          size: 16,
          fill: C.muted,
        });
        body += text(1220, 624, "events. It does not check", {
          size: 16,
          fill: C.muted,
        });
        body += text(1220, 648, "whether the source data is right.", {
          size: 16,
          fill: C.muted,
        });
        body += text(
          80,
          810,
          "Corrections are new linked events. Invalid records are never anchored automatically.",
          { size: 19, fill: C.text, maxWidth: 1300 },
        );
        return frame({
          kicker: K,
          title: "Validate at the source, then anchor",
          body,
        });
      },
    },
    // 3 ─ OG
    {
      file: "og-medical-device-traceability-data-validation.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "How to validate medical device traceability data before blockchain integration",
      svg: () => {
        let body = text(80, 200, "Medical device", { size: 54, weight: 700 });
        body += text(80, 266, "traceability data", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 326, "Validate before blockchain integration", {
          size: 22,
          fill: C.muted,
        });
        ["UDI checks", "Lot genealogy", "Reconciliation"].forEach((l, i) => {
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
