import { C, frame, box, text, pill, timeline } from "../lib.mjs";

const K = "Example Blockchain Engagements";

export default {
  slug: "blockchain-example-engagements",
  contentDir: "blockchain-example-engagements-seo",
  images: [
    {
      file: "example-blockchain-engagements-timeline-and-budget.webp",
      placement: "Hero",
      alt: "Six example blockchain engagements with timeline and typical budget: DeFi lending protocol 4–6 months, $150,000–$300,000; real estate tokenization 3–5 months, $90,000–$180,000; supply chain traceability 4–6 months, $120,000–$250,000; NFT gaming marketplace 3–4 months, $80,000–$160,000; logistics ledger integration 2–3 months, $50,000–$100,000; Web3 wallet 4–6 months, $120,000–$250,000",
      svg: () => {
        const rows = [
          ["DeFi lending protocol", "4–6 months", "$150K–$300K + audit"],
          ["Real estate tokenization", "3–5 months", "$90K–$180K + audit"],
          ["Supply chain traceability", "4–6 months", "$120K–$250K"],
          ["NFT gaming marketplace", "3–4 months", "$80K–$160K + audit"],
          ["Logistics ledger integration", "2–3 months", "$50K–$100K"],
          ["Web3 wallet", "4–6 months", "$120K–$250K + review"],
        ];
        let body = pill(80, 180, "ENGAGEMENT", { size: 14, w: 640, ls: 2 });
        body += pill(740, 180, "TIMELINE TO LAUNCH", { size: 14, w: 330, ls: 2, color: C.blue });
        body += pill(1090, 180, "TYPICAL BUDGET (USD)", { size: 14, w: 430, ls: 2, color: C.green });
        rows.forEach(([e, t, b], i) => {
          const y = 232 + i * 86;
          body += box(80, y, 640, 72, { title: e, titleSize: 21, align: "left", pad: 24, accent: i === 0 });
          body += box(740, y, 330, 72, { title: t, titleSize: 20, align: "left", pad: 24, stroke: "rgba(96,165,250,0.5)" });
          body += box(1090, y, 430, 72, { title: b, titleSize: 20, align: "left", pad: 24, stroke: "rgba(52,211,153,0.5)" });
        });
        body += text(80, 790, "Typical ranges for the build, not quotes. Independent audit fees are paid to the audit firm.", { size: 18, fill: C.muted, maxWidth: 1440 });
        return frame({ kicker: K, title: "Six engagements at a glance", body });
      },
    },
    {
      file: "blockchain-engagement-phases-scoping-to-launch.webp",
      placement: 'H2 "What Every Engagement Includes"',
      alt: "How a blockchain engagement runs: a 2–3 week scoping sprint ends in a written scope and estimate, the build runs in sprints with weekly testnet demos, contracts that hold value go to an independent audit, then a staged mainnet launch and ongoing support",
      svg: () =>
        frame({
          kicker: K,
          title: "From scoping sprint to support",
          subtitle: "Every engagement follows the same six-phase process.",
          body: timeline(
            [
              { kicker: "2–3 WEEKS", title: "Scoping sprint", sub: "Architecture, threat model, estimate", accent: true },
              { kicker: "SPRINTS", title: "Build and test", sub: "Weekly testnet demos, tests in CI" },
              { kicker: "BEFORE MAINNET", title: "Independent audit", sub: "Every finding fixed and re-checked" },
              { kicker: "LAUNCH", title: "Staged launch", sub: "Caps, monitoring, rollback plan" },
              { kicker: "AFTER", title: "Support", sub: "Retainer or dedicated team" },
            ],
            { y: 380, cardH: 160 },
          ),
        }),
    },
    {
      file: "blockchain-engagement-models-fixed-team-retainer.webp",
      placement: 'H2 "How Engagements Are Structured"',
      alt: "Three blockchain engagement models: a phased build with an estimate per phase when the scope can be written down; a dedicated team on a monthly fee for products that keep changing; a retainer for operations, upgrades and monitoring after launch",
      svg: () => {
        const cols = [
          ["Phased build", "When the scope can be written down: a token, an MVP, an integration", "An estimate per phase, agreed after discovery", C.amber],
          ["Dedicated team", "For a product that will keep changing after launch", "Monthly fee for an agreed team", C.blue],
          ["Retainer", "Operations, upgrades and monitoring after launch", "Monthly fee", C.green],
        ];
        let body = "";
        cols.forEach(([t, w, p, col], i) => {
          const x = 80 + i * 490;
          body += pill(x, 200, t.toUpperCase(), { size: 15, color: col, fill: "rgba(255,255,255,0.03)", w: 460, ls: 2 });
          body += box(x, 258, 460, 200, { title: "When it fits", sub: w, align: "left", titleSize: 20, subSize: 18, pad: 26, stroke: col, accent: i === 0 });
          body += box(x, 476, 460, 170, { title: "How it is priced", sub: p, align: "left", titleSize: 20, subSize: 18, pad: 26, stroke: col });
        });
        body += text(80, 740, "Many clients start with a phased build and move to a team or retainer after launch.", { size: 19, fill: C.muted, maxWidth: 1440 });
        return frame({ kicker: K, title: "Three engagement models", body });
      },
    },
    {
      file: "what-changes-blockchain-project-budget.webp",
      placement: 'H2 "What Changes the Budget"',
      alt: "Six factors that change a blockchain project budget: amount of custom contract logic, value at risk, chains and languages, user-facing apps, integrations, and compliance requirements",
      svg: () => {
        const items = [
          ["Custom contract logic", "Versus audited libraries"],
          ["Value at risk", "Sets the depth of testing and audit"],
          ["Chains and languages", "Rust and Solana audits cost more"],
          ["User-facing apps", "Web, mobile, admin console"],
          ["Integrations", "KYC, payments, oracles, partners"],
          ["Compliance", "Transfer rules, screening, reporting"],
        ];
        let body = "";
        items.forEach(([t, s], i) => {
          const col = i % 3, row = Math.floor(i / 3);
          body += box(80 + col * 490, 220 + row * 220, 460, 190, { title: `${i + 1}. ${t}`, sub: s, align: "left", titleSize: 23, subSize: 18, pad: 30, accent: i === 0 });
        });
        return frame({ kicker: K, title: "What changes the budget", body });
      },
    },
    {
      file: "og-blockchain-example-engagements.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Example blockchain engagements: scope, team, timeline and budget for six typical projects",
      svg: () => {
        let body = text(80, 220, "Example Blockchain", { size: 54, weight: 700 });
        body += text(80, 286, "Engagements", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Scope · Team · Timeline · Budget", { size: 22, fill: C.muted });
        ["DeFi", "Tokenization", "Supply chain", "NFT gaming", "Logistics", "Wallet"].forEach((l, i) => {
          body += box(80 + (i % 3) * 230, 400 + Math.floor(i / 3) * 80, 210, 64, { title: l, titleSize: 18, accent: i === 0 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
