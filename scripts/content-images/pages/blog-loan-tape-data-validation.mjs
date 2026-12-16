import { C, frame, box, text, pill, rect, arrow, path } from "../lib.mjs";

// Blog post: /blogs/loan-tape-data-validation
// Images are written to public/images/blogs/loan-tape-data-validation/.
// Diagrams only: fictional labels, no borrower data, no vendor logos.
const K = "Guide · Loan Tape Data Validation";

export default {
  slug: "blogs/loan-tape-data-validation",
  contentDir: "blog-loan-tape-data-validation-seo",
  images: [
    // 1 ─ Hero
    {
      file: "loan-tape-data-validation-hero.webp",
      placement: "Hero",
      alt: "Loan tape data validation for tokenized private credit: servicer data is reconciled, checked field by field, across fields and across periods, then approved and versioned before the off-chain waterfall calculation and the on-chain distribution",
      svg: () => {
        let body = "";
        body += text(80, 200, "Loan tape", { size: 54, weight: 700 });
        body += text(80, 266, "data validation", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          324,
          "Check servicing data before the waterfall uses it",
          { size: 23, fill: C.muted },
        );
        [
          "Reconciliation",
          "Field checks",
          "Cross-field checks",
          "Sense checks",
          "Cross-time checks",
          "Approval and version",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 300, 380 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 280,
          });
        });
        body += text(
          80,
          600,
          "A contract enforces rules over its inputs. It cannot check the loan records.",
          { size: 19, fill: C.muted },
        );
        const nodes = [
          ["Servicer loan tape", "Raw, unchanged, hashed"],
          ["Validated package", "Checked, reconciled, approved"],
          ["Waterfall calculation", "Off-chain, reproducible"],
          ["On-chain distribution", "Invariants, claims, events"],
        ];
        nodes.forEach(([t, s], i) => {
          const y = 150 + i * 165;
          body += box(1010, y, 420, 120, {
            title: t,
            sub: s,
            titleSize: 24,
            subSize: 17,
            accent: i === 1,
          });
          if (i < 3) body += arrow(1220, y + 124, 1220, y + 161);
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Five check types
    {
      file: "loan-tape-validation-check-types.webp",
      placement: 'H2 "Five Types of Loan Tape Validation"',
      alt: "Five types of loan tape validation: reconciliation checks compare tape totals with the source system; field-specific checks test presence, format, range and duplicates; cross-field checks find contradictions such as a loan marked current at 95 days past due; sense checks review distributions and outliers; cross-time checks roll each loan forward from the previous period. Each result is a pass, a warning for human review or a hard failure that blocks the period",
      svg: () => {
        let body = "";
        const cols = [
          [
            "Reconciliation",
            "Tape vs source system",
            "Counts, balances, collections",
          ],
          [
            "Field-specific",
            "Each field on its own",
            "Presence, format, range, duplicates",
          ],
          [
            "Cross-field",
            "Related fields agree",
            "CURRENT but 95 days past due",
          ],
          [
            "Sense checks",
            "Is the picture plausible",
            "Distributions, outliers, 'other'",
          ],
          [
            "Cross-time",
            "Follows from last period",
            "Balance roll-forward, status moves",
          ],
        ];
        cols.forEach(([t, s, e], i) => {
          const x = 80 + i * 292;
          body += box(x, 200, 268, 250, {
            title: t,
            sub: s,
            titleSize: 22,
            subSize: 17,
            accent: i === 4,
          });
          body += text(x + 24, 410, e, {
            size: 15,
            fill: C.amber,
            maxWidth: 225,
          });
          body += arrow(x + 134, 454, x + 134, 524, { color: C.dim });
        });
        body += rect(80, 528, 1440, 160, {
          r: 14,
          fill: "#1f2033",
          stroke: C.stroke,
          sw: 2,
        });
        body += text(115, 572, "Every result is classified", {
          size: 22,
          weight: 700,
        });
        [
          ["Pass", C.green, "Recorded with the period"],
          ["Warning", C.amber, "Named reviewer explains or escalates"],
          ["Hard failure", C.red, "Period blocked until fixed or waived"],
        ].forEach(([l, col, d], i) => {
          const x = 115 + i * 470;
          body += pill(x, 600, l, {
            size: 15,
            w: 160,
            color: col,
            fill: "rgba(255,255,255,0.04)",
          });
          body += text(x, 666, d, { size: 17, fill: C.muted });
        });
        body += text(
          80,
          760,
          "Run checks on the raw tape before any transformation, so problems are not hidden later.",
          { size: 19, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Five types of loan tape validation",
          body,
        });
      },
    },
    // 3 ─ Pipeline
    {
      file: "loan-tape-validation-pipeline.webp",
      placement: 'H2 "Building a Loan Tape Validation Pipeline"',
      alt: "Loan tape validation pipeline: servicer source systems feed secure loan tape ingestion, then schema and field validation, then cross-system reconciliation, then exception review and approval, then versioned validated data, then the off-chain waterfall calculation. Only after that does the approved distribution reach the on-chain contract, which checks invariants on the approved figures but cannot independently verify the original loan records",
      svg: () => {
        let body = "";
        body += text(80, 192, "OFF-CHAIN · VALIDATION BEFORE CALCULATION", {
          size: 15,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        const row1 = [
          ["Servicer source systems", "Tapes, statements, agreements"],
          ["Secure loan tape ingestion", "Stored unchanged, hashed"],
          ["Schema and field validation", "Presence, format, range"],
          ["Cross-system reconciliation", "Counts, balances, cash, accruals"],
        ];
        row1.forEach(([t, s], i) => {
          const x = 80 + i * 375;
          body += box(x, 212, 315, 130, {
            title: t,
            sub: s,
            titleSize: 21,
            subSize: 16,
          });
          if (i < 3) body += arrow(x + 319, 277, x + 371, 277);
        });
        body += path(
          [
            [1362, 346],
            [1362, 380],
            [237, 380],
            [237, 418],
          ],
          {},
        );
        const row2 = [
          ["Exception review and approval", "Owners, evidence, sign-off"],
          ["Versioned validated data", "Frozen package, version ID"],
          ["Off-chain waterfall calculation", "Uses the approved version only"],
        ];
        row2.forEach(([t, s], i) => {
          const x = 80 + i * 375;
          body += box(x, 422, 315, 130, {
            title: t,
            sub: s,
            titleSize: 21,
            subSize: 16,
            accent: i === 1,
          });
          if (i < 2) body += arrow(x + 319, 487, x + 371, 487);
        });
        // Boundary between off-chain and on-chain
        body += path(
          [
            [1155, 400],
            [1155, 560],
          ],
          { color: C.dim, dash: "8 8", noHead: true },
        );
        body += text(1205, 412, "ON-CHAIN", {
          size: 15,
          weight: 700,
          fill: C.blue,
          ls: 2,
        });
        body += box(1205, 422, 315, 130, {
          title: "Approved on-chain distribution",
          sub: "Proposed, approved, funded, claimed",
          titleSize: 21,
          subSize: 16,
        });
        body += arrow(1149, 487, 1201, 487);
        body += text(1175, 588, "figures + package hash", {
          size: 15,
          fill: C.muted,
          anchor: "middle",
        });
        body += rect(80, 610, 1440, 130, {
          r: 14,
          fill: "#1f2033",
          stroke: C.amber,
          sw: 2,
        });
        body += text(
          115,
          657,
          "The contract checks invariants on approved figures.",
          { size: 24, weight: 700, fill: C.amber },
        );
        body += text(
          115,
          697,
          "It cannot verify the original loan records. A package hash shows the file is unchanged, not that it is true.",
          { size: 18, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Validate before you calculate",
          body,
        });
      },
    },
    // 4 ─ OG
    {
      file: "og-loan-tape-data-validation.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Loan tape data validation for tokenized private credit: verify servicing data before waterfall calculations",
      svg: () => {
        let body = text(80, 200, "Loan tape", { size: 54, weight: 700 });
        body += text(80, 266, "data validation", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          326,
          "Verify servicing data before waterfall calculations",
          { size: 22, fill: C.muted },
        );
        ["Reconciliation", "Five check types", "Data lineage"].forEach(
          (l, i) => {
            body += pill(80 + i * 300, 390, l, { size: 15, w: 280 });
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
