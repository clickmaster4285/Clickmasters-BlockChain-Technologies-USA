import { C, frame, box, text, pill, rect, arrow, timeline } from "../lib.mjs";

const K = "Blockchain Quality and Outcomes";

export default {
  slug: "blockchain-quality-outcomes",
  contentDir: "blockchain-quality-outcomes-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-quality-outcomes-hub.webp",
      placement: "Hero",
      alt: "Blockchain development quality across three stages: standards before launch, checked at quality gates and an independent audit; results for your business, measured with numbers such as audit findings, gas cost and milestones; and support after go-live, with monitoring, incident response and upgrades",
      svg: () => {
        let body = "";
        body += text(80, 236, "Quality you can", { size: 50, weight: 700 });
        body += text(80, 296, "measure", { size: 50, weight: 700, fill: C.amber });
        body += text(80, 352, "Set the bar before the build, check it\nat every gate, measure the results and\nkeep it after launch.", {
          size: 20,
          fill: C.muted,
          lh: 29,
        });
        ["Since 2014", "1,000+ projects", "Independent audit"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 260 });
        });
        const stages = [
          ["Standards before launch", "Five quality gates + independent audit", true],
          ["Results for your business", "Findings, gas, milestones: in numbers", false],
          ["Support after go-live", "Monitoring, incidents, upgrades", false],
        ];
        stages.forEach(([t, s, a], i) => {
          const y = 170 + i * 160;
          body += box(700, y, 840, 124, { title: t, sub: s, titleSize: 24, subSize: 18, accent: a, align: "left", pad: 28 });
          if (i < 2) body += arrow(1120, y + 128, 1120, y + 156);
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ At a glance
    {
      file: "blockchain-quality-outcomes-three-stages.webp",
      heading: "Quality and Outcomes at a Glance",
      placement: 'H2 "Quality and Outcomes at a Glance"',
      alt: "Quality and outcomes at a glance in three stages: standards before launch, covering vulnerability review, fuzz and invariant tests and a pre-audit checklist; results for your business, covering faster time to production, fewer audit findings and lower long-term cost; support after go-live, covering contract and node monitoring, incident response, upgrades and migrations and new features",
      svg: () => {
        let body = "";
        const cols = [
          ["STANDARDS BEFORE LAUNCH", "Checked, not assumed", ["Known vulnerability review", "Fuzz and invariant tests", "Pre-audit checklist", "Independent audit"], "Check: completed checklist"],
          ["RESULTS FOR YOUR BUSINESS", "Measured in numbers", ["Faster time to production", "Fewer audit findings", "Running cost on budget", "No costly rewrites"], "Check: milestones and findings"],
          ["SUPPORT AFTER GO-LIVE", "Same team, after launch", ["Contract and node monitoring", "Incident response", "Upgrades and migrations", "New features"], "Check: who responds"],
        ];
        cols.forEach(([k, t, items, check], i) => {
          const x = 80 + i * 490;
          body += rect(x, 190, 460, 560, { r: 18, stroke: i === 0 ? C.amber : C.stroke });
          body += text(x + 30, 245, k, { size: 14, weight: 700, fill: C.amber, ls: 2 });
          body += text(x + 30, 290, t, { size: 26, weight: 700 });
          items.forEach((it, j) => {
            body += rect(x + 30, 330 + j * 76, 400, 60, { r: 10 });
            body += text(x + 50, 367 + j * 76, it, { size: 18 });
          });
          body += text(x + 30, 715, check, { size: 16, fill: C.green });
        });
        return frame({ kicker: K, title: "Three stages, each with its own detail page", body });
      },
    },
    // 3 ─ Quality gates
    {
      file: "blockchain-quality-gates-design-to-launch.webp",
      heading: "Quality Gates From Design to Launch",
      placement: 'H2 "Quality Gates From Design to Launch"',
      alt: "Five blockchain quality gates from design to launch: design review, with a threat model, permission and upgrade model and gas budget; build, with every change reviewed and unit, fuzz and invariant tests passing; audit readiness, with the pre-audit checklist complete and code frozen; independent audit, with findings fixed and re-checked; launch, with staged release limits, live monitoring and an agreed incident runbook",
      svg: () =>
        frame({
          kicker: K,
          title: "Five quality gates from design to launch",
          subtitle: "The project does not pass a gate until its written criteria are met",
          body: timeline(
            [
              { title: "Design review", sub: "Threat model;\npermission and\nupgrade model;\ngas budget", accent: true },
              { title: "Build", sub: "Every change\nreviewed; unit,\nfuzz, invariant\ntests pass" },
              { title: "Audit readiness", sub: "Pre-audit\nchecklist done;\ncode frozen and\ndocumented" },
              { title: "Independent audit", sub: "Findings fixed\nand re-checked\nby the auditor" },
              { title: "Launch", sub: "Staged limits;\nmonitoring live;\nincident runbook\nagreed" },
            ],
            { y: 360, cardH: 190 },
          ),
        }),
    },
    // 4 ─ Outcomes
    {
      file: "blockchain-outcomes-worth-measuring.webp",
      heading: "Outcomes Worth Measuring",
      placement: 'H2 "Outcomes Worth Measuring"',
      alt: "Blockchain outcomes worth measuring: before launch, audit findings by severity, test coverage and invariants, and gas cost per key action against budget; during delivery, milestones against plan and logged scope changes; after launch, change fail rate, failed deployment recovery time, and incidents with time to detect and contain, using DORA definitions for the release measures",
      svg: () => {
        let body = "";
        const cols = [
          ["BEFORE LAUNCH", ["Audit findings by severity", "Zero critical open at launch", "Test coverage + invariants", "Gas per key action vs budget"]],
          ["DELIVERY", ["Milestones against plan", "Scope changes logged", "Reasons recorded when the plan moves"]],
          ["AFTER LAUNCH", ["Change fail rate", "Failed deployment recovery time", "Incidents", "Time to detect and contain"]],
        ];
        cols.forEach(([k, items], i) => {
          const x = 80 + i * 490;
          body += rect(x, 190, 460, 540, { r: 18, stroke: i === 2 ? C.amber : C.stroke });
          body += text(x + 30, 245, k, { size: 15, weight: 700, fill: C.amber, ls: 2 });
          items.forEach((it, j) => {
            body += rect(x + 30, 280 + j * 104, 400, 84, { r: 10 });
            body += text(x + 50, 330 + j * 104, it, { size: 18, maxWidth: 360, lh: 24 });
          });
        });
        body += text(80, 790, "Release measures follow DORA's definitions (dora.dev). Targets are set per project.", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "Outcomes worth measuring, in numbers", body });
      },
    },
    // 5 ─ After launch
    {
      file: "why-blockchain-quality-doesnt-stop-at-launch.webp",
      heading: "Why Quality Doesn't Stop at Launch",
      placement: "H2 \"Why Quality Doesn't Stop at Launch\"",
      alt: "Four reasons blockchain quality work continues after launch: new bugs are found in live code, with 93.9% of bug bounty programmes running five years or more paying at least one critical bug according to Immunefi; most losses come from keys and operations, with about $445 million from 33 wallet compromises in H1 2026 according to CertiK; the network changes, such as Ethereum's Fusaka upgrade on 3 December 2025; and tools change, such as OpenZeppelin's planned Defender shutdown on 1 July 2026",
      svg: () => {
        let body = "";
        const items = [
          ["93.9%", "New bugs in live code", "of bounty programmes running 5+ years paid a critical bug (Immunefi)", true],
          ["$445M", "Keys and operations", "lost to 33 wallet compromises, H1 2026 (CertiK)", false],
          ["3 Dec 2025", "The network changes", "Ethereum's Fusaka upgrade on mainnet (Ethereum Foundation)", false],
          ["1 Jul 2026", "Tools change", "Planned shutdown of OpenZeppelin Defender (OpenZeppelin)", false],
        ];
        items.forEach(([big, t, s, a], i) => {
          const x = 80 + (i % 2) * 730;
          const y = 200 + Math.floor(i / 2) * 280;
          body += rect(x, y, 700, 250, { r: 18, stroke: a ? C.amber : C.stroke });
          body += text(x + 36, y + 90, big, { size: 46, weight: 700, fill: i === 1 ? C.red : C.amber });
          body += text(x + 36, y + 150, t, { size: 26, weight: 700 });
          body += text(x + 36, y + 196, s, { size: 18, fill: C.muted, maxWidth: 630, lh: 25 });
        });
        return frame({ kicker: K, title: "Why quality doesn't stop at launch", body });
      },
    },
    // 6 ─ OG
    {
      file: "og-blockchain-quality-outcomes.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain development quality and outcomes: quality gates, measurable results and support after launch",
      svg: () => {
        let body = text(80, 220, "Blockchain Quality", { size: 54, weight: 700 });
        body += text(80, 286, "and Outcomes", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "What good looks like, and how to measure it", { size: 22, fill: C.muted });
        ["5 quality gates", "Independent audit", "Outcome metrics", "Monitoring", "Upgrades"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 230, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 215 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
