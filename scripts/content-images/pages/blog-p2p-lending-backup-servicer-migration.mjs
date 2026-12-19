import { C, frame, box, text, pill, arrow, path, rect } from "../lib.mjs";

// Blog post: /blogs/p2p-lending-backup-servicer-migration
// Images are written to public/images/blogs/p2p-lending-backup-servicer-migration/.
// Diagrams only: no servicer, bank or software logos. All values fictional.
const K = "Guide · P2P Lending Platform Migration";

export default {
  slug: "blogs/p2p-lending-backup-servicer-migration",
  contentDir: "blog-p2p-lending-backup-servicer-migration-seo",
  images: [
    // 1 ─ Hero
    {
      file: "p2p-lending-backup-servicer-migration-hero.webp",
      placement: "Hero",
      alt: "P2P lending platform migration: the old servicer freezes at the cutoff and hands over a hashed loan snapshot, the snapshot is reconciled against the new servicer and the bank, payments still in flight are forwarded, and only then does the new servicer activate the loans",
      svg: () => {
        let body = "";
        body += text(80, 200, "P2P lending", { size: 52, weight: 700 });
        body += text(80, 264, "servicer migration", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          322,
          "Handoff, reconciliation and payment continuity",
          {
            size: 23,
            fill: C.muted,
          },
        );
        [
          "Cutoff snapshot",
          "Loan-level reconciliation",
          "Payments in flight",
          "Signed activation",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 330, 380 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 310,
          });
        });
        body += text(80, 560, "A copied record is not a reconciled record.", {
          size: 19,
          fill: C.muted,
        });
        body += box(820, 160, 300, 110, {
          title: "Old servicer",
          sub: "Frozen at cutoff · read-only",
          titleSize: 23,
          subSize: 16,
        });
        body += box(1220, 160, 300, 110, {
          title: "New servicer",
          sub: "Loaded · not yet active",
          titleSize: 23,
          subSize: 16,
        });
        body += arrow(1124, 215, 1216, 215, { label: "snapshot", ly: -12 });
        body += box(920, 360, 500, 110, {
          title: "Reconcile: loans, notes, cash",
          sub: "Source vs target vs bank · every exception explained",
          titleSize: 21,
          subSize: 15,
        });
        body += arrow(970, 274, 1040, 356);
        body += arrow(1370, 274, 1300, 356);
        body += box(820, 560, 300, 100, {
          title: "Payments in flight",
          sub: "Forwarded with bank reference",
          titleSize: 20,
          subSize: 15,
        });
        body += box(1220, 560, 300, 100, {
          title: "Activate",
          sub: "Signed by both servicers, bank, trustee",
          titleSize: 21,
          subSize: 15,
          accent: true,
        });
        body += arrow(1170, 474, 1370, 556);
        body += arrow(1124, 610, 1216, 610);
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Architecture
    {
      file: "p2p-servicer-migration-architecture.webp",
      placement: 'H2 "Designing a Reliable Loan Portfolio Migration"',
      alt: "Loan portfolio migration architecture: the source servicer's loans, payment history, notes and documents are extracted as of a fixed cutoff, mapped to a versioned data dictionary in staging and validated, loaded into the target servicer, then reconciled against the source and the bank statements; differences go to an exception queue, and only hashes, reports and signed approvals are recorded on a permissioned ledger while borrower data stays off-chain",
      svg: () => {
        let body = "";
        const col = (x, label, color) =>
          text(x, 196, label, { size: 14, weight: 700, fill: color, ls: 2 });
        body += col(80, "SOURCE SERVICER", C.blue);
        body += col(560, "STAGING", C.amber);
        body += col(1040, "TARGET SERVICER", C.green);
        const src = [
          ["Loans and terms", "Amendments, schedules"],
          ["Payment events", "Payments, returns, reversals"],
          ["Investor notes", "Shares, tracked balances"],
          ["Documents", "Indexed by loan ID and hash"],
        ];
        src.forEach(([t, s], i) => {
          body += box(80, 220 + i * 96, 380, 80, {
            title: t,
            sub: s,
            titleSize: 18,
            subSize: 14,
            align: "left",
          });
        });
        const stg = [
          ["1 · Extract at cutoff", "Raw file kept, hash recorded"],
          ["2 · Map", "Versioned data dictionary"],
          ["3 · Validate", "Required fields, dates, sums"],
        ];
        stg.forEach(([t, s], i) => {
          body += box(560, 220 + i * 128, 380, 100, {
            title: t,
            sub: s,
            titleSize: 19,
            subSize: 14,
          });
          if (i < 2) body += arrow(750, 324 + i * 128, 750, 344 + i * 128);
        });
        body += arrow(464, 360, 556, 270);
        body += box(1040, 220, 380, 100, {
          title: "4 · Load and recompute",
          sub: "Next due, interest, delinquency",
          titleSize: 19,
          subSize: 14,
        });
        body += arrow(944, 526, 1036, 290);
        body += box(1040, 380, 380, 120, {
          title: "5 · Reconcile",
          sub: "Target vs source vs bank statements, loan by loan and per note",
          titleSize: 19,
          subSize: 14,
          accent: true,
        });
        body += arrow(1230, 324, 1230, 376);
        body += box(1040, 560, 380, 90, {
          title: "Exception queue",
          sub: "Cause, owner, approved correction",
          titleSize: 18,
          subSize: 14,
          stroke: C.red,
        });
        body += arrow(1230, 504, 1230, 556, { color: C.red });
        body += path(
          [
            [1424, 605],
            [1480, 605],
            [1480, 270],
            [1424, 270],
          ],
          { color: C.red, dash: "6 5" },
        );
        body += text(1488, 440, "re-run", { size: 14, fill: C.red });
        body += rect(80, 690, 1440, 110, {
          r: 16,
          fill: C.bg1,
          stroke: C.stroke,
          sw: 1.5,
          dash: "8 6",
        });
        body += text(110, 728, "PERMISSIONED LEDGER (EVIDENCE ONLY)", {
          size: 14,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        body += text(
          110,
          764,
          "Snapshot hash and Merkle root · reconciliation report hash · signed approvals · correction events",
          { size: 17, fill: C.text },
        );
        body += text(
          110,
          790,
          "Never on-chain: borrower names, contact details, bank accounts, credit data",
          { size: 15, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Source to target, with reconciliation in between",
          body,
        });
      },
    },
    // 3 ─ Cutover workflow
    {
      file: "p2p-servicer-cutover-workflow.webp",
      placement: 'H2 "Cutover, Rollback and Acceptance Testing"',
      alt: "Servicing cutover workflow: plan and sign the transition agreement, rehearse the migration at least twice, freeze changes, freeze servicing at the cutoff, take and hash the final snapshot, load the delta, reconcile before activation, sign and activate, then forward payments and returns and monitor until final acceptance; rollback is possible until the new servicer sends its first debit or statement",
      svg: () => {
        let body = "";
        const steps = [
          ["T−8 wk", "Plan", "Agreement, notices"],
          ["T−6 to −2 wk", "Rehearse ×2", "Reconcile to zero"],
          ["T−3 d", "Freeze changes", "No new plans"],
          ["T−0", "Freeze servicing", "Hash final snapshot"],
          ["T+0 to +1", "Delta and load", "In-flight listed"],
          ["T+1", "Reconcile", "Exceptions block"],
          ["T+1", "Sign and activate", "Servicers, bank, trustee"],
          ["T+1 onward", "Forward and monitor", "Returns up to 60 d"],
        ];
        steps.forEach(([when, t, s], i) => {
          const row = Math.floor(i / 4);
          const x = 80 + (i % 4) * 365;
          const y = 230 + row * 230;
          body += text(x, y - 14, when, {
            size: 14,
            weight: 700,
            fill: C.amber,
            ls: 1,
          });
          body += box(x, y, 320, 120, {
            title: `${i + 1} · ${t}`,
            sub: s,
            titleSize: 19,
            subSize: 15,
            accent: i === 6,
          });
          if (i % 4 < 3) body += arrow(x + 324, y + 60, x + 361, y + 60);
        });
        body += path(
          [
            [1300, 354],
            [1300, 400],
            [240, 400],
            [240, 446],
          ],
          {},
        );
        body += rect(80, 650, 1440, 130, {
          r: 16,
          fill: C.bg1,
          stroke: C.red,
          sw: 1.5,
          dash: "8 6",
        });
        body += text(110, 690, "ROLLBACK WINDOW", {
          size: 14,
          weight: 700,
          fill: C.red,
          ls: 2,
        });
        body += text(
          110,
          726,
          "Open from step 4 until the new servicer sends its first debit or statement",
          { size: 17, fill: C.text },
        );
        body += text(
          110,
          756,
          "Triggers: unexplained cash, unreconciled principal or next due, notes not summing to the loan",
          { size: 15, fill: C.muted },
        );
        return frame({ kicker: K, title: "The cutover at a glance", body });
      },
    },
    // 4 ─ OG
    {
      file: "og-p2p-lending-backup-servicer-migration.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "P2P lending platform migration: backup servicer handoffs, loan reconciliation and payment continuity",
      svg: () => {
        let body = text(80, 200, "P2P lending", { size: 54, weight: 700 });
        body += text(80, 266, "servicer migration", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 326, "Backup servicer handoffs and reconciliation", {
          size: 22,
          fill: C.muted,
        });
        ["Cutoff snapshot", "Reconciliation", "Payments in flight"].forEach(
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
