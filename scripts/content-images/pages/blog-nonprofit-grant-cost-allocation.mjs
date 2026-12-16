import { C, frame, box, text, pill, arrow, path, rect } from "../lib.mjs";

// Blog post: /blogs/nonprofit-grant-cost-allocation
// Images are written to public/images/blogs/nonprofit-grant-cost-allocation/.
// Diagrams only: no funder, agency or software logos.
const K = "Guide · Nonprofit Grant Cost Allocation";

export default {
  slug: "blogs/nonprofit-grant-cost-allocation",
  contentDir: "blog-nonprofit-grant-cost-allocation-seo",
  images: [
    // 1 ─ Hero
    {
      file: "nonprofit-grant-cost-allocation-hero.webp",
      placement: "Hero",
      alt: "Nonprofit grant cost allocation: a shared cost such as rent, software or staff time is split across several grants by a documented basis, checked for duplicates and budget, approved and reconciled to the books",
      svg: () => {
        let body = "";
        body += text(80, 200, "Allocating shared", { size: 52, weight: 700 });
        body += text(80, 264, "costs across grants", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 322, "Expense reconciliation and audit trails", {
          size: 23,
          fill: C.muted,
        });
        [
          "Documented basis",
          "Duplicate checks",
          "Budget to actual",
          "Separate approval",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 300, 380 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 280,
          });
        });
        body += text(80, 560, "Allocate by benefit, not by remaining budget.", {
          size: 19,
          fill: C.muted,
        });
        // Shared cost split into three grants
        body += box(1000, 170, 440, 120, {
          title: "Shared software · $1,200",
          sub: "Basis: active users 10 / 6 / 4",
          titleSize: 24,
          subSize: 17,
        });
        const g = [
          ["Grant A", "50% · $600"],
          ["Grant B", "30% · $360"],
          ["Grant C", "20% · $240"],
        ];
        g.forEach(([t, s], i) => {
          const x = 1000 + i * 150;
          body += box(x, 400, 140, 110, {
            title: t,
            sub: s,
            titleSize: 19,
            subSize: 14,
          });
          body += arrow(1220, 294, x + 70, 396);
        });
        body += box(1000, 600, 440, 110, {
          title: "Totals reconcile to $1,200",
          sub: "Approved, posted, evidence kept",
          titleSize: 22,
          subSize: 16,
          accent: true,
        });
        body += arrow(1220, 514, 1220, 596);
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Allocation workflow with optional audit-trail layer
    {
      file: "grant-shared-cost-allocation-workflow.webp",
      placement: 'H2 "An Exception and Approval Workflow"',
      alt: "Grant shared-cost allocation workflow in the accounting process: expense source, cost classification, allocation basis, grant-level expense split, duplicate and budget checks, approval, accounting reconciliation and audit evidence, with exceptions returned for review; below it, a separate optional blockchain audit-trail layer records only hashes of approved allocation batches, signed approvals and corrections, and does not decide allowability",
      svg: () => {
        let body = "";
        const B = (x, y, t, s, o = {}) =>
          box(x, y, 300, 110, {
            title: t,
            sub: s,
            titleSize: 20,
            subSize: 15,
            ...o,
          });
        body += text(
          80,
          196,
          "ACCOUNTING AND GRANT SYSTEMS (BOOKS OF RECORD)",
          {
            size: 14,
            weight: 700,
            fill: C.blue,
            ls: 2,
          },
        );
        const row1 = [
          ["1 · Expense source", "GL, payroll, invoices"],
          ["2 · Classification", "Direct, shared or indirect"],
          ["3 · Allocation basis", "Effort, space, users, usage"],
          ["4 · Grant-level split", "Shares per award, total 100%"],
        ];
        row1.forEach(([t, s], i) => {
          const x = 80 + i * 380;
          body += B(x, 215, t, s);
          if (i < 3) body += arrow(x + 304, 270, x + 376, 270);
        });
        body += path(
          [
            [1370, 329],
            [1370, 362],
            [230, 362],
            [230, 392],
          ],
          {},
        );
        const row2 = [
          ["5 · Duplicate and budget checks", "Flag for review"],
          ["6 · Approval", "Not the preparer"],
          ["7 · Reconciliation", "To source, payroll, budget"],
          ["8 · Audit evidence", "Record, documents, sign-offs"],
        ];
        row2.forEach(([t, s], i) => {
          const x = 80 + i * 380;
          body += B(x, 396, t, s, i === 3 ? { accent: true } : {});
          if (i < 3) body += arrow(x + 304, 451, x + 376, 451);
        });
        // Exceptions loop
        body += path(
          [
            [230, 510],
            [230, 548],
            [992, 548],
          ],
          { color: C.red, dash: "6 5", noHead: true },
        );
        body += path(
          [
            [610, 510],
            [610, 548],
          ],
          { color: C.red, dash: "6 5", noHead: true },
        );
        body += text(
          250,
          576,
          "Exceptions: duplicates, totals not 100%, missing evidence, over budget → review, correct, re-run",
          { size: 15, fill: C.red },
        );
        // Optional blockchain layer
        body += rect(80, 630, 1440, 150, {
          r: 16,
          fill: C.bg1,
          stroke: C.stroke,
          sw: 1.5,
          dash: "8 6",
        });
        body += text(110, 668, "OPTIONAL AUDIT-TRAIL LAYER", {
          size: 14,
          weight: 700,
          fill: C.green,
          ls: 2,
        });
        body += text(
          110,
          706,
          "Hashes of approved allocation batches and evidence · signed approvals · linked corrections and reversals",
          { size: 17, fill: C.text },
        );
        body += text(
          110,
          740,
          "Records what was approved. Does not decide allowability, benefit or whether a record is true.",
          { size: 16, fill: C.muted },
        );
        body += arrow(1370, 510, 1370, 626, { color: C.green });
        body += text(
          80,
          830,
          "Payroll, invoices and employee data stay in your systems; only hashes and minimal metadata are shared.",
          { size: 18, fill: C.text, maxWidth: 1340 },
        );
        return frame({
          kicker: K,
          title: "Allocate, check, approve, reconcile",
          body,
        });
      },
    },
    // 3 ─ OG
    {
      file: "og-nonprofit-grant-cost-allocation.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "How nonprofits allocate shared costs across multiple grants",
      svg: () => {
        let body = text(80, 200, "Nonprofit grant", { size: 54, weight: 700 });
        body += text(80, 266, "cost allocation", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 326, "Shared costs, reconciliation and audit trails", {
          size: 22,
          fill: C.muted,
        });
        ["Shared costs", "Duplicate checks", "Budget to actual"].forEach(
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
