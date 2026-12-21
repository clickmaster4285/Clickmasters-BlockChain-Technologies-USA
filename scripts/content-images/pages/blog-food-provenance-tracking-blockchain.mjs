import { C, frame, box, text, pill, arrow, rect } from "../lib.mjs";

// Blog post: /blogs/food-provenance-tracking-blockchain
// Images are written to public/images/blogs/food-provenance-tracking-blockchain/.
// Diagrams only: no logos. The salad kit example is illustrative, not a client project.
const K = "Guide · Blockchain Food Traceability";
const BLUE = { fill: "rgba(96,165,250,0.14)", color: C.blue };
const GREEN = { fill: "rgba(52,211,153,0.12)", color: C.green };
const RED = { fill: "rgba(248,113,113,0.12)", color: C.red };

export default {
  slug: "blogs/food-provenance-tracking-blockchain",
  contentDir: "blog-food-provenance-tracking-blockchain-seo",
  images: [
    // 1 ─ Hero
    {
      file: "food-provenance-tracking-hero.webp",
      placement: "Hero",
      alt: "Food provenance tracking: farm harvest lots are packed, transformed into finished product lots, distributed and received at stores, with each event signed by the party that performed it and linked on a shared lot graph",
      svg: () => {
        let body = "";
        body += text(80, 200, "Blockchain-based food", {
          size: 50,
          weight: 700,
        });
        body += text(80, 262, "traceability system", {
          size: 50,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 320, "Farm-to-retail provenance architecture", {
          size: 23,
          fill: C.muted,
        });
        [
          "Lot graphs, not scans",
          "Chain-of-custody claims",
          "Targeted recalls",
          "Immutable is not accurate",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 330, 380 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 310,
          });
        });
        body += text(
          80,
          560,
          "Each party signs its own events. Every lot links back and forward.",
          {
            size: 19,
            fill: C.muted,
          },
        );
        const steps = [
          "Farm harvest",
          "Packing",
          "Processing",
          "Distribution",
          "Store",
        ];
        steps.forEach((s, i) => {
          const y = 110 + i * 105;
          body += box(1000, y, 400, 80, {
            title: s,
            titleSize: 20,
            accent: i === 2,
          });
          if (i < steps.length - 1) body += arrow(1200, y + 82, 1200, y + 103);
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Chain-of-custody models
    {
      file: "chain-of-custody-models.webp",
      placement: "Transformation and Commingling: Where Provenance Breaks",
      alt: "Five chain-of-custody models from ISO 22095: identity preserved and segregated allow no mixing with material lacking the characteristic; controlled blending, mass balance and book and claim allow mixing under rules, so the claim moves from each unit to a share, a balanced quantity or a certificate",
      svg: () => {
        let body = "";
        const rows = [
          [
            "Identity preserved",
            "No mixing: one source",
            "\u201cFrom this farm\u201d",
            GREEN,
          ],
          [
            "Segregated",
            "Only with qualifying material",
            "\u201cFrom enrolled farms\u201d",
            GREEN,
          ],
          [
            "Controlled blending",
            "Known, fixed proportion",
            "\u201cContains X% from enrolled farms\u201d",
            BLUE,
          ],
          [
            "Mass balance",
            "Mixed; volumes balanced per period",
            "Claim on a quantity, not each unit",
            BLUE,
          ],
          [
            "Book and claim",
            "Physical flow separate from claim",
            "Certificate issued and retired once",
            {},
          ],
        ];
        body += text(80, 190, "MODEL", {
          size: 15,
          weight: 700,
          fill: C.muted,
        });
        body += text(520, 190, "MIXING", {
          size: 15,
          weight: 700,
          fill: C.muted,
        });
        body += text(1000, 190, "WHAT THE CLAIM CAN SAY", {
          size: 15,
          weight: 700,
          fill: C.muted,
        });
        rows.forEach(([m, mix, claim, col], i) => {
          const y = 215 + i * 100;
          body += pill(80, y + 22, m, { size: 15, w: 400, ...col });
          body += box(520, y, 440, 80, { title: mix, titleSize: 18 });
          body += box(1000, y, 520, 80, { title: claim, titleSize: 18 });
        });
        body += text(
          80,
          760,
          "The program behind the claim chooses the model. The system records it and enforces its arithmetic.",
          { size: 18, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Which claims survive mixing",
          body,
        });
      },
    },
    // 3 ─ Immutability vs accuracy
    {
      file: "immutability-vs-accuracy.webp",
      placement: "Immutability Is Not Accuracy",
      alt: "Immutability is not accuracy: a ledger guarantees records are unaltered, signed and consistent with rules, while accuracy comes from controls where data enters: capture at the source, confirmation by the next party, plausibility checks and independent audits and tests",
      svg: () => {
        let body = "";
        body += pill(80, 190, "ACCURACY: CONTROLS WHERE DATA ENTERS", {
          size: 15,
          w: 700,
          ...BLUE,
        });
        [
          "Scan at the source, don't retype",
          "Next party confirms quantity and lot",
          "Plausibility: acreage, yield, time, temperature",
          "Independent audits, lab tests, sampling",
        ].forEach((t, i) => {
          body += box(80, 250 + i * 104, 700, 82, { title: t, titleSize: 19 });
        });
        body += pill(860, 190, "LEDGER: WHAT IT GUARANTEES", {
          size: 15,
          w: 660,
          ...GREEN,
        });
        [
          "Not altered since written",
          "Who signed it, and when",
          "Consistent with agreed rules",
          "Corrections visible beside originals",
        ].forEach((t, i) => {
          body += box(860, 250 + i * 104, 660, 82, { title: t, titleSize: 19 });
        });
        body += pill(
          80,
          700,
          "A wrong lot code is preserved as faithfully as a correct one",
          {
            size: 16,
            w: 1440,
            ...RED,
          },
        );
        return frame({
          kicker: K,
          title: "Immutable is not the same as accurate",
          body,
        });
      },
    },
    // 4 ─ Worked example lot graph
    {
      file: "salad-kit-lot-graph.webp",
      placement:
        "Worked Example: Tracing One Salad Kit Lot from Field to Shelf",
      alt: "Illustrative salad kit lot graph: romaine from Farm A (enrolled) and Farm B is blended into kit lot K-1, romaine from Farm C into kit lot K-2; K-1 cannot carry the regenerative claim because Farm B's lot has no credential, and a positive test on Farm B's lot traces forward only to K-1, one distribution center and twelve stores",
      svg: () => {
        let body = "";
        const farms = [
          ["FARM A", "Enrolled: credential valid", GREEN],
          ["FARM B", "No credential; tests positive", RED],
          ["FARM C", "Not enrolled", {}],
        ];
        farms.forEach(([k, t, col], i) => {
          const y = 190 + i * 160;
          body += pill(80, y, k, { size: 15, w: 340, ...col });
          body += box(80, y + 44, 340, 80, { title: t, titleSize: 17 });
        });
        body += box(560, 260, 340, 120, {
          kicker: "KIT LOT K-1",
          title: "A + B blended; claim fails",
          titleSize: 18,
          accent: true,
        });
        body += box(560, 520, 340, 110, {
          kicker: "KIT LOT K-2",
          title: "From C only",
          titleSize: 18,
        });
        body += arrow(422, 274, 556, 310);
        body += arrow(422, 434, 556, 340, { color: C.red });
        body += arrow(422, 594, 556, 575);
        body += arrow(902, 320, 1036, 320, { color: C.red });
        body += box(1040, 260, 480, 120, {
          kicker: "RECALL SCOPE",
          title: "1 distribution center, 12 stores",
          titleSize: 18,
        });
        body += arrow(902, 575, 1036, 575);
        body += box(1040, 520, 480, 110, {
          kicker: "NOT LINKED TO FARM B",
          title: "Scope decided by food safety team",
          titleSize: 18,
        });
        body += rect(80, 690, 1440, 70, {
          fill: "rgba(96,165,250,0.08)",
          stroke: C.blue,
        });
        body += text(
          800,
          733,
          "Illustrative example. Transformation records per run make this scope possible.",
          {
            size: 18,
            weight: 600,
            anchor: "middle",
          },
        );
        return frame({
          kicker: K,
          title: "One salad kit lot, traced both ways",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-food-provenance-tracking-blockchain.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain-based food traceability system: farm-to-retail provenance architecture",
      svg: () => {
        let body = text(80, 200, "Blockchain-based food", {
          size: 52,
          weight: 700,
        });
        body += text(80, 264, "traceability system", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 324, "Farm-to-retail provenance architecture", {
          size: 22,
          fill: C.muted,
        });
        ["Lot graphs", "Claims", "Recalls"].forEach((l, i) => {
          body += pill(80 + i * 320, 390, l, { size: 15, w: 300 });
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
