import { C, frame, box, text, pill, arrow, path, rect } from "../lib.mjs";

// Blog post: /blogs/commodity-tokenization-warehouse-reconciliation
// Images are written to public/images/blogs/commodity-tokenization-warehouse-reconciliation/.
// Diagrams only: no warehouse, custodian or oracle logos. All values fictional.
const K = "Guide · Commodity Reserve Reconciliation";

export default {
  slug: "blogs/commodity-tokenization-warehouse-reconciliation",
  contentDir: "blog-commodity-tokenization-warehouse-reconciliation-seo",
  images: [
    // 1 ─ Hero
    {
      file: "commodity-tokenization-warehouse-reconciliation-hero.webp",
      placement: "Hero",
      alt: "Commodity tokenization reconciliation: physical inventory in the warehouse, warehouse receipts and custody records, and on-chain token supply are compared at one cutoff; only eligible reserves, excluding pledged, disputed, damaged or uninspected goods, set the cap on minting",
      svg: () => {
        let body = "";
        body += text(80, 200, "Commodity", { size: 52, weight: 700 });
        body += text(80, 264, "reserve reconciliation", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          322,
          "Warehouse receipts, physical inventory, on-chain supply",
          { size: 23, fill: C.muted },
        );
        [
          "Eligible, not gross",
          "Event-driven + periodic",
          "Mint cap and pause",
          "Append-only corrections",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 330, 380 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 310,
          });
        });
        body += text(
          80,
          560,
          "A valid receipt is not proof the goods are there.",
          { size: 19, fill: C.muted },
        );
        const ys = [150, 300, 450];
        [
          ["Physical inventory", "Measured by an independent surveyor"],
          ["Receipts and custody", "Status, controller, liens"],
          ["On-chain supply", "Minted, locked, burned"],
        ].forEach(([t, s], i) => {
          body += box(820, ys[i], 330, 110, {
            title: t,
            sub: s,
            titleSize: 22,
            subSize: 15,
          });
          body += arrow(1154, ys[i] + 55, 1236, 360);
        });
        body += box(1240, 300, 280, 120, {
          title: "Reconcile",
          sub: "One cutoff · tolerances · exceptions",
          titleSize: 23,
          subSize: 15,
          accent: true,
        });
        body += box(1240, 520, 280, 110, {
          title: "Eligible reserve",
          sub: "The only input to the mint cap",
          titleSize: 21,
          subSize: 15,
        });
        body += arrow(1380, 424, 1380, 516);
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Receipt lifecycle
    {
      file: "warehouse-receipt-lifecycle.webp",
      placement: 'H2 "Warehouse Receipts, Custody Records and Asset Identity"',
      alt: "Warehouse receipt lifecycle: goods are deposited, weighed and graded, a receipt is issued to the depositor, control passes to the issuer's custody account, tokens are minted within the eligible reserve, a pledge adds a lien, a split or replacement cancels the original receipt, a partial delivery is noted on the receipt and the locked tokens are burned, and full delivery cancels the receipt; each step triggers a reconciliation",
      svg: () => {
        let body = "";
        const steps = [
          ["Deposit", "Weighbridge, grading"],
          ["Issue receipt", "Unique ID, lot, grade"],
          ["Transfer control", "To issuer custody"],
          ["Mint", "Within eligible reserve"],
          ["Pledge or release", "Lien by quantity"],
          ["Split or replace", "Original cancelled"],
          ["Partial delivery", "Noted · tokens burned"],
          ["Full delivery", "Receipt cancelled"],
        ];
        steps.forEach(([t, s], i) => {
          const row = Math.floor(i / 4);
          const x = 80 + (i % 4) * 365;
          const y = 220 + row * 230;
          body += box(x, y, 320, 120, {
            title: `${i + 1} · ${t}`,
            sub: s,
            titleSize: 20,
            subSize: 15,
            accent: i === 3,
          });
          if (i % 4 < 3) body += arrow(x + 324, y + 60, x + 361, y + 60);
        });
        body += path(
          [
            [1300, 344],
            [1300, 392],
            [240, 392],
            [240, 446],
          ],
          {},
        );
        body += rect(80, 640, 1440, 150, {
          r: 16,
          fill: C.bg1,
          stroke: C.stroke,
          sw: 1.5,
          dash: "8 6",
        });
        body += text(110, 680, "EVERY STEP TRIGGERS A RECONCILIATION", {
          size: 14,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        body += text(
          110,
          716,
          "Cancelled receipts never return to active · children of a split must sum to the parent",
          { size: 17, fill: C.text },
        );
        body += text(
          110,
          748,
          "A hash proves the receipt is unchanged; only inspection shows the goods exist",
          { size: 15, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "The warehouse receipt lifecycle",
          body,
        });
      },
    },
    // 3 ─ Three-layer architecture
    {
      file: "commodity-reserve-reconciliation-architecture.webp",
      placement: 'H2 "Designing a Reserve Verification Architecture"',
      alt: "Three-layer reserve verification architecture: the warehouse management system, custodian system, independent inspection provider and receipt and lien registry feed a reconciliation engine that applies tolerances and eligibility rules and sends breaks to an exception queue; after two sign-offs an attestation service publishes the eligible reserve and report hash on-chain, where the token contract enforces the supply cap, freshness check, redemption escrow and pause scopes; documents and personal data stay off-chain",
      svg: () => {
        let body = "";
        const col = (x, label, color) =>
          text(x, 196, label, { size: 14, weight: 700, fill: color, ls: 2 });
        body += col(80, "1 · SOURCES (OFF-CHAIN)", C.blue);
        body += col(560, "2 · RECONCILIATION", C.amber);
        body += col(1040, "3 · ON-CHAIN", C.green);
        const src = [
          ["Warehouse system", "Intake, bins, load-outs"],
          ["Custodian system", "Lots, bar lists, statements"],
          ["Inspection provider", "Surveys, grades, expiry"],
          ["Receipt and lien registry", "Status, controller, liens"],
        ];
        src.forEach(([t, s], i) => {
          body += box(80, 220 + i * 96, 380, 80, {
            title: t,
            sub: s,
            titleSize: 18,
            subSize: 14,
            align: "left",
          });
          body += arrow(464, 260 + i * 96, 556, 300);
        });
        body += box(560, 220, 380, 150, {
          title: "Reconciliation engine",
          sub: "Match at one cutoff · tolerances · eligibility rules · allocation",
          titleSize: 20,
          subSize: 15,
          accent: true,
        });
        body += box(560, 430, 380, 90, {
          title: "Exception queue",
          sub: "Owner, cause, correction record",
          titleSize: 18,
          subSize: 14,
          stroke: C.red,
        });
        body += arrow(750, 374, 750, 426, { color: C.red });
        body += box(560, 560, 380, 80, {
          title: "Two sign-offs",
          sub: "Engine pass + independent reviewer",
          titleSize: 18,
          subSize: 14,
        });
        body += path(
          [
            [944, 300],
            [990, 300],
            [990, 600],
            [944, 600],
          ],
          {},
        );
        body += box(1040, 220, 380, 100, {
          title: "Attestation service",
          sub: "Eligible reserve, report hash, time",
          titleSize: 19,
          subSize: 14,
        });
        body += arrow(990, 450, 1036, 270);
        body += box(1040, 380, 380, 150, {
          title: "Token contract",
          sub: "Supply cap · freshness · redemption escrow · pause scopes",
          titleSize: 20,
          subSize: 15,
        });
        body += arrow(1230, 324, 1230, 376);
        body += box(1040, 570, 380, 70, {
          title: "Issuer dashboard and holder reserve page",
          titleSize: 16,
        });
        body += rect(80, 690, 1440, 110, {
          r: 16,
          fill: C.bg1,
          stroke: C.stroke,
          sw: 1.5,
          dash: "8 6",
        });
        body += text(110, 728, "ANCHORED ON-CHAIN (EVIDENCE ONLY)", {
          size: 14,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        body += text(
          110,
          764,
          "Receipt hashes and status changes · report Merkle root · approved reserve · pause and correction events",
          { size: 17, fill: C.text },
        );
        body += text(
          110,
          790,
          "Off-chain: depositor identities, contracts, prices, survey photos, insurance policies",
          { size: 15, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Sources, reconciliation, enforcement",
          body,
        });
      },
    },
    // 4 ─ Discrepancy workflow
    {
      file: "commodity-reserve-discrepancy-workflow.webp",
      placement: 'H2 "What Happens When Reserve Records Disagree?"',
      alt: "Discrepancy-handling workflow: a break is detected beyond tolerance, minting pauses automatically, the shortfall is allocated provisionally, redemptions are restricted by location or paid pro rata under the token terms, the surveyor, warehouse, issuer and insurer investigate, a correction record is appended that references the original, a new reserve report is approved with two signatures and only then does minting resume",
      svg: () => {
        let body = "";
        const steps = [
          ["Detect", "Break beyond tolerance"],
          ["Pause minting", "Automatic, reason code"],
          ["Allocate", "Provisional, by receipt"],
          ["Restrict redemptions", "By location or pro rata"],
          ["Investigate", "Re-survey, logs, insurer"],
          ["Append correction", "References the original"],
          ["Approve new report", "Two signatures"],
          ["Resume minting", "Unpause cites the report"],
        ];
        steps.forEach(([t, s], i) => {
          const row = Math.floor(i / 4);
          const x = 80 + (i % 4) * 365;
          const y = 220 + row * 230;
          body += box(x, y, 320, 120, {
            title: `${i + 1} · ${t}`,
            sub: s,
            titleSize: 20,
            subSize: 15,
            accent: i === 1,
            stroke: i === 0 ? C.red : undefined,
          });
          if (i % 4 < 3) body += arrow(x + 324, y + 60, x + 361, y + 60);
        });
        body += path(
          [
            [1300, 344],
            [1300, 392],
            [240, 392],
            [240, 446],
          ],
          {},
        );
        body += rect(80, 640, 1440, 150, {
          r: 16,
          fill: C.bg1,
          stroke: C.red,
          sw: 1.5,
          dash: "8 6",
        });
        body += text(110, 680, "NEVER OVERWRITE", {
          size: 14,
          weight: 700,
          fill: C.red,
          ls: 2,
        });
        body += text(
          110,
          716,
          "The original survey, stock statement and reserve report stay as they were",
          { size: 17, fill: C.text },
        );
        body += text(
          110,
          748,
          "Redemption policy is set in the token terms before launch, agreed with counsel",
          { size: 15, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "When the records disagree",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-commodity-tokenization-warehouse-reconciliation.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Commodity tokenization controls: reconciling warehouse receipts, physical inventory and on-chain supply",
      svg: () => {
        let body = text(80, 200, "Commodity reserve", {
          size: 54,
          weight: 700,
        });
        body += text(80, 266, "reconciliation", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          326,
          "Warehouse receipts, inventory and token supply",
          {
            size: 22,
            fill: C.muted,
          },
        );
        ["Eligible reserves", "Duplicate claims", "Mint cap"].forEach(
          (l, i) => {
            body += pill(80 + i * 320, 390, l, { size: 15, w: 300 });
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
