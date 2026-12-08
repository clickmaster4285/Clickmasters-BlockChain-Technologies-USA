import { C, frame, box, text, pill, rect, stack, timeline } from "../lib.mjs";

const K = "Blockchain Development Process";

/** Column board: labelled columns of cards. */
function board(cols, top = 200, cardH = 165, colW = 460, step = 490) {
  let body = "";
  cols.forEach((c, i) => {
    const x = 80 + i * step;
    body += pill(x, top, c.label, { size: 15, color: c.col, fill: "rgba(255,255,255,0.03)", w: colW, ls: 2 });
    c.items.forEach(([t, sub], j) => {
      body += box(x, top + 58 + j * (cardH + 18), colW, cardH, {
        title: t,
        sub,
        align: "left",
        titleSize: 22,
        subSize: 18,
        pad: 24,
        stroke: c.col,
        accent: c.accent && j === 0,
      });
    });
  });
  return body;
}

/** Horizontal bar with a label on the left. */
function bar(y, label, value, frac, max, o = {}) {
  let s = text(80, y + 30, label, { size: 20, weight: 600 });
  s += rect(520, y, 900, 44, { fill: "rgba(255,255,255,0.03)", r: 8 });
  s += rect(520, y, Math.max(8, (900 * frac) / max), 44, { fill: o.fill ?? C.amberDim, stroke: o.stroke ?? C.amber, r: 8 });
  s += text(1440, y + 30, value, { size: 20, weight: 700, fill: o.col ?? C.amber });
  return s;
}

export default {
  slug: "blockchain-development-process",
  contentDir: "blockchain-development-process-hub-seo",
  images: [
    {
      file: "blockchain-development-process-six-phases.webp",
      placement: "Hero",
      alt: "The blockchain development process in six phases: discovery and feasibility, architecture and threat model, an optional proof of concept, build and test, audit and launch, then operate and evolve, with a written exit gate after each phase",
      svg: () =>
        frame({
          kicker: K,
          title: "Six phases from idea to mainnet",
          subtitle: "Each phase ends with outputs you can review and a written gate.",
          body: timeline(
            [
              { kicker: "1–3 WEEKS", title: "Discovery", sub: "Should this be on-chain? Scope, risks, recommendation" },
              { kicker: "2–8 WEEKS", title: "Architecture", sub: "Decision records, threat model, key plan, quote", accent: true },
              { kicker: "3–6 WEEKS", title: "Proof of concept", sub: "Optional: test the riskiest assumption" },
              { kicker: "2–6 MONTHS", title: "Build and test", sub: "Sprints, testnet releases, invariant and fuzz tests" },
              { kicker: "3–10 WEEKS", title: "Audit and launch", sub: "Independent audit, fix review, staged launch" },
              { kicker: "ONGOING", title: "Operate", sub: "Monitoring, incidents, upgrades, re-audits" },
            ],
            { y: 360, cardH: 190 },
          ) + text(80, 720, "Typical lengths for one product on one chain. Every upgrade repeats build, test and review at a smaller scale.", { size: 18, fill: C.muted, maxWidth: 1400 }),
        }),
    },
    {
      file: "blockchain-development-phase-exit-gates.webp",
      placement: 'H2 "The Six Phases at a Glance"',
      alt: "Exit gates between blockchain development phases: business case accepted before architecture; design questions closed and a written scope and estimate before build; code frozen with passing invariant and fuzz suites before audit; no open critical or high findings, keys in a multisig and monitoring live before mainnet",
      svg: () => {
        const gates = [
          ["Discovery → Architecture", "Business case accepted, or a decision not to build"],
          ["Architecture → Build", "Custody, upgrade and data questions closed; scope and estimate agreed"],
          ["Proof of concept → Build", "Riskiest assumption proven, or scope changed"],
          ["Build → Audit", "Code frozen at a tag; invariant and fuzz suites pass; evidence ready"],
          ["Audit → Mainnet", "No open critical or high findings; keys in multisig; monitoring live"],
        ];
        let body = "";
        gates.forEach(([t, s], i) => {
          const y = 200 + i * 112;
          body += pill(80, y + 26, `GATE ${i + 1}`, { size: 15, w: 120, ls: 2 });
          body += box(230, y, 1290, 92, { title: t, sub: s, align: "left", titleSize: 22, subSize: 18, pad: 26, accent: i === 4 });
        });
        return frame({ kicker: K, title: "What must be true before the next phase", body });
      },
    },
    {
      file: "blockchain-architecture-phase-deliverables.webp",
      placement: 'H2 "2. Architecture and Threat Model"',
      alt: "Architecture phase deliverables: architecture decision records for network, data placement and contracts; a threat model with trust boundaries; a key and admin-role matrix; contract interface specifications; a written scope and an estimate per phase",
      svg: () => {
        let body = board([
          { label: "DECISIONS", col: C.amber, accent: true, items: [["Decision records", "Network, data placement, contracts, upgrades"], ["System diagrams", "Contracts, services, indexer, wallets"]] },
          { label: "RISKS", col: C.red, items: [["Threat model", "Trust boundaries and attack paths"], ["Key and role matrix", "Who signs what, with which threshold"]] },
          { label: "PLAN", col: C.green, items: [["Interface specs", "Functions, events, errors"], ["Estimate", "Written scope and an estimate per phase"]] },
        ], 210, 190);
        body += text(80, 740, "Nothing moves to build until custody, upgrades and data placement are decided and written down.", { size: 19, fill: C.text, maxWidth: 1440 });
        return frame({ kicker: K, title: "What the architecture phase produces", body });
      },
    },
    {
      file: "blockchain-build-and-test-sprint-loop.webp",
      placement: 'H2 "4. Build and Test"',
      alt: "Build and test sprint loop: write the rules the contracts must keep, build contracts and apps, peer review, a CI pipeline running tests, static analysis and gas reports, fuzz and invariant campaigns, then a testnet release and demo at the end of each sprint",
      svg: () =>
        frame({
          kicker: K,
          title: "Each sprint ends with a testnet release",
          subtitle: "Tests are written with the code, starting from the rules the system must keep.",
          body: timeline(
            [
              { kicker: "SPEC", title: "Rules first", sub: "Invariants from the threat model", accent: true },
              { kicker: "BUILD", title: "Contracts and apps", sub: "Short sprints" },
              { kicker: "REVIEW", title: "Peer review", sub: "Every change" },
              { kicker: "CI", title: "Pipeline", sub: "Tests, static analysis, gas" },
              { kicker: "ATTACK", title: "Fuzz campaigns", sub: "Random call sequences" },
              { kicker: "SHIP", title: "Testnet demo", sub: "Working software you can use" },
            ],
            { y: 360, cardH: 190 },
          ),
        }),
    },
    {
      file: "smart-contract-audit-to-mainnet-launch-steps.webp",
      placement: 'H2 "5. Audit and Launch"',
      alt: "From audit to mainnet: book the audit during architecture, freeze code, independent audit, fixes and fix review, launch rehearsal on a testnet with multisig and timelock, then a staged mainnet launch with low limits raised over time",
      svg: () =>
        frame({
          kicker: K,
          title: "From frozen code to a staged mainnet launch",
          subtitle: "Most DeFi audits cost $25,000–$100,000; each re-audit pass $5,000–$20,000 (Sherlock, 2026).",
          body: timeline(
            [
              { kicker: "PHASE 2", title: "Book auditor", sub: "Slots fill weeks ahead" },
              { kicker: "FREEZE", title: "Tagged commit", sub: "Docs and test evidence" },
              { kicker: "AUDIT", title: "Independent review", sub: "We do not audit our own code", accent: true },
              { kicker: "FIX", title: "Fix review", sub: "Every finding re-checked" },
              { kicker: "REHEARSE", title: "Testnet launch", sub: "Multisig, timelock, alerts" },
              { kicker: "LAUNCH", title: "Staged limits", sub: "Raised as the system proves itself" },
            ],
            { y: 360, cardH: 190 },
          ),
        }),
    },
    {
      file: "blockchain-losses-code-bugs-vs-key-compromise-2026.webp",
      placement: 'H2 "Security Runs Through Every Phase"',
      alt: "CertiK H1 2026: code vulnerabilities caused 204 of 344 incidents but about $152 million of $1.32 billion lost, while 33 wallet compromises caused about $445 million and 63 phishing incidents about $366 million; TRM Labs attributed about 76% of H1 2026 losses to infrastructure compromise",
      svg: () => {
        let body = text(80, 215, "Losses, H1 2026 (CertiK)", { size: 22, weight: 700, fill: C.muted });
        body += bar(240, "Wallet compromise (33 incidents)", "$445M", 445, 445);
        body += bar(310, "Phishing (63 incidents)", "$366M", 366, 445);
        body += bar(380, "Code vulnerabilities (204 incidents)", "$152M", 152, 445, { fill: "rgba(96,165,250,0.15)", stroke: C.blue, col: C.blue });
        body += box(80, 480, 700, 220, { title: "Code bugs: most incidents", sub: "204 of 344 incidents (59%) but about 11.5% of losses. Tests and audits target these.", align: "left", titleSize: 24, subSize: 19, pad: 30, stroke: C.blue });
        body += box(820, 480, 700, 220, { title: "Keys and infrastructure: most money", sub: "TRM Labs: about 76% of H1 2026 losses came from infrastructure compromise. Architecture and operations target these.", align: "left", titleSize: 24, subSize: 19, pad: 30, accent: true });
        return frame({ kicker: K, title: "Why security cannot wait for the audit", body });
      },
    },
    {
      file: "blockchain-development-timeline-by-project-type.webp",
      placement: 'H2 "How Long Blockchain Development Takes"',
      alt: "Typical blockchain development timelines: feasibility and architecture 2–8 weeks; proof of concept 4–10 weeks; MVP 2–4 months; production platform with an independent audit 4–9 months; enterprise or consortium network 6–12 months or more",
      svg: () => {
        const rows = [
          ["Feasibility and architecture", "2–8 weeks", 0.5, 2],
          ["Proof of concept", "4–10 weeks", 1, 2.5],
          ["MVP", "2–4 months", 2, 4],
          ["Production platform + audit", "4–9 months", 4, 9],
          ["Enterprise or consortium", "6–12+ months", 6, 12],
        ];
        let body = "";
        const x0 = 520, W = 840, max = 12;
        for (let m = 0; m <= 12; m += 3) {
          const x = x0 + (W * m) / max;
          body += `<line x1="${x}" y1="200" x2="${x}" y2="700" stroke="${C.stroke}" stroke-dasharray="3 6"/>`;
          body += text(x, 730, `${m} mo`, { size: 16, fill: C.muted, anchor: "middle" });
        }
        rows.forEach(([l, v, a, b], i) => {
          const y = 220 + i * 95;
          body += text(80, y + 34, l, { size: 21, weight: 600 });
          body += rect(x0 + (W * a) / max, y, Math.max(30, (W * (b - a)) / max), 52, { fill: C.amberDim, stroke: C.amber, r: 10, sw: i === 3 ? 2.5 : 1.5 });
          body += text(x0 + (W * b) / max + 14, y + 34, v, { size: 18, weight: 700, fill: C.amber });
        });
        return frame({ kicker: K, title: "How long blockchain development takes", subtitle: "Ranges from discovery to launch; not quotes.", body });
      },
    },
    {
      file: "blockchain-process-guide-by-project-type.webp",
      placement: 'H2 "How the Process Changes by Project Type"',
      alt: "Which process guide to read by project type: DeFi protocol (DeFi security, oracle integration); crypto exchange (matching engine, key management); asset tokenization (legal structure); enterprise network (governance, consensus); DAO (governance design); bridge (cross-chain architecture); NFT platform (royalty mechanics)",
      svg: () => {
        const rows = [
          ["DeFi protocol", "Oracle and economic attacks", "DeFi security · Oracle integration"],
          ["Crypto exchange", "Matching and hot wallets", "Matching engine · Key management"],
          ["Asset tokenization", "Legal structure", "Tokenization legal structure"],
          ["Enterprise network", "Governance between firms", "Enterprise governance · Consensus"],
          ["DAO", "Governance capture", "DAO governance design"],
          ["Bridge or multi-chain", "Message verification", "Cross-chain bridge architecture"],
          ["NFT platform", "Royalty behavior", "NFT royalty mechanics"],
        ];
        let body = pill(80, 192, "PROJECT", { size: 14, w: 360, ls: 2 });
        body += pill(460, 192, "MAIN RISK", { size: 14, w: 460, ls: 2, color: C.blue, fill: "rgba(96,165,250,0.1)" });
        body += pill(940, 192, "READ NEXT", { size: 14, w: 580, ls: 2, color: C.green, fill: "rgba(74,222,128,0.1)" });
        rows.forEach(([p, r, g], i) => {
          const y = 240 + i * 72;
          body += box(80, y, 360, 62, { title: p, titleSize: 19, align: "left", pad: 20, accent: i === 0 });
          body += box(460, y, 460, 62, { sub: r, subSize: 17, align: "left", pad: 20 });
          body += box(940, y, 580, 62, { sub: g, subSize: 17, align: "left", pad: 20, stroke: "rgba(74,222,128,0.45)" });
        });
        return frame({ kicker: K, title: "Same six phases, different critical path", body });
      },
    },
    {
      file: "og-blockchain-development-process.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain development process in six phases: discovery, architecture, proof of concept, build and test, audit and launch, operate",
      svg: () => {
        let body = text(80, 220, "Blockchain", { size: 54, weight: 700 });
        body += text(80, 286, "Development Process", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Six phases · Exit gates · Timelines · Costs", { size: 22, fill: C.muted });
        ["Discover", "Architect", "Prove", "Build", "Audit", "Operate"].forEach((l, i) => {
          body += box(80 + (i % 3) * 230, 400 + Math.floor(i / 3) * 80, 210, 64, { title: l, titleSize: 18, accent: i === 1 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
