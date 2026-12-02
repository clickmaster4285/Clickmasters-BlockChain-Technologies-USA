import {
  C,
  frame,
  box,
  arrow,
  text,
  timeline,
  pill,
  rect,
  path,
  numCircle,
} from "../lib.mjs";

const K = "Blockchain Consulting";

/** Bulleted list; returns the svg string. */
function bullets(x, y, items, o = {}) {
  const size = o.size ?? 16;
  const gap = o.gap ?? 10;
  const lh = size * 1.3;
  let s = "";
  let cy = y;
  items.forEach((it) => {
    s += `<circle cx="${x + 5}" cy="${cy - size * 0.33}" r="3.5" fill="${o.dot ?? C.amber}"/>`;
    const t = text(x + 18, cy, it, {
      size,
      maxWidth: o.maxWidth,
      fill: o.fill ?? C.text,
      lh,
    });
    s += t;
    const n = (t.match(/<tspan/g) || []).length;
    cy += n * lh + gap;
  });
  return s;
}

/** Three-outcome recommendation panel used by hero and OG. */
function outcomes(x, y, w, o = {}) {
  const sc = o.compact;
  const items = [
    ["Blockchain", C.amber, C.amberDim],
    ["Conventional database", C.green, "rgba(52,211,153,0.1)"],
    ["Hybrid", C.blue, "rgba(96,165,250,0.12)"],
  ];
  let s = "";
  const ph = sc ? 40 : 48;
  const g = sc ? 12 : 14;
  items.forEach(([l, col, fill], i) => {
    const py = y + i * (ph + g);
    s += `<rect x="${x}" y="${py}" width="${w}" height="${ph}" rx="${ph / 2}" fill="${fill}" stroke="${col}" stroke-opacity="0.6"/>`;
    s += text(x + w / 2, py + ph / 2 + (sc ? 6 : 7), l, {
      size: sc ? 17 : 19,
      weight: 700,
      fill: col,
      anchor: "middle",
    });
  });
  return s;
}

export default {
  slug: "blockchain-consulting",
  contentDir: "blockchain-consulting-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-consulting-services-hero.webp",
      placement: "Hero",
      alt: "Blockchain consulting: feasibility, platform and vendor questions leading to a written recommendation",
      svg: () => {
        let body = "";
        body += text(80, 250, "Decide before", { size: 46, weight: 700 });
        body += text(80, 306, "you commit budget", {
          size: 46,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          356,
          "Does a shared ledger solve a problem your\norganisation actually has? If it does, which\napproach, platform and partner fit?",
          { size: 20, fill: C.muted, lh: 28 },
        );
        [
          ["Assess feasibility", "Blockchain, database or hybrid"],
          ["Compare networks and platforms", "Against your requirements"],
          ["Plan the architecture", "On-chain vs off-chain, keys, integrations"],
          ["Review vendor proposals", "Scope, assumptions and delivery risk"],
        ].forEach(([t, d], i) => {
          const y = 470 + i * 84;
          body += numCircle(104, y + 24, i + 1, { r: 20 });
          body += text(142, y + 20, t, { size: 21, weight: 600 });
          body += text(142, y + 46, d, { size: 16, fill: C.muted });
        });
        // Right: three decision inputs converge on a written recommendation
        const qx = 800,
          qw = 370;
        const qs = [
          ["FEASIBILITY", "Do we need a blockchain at all?"],
          ["PLATFORM", "Public, permissioned or consortium?"],
          ["VENDOR", "Are these vendor proposals sound?"],
        ];
        qs.forEach(([k, q], i) => {
          const y = 220 + i * 170;
          body += box(qx, y, qw, 130, {
            kicker: k,
            title: q,
            titleSize: 19,
            pad: 20,
          });
          body += path(
            [
              [qx + qw + 4, y + 65],
              [1200, y + 65],
              [1200, 475],
              [1226, 475],
            ],
            { noHead: i !== 1, sw: 2.2 },
          );
        });
        body += rect(1230, 250, 290, 450, {
          fill: "#1f2033",
          stroke: C.amber,
          sw: 2,
          r: 16,
          filter: "glow",
        });
        body += text(1375, 296, "WRITTEN", {
          size: 13,
          weight: 700,
          fill: C.amber,
          anchor: "middle",
          ls: 2,
        });
        body += text(1375, 330, "Recommendation", {
          size: 23,
          weight: 700,
          anchor: "middle",
        });
        body += outcomes(1256, 366, 238);
        body += text(
          1375,
          574,
          "With the reasoning\nand assumptions your\nteam, board or another\nvendor can act on",
          { size: 16, fill: C.muted, anchor: "middle", lh: 23 },
        );
        return frame({
          kicker: K,
          title: "Feasibility, platform and vendor decisions",
          body,
        });
      },
    },
    // 2 ─ Decision map
    {
      file: "blockchain-consulting-decision-map.webp",
      placement: '"Which decision are you facing?"',
      alt: "Decision map pairing five blockchain questions with the consulting deliverable that answers each one",
      svg: () => {
        const rows = [
          [
            "Do we need a blockchain at all?",
            "Shared records with no single controlling party, or a well-governed database?",
            "Feasibility brief",
          ],
          [
            "Public, permissioned or consortium network?",
            "Who reads, writes and validates; privacy, governance, cost, operations",
            "Platform comparison",
          ],
          [
            "Which platform and architecture?",
            "Privacy, finality, throughput, integration, skills; on-chain vs off-chain",
            "Platform comparison + architecture outline",
          ],
          [
            "Build, buy or join?",
            "Existing product or network, build in-house, commission a vendor, or join",
            "Prioritised roadmap",
          ],
          [
            "Are these vendor proposals sound?",
            "Complete, realistic, comparable; assumptions and risks stated",
            "Proposal review",
          ],
        ];
        let body = "";
        body += text(80, 228, "THE QUESTION", {
          size: 13,
          weight: 700,
          fill: C.muted,
          ls: 2,
        });
        body += text(1080, 228, "WHAT YOU RECEIVE", {
          size: 13,
          weight: 700,
          fill: C.muted,
          ls: 2,
        });
        const h = 102,
          gap = 18,
          y0 = 246;
        rows.forEach(([q, d, out], i) => {
          const y = y0 + i * (h + gap);
          body += rect(80, y, 900, h, { r: 14 });
          body += numCircle(128, y + h / 2, i + 1, { r: 20 });
          body += text(176, y + 42, q, { size: 22, weight: 600 });
          body += text(176, y + 74, d, { size: 16, fill: C.muted });
          body += arrow(986, y + h / 2, 1074, y + h / 2);
          body += box(1080, y, 440, h, {
            title: out,
            titleSize: 20,
            accent: i === 0,
            pad: 22,
          });
        });
        return frame({
          kicker: K,
          title: "Which decision are you facing?",
          subtitle: "Each question maps to a written deliverable",
          body,
        });
      },
    },
    // 3 ─ Feasibility assessment
    {
      file: "blockchain-feasibility-assessment-checks.webp",
      placement: '"Feasibility assessment" (under "What blockchain consulting covers")',
      alt: "Feasibility checks on participants, intermediaries, data integrity, alternatives and adoption leading to a recommendation",
      svg: () => {
        const checks = [
          [
            "Participants",
            "How many organisations write to the shared record, and do they trust one another or a common operator?",
          ],
          [
            "Intermediaries",
            "Is removing a central party a real requirement, or would access controls and audit logs solve it?",
          ],
          [
            "Data and integrity",
            "Must records be tamper-evident and independently verifiable by outside parties?",
          ],
          [
            "Alternatives",
            "Could a shared database, API integration, digital signatures or an anchored audit log do it more simply?",
          ],
          [
            "Adoption",
            "Will partners actually run nodes, connect systems or use a portal?",
          ],
        ];
        let body = "";
        const h = 104,
          gap = 16,
          y0 = 210,
          w = 900;
        checks.forEach(([t, q], i) => {
          const y = y0 + i * (h + gap);
          body += rect(80, y, w, h, { r: 14 });
          body += text(108, y + 40, `CHECK ${i + 1}`, {
            size: 13,
            weight: 700,
            fill: C.amber,
            ls: 2,
          });
          body += text(108, y + 74, t, { size: 22, weight: 600 });
          body += text(340, y + 46, q, {
            size: 17,
            fill: C.muted,
            maxWidth: 610,
            lh: 24,
            vcenter: false,
          });
          body += path(
            [
              [w + 84, y + h / 2],
              [1040, y + h / 2],
              [1040, 507],
              [1076, 507],
            ],
            { noHead: i !== 2, sw: 2.2 },
          );
        });
        body += rect(1080, 250, 440, 514, {
          fill: "#1f2033",
          stroke: C.amber,
          sw: 2,
          r: 16,
          filter: "glow",
        });
        body += text(1300, 302, "OUTPUT", {
          size: 13,
          weight: 700,
          fill: C.amber,
          anchor: "middle",
          ls: 2,
        });
        body += text(1300, 340, "A recommendation", {
          size: 26,
          weight: 700,
          anchor: "middle",
        });
        body += outcomes(1130, 384, 340);
        body += text(
          1300,
          612,
          "It comes with the reasoning\nand assumptions behind it.",
          { size: 18, fill: C.muted, anchor: "middle", lh: 26 },
        );
        body += text(
          1300,
          700,
          "Sometimes the right answer is\na conventional database.",
          { size: 18, fill: C.text, anchor: "middle", lh: 26, weight: 600 },
        );
        return frame({
          kicker: K,
          title: "Feasibility assessment: five checks",
          body,
        });
      },
    },
    // 4 ─ Sample feasibility assessment
    {
      file: "sample-feasibility-assessment-supplier-traceability.webp",
      placement: '"Sample feasibility assessment: shared supplier traceability records"',
      alt: "Fictional supplier traceability assessment comparing central database, permissioned blockchain and hybrid options",
      svg: () => {
        let body = "";
        body += pill(80, 182, "ILLUSTRATIVE EXAMPLE · FICTIONAL SCENARIO", {
          size: 13,
          w: 420,
          ls: 1.5,
        });
        body += rect(80, 232, 1440, 92, {
          fill: "rgba(21,31,54,0.7)",
          r: 14,
        });
        body += text(108, 268, "Scenario", {
          size: 14,
          weight: 700,
          fill: C.amber,
          ls: 1,
        });
        body += text(
          108,
          298,
          "A food distributor and about 40 suppliers want lot-level traceability. Suppliers already accept the distributor as operator.",
          { size: 18, fill: C.text },
        );
        const opts = [
          {
            k: "OPTION A",
            t: "Central database with partner access",
            d: [
              "Distributor operates the database",
              "Suppliers use a portal or API",
            ],
            v: "Start here",
            col: C.green,
            fill: "rgba(52,211,153,0.1)",
            accent: true,
          },
          {
            k: "OPTION B",
            t: "Permissioned blockchain network",
            d: [
              "Distributor and suppliers operate or share nodes",
              "No multi-party trust problem to solve; adds governance and operating cost",
            ],
            v: "Not recommended",
            col: C.red,
            fill: "rgba(248,113,113,0.1)",
          },
          {
            k: "OPTION C",
            t: "Hybrid",
            d: [
              "Option A plus periodic hashes of the audit log published to an external ledger",
              "Tamper evidence at a fraction of the complexity",
            ],
            v: "Evaluate if auditors need it",
            col: C.amber,
            fill: C.amberDim,
          },
        ];
        const w = 456,
          gap = 36,
          y = 356,
          h = 380;
        opts.forEach((o, i) => {
          const x = 80 + i * (w + gap);
          body += rect(x, y, w, h, {
            fill: o.accent ? "#1a2433" : C.card,
            stroke: o.accent ? C.green : C.stroke,
            sw: o.accent ? 2 : 1.5,
            r: 16,
          });
          body += text(x + 28, y + 44, o.k, {
            size: 13,
            weight: 700,
            fill: C.amber,
            ls: 2,
          });
          body += text(x + 28, y + 82, o.t, {
            size: 23,
            weight: 700,
            maxWidth: w - 56,
            lh: 30,
          });
          body += bullets(x + 28, y + 160, o.d, {
            size: 17,
            maxWidth: w - 74,
            fill: C.muted,
            gap: 14,
          });
          body += pill(x + 28, y + h - 64, o.v, {
            size: 15,
            w: w - 56,
            color: o.col,
            fill: o.fill,
          });
        });
        body += text(
          80,
          790,
          "A different trust situation, such as competing distributors sharing one record, would change the recommendation.",
          { size: 17, fill: C.muted, italic: true },
        );
        return frame({
          kicker: K,
          title: "Sample assessment: shared supplier traceability",
          body,
        });
      },
    },
    // 5 ─ How an engagement works
    {
      file: "blockchain-consulting-engagement-process.webp",
      placement: '"How an engagement works"',
      alt: "Four-step consulting engagement: requirements discussion, agreed scope and terms, assessment, findings review",
      svg: () => {
        let body = timeline(
          [
            {
              title: "Requirements discussion",
              sub: "You describe the decision, the process, the organisations involved and your constraints",
            },
            {
              title: "Agreed scope and commercial terms",
              sub: "Questions to answer, deliverables, confidentiality terms and fees, agreed before work starts",
            },
            {
              title: "Assessment",
              sub: "Review your information, analyse the options, prepare deliverables. Missing information becomes a recorded assumption",
            },
            {
              title: "Findings review and next steps",
              sub: "Walk through the findings with your team and agree how to act on them",
              accent: true,
            },
          ],
          { y: 250, cardH: 200 },
        );
        body += rect(80, 580, 1440, 180, {
          fill: "rgba(21,31,54,0.7)",
          r: 14,
        });
        body += text(110, 622, "WHAT YOU PROVIDE", {
          size: 13,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        const items = [
          "The process and the problem",
          "Organisations and roles involved",
          "Relevant existing systems",
          "Regulatory, privacy or security constraints",
          "Vendor proposals received",
        ];
        const pw = [330, 360, 290, 430];
        let px = 110;
        items.slice(0, 3).forEach((l, i) => {
          body += pill(px, 646, l, { size: 15, w: pw[i], color: C.text, fill: C.card2 });
          px += pw[i] + 16;
        });
        px = 110;
        items.slice(3).forEach((l, i) => {
          const ww = i === 0 ? 430 : 300;
          body += pill(px, 698, l, { size: 15, w: ww, color: C.text, fill: C.card2 });
          px += ww + 16;
        });
        return frame({
          kicker: K,
          title: "How an engagement works",
          body,
        });
      },
    },
    // 6 ─ Consulting vs development vs specialists
    {
      file: "consulting-vs-development-vs-specialist-advice.webp",
      placement: '"Consulting, implementation and specialist advice"',
      alt: "Boundaries of blockchain consulting, separate development work, and legal, tax and independent audit specialists",
      svg: () => {
        const cols = [
          {
            k: "THIS ENGAGEMENT",
            t: "Consulting",
            items: [
              "Assessment and recommendations",
              "Deliverables your team or any vendor can use",
              "Identifies regulatory questions and where they affect the design",
              "No obligation to use ClickMasters for implementation",
            ],
            accent: true,
            foot: "Ends with recommendations",
          },
          {
            k: "SEPARATE ENGAGEMENT",
            t: "Development",
            items: [
              "Building the system",
              "Scoped and agreed separately, if you want ClickMasters to build",
              "Your internal team or another vendor can build instead",
            ],
            foot: "Not included in consulting",
          },
          {
            k: "OTHER SPECIALISTS",
            t: "Legal, tax, compliance and audit",
            items: [
              "Legal, tax or compliance advice for your jurisdiction",
              "Smart contract security audit by an independent reviewer who did not write the code",
            ],
            foot: "Qualified advisers and auditors",
          },
        ];
        let body = "";
        const w = 456,
          gap = 36,
          y = 220,
          h = 480;
        cols.forEach((c, i) => {
          const x = 80 + i * (w + gap);
          body += rect(x, y, w, h, {
            fill: c.accent ? "#1f2033" : C.card,
            stroke: c.accent ? C.amber : C.stroke,
            sw: c.accent ? 2 : 1.5,
            r: 16,
            filter: c.accent ? "glow" : undefined,
          });
          body += text(x + 30, y + 48, c.k, {
            size: 13,
            weight: 700,
            fill: c.accent ? C.amber : C.muted,
            ls: 2,
          });
          body += text(x + 30, y + 90, c.t, {
            size: 26,
            weight: 700,
            maxWidth: w - 60,
            lh: 32,
          });
          body += bullets(x + 30, y + (i === 2 ? 186 : 154), c.items, {
            size: 17,
            maxWidth: w - 78,
            fill: C.text,
            gap: 16,
          });
          body += pill(x + 30, y + h - 66, c.foot, {
            size: 14,
            w: w - 60,
            color: c.accent ? C.amber : C.muted,
            fill: c.accent ? C.amberDim : "rgba(154,168,191,0.08)",
          });
        });
        return frame({
          kicker: K,
          title: "Consulting, implementation and specialist advice",
          body,
        });
      },
    },
    // 7 ─ OG
    {
      file: "blockchain-consulting-services-og.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain consulting services by ClickMasters: feasibility, platform selection and vendor evaluation",
      svg: () => {
        let body = text(80, 226, "Blockchain", { size: 58, weight: 700 });
        body += text(80, 294, "Consulting Services", {
          size: 58,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 350, "Feasibility · Platform selection · Vendor evaluation", {
          size: 22,
          fill: C.muted,
        });
        ["Feasibility", "Platform", "Vendors"].forEach(
          (l, i) =>
            (body += box(80 + i * 190, 400, 170, 64, {
              title: l,
              titleSize: 19,
              accent: i === 0,
            })),
        );
        body += rect(790, 150, 330, 360, {
          fill: "#1f2033",
          stroke: C.amber,
          sw: 2,
          r: 16,
          filter: "glow",
        });
        body += text(955, 198, "RECOMMENDATION", {
          size: 13,
          weight: 700,
          fill: C.amber,
          anchor: "middle",
          ls: 2,
        });
        body += text(955, 236, "Which fits?", {
          size: 24,
          weight: 700,
          anchor: "middle",
        });
        body += outcomes(820, 270, 270, { compact: true });
        body += text(955, 460, "With reasoning and assumptions", {
          size: 15,
          fill: C.muted,
          anchor: "middle",
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
