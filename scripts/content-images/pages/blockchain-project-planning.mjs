import { C, frame, box, text, pill, rect, decisionChain, arrow } from "../lib.mjs";

const K = "Blockchain Project Planning";

export default {
  slug: "blockchain-project-planning",
  contentDir: "blockchain-project-planning-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-project-planning-hub.webp",
      placement: "Hero",
      alt: "Blockchain project planning in two steps: discovery and consultation decides whether and what to build; architecture and planning decides how it will work and how it could fail; the result is a scope, architecture documents and an estimate a builder can price",
      svg: () => {
        let body = "";
        body += text(80, 236, "Plan it before", { size: 50, weight: 700 });
        body += text(80, 296, "you build it", { size: 50, weight: 700, fill: C.amber });
        body += text(80, 352, "Decide whether you need a blockchain,\nthen fix the network, data, keys, audit\nand launch before any code is written.", {
          size: 20,
          fill: C.muted,
          lh: 29,
        });
        ["Since 2014", "1,000+ projects", "Two planning steps"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 260 });
        });
        body += box(700, 180, 380, 200, { title: "1. Discovery", sub: "Should we build this,\nand what exactly?", titleSize: 26, subSize: 18, accent: true });
        body += arrow(1090, 280, 1150, 280);
        body += box(1160, 180, 380, 200, { title: "2. Architecture", sub: "How will it work,\nand how could it fail?", titleSize: 26, subSize: 18 });
        body += box(700, 440, 840, 150, {
          title: "Build-ready plan",
          sub: "Scope · decision records · threat model · key plan · estimate",
          titleSize: 26,
          subSize: 18,
          stroke: "rgba(52,211,153,0.55)",
        });
        body += arrow(1120, 390, 1120, 432);
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ The two steps
    {
      file: "blockchain-planning-two-steps-discovery-architecture.webp",
      heading: "The Two Planning Steps",
      placement: 'H2 "The Two Planning Steps"',
      alt: "The two blockchain planning steps: step 1, discovery and consultation, produces a feasibility finding, platform and vendor options, a risk list and scope, then a decision to continue, change or stop; step 2, architecture and planning, produces architecture decision records, a threat model, a key plan and a build estimate before development starts",
      svg: () => {
        let body = "";
        const col = (x, n, title, q, outs, accent) => {
          let s = rect(x, 190, 560, 520, { r: 18, stroke: accent ? C.amber : C.stroke });
          s += text(x + 32, 250, `STEP ${n}`, { size: 14, weight: 700, fill: C.amber, ls: 2 });
          s += text(x + 32, 296, title, { size: 28, weight: 700 });
          s += text(x + 32, 340, q, { size: 19, fill: C.muted, maxWidth: 500, lh: 26 });
          outs.forEach((o, i) => {
            s += rect(x + 32, 410 + i * 70, 496, 56, { r: 10 });
            s += text(x + 52, 446 + i * 70, o, { size: 19 });
          });
          return s;
        };
        body += col(80, 1, "Discovery and consultation", "Should this be on a blockchain, and what should we build?", ["Feasibility finding", "Platform and vendor options", "Risk list", "Scope statement"], true);
        body += box(680, 380, 220, 140, { title: "Decision", sub: "Continue · change\nor stop", titleSize: 22, subSize: 16 });
        body += arrow(645, 450, 675, 450);
        body += arrow(905, 450, 955, 450);
        body += col(960, 2, "Architecture and planning", "How will it work, and how could it fail?", ["Architecture decision records", "Threat model and key plan", "Integration and audit plan", "Build plan and estimate"], false);
        body += text(80, 780, "Small projects can combine both steps in one short engagement; multi-company or regulated projects should run them separately.", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "Two steps from idea to build-ready plan", body });
      },
    },
    // 3 ─ Need a blockchain?
    {
      file: "does-your-project-need-a-blockchain.webp",
      heading: "Does Your Project Need a Blockchain?",
      placement: 'H2 "Does Your Project Need a Blockchain?"',
      alt: "Three planning checks for whether a project needs a blockchain: several parties share a record or move value without fully trusting each other; no neutral party can run the system for everyone; shared or public verification adds value; if any answer is no, use a database, an existing processor or a signed audit log",
      svg: () =>
        frame({
          kicker: K,
          title: "Does your project need a blockchain?",
          body: decisionChain(
            [
              { q: "Several parties share a record or move value without fully trusting each other?", out: "Use a database", outSub: "One owner, trusted users: cheaper and faster" },
              { q: "No neutral party can run it for everyone at a reasonable cost?", out: "Use the trusted operator", outSub: "e.g. a payment processor or bank" },
              { q: "Shared or public verification adds value?", out: "Use a signed audit log", outSub: "Tamper evidence without a network" },
            ],
            { title: "Plan the blockchain", sub: "Move on to network and platform", kicker: "ALL YES" },
          ),
        }),
    },
    // 4 ─ Decisions
    {
      file: "blockchain-plan-nine-decisions.webp",
      heading: "The Decisions a Blockchain Plan Must Make",
      placement: 'H2 "The Decisions a Blockchain Plan Must Make"',
      alt: "Nine decisions every blockchain plan must make: in discovery, network type, chain or platform and compliance; in architecture, on-chain versus off-chain data, keys and custody, upgrades and admin control, integration, testing and audit, and launch",
      svg: () => {
        const d1 = [["Network type", "Public · permissioned · hybrid"], ["Chain or platform", "Users, fees, tools, partners"], ["Compliance", "Licensing, stablecoins, data law"]];
        const d2 = [
          ["On-chain vs off-chain", "Hashes on-chain, records off"],
          ["Keys and custody", "Multisig · MPC · HSM"],
          ["Upgrades and admin", "Immutable or timelocked"],
          ["Integration", "ERP · payments · identity"],
          ["Testing and audit", "Scope, booking, re-audit"],
          ["Launch", "Testnet · capped mainnet"],
        ];
        let body = "";
        body += pill(80, 190, "STEP 1 · DISCOVERY", { size: 15, w: 420, ls: 1 });
        d1.forEach(([t, s], i) => {
          body += box(80, 250 + i * 160, 420, 136, { title: t, sub: s, titleSize: 23, subSize: 17, align: "left", pad: 26, accent: i === 0 });
        });
        body += pill(560, 190, "STEP 2 · ARCHITECTURE", { size: 15, w: 960, ls: 1 });
        d2.forEach(([t, s], i) => {
          const x = 560 + (i % 2) * 490;
          const y = 250 + Math.floor(i / 2) * 160;
          body += box(x, y, 470, 136, { title: t, sub: s, titleSize: 23, subSize: 17, align: "left", pad: 26 });
        });
        return frame({ kicker: K, title: "Nine decisions every plan must make", body });
      },
    },
    // 5 ─ Deliverables
    {
      file: "blockchain-project-plan-deliverables.webp",
      heading: "What a Good Plan Produces",
      placement: 'H2 "What a Good Plan Produces"',
      alt: "Eight documents a complete blockchain project plan produces: problem and scope statement, feasibility finding, architecture decision records, threat model and key plan, integration map, test and audit plan, launch and operations plan, and estimate with milestones",
      svg: () => {
        const docs = [
          ["Scope statement", "What, for whom, out of scope"],
          ["Feasibility finding", "Why blockchain, or why not"],
          ["Decision records", "Options, choice, reason"],
          ["Threat model + keys", "Who signs, how to recover"],
          ["Integration map", "Systems, owners, interfaces"],
          ["Test and audit plan", "Booked early, re-audit budget"],
          ["Launch and operations", "Caps, monitoring, incidents"],
          ["Estimate + milestones", "Tied to the documents"],
        ];
        let body = "";
        docs.forEach(([t, s], i) => {
          const x = 80 + (i % 4) * 370;
          const y = 210 + Math.floor(i / 4) * 290;
          body += rect(x, y, 345, 260, { r: 16, stroke: i === 7 ? "rgba(52,211,153,0.55)" : C.stroke });
          body += rect(x + 28, y + 30, 46, 58, { r: 6, fill: "rgba(245,158,11,0.12)", stroke: C.amber });
          body += text(x + 51, y + 68, String(i + 1), { size: 22, weight: 700, fill: C.amber, anchor: "middle" });
          body += text(x + 28, y + 140, t, { size: 23, weight: 700, maxWidth: 300 });
          body += text(x + 28, y + 184, s, { size: 18, fill: C.muted, maxWidth: 300, lh: 25 });
        });
        return frame({ kicker: K, title: "What a build-ready plan contains", body });
      },
    },
    // 6 ─ Cost and time
    {
      file: "blockchain-planning-cost-and-timeline.webp",
      heading: "How Long Planning Takes and What It Costs",
      placement: 'H2 "How Long Planning Takes and What It Costs"',
      alt: "Blockchain planning cost and time, December 2026: idea validation package $6,000 in 1 week, MVP discovery with architecture document $15,000 in 2 weeks and go-to-market product discovery $20,000 in 4 weeks on one Clutch listing; Clickmasters enterprise use-case assessment $15,000 to $30,000 in 2 to 4 weeks",
      svg: () => {
        const rows = [
          ["Idea validation package", 6, 6, "1 week", C.muted],
          ["MVP discovery + architecture doc", 15, 15, "2 weeks", C.muted],
          ["Go-to-market product discovery", 20, 20, "4 weeks", C.muted],
          ["Clickmasters enterprise use-case assessment", 15, 30, "2–4 weeks", C.amber],
        ];
        let body = "";
        const x0 = 720, scale = 24, top = 220, rh = 130;
        rows.forEach(([label, lo, hi, wk, col], i) => {
          const y = top + i * rh;
          body += text(80, y + 30, label, { size: 21, fill: C.text, maxWidth: 600 });
          body += text(80, y + 62, wk, { size: 18, fill: C.muted });
          body += rect(x0, y + 6, 30 * scale, 52, { r: 10, fill: "rgba(255,255,255,0.04)", stroke: C.stroke });
          if (lo !== hi) body += `<rect x="${x0}" y="${y + 6}" width="${lo * scale}" height="52" rx="10" fill="${col}" opacity="0.35"/>`;
          body += `<rect x="${x0 + (lo === hi ? 0 : lo * scale)}" y="${y + 6}" width="${lo === hi ? hi * scale : (hi - lo) * scale}" height="52" rx="10" fill="${col}" opacity="0.85"/>`;
          body += text(x0 + hi * scale + 16, y + 42, lo === hi ? `$${hi}K` : `$${lo}K–$${hi}K`, { size: 22, weight: 700 });
        });
        body += text(80, 790, "First three rows: one agency's public package listing on Clutch, checked 5 December 2026 (market range, not our prices).", { size: 16, fill: C.muted });
        body += text(80, 818, "Last row: Clickmasters enterprise cost guide. Build costs are priced separately.", { size: 16, fill: C.muted });
        return frame({ kicker: K, title: "What planning costs and how long it takes", body });
      },
    },
    // 7 ─ Where plans go wrong
    {
      file: "where-blockchain-plans-go-wrong.webp",
      heading: "Where Blockchain Plans Go Wrong",
      placement: 'H2 "Where Blockchain Plans Go Wrong"',
      alt: "Where blockchain plans go wrong and what to plan instead: no answer to who else will join, so name the parties first; keys treated as an operations detail, so design signing and recovery; integration left for later, so map systems in discovery; audit booked after the build, so schedule it during architecture; no launch limits, so plan caps and monitoring. In H1 2026 CertiK counted about $152 million lost to code bugs and about $445 million to wallet compromises",
      svg: () => {
        const rows = [
          ["No answer to “who else will join?”", "Name the parties and their reason to join"],
          ["Keys treated as an ops detail", "Design signing, multisig and recovery"],
          ["Integration left for later", "Map ERP, payment, identity systems early"],
          ["Audit booked after the build", "Schedule it while architecture is written"],
          ["No launch limits", "Plan caps and monitoring for the first weeks"],
        ];
        let body = "";
        rows.forEach(([gap, fix], i) => {
          const y = 200 + i * 104;
          body += box(80, y, 520, 84, { title: gap, titleSize: 20, align: "left", pad: 24, stroke: "rgba(248,113,113,0.5)" });
          body += arrow(610, y + 42, 660, y + 42);
          body += box(670, y, 560, 84, { title: fix, titleSize: 20, align: "left", pad: 24, stroke: "rgba(52,211,153,0.5)" });
        });
        body += rect(1270, 200, 250, 500, { r: 16 });
        body += text(1395, 250, "H1 2026 LOSSES", { size: 13, weight: 700, fill: C.amber, ls: 2, anchor: "middle" });
        body += text(1395, 330, "$152M", { size: 40, weight: 700, anchor: "middle" });
        body += text(1395, 362, "code bugs", { size: 17, fill: C.muted, anchor: "middle" });
        body += text(1395, 340 + 150, "$445M", { size: 40, weight: 700, fill: C.red, anchor: "middle" });
        body += text(1395, 372 + 150, "wallet compromises", { size: 17, fill: C.muted, anchor: "middle" });
        body += text(1395, 660, "Source: CertiK", { size: 14, fill: C.muted, anchor: "middle" });
        return frame({ kicker: K, title: "Where plans go wrong, and the fix", body });
      },
    },
    // 8 ─ OG
    {
      file: "og-blockchain-project-planning.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain project planning: discovery, then architecture, then a build-ready plan",
      svg: () => {
        let body = text(80, 220, "Blockchain", { size: 54, weight: 700 });
        body += text(80, 286, "Project Planning", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "From idea to a build-ready plan", { size: 22, fill: C.muted });
        ["Need a blockchain?", "Discovery", "Architecture", "Keys + audit", "Estimate"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 230, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 215 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
