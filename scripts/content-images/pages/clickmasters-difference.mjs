import { C, frame, box, text, pill, rect, arrow, timeline } from "../lib.mjs";

const K = "The ClickMasters Difference";

export default {
  slug: "clickmasters-difference",
  contentDir: "clickmasters-difference-seo",
  images: [
    // 1 ─ Hero
    {
      file: "clickmasters-difference-hub.webp",
      placement: "Hero",
      alt: "What makes the difference in a blockchain development partner: how it delivers, with engineers and one accountable project lead; what it can build, from planning to Web3 apps; and what it builds with, established tools chosen per project; security runs through all three",
      svg: () => {
        let body = "";
        body += text(80, 236, "How a partner works", { size: 48, weight: 700 });
        body += text(80, 296, "decides the result", { size: 48, weight: 700, fill: C.amber });
        body += text(80, 352, "Who writes the code, when security starts,\nhow tools are chosen and who answers\nfor the system after launch.", {
          size: 20,
          fill: C.muted,
          lh: 29,
        });
        ["Since 2014", "1,000+ projects", "One project lead"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 260 });
        });
        const areas = [
          ["How we deliver", "Engineers own the work;\none lead, scope to support"],
          ["What we build", "Planning, contracts,\nsecurity, Web3 apps"],
          ["What we build with", "Established tools,\nchosen per project"],
        ];
        areas.forEach(([t, s], i) => {
          body += box(700, 170 + i * 150, 840, 128, { title: t, sub: s, titleSize: 24, subSize: 17, accent: i === 0, align: "left", pad: 28 });
        });
        body += rect(660, 170, 14, 428, { r: 7, fill: C.green, stroke: C.green });
        body += text(640, 640, "Security runs through all three", { size: 18, weight: 700, fill: C.green });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ At a glance
    {
      file: "clickmasters-difference-three-areas.webp",
      heading: "Our Difference at a Glance",
      placement: 'H2 "Our Difference at a Glance"',
      alt: "Our difference at a glance in three areas: how we deliver, with engineers and architects owning the work and one project lead from discovery to support; what we can build, covering planning and architecture, smart contracts, security readiness and Web3 apps; what we build with, established chains, languages, audited libraries and test tools chosen per project",
      svg: () => {
        let body = "";
        const cols = [
          ["HOW WE DELIVER", "Engineers own the work", ["Architects on the first call", "One project lead throughout", "Review and tests in every build"], "Check: who is named on the proposal"],
          ["WHAT WE CAN BUILD", "Four connected areas", ["Planning and architecture", "Smart contract engineering", "Security and audit readiness", "Web3 apps and infrastructure"], "Check: comparable past work"],
          ["WHAT WE BUILD WITH", "Tools chosen per project", ["EVM chains, Solana, permissioned", "Solidity, Vyper, Rust, Go", "OpenZeppelin, Hardhat, Foundry"], "Check: why each tool was picked"],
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
        return frame({ kicker: K, title: "Three areas, each with its own detail page", body });
      },
    },
    // 3 ─ What separates partners
    {
      file: "what-separates-blockchain-development-partners.webp",
      heading: "What Separates Blockchain Development Partners",
      placement: 'H2 "What Separates Blockchain Development Partners"',
      alt: "Six things that separate blockchain development partners, with the warning sign for each: who writes the code, not sales only; when security starts, at design, not an audit at the end; keys and admin control, multisig and timelocks, not one wallet; decisions on paper, not only on calls; testing depth, fuzz and invariant tests delivered with the code; after launch, named support, not on request. In H1 2026 CertiK counted about $445 million lost to 33 wallet compromises and about $152 million to 204 code incidents",
      svg: () => {
        let body = "";
        const rows = [
          ["Who writes the code", "Named engineers you can review", "Sales only; freelancers"],
          ["When security starts", "Threat model from design", "Audit at the end"],
          ["Keys and admin control", "Multisig, timelocks, recovery", "One wallet controls all"],
          ["Decisions on paper", "Written decision records", "Explained only on calls"],
          ["Testing depth", "Fuzz + invariant tests delivered", "Tests not in deliverables"],
          ["After launch", "Named support and monitoring", "Support on request"],
        ];
        body += text(100, 200, "WHAT MATTERS", { size: 13, weight: 700, fill: C.muted, ls: 2 });
        body += text(470, 200, "STRONG PARTNER", { size: 13, weight: 700, fill: C.green, ls: 2 });
        body += text(880, 200, "WARNING SIGN", { size: 13, weight: 700, fill: C.red, ls: 2 });
        rows.forEach(([a, b, c], i) => {
          const y = 220 + i * 82;
          body += rect(80, y, 1140, 68, { r: 12 });
          body += text(100, y + 42, a, { size: 20, weight: 700 });
          body += text(470, y + 42, b, { size: 18, fill: C.green });
          body += text(880, y + 42, c, { size: 18, fill: C.red });
        });
        body += rect(1260, 220, 260, 478, { r: 16 });
        body += text(1390, 270, "H1 2026 LOSSES", { size: 13, weight: 700, fill: C.amber, ls: 2, anchor: "middle" });
        body += text(1390, 350, "$445M", { size: 40, weight: 700, fill: C.red, anchor: "middle" });
        body += text(1390, 382, "33 wallet compromises", { size: 16, fill: C.muted, anchor: "middle" });
        body += text(1390, 500, "$152M", { size: 40, weight: 700, anchor: "middle" });
        body += text(1390, 532, "204 code incidents", { size: 16, fill: C.muted, anchor: "middle" });
        body += text(1390, 660, "Source: CertiK", { size: 14, fill: C.muted, anchor: "middle" });
        return frame({ kicker: K, title: "What separates blockchain development partners", body });
      },
    },
    // 4 ─ Security in every step
    {
      file: "security-built-into-every-step.webp",
      heading: "Security Built Into Every Step",
      placement: 'H2 "Security Built Into Every Step"',
      alt: "Security built into every step of a blockchain build: design, with a threat model and a plan for keys, admin roles and upgrades; build, with internal code review and fuzz and invariant testing; audit readiness, with documented code and tests for an independent auditor, then fixes; launch, with staged release, limits and monitoring",
      svg: () =>
        frame({
          kicker: K,
          title: "Security is a process, not a final step",
          subtitle: "Following NIST's Secure Software Development Framework (SP 800-218): practices built into each stage",
          body:
            timeline(
              [
                { title: "Design", sub: "Threat model per contract;\nkeys, admin roles and\nupgrade plan", accent: true },
                { title: "Build", sub: "Internal review on every\nchange; fuzz and\ninvariant tests" },
                { title: "Audit readiness", sub: "Documented code and tests\nfor an independent\nauditor, then fixes" },
                { title: "Launch", sub: "Staged release with\nlimits and monitoring\nfor the first weeks" },
              ],
              { y: 340, cardH: 190 },
            ) +
            text(80, 800, "We prepare code for an independent audit; our own review is not presented as one.", { size: 17, fill: C.muted }),
        }),
    },
    // 5 ─ Check any partner's claims
    {
      file: "how-to-check-a-blockchain-partners-claims.webp",
      heading: "How to Check Any Partner's Claims",
      placement: "H2 \"How to Check Any Partner's Claims\"",
      alt: "Six pieces of evidence to request from any blockchain development partner: code and tests, independent audit history, an example decision record, client references, the named people who will do the work, and written post-launch support terms",
      svg: () => {
        let body = "";
        const items = [
          ["Code and tests", "A sample repository with its test suite"],
          ["Audit history", "Independent reports on code they wrote"],
          ["A decision record", "How a chain, custody or upgrade choice was made"],
          ["References", "Clients from a project like yours"],
          ["Named people", "Who leads, writes and reviews your code"],
          ["Support terms", "Who responds in the first weeks after launch"],
        ];
        items.forEach(([t, s], i) => {
          const x = 80 + (i % 2) * 730;
          const y = 200 + Math.floor(i / 2) * 190;
          body += box(x, y, 700, 160, { title: t, sub: s, titleSize: 26, subSize: 18, align: "left", pad: 32, accent: i === 0 });
        });
        return frame({ kicker: K, title: "Ask for evidence, not adjectives", body });
      },
    },
    // 6 ─ OG
    {
      file: "og-clickmasters-difference.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "The ClickMasters difference: what to expect from a blockchain development partner",
      svg: () => {
        let body = text(80, 220, "The ClickMasters", { size: 54, weight: 700 });
        body += text(80, 286, "Difference", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "What to expect from a blockchain development partner", { size: 22, fill: C.muted });
        ["Engineers first", "Security by design", "Right tools", "One team", "Evidence"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 230, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 215 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
