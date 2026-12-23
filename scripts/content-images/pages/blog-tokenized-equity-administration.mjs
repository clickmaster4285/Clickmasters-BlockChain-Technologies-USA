import { C, frame, box, text, pill, arrow, path } from "../lib.mjs";

// Blog post: /blogs/tokenized-equity-administration
// Images are written to public/images/blogs/tokenized-equity-administration/.
// Diagrams only. Figures come from the article's tested reference register.
const K = "Guide · Equity Administration";

export default {
  slug: "blogs/tokenized-equity-administration",
  contentDir: "blog-tokenized-equity-administration-seo",
  images: [
    // 1 ─ Hero
    {
      file: "tokenized-equity-administration-hero.webp",
      placement: "Hero",
      alt: "Equity administration on a tokenized share register: grants, status changes, exercises, splits and repricings arrive as Open Cap Table Format events; the register applies the plan's rules and produces holdings, grants and the plan pool; a permissioned share token mints, burns and transfers only what the register approves, and a daily reconciliation compares the two",
      svg: () => {
        let body = "";
        body += text(80, 200, "Equity administration", {
          size: 50,
          weight: 700,
        });
        body += text(80, 262, "on a tokenized register", {
          size: 50,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          320,
          "Events in, holdings out, reconciled every day.",
          {
            size: 22,
            fill: C.muted,
          },
        );
        ["Grant", "Leave", "Termination", "Exercise", "Split"].forEach(
          (l, i) => {
            body += pill(80 + i * 150, 380, l, { size: 15, w: 136 });
          },
        );
        body += text(
          80,
          486,
          "The documents decide; the register applies them.",
          {
            size: 19,
            fill: C.muted,
          },
        );
        body += text(
          80,
          522,
          "Names and salaries stay in HR, not on the ledger.",
          {
            size: 19,
            fill: C.muted,
          },
        );
        body += box(940, 150, 560, 110, {
          kicker: "OCF EVENTS",
          title:
            "TX_EQUITY_COMPENSATION_ISSUANCE · CE_STAKEHOLDER_STATUS · TX_STOCK_CLASS_SPLIT",
          titleSize: 15,
        });
        body += arrow(1220, 264, 1220, 316);
        body += box(940, 320, 560, 130, {
          kicker: "REGISTER",
          title: "Plan rules applied once, the same way for everyone",
          sub: "Grants · vesting · pool · holdings · history",
          titleSize: 19,
          subSize: 15,
          accent: true,
        });
        body += arrow(1220, 454, 1220, 506, { label: "approved ops", lx: 70 });
        body += box(940, 510, 560, 110, {
          kicker: "PERMISSIONED SHARE TOKEN",
          title: "mint · burn · transfer · freeze",
          titleSize: 19,
        });
        body += box(940, 660, 560, 70, {
          title: "Daily reconciliation: register = token balances",
          titleSize: 17,
          dash: "6 6",
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Event model architecture
    {
      file: "equity-administration-event-model.webp",
      placement: 'H2 "An Event Model for Employee Equity"',
      alt: "Event model for tokenized equity administration: the HR system sends effective-dated status changes, the board and plan administrator send grants, repricings, pool changes and corporate actions, and employees request exercises; every input becomes an Open Cap Table Format transaction with an idempotency id and is validated against the OCF schemas; the register applies plan rules, generates cancellations and returns to pool with deterministic ids, and emits approved operations to the share token, data to payroll and finance, and an OCF export for cap table software",
      svg: () => {
        let body = "";
        const inputs = [
          ["HR system", "Hire · leave · return · termination (effective date)"],
          [
            "Board / plan admin",
            "Grants · repricing · pool · splits (approval ref)",
          ],
          ["Employee portal", "Exercise requests"],
        ];
        inputs.forEach(([t, s], i) => {
          body += box(60, 200 + i * 170, 330, 130, {
            title: t,
            sub: s,
            titleSize: 20,
            subSize: 14,
          });
          body += arrow(394, 265 + i * 170, 476, 435);
        });
        body += box(480, 330, 300, 210, {
          kicker: "INGEST",
          title: "OCF transaction",
          sub: "Schema-validated (v1.2.1) · id = idempotency key · sorted by effective date",
          titleSize: 20,
          subSize: 14,
        });
        body += arrow(784, 435, 846, 435);
        body += box(850, 300, 330, 270, {
          kicker: "REGISTER",
          title: "Apply plan rules",
          sub: "Pool check · vesting · windows · splits · default-deny transfers · generated cancellations with deterministic ids",
          titleSize: 21,
          subSize: 14,
          accent: true,
        });
        const outs = [
          ["Share token", "mint · burn · transfer"],
          ["Payroll / finance", "Exercise and grant facts"],
          ["Cap table software", "OCF export / import"],
        ];
        outs.forEach(([t, s], i) => {
          body += box(1250, 200 + i * 170, 290, 130, {
            title: t,
            sub: s,
            titleSize: 19,
            subSize: 14,
          });
          body += arrow(1184, 435, 1246, 265 + i * 170);
        });
        body += text(
          800,
          760,
          "Documents (plan, grant agreements, board consents) are referenced by hash on every event",
          {
            size: 17,
            fill: C.muted,
            anchor: "middle",
          },
        );
        return frame({
          kicker: K,
          title: "Every change is an event; balances are computed",
          body,
        });
      },
    },
    // 3 ─ Termination timeline
    {
      file: "employee-option-termination-exercise-window.webp",
      placement: 'H3 "Termination and the post-termination exercise window"',
      alt: "Timeline of the test case: a 48,000-option grant starts on 1 January 2024 with a one-year cliff; 12,000 options vest on 1 January 2025 and 1,000 more each month; the employee resigns on 15 July 2025 with 18,000 vested; the register cancels 30,000 unvested options and returns them to the plan pool; the three-month voluntary exercise window closes on 15 October 2025, after which an exercise is refused",
      svg: () => {
        let body = "";
        const x0 = 120,
          x1 = 1300,
          y = 470;
        const t = (m) => x0 + ((x1 - x0) * m) / 22; // months from Jan 2024
        body += `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="${C.stroke}" stroke-width="4"/>`;
        const marks = [
          [0, "1 Jan 2024", "Grant: 48,000"],
          [12, "1 Jan 2025", "Cliff: 12,000"],
          [18.5, "15 Jul 2025", "Resigns: 18,000 vested"],
          [21.5, "15 Oct 2025", "Window closes"],
        ];
        marks.forEach(([m, d, l], i) => {
          const x = t(m);
          body += `<circle cx="${x}" cy="${y}" r="11" fill="${i === 2 ? C.red : i === 3 ? C.amber : C.green}"/>`;
          body += text(x, y + 48, d, {
            size: 17,
            anchor: "middle",
            fill: C.muted,
          });
          body += text(x, i === 3 ? y + 84 : y - 30, l, {
            size: 19,
            anchor: "middle",
            weight: 700,
          });
        });
        // Vested staircase from the cliff to termination.
        for (let m = 12; m <= 18; m++) {
          const h = 60 + (m - 12) * 18;
          body += `<rect x="${t(m) - 14}" y="${y - 60 - h}" width="28" height="${h}" rx="4" fill="${C.green}" opacity="0.7"/>`;
        }
        body += box(t(18.5) - 560, 610, 460, 120, {
          kicker: "GENERATED BY THE REGISTER",
          title: "Cancel 30,000 unvested · return 30,000 to the pool",
          titleSize: 18,
          accent: true,
        });
        body += arrow(t(18.5) - 40, y + 66, t(18.5) - 220, 606);
        body += `<rect x="${t(18.5)}" y="${y - 12}" width="${t(21.5) - t(18.5)}" height="24" rx="6" fill="${C.amber}" opacity="0.35"/>`;
        body += text(t(20), y + 130, "3-month voluntary window", {
          size: 16,
          anchor: "middle",
          fill: C.amber,
        });
        body += box(t(21.5) - 60, 610, 300, 120, {
          title: "16 Oct: exercise refused",
          sub: "post-termination window ended",
          titleSize: 18,
          subSize: 14,
        });
        return frame({
          kicker: K,
          title: "One status change, three consequences",
          subtitle:
            "Test case from the reference register · windows come from the grant's OCF termination_exercise_windows",
          body,
        });
      },
    },
    // 4 ─ Three-way reconciliation
    {
      file: "equity-register-three-way-reconciliation.webp",
      placement: 'H2 "Reconciliation: Keeping the Records in Agreement"',
      alt: "Three-way reconciliation for a tokenized equity register: the HR system's employment status is checked against grants in the register, and the register's holdings per holder and stock class are checked against balances replayed from the share token; breaks are typed as missing on chain, quantity mismatch or unexpected on chain; on a break, transfers in that class are frozen, the cause is found in the event history, and a new approved event corrects it",
      svg: () => {
        let body = "";
        body += box(80, 220, 360, 160, {
          kicker: "HR SYSTEM",
          title: "Who is employed, on leave or terminated",
          titleSize: 19,
        });
        body += box(620, 220, 360, 160, {
          kicker: "REGISTER · AUTHORITATIVE",
          title: "Grants, holdings, pool, history",
          titleSize: 19,
          accent: true,
        });
        body += box(1160, 220, 360, 160, {
          kicker: "SHARE TOKEN",
          title: "Balances replayed from mint, burn, transfer",
          titleSize: 19,
        });
        body += arrow(444, 300, 616, 300, {
          both: true,
          label: "status check",
          ly: -14,
        });
        body += arrow(984, 300, 1156, 300, {
          both: true,
          label: "holdings check",
          ly: -14,
        });
        const breaks = [
          ["MISSING_ON_CHAIN", "An exercise mint never landed"],
          ["QUANTITY_MISMATCH", "Founder balance one share short"],
          ["UNEXPECTED_ON_CHAIN", "Balance for an unknown holder"],
        ];
        breaks.forEach(([t, s], i) => {
          body += box(620 + (i - 1) * 470, 460, 420, 110, {
            title: t,
            sub: s,
            titleSize: 18,
            subSize: 14,
          });
        });
        body += text(800, 445, "Break types found by the test", {
          size: 15,
          anchor: "middle",
          fill: C.muted,
        });
        const steps = [
          "Freeze the class",
          "Find the cause in events",
          "Correct with a new event",
          "Record the approval",
        ];
        steps.forEach((s, i) => {
          body += pill(150 + i * 340, 650, s, { size: 15, w: 300 });
          if (i < 3) body += arrow(454 + i * 340, 667, 486 + i * 340, 667);
        });
        body += path(
          [
            [800, 574],
            [800, 630],
          ],
          { color: C.muted, dash: "6 6" },
        );
        return frame({
          kicker: K,
          title: "Three records, one authoritative",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-tokenized-equity-administration.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Equity administration on a tokenized share register: employee lifecycle, corporate actions and reconciliation",
      svg: () => {
        let body = text(80, 200, "Equity administration", {
          size: 52,
          weight: 700,
        });
        body += text(80, 264, "on a tokenized register", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          324,
          "Lifecycle events, corporate actions and reconciliation",
          {
            size: 22,
            fill: C.muted,
          },
        );
        ["OCF events", "Leavers and splits", "Daily reconciliation"].forEach(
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
