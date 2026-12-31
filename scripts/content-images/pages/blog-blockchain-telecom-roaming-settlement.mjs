import { C, frame, box, text, pill, arrow } from "../lib.mjs";

// Blog post: /blogs/blockchain-telecom-roaming-settlement
// Images are written to public/images/blogs/blockchain-telecom-roaming-settlement/.
// Diagrams only: no operator or GSMA logos, badges or coins. Figures match the example in the article.
const K = "Guide · Roaming settlement";

const heading = (y, size = 54) =>
  text(80, y, "Blockchain Roaming", { size, weight: 700 }) +
  text(80, y + 68, "Settlement", { size, weight: 700, fill: C.amber });

const card = (x, y, w, h, title, sub, accent) =>
  box(x, y, w, h, { title, sub, titleSize: 24, subSize: 17, accent });

export default {
  slug: "blogs/blockchain-telecom-roaming-settlement",
  contentDir: "blog-blockchain-telecom-roaming-settlement-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-roaming-settlement-architecture.webp",
      placement: "Hero",
      alt: "Blockchain roaming settlement architecture: operator systems feed an integration layer and a reconciliation engine, a shared ledger holds fingerprints and approvals, usage files stay in private storage, and finance systems make the payment",
      svg: () => {
        let body = heading(230);
        body += text(80, 362, "Matching usage, bills and payments", {
          size: 23,
          fill: C.muted,
        });
        ["Submit", "Compare", "Resolve", "Approve"].forEach((l, i) => {
          body += pill(80 + i * 180, 530, l, { size: 15, w: 160 });
        });
        [
          ["Operator systems", "Charging, billing, agreements"],
          ["Integration layer", "TAP, BCE, units, time zones"],
          ["Reconciliation engine", "Runs inside each operator"],
          ["Identity and permission", "Company and staff roles"],
          ["Shared ledger", "Fingerprints, status, approvals"],
          ["Private storage", "Statements and contracts"],
          ["Finance systems", "Move the money"],
        ].forEach(([t, s], i) => {
          body += card(900, 118 + i * 93, 600, 82, t, s, i === 4);
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Workflow
    {
      file: "roaming-reconciliation-workflow.webp",
      placement:
        'H2 "How Automated Telecom Billing Reconciliation Works, Step by Step"',
      alt: "Roaming reconciliation workflow between two operators: both confirm terms, submit statement fingerprints and compare results; a match goes to two approvals and a payment instruction, while a difference becomes an exception that both sides must resolve before a new round",
      svg: () => {
        let body = "";
        [
          ["1. Confirm terms", "Both operators agree"],
          ["2. Submit statements", "Fingerprints first"],
          ["3. Compare results", "Same rules, both sides"],
        ].forEach(([t, s], i) => {
          const x = 80 + i * 510;
          body += card(x, 190, 420, 130, t, s, i === 2);
          if (i < 2) body += arrow(x + 420, 255, x + 498, 255);
        });
        body += text(1335, 372, "Results agree", { size: 18, fill: C.muted });
        body += arrow(1310, 320, 1310, 418);
        body += card(
          1100,
          430,
          420,
          130,
          "4. Two approvals",
          "One per operator",
        );
        body += arrow(1100, 495, 1022, 495);
        body += card(
          590,
          430,
          420,
          130,
          "5. Instruction",
          "Sent once to finance",
        );
        body += arrow(590, 495, 512, 495);
        body += card(80, 430, 420, 130, "6. Receipt", "Confirmed by the payee");
        body += text(80, 655, "If the results differ at step 3:", {
          size: 21,
          fill: C.muted,
        });
        [
          ["Raise an exception", "Payment is blocked"],
          ["Agree on the fix", "Both accept the same wording"],
          ["Start a new round", "Back to step 2"],
        ].forEach(([t, s], i) => {
          const x = 80 + i * 510;
          body += card(x, 685, 420, 115, t, s);
          if (i < 2) body += arrow(x + 420, 742, x + 498, 742);
        });
        return frame({
          kicker: K,
          title: "No payment while a difference is open",
          body,
        });
      },
    },
    // 3 ─ Independent measurement
    {
      file: "roaming-usage-independent-measurement.webp",
      placement: 'H2 "Five Checks That People Often Mix Up"',
      alt: "Why a match is not proof of real usage: when the home operator measures usage itself, a bill inflated by 10% is flagged; when it only copies the visited operator's file, the same inflated bill matches",
      svg: () => {
        let body = "";
        body += text(80, 205, "Home operator has its own measurement", {
          size: 25,
          weight: 700,
        });
        body += text(80, 520, "Home operator copies the visited file", {
          size: 25,
          weight: 700,
        });
        [
          [
            235,
            "Home: 41,200,000 MB",
            "Measured at home",
            "Flagged",
            "Goes to review",
          ],
          [
            550,
            "Home: 45,320,000 MB",
            "Copied from the partner",
            "Match",
            "Inflated bill passes",
          ],
        ].forEach(([y, home, hs, res, rs], i) => {
          body += card(
            80,
            y,
            440,
            100,
            "Visited: 45,320,000 MB",
            "Inflated by 10%",
          );
          body += card(80, y + 120, 440, 100, home, hs);
          body += arrow(520, y + 50, 648, y + 100);
          body += arrow(520, y + 170, 648, y + 120);
          body += card(660, y + 50, 360, 120, "Compare", "Tolerance 0.5%");
          body += arrow(1020, y + 110, 1098, y + 110);
          body += card(1110, y + 50, 410, 120, res, rs, i === 1);
        });
        return frame({
          kicker: K,
          title: "A match is only as good as the second source",
          body,
        });
      },
    },
    // 4 ─ OG
    {
      file: "og-blockchain-telecom-roaming-settlement.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain roaming settlement: reconciling usage, bills and wholesale payments between mobile operators",
      svg: () => {
        let body = heading(200, 52);
        body += text(80, 334, "Usage, bills and payments between operators", {
          size: 23,
          fill: C.muted,
        });
        ["Matching", "Disputes", "Approvals"].forEach((l, i) => {
          body += pill(80 + i * 320, 400, l, { size: 15, w: 300 });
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
