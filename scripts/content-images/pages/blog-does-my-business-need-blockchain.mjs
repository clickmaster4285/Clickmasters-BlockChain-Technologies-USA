import { C, frame, box, text, pill, rect, numCircle } from "../lib.mjs";

// Blog post: /blogs/does-my-business-need-blockchain
// Images are written to public/images/blogs/does-my-business-need-blockchain/.
const K = "Guide · Blockchain Feasibility";

const QUESTIONS = [
  ["Need a shared record?", "Use app logic or messaging"],
  ["Several independent writers?", "One writer: use a database"],
  ["No trusted operator acceptable to all?", "Let that operator run a database"],
  ["Writers lack full trust in each other?", "Shared database with access control"],
  ["Independent verification needed?", "Signed audit logs may be enough"],
  ["Data can live with hard-to-delete records?", "Keep that data off-chain or redesign"],
];

export default {
  slug: "blogs/does-my-business-need-blockchain",
  contentDir: "blog-does-my-business-need-blockchain-seo",
  images: [
    // 1 ─ Hero
    {
      file: "does-my-business-need-blockchain-hero.webp",
      placement: "Hero",
      alt: "Does your business need blockchain? Blockchain fits when several independent organizations must share and update the same record, no trusted operator is acceptable to all, and each needs to verify it; otherwise a conventional database is usually cheaper and simpler. A feasibility assessment ends in go, pilot or no-go",
      svg: () => {
        let body = "";
        body += text(80, 220, "Does your business", { size: 54, weight: 700 });
        body += text(80, 286, "need blockchain?", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 344, "A practical feasibility checklist", { size: 24, fill: C.muted });
        ["Decision framework", "vs database", "Cost of ownership", "Readiness checklist"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 300, 410 + Math.floor(i / 2) * 56, l, { size: 15, w: 280 });
        });
        body += text(80, 660, "\"No\" is a valid result.\nA good assessment names the cheaper alternative.", { size: 19, lh: 28, fill: C.muted });
        const cards = [
          ["Blockchain may fit", "Several independent writers, no trusted operator, independent verification", C.green],
          ["Use a database", "One owner, a trusted administrator, data that must be edited or deleted", C.blue],
          ["Assessment outcome", "Go, limited pilot, or no-go with a named alternative", C.amber],
        ];
        cards.forEach(([t, s, col], i) => {
          const y = 170 + i * 200;
          body += rect(900, y, 600, 170, { r: 16, fill: C.card, stroke: col, sw: 2 });
          body += text(930, y + 52, t, { size: 26, weight: 700, fill: col });
          body += text(930, y + 96, s, { size: 18, fill: C.muted, maxWidth: 540, lh: 26 });
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Decision framework
    {
      file: "blockchain-decision-framework-six-questions.webp",
      placement: 'H2 "A Quick Blockchain Decision Framework: Six Questions"',
      alt: "Blockchain decision framework in six questions, each with the alternative if the answer is no: 1 need a shared record, otherwise use application logic or messaging; 2 several independent writers, otherwise use a database; 3 no trusted operator acceptable to all, otherwise let that operator run a database; 4 writers lack full trust in each other, otherwise a shared database with access control; 5 independent verification needed, otherwise signed audit logs may be enough; 6 data can live with hard-to-delete records, otherwise keep that data off-chain or redesign. Six yes answers mean blockchain is worth a detailed assessment",
      svg: () => {
        let body = "";
        body += text(250, 186, "Question", { size: 15, weight: 700, fill: C.muted, ls: 2 });
        body += text(1010, 186, "If NO, use instead", { size: 15, weight: 700, fill: C.muted, ls: 2 });
        QUESTIONS.forEach(([q, alt], i) => {
          const y = 206 + i * 92;
          body += numCircle(150, y + 36, i + 1);
          body += rect(200, y, 700, 72, { r: 12, fill: C.card, stroke: C.amber, sw: 1.5 });
          body += text(228, y + 46, q, { size: 22, weight: 700 });
          body += `<path d="M 905 ${y + 36} l 80 0" stroke="${C.red}" stroke-width="2.5"/>`;
          body += text(918, y + 28, "NO", { size: 13, weight: 700, fill: C.red });
          body += rect(990, y + 6, 530, 60, { r: 12, fill: C.card2 });
          body += text(1012, y + 44, alt, { size: 19, fill: C.muted });
        });
        body += rect(200, 770, 1320, 64, { r: 12, fill: "#16301f", stroke: C.green, sw: 2 });
        body += text(228, 810, "Six YES answers: blockchain is worth a detailed feasibility assessment", { size: 21, weight: 700, fill: C.green });
        return frame({ kicker: K, title: "Six questions before you choose blockchain", body });
      },
    },
    // 3 ─ Blockchain vs database
    {
      file: "blockchain-vs-database-for-business.webp",
      placement: 'H2 "Blockchain vs a Traditional Database"',
      alt: "Blockchain vs traditional database for business: governance, one owner decides versus participants agree rules; data control, owner can edit and delete versus append-only records; performance, high throughput versus consensus adds delay and cost; privacy, access control in one place versus data replicated unless kept off-chain; cost, mature hosting versus nodes, fees, integration and governance; auditability, owner-controlled logs versus shared tamper-evident history",
      svg: () => {
        let body = "";
        const rows = [
          ["Governance", "One owner decides", "Participants agree rules and upgrades"],
          ["Data control", "Owner can edit and delete", "Append-only; changes are new transactions"],
          ["Performance", "High throughput, low latency", "Consensus adds delay and cost"],
          ["Privacy", "Access control in one place", "Replicated to nodes unless kept off-chain"],
          ["Cost", "Mature, predictable", "Nodes, fees, integration, governance"],
          ["Auditability", "Logs controlled by the owner", "Shared, tamper-evident history"],
        ];
        body += text(430, 196, "Traditional database", { size: 22, weight: 700, fill: C.blue });
        body += text(990, 196, "Blockchain", { size: 22, weight: 700, fill: C.amber });
        rows.forEach(([f, a, b], i) => {
          const y = 222 + i * 92;
          body += text(80, y + 46, f, { size: 21, weight: 700 });
          body += rect(410, y, 540, 74, { r: 12, fill: C.card, stroke: C.blue, sw: 1.5 });
          body += text(434, y + 45, a, { size: 19 });
          body += rect(970, y, 550, 74, { r: 12, fill: C.card, stroke: C.amber, sw: 1.5 });
          body += text(994, y + 45, b, { size: 19 });
        });
        body += text(80, 800, "Neither is \"more secure\" by default. The real question is who must trust whom.", { size: 19, fill: C.muted });
        return frame({ kicker: K, title: "Blockchain vs a traditional database", body });
      },
    },
    // 4 ─ Assessment roadmap
    {
      file: "blockchain-feasibility-assessment-steps.webp",
      placement: 'H2 "How to Run a Blockchain Feasibility Assessment"',
      alt: "Blockchain feasibility assessment in eleven steps across three stages: fit (define the business problem, identify participants, map data ownership and trust, test whether a shared record is necessary), feasibility (compare alternatives, check technical feasibility, assess security and privacy, review legal and regulatory constraints) and decision (estimate total cost of ownership, define measurable outcomes, recommend go, pilot or no-go)",
      svg: () => {
        let body = "";
        const stages = [
          ["Fit", ["Define the problem", "Identify participants", "Map data and trust", "Test shared-record need"], C.green],
          ["Feasibility", ["Compare alternatives", "Check technical fit", "Security and privacy", "Legal and regulatory"], C.blue],
          ["Decision", ["Total cost of ownership", "Measurable outcomes", "Go, pilot or no-go"], C.amber],
        ];
        let n = 1;
        stages.forEach(([t, steps, col], i) => {
          const x = 80 + i * 485;
          body += rect(x, 190, 460, 620, { r: 16, fill: C.card, stroke: col, sw: 2 });
          body += text(x + 30, 240, `STAGE ${i + 1}`, { size: 14, weight: 700, fill: col, ls: 2 });
          body += text(x + 30, 282, t, { size: 30, weight: 700 });
          steps.forEach((s, j) => {
            const y = 320 + j * 112;
            body += numCircle(x + 58, y + 40, n++);
            body += rect(x + 100, y + 6, 330, 68, { r: 12, fill: C.card2 });
            body += text(x + 122, y + 48, s, { size: 20, weight: 600 });
          });
          if (i < 2) body += `<path d="M ${x + 462} 500 l 20 0" stroke="${C.amber}" stroke-width="3"/>`;
        });
        return frame({ kicker: K, title: "A feasibility assessment in 11 steps", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-does-my-business-need-blockchain.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Does your business need blockchain? A practical feasibility checklist",
      svg: () => {
        let body = text(80, 210, "Does your business", { size: 58, weight: 700 });
        body += text(80, 280, "need blockchain?", { size: 58, weight: 700, fill: C.amber });
        body += text(80, 340, "A practical feasibility checklist", { size: 24, fill: C.muted });
        ["Decision framework", "vs database", "Readiness checklist"].forEach((l, i) => {
          body += pill(80 + i * 300, 400, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain · Guide", body });
      },
    },
  ],
};
