import {
  C,
  frame,
  box,
  arrow,
  text,
  pill,
  rect,
  path,
  numCircle,
  linesOf,
} from "../lib.mjs";

const K = "Smart Contract Audit Process";
const ORANGE = "#FB923C";

/** Bulleted list; returns svg and advances by wrapped line count. */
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

/** Numbered stage card used by the hero lifecycle. */
function stageCard(x, y, w, h, n, title, sub, accent) {
  let s = rect(x, y, w, h, {
    fill: accent ? "#1f2033" : C.card,
    stroke: accent ? C.amber : C.stroke,
    sw: accent ? 2 : 1.5,
    r: 16,
    filter: accent ? "glow" : undefined,
  });
  s += numCircle(x + w / 2, y, n, { r: 22 });
  const tl = linesOf(title, w - 30, 19);
  s += text(x + w / 2, y + 56, title, {
    size: 19,
    weight: 700,
    anchor: "middle",
    maxWidth: w - 30,
    lh: 23,
    fill: accent ? C.amber : C.text,
  });
  s += text(x + w / 2, y + 56 + tl * 23 + 10, sub, {
    size: 15,
    fill: C.muted,
    anchor: "middle",
    maxWidth: w - 34,
    lh: 20,
  });
  return s;
}

const STAGES = [
  ["Scope definition", "Contracts, commit, chains, dependencies and review methods"],
  ["Preparation", "Specification, architecture, tests, deployment config, then code freeze"],
  ["Kickoff and walkthrough", "Design, assumptions and the areas developers worry about"],
  ["Threat modeling", "Actors, assets, trust assumptions, entry points, invariants"],
  ["Manual review", "Logic, access control, external calls, arithmetic, integrations"],
  ["Tool-assisted analysis", "Static analysis, fuzzing, invariant testing, symbolic execution"],
  ["Economic and protocol analysis", "Prices, incentives, liquidity or governance, where relevant"],
  ["Findings and draft report", "Location, impact, severity, proof of concept, recommendation"],
  ["Remediation and fix review", "Team fixes or accepts each finding; auditors verify fixes"],
  ["Final report and launch readiness", "Deployed code, configuration, keys, monitoring, response plan"],
];

export default {
  slug: "smart-contract-audit-process",
  contentDir: "smart-contract-audit-process-seo",
  images: [
    // 1 ─ Hero
    {
      file: "smart-contract-audit-process-ten-stages.webp",
      placement: "Hero (below the H1)",
      alt: "Ten stages of the smart contract audit process, from scope definition and preparation to the final report and launch",
      svg: () => {
        const w = 256,
          gap = 40,
          h = 222,
          y1 = 212,
          y2 = 510;
        let body = "";
        STAGES.forEach(([t, d], i) => {
          const row = Math.floor(i / 5),
            col = i % 5;
          const x = 80 + col * (w + gap);
          const y = row ? y2 : y1;
          body += stageCard(x, y, w, h, i + 1, t, d, i === 9);
          if (col < 4)
            body += arrow(x + w + 4, y + h / 2, x + w + gap - 4, y + h / 2);
        });
        // connector: stage 5 → stage 6
        const x5 = 80 + 4 * (w + gap) + w / 2;
        const x6 = 80 + w / 2 - 70;
        body += path(
          [
            [x5, y1 + h + 4],
            [x5, (y1 + h + y2) / 2],
            [x6, (y1 + h + y2) / 2],
            [x6, y2 - 4],
          ],
          { color: C.muted, dash: "7 6", sw: 2.2 },
        );
        body += rect(80, 764, 1250, 60, { fill: "rgba(245,165,36,0.07)", stroke: "rgba(245,165,36,0.4)", r: 12 });
        body += text(
          102,
          801,
          "An expert opinion on a defined scope at a single commit. It lowers risk; it does not certify that code is secure.",
          { size: 17.5, weight: 500 },
        );
        return frame({
          kicker: K,
          title: "From scope to launch readiness",
          body,
        });
      },
    },
    // 2 ─ Scope
    {
      file: "smart-contract-audit-scope-boundaries.webp",
      placement: 'H2 "3. Defining the audit scope"',
      alt: "Audit scope boundaries: reviewed contracts at a fixed commit, trusted dependencies assumed, off-chain systems not covered",
      svg: () => {
        const cols = [
          {
            k: "REVIEWED",
            t: "In scope",
            col: C.amber,
            items: [
              "One exact commit hash",
              "Named contracts and files",
              "Dependencies selected for review",
              "Chain-specific behaviour on the target networks",
              "Deployment, initialization and upgrade procedures, if agreed",
              "Agreed methods: manual review, fuzzing, formal verification, economic analysis",
            ],
          },
          {
            k: "ASSUMED",
            t: "Trusted dependencies",
            col: C.blue,
            items: [
              "External libraries treated as trusted, at named versions",
              "Oracles, tokens, bridges and external protocols the code calls or accepts",
              "Privileged roles, such as an admin multisig, acting as described",
              "Every component left out becomes a trust assumption",
            ],
          },
          {
            k: "NOT COVERED",
            t: "Out of scope",
            col: C.muted,
            items: [
              "Keepers, relayers, signers and indexers (usually, unless agreed)",
              "Front-ends and front-end hosting",
              "Private-key custody, signing workflows and cloud accounts",
              "Code changed after the audit commit",
              "Legal and regulatory compliance",
            ],
          },
        ];
        const cw = 460,
          g = 30,
          y = 196,
          h = 424;
        let body = "";
        cols.forEach((c, i) => {
          const x = 80 + i * (cw + g);
          body += rect(x, y, cw, h, {
            fill: i === 0 ? "#1f2033" : i === 1 ? C.card : "rgba(21,31,54,0.45)",
            stroke: c.col,
            sw: i === 0 ? 2 : 1.5,
            dash: i === 2 ? "8 6" : undefined,
            r: 18,
          });
          body += text(x + 28, y + 42, c.k, { size: 13, weight: 700, fill: c.col, ls: 2 });
          body += text(x + 28, y + 78, c.t, { size: 25, weight: 700 });
          body += `<line x1="${x + 28}" y1="${y + 102}" x2="${x + cw - 28}" y2="${y + 102}" stroke="${C.stroke}"/>`;
          body += bullets(x + 28, y + 140, c.items, {
            size: 16.5,
            maxWidth: cw - 80,
            gap: 13,
            dot: c.col,
          });
        });
        // example band
        const by = 650;
        body += rect(80, by, 1440, 150, { fill: "rgba(21,31,54,0.6)", r: 16 });
        body += text(108, by + 38, "EXAMPLE", { size: 13, weight: 700, fill: C.amber, ls: 2 });
        body += box(108, by + 56, 250, 72, {
          title: "Bridge contract",
          sub: "in scope",
          titleSize: 19,
          subSize: 14,
          accent: true,
          pad: 12,
        });
        body += arrow(616, by + 92, 364, by + 92, {
          color: C.muted,
          label: "submits messages",
          lsize: 14,
          ly: -12,
        });
        body += box(622, by + 56, 250, 72, {
          title: "Relayer",
          sub: "not in scope",
          titleSize: 19,
          subSize: 14,
          dash: "6 5",
          pad: 12,
        });
        body += text(
          912,
          by + 84,
          "The report can only say the contract behaves\ncorrectly if the relayer behaves as described.",
          { size: 18, weight: 500, lh: 26 },
        );
        return frame({
          kicker: K,
          title: "What the audit scope covers, assumes and excludes",
          body,
        });
      },
    },
    // 3 ─ Tool-assisted analysis
    {
      file: "smart-contract-audit-analysis-techniques-limits.webp",
      placement: 'H2 "8. Automated and tool-assisted analysis"',
      alt: "Smart contract analysis techniques compared: static analysis, fuzzing, invariant testing, symbolic execution and more",
      svg: () => {
        const rows = [
          ["Static analysis", "Fast, broad detection of known anti-patterns; suits continuous integration", "False positives; little understanding of business intent or economics"],
          ["Fuzzing / property-based", "Finds unexpected inputs that break properties", "Checks only the properties written; may not reach deep states"],
          ["Invariant (stateful) testing", "Random multi-step sequences across many actors, checking system-wide properties", "Quality depends on the invariants and how test actors are modelled"],
          ["Symbolic execution", "Reasons over all inputs on explored paths; exact counterexamples", "Path explosion; loops and large state limit depth"],
          ["Differential testing", "Compares an implementation against a trusted reference", "Needs a reference implementation"],
          ["Fork testing", "Exercises real integrations against a copy of live chain state", "Reflects state at one moment"],
          ["Formal verification", "Strongest assurance for specified properties", "Only as good as the specification; specialist effort; scales poorly"],
        ];
        const x0 = 80,
          c1 = 420,
          c2 = 970;
        let body = "";
        const hy = 186;
        body += text(x0 + 22, hy + 24, "TECHNIQUE", { size: 14, weight: 700, fill: C.amber, ls: 2 });
        body += text(c1 + 22, hy + 24, "STRENGTHS", { size: 14, weight: 700, fill: C.green, ls: 2 });
        body += text(c2 + 22, hy + 24, "LIMITATIONS", { size: 14, weight: 700, fill: C.red, ls: 2 });
        const rh = 70;
        rows.forEach(([n, a, b], r) => {
          const y = 226 + r * (rh + 6);
          const fv = r === 6;
          body += rect(x0, y, 1440, rh, {
            fill: fv ? "rgba(245,165,36,0.07)" : r % 2 ? "rgba(21,31,54,0.35)" : "rgba(21,31,54,0.75)",
            stroke: fv ? "rgba(245,165,36,0.35)" : "transparent",
            r: 10,
          });
          body += text(x0 + 22, y + rh / 2, n, { size: 19, weight: 700, vcenter: true });
          body += text(c1 + 22, y + rh / 2, a, { size: 16, maxWidth: 520, lh: 21, vcenter: true });
          body += text(c2 + 22, y + rh / 2, b, { size: 16, maxWidth: 520, lh: 21, fill: C.muted, vcenter: true });
        });
        body += text(
          x0,
          806,
          "A clean tool run tells you the tool found nothing. It does not establish that the code is secure.",
          { size: 18, fill: C.muted, italic: true },
        );
        return frame({
          kicker: K,
          title: "Analysis techniques and their limits",
          subtitle: "Tool output is a starting point that needs human triage.",
          body,
        });
      },
    },
    // 4 ─ Severity
    {
      file: "smart-contract-audit-finding-severity-factors.webp",
      placement: 'H3 "Factors that determine severity"',
      alt: "Factors that set audit finding severity: impact, likelihood, privileges, preconditions, funds at risk and reversibility",
      svg: () => {
        let body = "";
        // primary factors
        body += box(80, 196, 470, 150, {
          kicker: "PRIMARY",
          title: "Impact",
          sub: "Theft, frozen funds, insolvency, governance takeover, denial of service",
          titleSize: 26,
          subSize: 16,
          accent: true,
        });
        body += text(580, 284, "×", { size: 44, weight: 700, fill: C.amber, anchor: "middle" });
        body += box(610, 196, 470, 150, {
          kicker: "PRIMARY",
          title: "Likelihood / exploitability",
          sub: "Precise timing, unusual market conditions or significant capital needed?",
          titleSize: 24,
          subSize: 16,
          accent: true,
        });
        // modifiers
        body += text(80, 396, "ADJUSTED BY", { size: 13, weight: 700, fill: C.amber, ls: 2 });
        const mods = [
          ["Required privileges", "Anyone, or only a trusted admin?"],
          ["Preconditions", "Which state must exist, and how often?"],
          ["Funds at risk", "Value exposed now and at expected scale"],
          ["Reversibility", "Can damage be paused, recovered or upgraded away?"],
          ["Protocol assumptions", "Inside or outside a documented trust assumption?"],
        ];
        const mw = 320,
          mh = 110,
          mg = 20;
        mods.forEach(([t, d], i) => {
          const x = 80 + (i % 3) * (mw + mg);
          const y = 414 + Math.floor(i / 3) * (mh + 18);
          body += box(x, y, mw, mh, { title: t, sub: d, titleSize: 20, subSize: 15.5, align: "left", pad: 20 });
        });
        body += box(80 + 2 * (mw + mg), 414 + mh + 18, mw, mh, {
          title: "Category alone does not decide severity",
          titleSize: 17,
          dash: "6 5",
          fill: "rgba(21,31,54,0.45)",
          titleFill: C.muted,
          pad: 20,
        });
        // severity scale
        const sx = 1160,
          sw = 360;
        body += rect(sx, 196, sw, 460, { fill: C.card, r: 18 });
        body += text(sx + sw / 2, 236, "SEVERITY LABEL", { size: 13, weight: 700, fill: C.amber, ls: 2, anchor: "middle" });
        [
          ["Critical", C.red],
          ["High", ORANGE],
          ["Medium", C.amber],
          ["Low", C.blue],
          ["Informational", C.muted],
        ].forEach(([l, col], i) => {
          const y = 262 + i * 76;
          body += `<rect x="${sx + 26}" y="${y}" width="${sw - 52}" height="60" rx="12" fill="${col}" fill-opacity="0.13" stroke="${col}" stroke-opacity="0.6" stroke-width="1.5"/>`;
          body += `<circle cx="${sx + 56}" cy="${y + 30}" r="8" fill="${col}"/>`;
          body += text(sx + 80, y + 37, l, { size: 20, weight: 700 });
        });
        body += arrow(1086, 271, 1154, 360, { sw: 2.4 });
        body += arrow(1086, 540, 1154, 470, { sw: 2.4 });
        // no universal definition
        const by = 690;
        body += text(80, by + 4, "THERE IS NO UNIVERSAL DEFINITION", { size: 13, weight: 700, fill: C.amber, ls: 2 });
        [
          ["Impact categories", "e.g. Immunefi: direct theft and permanent freezing at the top"],
          ["Impact × likelihood matrix", "e.g. Cantina, CodeHawks: same cells mapped differently"],
          ["Firm-specific definitions", "Can include reputational impact; read each report's own"],
        ].forEach(([t, d], i) => {
          const x = 80 + i * 420;
          body += box(x, by + 20, 400, 96, { title: t, sub: d, titleSize: 18, subSize: 14.5, align: "left", pad: 18, fill: C.card2 });
        });
        return frame({
          kicker: K,
          title: "What determines the severity of a finding",
          body,
        });
      },
    },
    // 5 ─ Remediation and fix review
    {
      file: "smart-contract-audit-remediation-finding-status-flow.webp",
      placement: 'H2 "12. Remediation"',
      alt: "Audit finding flow: triage, then fix, mitigate, accept or dispute; fixes are regression-tested and verified in fix review",
      svg: () => {
        let body = "";
        const R = [190, 310, 430, 550, 670],
          rh = 100;
        const cy = (i) => R[i] + rh / 2;
        // col 1, 2
        body += box(80, 380, 220, 120, {
          kicker: "DRAFT REPORT",
          title: "Finding reported",
          titleSize: 20,
          pad: 16,
        });
        body += arrow(304, 440, 336, 440);
        body += box(340, 320, 260, 240, {
          kicker: "TRIAGE",
          title: "Confirm and decide",
          sub: "Confirm validity, discuss severity with the auditor, choose a response and record the reasoning",
          titleSize: 21,
          subSize: 15,
          pad: 18,
        });
        // col 3 decisions
        const dx = 650,
          dw = 220;
        const decisions = [
          [0, "Fix", C.green],
          [2, "Mitigate", C.blue],
          [3, "Accept the risk", C.amber],
          [4, "Dispute", C.muted],
        ];
        decisions.forEach(([r, t, col]) => {
          body += rect(dx, R[r], dw, rh, { fill: C.card, stroke: col, r: 14 });
          body += text(dx + dw / 2, cy(r) + 7, t, { size: 21, weight: 700, anchor: "middle" });
          body += arrow(604, 440, dx - 4, cy(r), { sw: 2.2 });
        });
        // col 4: fix path
        const fx = 920,
          fw = 290;
        body += box(fx, R[0] - 14, fw, rh + 28, {
          title: "Implement and test",
          sub: "Minimal fix, a test that reproduces the finding, full suite re-run",
          titleSize: 18,
          subSize: 14.5,
          pad: 16,
        });
        body += arrow(dx + dw + 4, cy(0), fx - 4, cy(0));
        body += box(fx, R[1] + 26, fw, rh + 30, {
          kicker: "AUDITOR",
          title: "Fix review",
          sub: "Fix addresses the finding, adds no new problem",
          titleSize: 19,
          subSize: 14.5,
          accent: true,
          pad: 16,
        });
        body += arrow(fx + 90, R[0] + rh + 18, fx + 90, R[1] + 22);
        body += arrow(fx + 200, R[1] + 22, fx + 200, R[0] + rh + 18, { color: C.red });
        body += text(fx + 212, R[1] + 6, "not resolved", { size: 13.5, fill: C.red, weight: 600 });
        // col 5 statuses
        const sx = 1270,
          sw = 250;
        const statuses = [
          ["Fixed / Resolved", "Fix verified by the auditor", C.green],
          ["Partially fixed", "Reduces, does not remove, the risk", ORANGE],
          ["Mitigated", "Reduced by caps, pauses or configuration", C.blue],
          ["Acknowledged", "Risk accepted without a code change", C.amber],
          ["Disputed", "Both positions recorded", C.muted],
        ];
        statuses.forEach(([t, d, col], i) => {
          const y = R[i];
          body += rect(sx, y, sw, rh, {
            fill: i === 3 ? "rgba(245,165,36,0.08)" : C.card,
            stroke: col,
            r: 14,
          });
          body += `<circle cx="${sx + 24}" cy="${y + 32}" r="7" fill="${col}"/>`;
          body += text(sx + 40, y + 39, t, { size: 19, weight: 700 });
          body += text(sx + 20, y + 68, d, { size: 14.5, fill: C.muted, maxWidth: sw - 34, lh: 19 });
        });
        body += path([[fx + fw + 4, R[1] + 60], [1240, R[1] + 60], [1240, cy(0)], [sx - 4, cy(0)]], { color: C.green, sw: 2.2 });
        body += arrow(fx + fw + 4, R[1] + 70, sx - 4, cy(1) + 20, { color: C.muted, sw: 2.2 });
        [2, 3, 4].forEach((r) => (body += arrow(dx + dw + 4, cy(r), sx - 4, cy(r), { color: C.muted, sw: 2.2 })));
        body += pill(80, 790, "Watch “Acknowledged” items: each is a known risk that remains in the deployed code", {
          size: 15,
          w: 790,
        });
        return frame({
          kicker: K,
          title: "From finding to final status",
          body,
        });
      },
    },
    // 6 ─ Launch readiness
    {
      file: "smart-contract-launch-readiness-checks.webp",
      placement: 'H2 "15. Launch readiness: what must be true before deployment"',
      alt: "Smart contract launch readiness checks beyond the audit: code identity, configuration, keys, multisig, monitoring, response",
      svg: () => {
        const layers = [
          ["Code and configuration", [
            ["Code identity", "Deployed code matches the fix-reviewed commit; source verified"],
            ["Deployment configuration", "Arguments, oracle addresses, caps, fees and roles per chain"],
            ["Dependencies", "Pinned versions; known advisories checked"],
          ]],
          ["Keys and control", [
            ["Privileged keys", "No single EOA controls high-value functions"],
            ["Multisig", "Signers verify and simulate transactions before signing"],
            ["Timelocks", "Delays on upgrades and sensitive parameter changes"],
            ["Emergency controls", "Who can pause what, how quickly; pause scope tested"],
          ]],
          ["Detect and respond", [
            ["Monitoring", "Alerts on outflows, role changes, upgrades and oracle deviations"],
            ["Incident response", "Written, rehearsed runbook: detect, verify, contain, communicate, remediate"],
            ["Bug bounty", "Live programme with rewards proportionate to value at risk"],
          ]],
          ["Exposure and disclosure", [
            ["Known risks", "Acknowledged findings, trust assumptions and out-of-scope parts documented"],
            ["Gradual exposure", "Deposit caps or a guarded launch to limit value at risk"],
          ]],
        ];
        const y0 = 196,
          lh = 132,
          lg = 16,
          ix = 420,
          iw = 1100,
          ig = 18;
        let body = "";
        layers.forEach(([name, items], r) => {
          const y = y0 + r * (lh + lg);
          body += rect(80, y, 1440, lh, { fill: "rgba(21,31,54,0.5)", r: 16, stroke: r === 1 ? "rgba(245,165,36,0.45)" : C.stroke });
          body += text(108, y + 52, `LAYER ${r + 1}`, { size: 13, weight: 700, fill: C.amber, ls: 2 });
          body += text(108, y + 84, name, { size: 22, weight: 700, maxWidth: 290, lh: 27 });
          const n = items.length;
          const cw = (iw - 20 - (n - 1) * ig) / n;
          items.forEach(([t, d], i) => {
            body += box(ix + i * (cw + ig), y + 12, cw, lh - 24, {
              title: t,
              sub: d,
              titleSize: 18,
              subSize: 14.5,
              align: "left",
              pad: 18,
            });
          });
        });
        body += text(
          80,
          808,
          "Bybit (Feb 2025): the contracts were not the weak point; the signing process was.",
          { size: 17, fill: C.muted, italic: true },
        );
        return frame({
          kicker: K,
          title: "Launch readiness: beyond the audit report",
          subtitle: "An audit report is one input into the launch decision. Before deployment, confirm:",
          body,
        });
      },
    },
    // 7 ─ OG
    {
      file: "og-smart-contract-audit-process.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Smart contract audit process from scope and preparation to findings, fix review and launch readiness",
      svg: () => {
        let body = text(80, 200, "Smart Contract", { size: 56, weight: 700 });
        body += text(80, 266, "Audit Process", { size: 56, weight: 700, fill: C.amber });
        body += text(80, 314, "From scope to launch readiness", { size: 23, fill: C.muted });
        const labels = [
          "Scope", "Prepare", "Threat model", "Manual review", "Tools",
          "Economic analysis", "Findings", "Fix", "Fix review", "Launch readiness",
        ];
        const w = 190,
          g = 22,
          h = 62;
        labels.forEach((l, i) => {
          const row = Math.floor(i / 5),
            col = i % 5;
          const x = 80 + col * (w + g);
          const y = 366 + row * (h + 38);
          body += box(x, y, w, h, { title: l, titleSize: l.length > 14 ? 16 : 18, accent: i === 9, pad: 10 });
          if (col < 4) body += arrow(x + w + 3, y + h / 2, x + w + g - 3, y + h / 2, { sw: 2 });
        });
        body += path(
          [
            [80 + 4 * (w + g) + w / 2, 366 + h + 3],
            [80 + 4 * (w + g) + w / 2, 366 + h + 19],
            [80 + w / 2, 366 + h + 19],
            [80 + w / 2, 366 + h + 35],
          ],
          { color: C.muted, dash: "5 5", sw: 2 },
        );
        body += text(80, 580, "An audit is one stage of launch readiness.", { size: 18, fill: C.muted, italic: true });
        return frame({
          w: 1200,
          h: 630,
          kicker: "ClickMasters Blockchain",
          body,
        });
      },
    },
  ],
};
