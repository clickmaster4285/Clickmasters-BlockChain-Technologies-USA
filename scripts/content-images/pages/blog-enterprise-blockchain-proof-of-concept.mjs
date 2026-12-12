import { C, frame, box, arrow, text, pill, rect, numCircle } from "../lib.mjs";

// Blog post: /blogs/enterprise-blockchain-proof-of-concept
// Images are written to public/images/blogs/enterprise-blockchain-proof-of-concept/.
const K = "Guide · Enterprise Blockchain PoC";

export default {
  slug: "blogs/enterprise-blockchain-proof-of-concept",
  contentDir: "blog-enterprise-blockchain-proof-of-concept-seo",
  images: [
    // 1 ─ Hero
    {
      file: "enterprise-blockchain-proof-of-concept-hero.webp",
      placement: "Hero",
      alt: "Enterprise blockchain proof of concept: settle feasibility, choose participants and platform, test privacy and ERP integration, measure agreed success criteria, then decide to proceed, redesign or stop",
      svg: () => {
        let body = "";
        body += text(80, 210, "Enterprise blockchain", {
          size: 50,
          weight: 700,
        });
        body += text(80, 272, "proof of concept", {
          size: 50,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 330, "Scope, success criteria and the go/no-go call", {
          size: 22,
          fill: C.muted,
        });
        ["Participants", "Privacy", "Integration", "Governance"].forEach(
          (l, i) => {
            body += pill(80 + (i % 2) * 300, 400 + Math.floor(i / 2) * 56, l, {
              size: 15,
              w: 280,
            });
          },
        );
        body += text(
          80,
          640,
          "Prove the riskiest assumption,\nnot the technology.",
          { size: 18, lh: 27, fill: C.muted },
        );
        const steps = [
          ["Settle feasibility", "Database, integration or blockchain?"],
          ["Pick real participants", "Sponsor plus the hardest partners"],
          ["Test privacy and integration", "Representative data, not mock-ups"],
          ["Measure agreed criteria", "Set before the build starts"],
          ["Decide", "Proceed, redesign or stop"],
        ];
        steps.forEach(([t, s], i) => {
          const y = 150 + i * 116;
          body += numCircle(890, y + 44, i + 1);
          body += rect(940, y, 560, 92, {
            r: 14,
            fill: C.card,
            stroke: i === 4 ? C.amber : undefined,
            sw: 2,
          });
          body += text(968, y + 40, t, { size: 21, weight: 700 });
          body += text(968, y + 72, s, { size: 16, fill: C.muted });
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ PoC vs pilot vs production
    {
      file: "enterprise-blockchain-poc-vs-pilot-vs-production.webp",
      placement: 'H2 "What an Enterprise Blockchain PoC Should Prove"',
      alt: "How a blockchain proof of concept differs from a pilot and production: purpose, data, participants, infrastructure and the decision each one ends with",
      svg: () => {
        let body = "";
        const cols = [
          [
            "PROOF OF CONCEPT",
            [
              "Tests the riskiest assumptions",
              "Representative data",
              "Sponsor + 1–2 partners",
              "Disposable infrastructure",
              "Ends: proceed, redesign or stop",
            ],
          ],
          [
            "PILOT",
            [
              "Runs the real process, limited scale",
              "Real data, limited volume",
              "Subset of real members",
              "Production-like, monitored",
              "Ends: scale-up decision",
            ],
          ],
          [
            "PRODUCTION",
            [
              "Runs the process for the business",
              "Real data, full volume",
              "All members",
              "Highly available, supported",
              "Ends: ongoing operation",
            ],
          ],
        ];
        cols.forEach(([k, items], i) => {
          const x = 80 + i * 490;
          body += rect(x, 170, 460, 600, {
            r: 18,
            fill: C.card,
            stroke: i === 0 ? C.amber : undefined,
            sw: 2,
          });
          body += text(x + 30, 220, k, {
            size: 16,
            weight: 700,
            fill: i === 0 ? C.amber : C.blue,
            ls: 2,
          });
          items.forEach((it, j) => {
            body += text(x + 30, 290 + j * 96, it, { size: 19 });
          });
          if (i < 2) body += arrow(x + 462, 470, x + 488, 470);
        });
        return frame({
          kicker: K,
          title: "A PoC is a test, not a small production system",
          body,
        });
      },
    },
    // 3 ─ Go / no-go
    {
      file: "enterprise-blockchain-poc-go-no-go.webp",
      placement: 'H2 "The Go/No-Go Decision"',
      alt: "Go/no-go decision after an enterprise blockchain PoC: proceed to a pilot when criteria are met and partners commit, redesign when a key assumption failed, stop when there is no multi-party trust problem or the business case fails",
      svg: () => {
        let body = "";
        body += box(80, 170, 1440, 140, {
          kicker: "GO/NO-GO REVIEW",
          title:
            "Score every agreed success criterion: met, partly met or not met",
          titleSize: 22,
          accent: true,
        });
        const outs = [
          [
            "PROCEED",
            "Criteria met, partners committed, governance confirmed",
            "Plan a pilot",
          ],
          [
            "REDESIGN",
            "The idea holds but a key assumption failed",
            "Change the design, re-test what failed",
          ],
          [
            "STOP",
            "No multi-party trust problem, or the business case fails",
            "Consider a database or integration",
          ],
        ];
        outs.forEach(([k, when, next], i) => {
          const x = 80 + i * 490;
          body += arrow(x + 230, 312, x + 230, 380);
          body += box(x, 390, 460, 250, {
            kicker: k,
            title: when,
            sub: next,
            titleSize: 20,
          });
        });
        body += text(
          80,
          720,
          "A stop based on evidence is a successful PoC: it saves the cost of a network nobody would use.",
          { size: 17, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Three valid outcomes",
          body,
        });
      },
    },
    // 4 ─ OG
    {
      file: "og-enterprise-blockchain-proof-of-concept.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Enterprise blockchain proof of concept: scope, architecture, success criteria and go/no-go checklist",
      svg: () => {
        let body = text(80, 200, "Enterprise blockchain", {
          size: 54,
          weight: 700,
        });
        body += text(80, 266, "proof of concept", {
          size: 50,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 322, "Scope, success criteria, go/no-go", {
          size: 22,
          fill: C.muted,
        });
        ["Scope", "Privacy", "Integration", "Decision"].forEach((l, i) => {
          body += pill(80 + i * 250, 390, l, { size: 15, w: 230 });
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
