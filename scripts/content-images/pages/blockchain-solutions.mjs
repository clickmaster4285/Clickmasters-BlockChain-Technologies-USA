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
  decisionChain,
  timeline,
  linesOf,
} from "../lib.mjs";

const K = "Blockchain Solutions";

/** Row(s) of pills that wrap inside a given width. Returns { svg, height }. */
function pillFlow(x, y, w, labels, o = {}) {
  const size = o.size ?? 14;
  const gapX = o.gapX ?? 10;
  const gapY = o.gapY ?? 12;
  const ph = size + 16;
  let cx = x,
    cy = y,
    s = "";
  labels.forEach((l, i) => {
    const pw = l.length * size * 0.62 + 30;
    if (cx + pw > x + w && cx > x) {
      cx = x;
      cy += ph + gapY;
    }
    const col = o.colorOf ? o.colorOf(i) : C.amber;
    s += pill(cx, cy, l, {
      size,
      w: pw,
      color: col,
      fill: col === C.amber ? C.amberDim : "rgba(96,165,250,0.12)",
    });
    if (o.arrows && i < labels.length - 1) {
      const nextW = labels[i + 1].length * size * 0.62 + 30;
      if (cx + pw + gapX + nextW <= x + w)
        s += arrow(cx + pw + 3, cy + ph / 2, cx + pw + gapX - 3, cy + ph / 2, {
          sw: 2,
        });
    }
    cx += pw + gapX;
  });
  return { svg: s, height: cy - y + ph };
}

const NEEDS = [
  ["Strategy & consulting", "Decide whether blockchain fits"],
  ["Smart contracts", "Automate agreements between parties"],
  ["Enterprise blockchain", "Share trusted records across organizations"],
  ["Asset tokenization", "Tokenize real-world assets"],
  ["Wallets & crypto payments", "Hold, send and accept digital assets"],
  ["DeFi protocols", "Build decentralized financial products"],
  ["Crypto exchanges", "Operate a digital-asset trading venue"],
  ["Web3 apps, NFTs & games", "Create digital ownership and Web3 experiences"],
  ["Security, testing & launch", "Test, secure and launch with confidence"],
];

const INDUSTRY_PILLS = [
  "Financial services",
  "Banks",
  "Supply chain & logistics",
  "Healthcare",
  "Real estate",
  "Insurance",
  "Energy",
  "Gaming & media",
  "Government",
  "Small business",
];

const STAGES = [
  "Still deciding",
  "Planning the build",
  "Ready to build",
  "Preparing to launch",
  "Running in production",
];

export default {
  slug: "blockchain-solutions",
  contentDir: "blockchain-solutions-hub-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-solutions-by-need-industry-and-stage.webp",
      placement: "Hero",
      alt: "Blockchain solutions hub: start from your problem, then browse by business need, industry or project stage",
      svg: () => {
        let body = "";
        // Left: start node
        body += box(80, 336, 420, 210, {
          kicker: "START HERE",
          title: "The problem you need to solve",
          sub: "Not a particular network or technology",
          accent: true,
          titleSize: 28,
          subSize: 17,
          pad: 28,
        });
        body += box(80, 610, 420, 150, {
          kicker: "ALSO ASK",
          title: "Is blockchain the right tool?",
          sub: "Sometimes a conventional database is the better choice.",
          dash: "7 6",
          titleSize: 21,
          subSize: 16,
          pad: 24,
        });
        // Right: three axes
        const cards = [
          {
            k: "BY BUSINESS NEED",
            t: "The job the solution does",
            items: NEEDS.map((n) => n[0]),
          },
          { k: "BY INDUSTRY", t: "Your sector", items: INDUSTRY_PILLS },
          {
            k: "BY PROJECT STAGE",
            t: "Where your project is today",
            items: STAGES,
            arrows: true,
          },
        ];
        const cx0 = 640,
          cw = 880,
          ys = [190, 432, 634],
          chs = [222, 182, 182];
        cards.forEach((c, i) => {
          const y = ys[i],
            ch = chs[i];
          body += rect(cx0, y, cw, ch, { r: 16 });
          body += text(cx0 + 28, y + 36, c.k, {
            size: 13,
            weight: 700,
            fill: C.amber,
            ls: 2,
          });
          body += text(cx0 + 28, y + 68, c.t, { size: 23, weight: 700 });
          body += pillFlow(cx0 + 28, y + 88, cw - 56, c.items, {
            size: 13.5,
            gapX: c.arrows ? 26 : 10,
            arrows: c.arrows,
          }).svg;
          body += path(
            [
              [500, 441],
              [570, 441],
              [570, y + ch / 2],
              [cx0 - 4, y + ch / 2],
            ],
            { sw: 2.5 },
          );
        });
        return frame({
          kicker: K,
          title: "Blockchain solutions, organized by what you need",
          subtitle:
            "Browse by business need, industry or project stage, then go to the page that covers it in detail.",
          body,
        });
      },
    },
    // 2 ─ By business need
    {
      file: "blockchain-solutions-by-business-need-map.webp",
      placement: '"Find a solution by business need"',
      alt: "Nine blockchain solution areas by business need, from deciding whether blockchain fits to secure launch",
      svg: () => {
        const subs = [
          "Consulting · Blockchain vs traditional database · Business case guide",
          "Smart contract development · Design patterns · Upgrade patterns",
          "Enterprise blockchain · Hyperledger Fabric setup · Governance",
          "Tokenization platforms · Real estate · Private credit · Commodities",
          "Wallet development · Payment gateways · Social recovery · Hardware wallets",
          "DeFi development · MEV protection · Stablecoin mechanisms · Protocol security",
          "Exchange development · KYC/AML pipelines · Cold storage · Regulatory strategy",
          "Web3 development · NFTs · GameFi · Gaming economy design · Web3 mobile apps",
          "QA testing · Audit process · Security checklist · Monitoring · Disaster recovery",
        ];
        let body = "";
        const x0 = 80,
          y0 = 196,
          gx = 24,
          gy = 20,
          w = (1440 - 2 * gx) / 3,
          h = 196;
        NEEDS.forEach(([cat, job], i) => {
          const col = i % 3,
            row = Math.floor(i / 3);
          const x = x0 + col * (w + gx),
            y = y0 + row * (h + gy);
          body += rect(x, y, w, h, {
            r: 16,
            fill: i === 0 ? "#1f2033" : C.card,
            stroke: i === 0 ? C.amber : C.stroke,
            sw: i === 0 ? 2 : 1.5,
          });
          body += numCircle(x + 40, y + 42, i + 1, { r: 19 });
          body += text(x + 74, y + 47, cat.toUpperCase(), {
            size: 13,
            weight: 700,
            fill: C.amber,
            ls: 1.5,
          });
          body += text(x + 24, y + 98, job, {
            size: 21,
            weight: 700,
            maxWidth: w - 48,
            lh: 26,
          });
          body += text(x + 24, y + (linesOf(job, w - 48, 21) > 1 ? 160 : 140), subs[i], {
            size: 15,
            fill: C.muted,
            maxWidth: w - 48,
            lh: 20,
          });
        });
        return frame({
          kicker: K,
          title: "Find a solution by business need",
          subtitle:
            "Each area is a type of work, not a product. Most projects combine more than one.",
          body,
        });
      },
    },
    // 3 ─ By industry
    {
      file: "blockchain-solutions-by-industry.webp",
      placement: '"Find a solution by industry"',
      alt: "Blockchain use cases by industry: finance, banks, supply chain, healthcare, real estate, insurance, energy, more",
      svg: () => {
        const items = [
          ["Financial services", "Settlement, payments and tokenized assets"],
          ["Banks", "Digital-asset strategy for regulated banks"],
          ["Supply chain & logistics", "Traceability and provenance across suppliers"],
          ["Healthcare", "Data exchange and supply integrity, with personal data kept off-chain"],
          ["Real estate", "Tokenization, escrow and ownership records"],
          ["Insurance", "Claims and reconciliation between parties"],
          ["Energy", "Certificates and energy-related records"],
          ["Gaming & media", "Digital items and rights"],
          ["Government", "Records and procurement"],
          ["Small business", "Payments and loyalty"],
        ];
        let body = "";
        // Building blocks band
        body += rect(80, 196, 1440, 76, { r: 14, fill: "rgba(21,31,54,0.7)" });
        body += text(108, 242, "SAME BUILDING BLOCKS", {
          size: 13,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        body += pillFlow(
          330,
          219,
          1170,
          ["Smart contracts", "Wallets & payments", "Tokenization", "Shared records", "Security & testing"],
          { size: 14, gapX: 14 },
        ).svg;
        body += text(800, 312, "…show up differently in each sector", {
          size: 18,
          fill: C.muted,
          anchor: "middle",
          italic: true,
        });
        const x0 = 80,
          y0 = 350,
          gx = 20,
          gy = 20,
          w = (1440 - 4 * gx) / 5,
          h = 190;
        items.forEach(([t, d], i) => {
          const col = i % 5,
            row = Math.floor(i / 5);
          const x = x0 + col * (w + gx),
            y = y0 + row * (h + gy);
          body += rect(x, y, w, h, { r: 16 });
          body += `<rect x="${x}" y="${y}" width="${w}" height="5" rx="2" fill="${C.amber}" opacity="0.7"/>`;
          body += text(x + 22, y + 52, t, {
            size: 21,
            weight: 700,
            maxWidth: w - 44,
            lh: 26,
          });
          body += text(x + 22, y + (linesOf(t, w - 44, 21) > 1 ? 118 : 92), d, {
            size: 16,
            fill: C.muted,
            maxWidth: w - 44,
            lh: 22,
          });
        });
        return frame({
          kicker: K,
          title: "Find a solution by industry",
          subtitle:
            "Industry guides cover typical use cases, integrations and constraints.",
          body,
        });
      },
    },
    // 4 ─ By project stage
    {
      file: "blockchain-solutions-by-project-stage-timeline.webp",
      placement: '"Find a solution by project stage"',
      alt: "Five project stages for blockchain solutions: still deciding, planning, ready to build, launch and production",
      svg: () => {
        const steps = [
          {
            title: "Still deciding",
            sub: "Test whether blockchain fits, and which kind of network, before you plan a build.",
            links: ["Blockchain consulting", "Blockchain vs traditional database", "Public, private and consortium blockchains"],
          },
          {
            title: "Planning the build",
            sub: "Turn the decision into a business case, an architecture and a specification vendors can quote against.",
            links: ["Business case guide", "Architecture design", "Technical specification guide", "Vendor evaluation framework"],
          },
          {
            title: "Ready to build",
            sub: "Choose a delivery partner or add specialists to your team.",
            links: ["Blockchain development services", "Development for startups", "Hire blockchain developers"],
          },
          {
            title: "Preparing to launch",
            sub: "Plan testing, an independent security review and launch checks before value is at risk.",
            links: ["Blockchain QA testing", "Smart contract audit process", "Pre-launch security checklist"],
          },
          {
            title: "Running in production",
            sub: "Keep a live system observable, upgradeable and recoverable.",
            links: ["Blockchain monitoring", "Upgrade patterns", "Disaster recovery planning"],
            accent: true,
          },
        ];
        const y = 262,
          cardTop = y + 48,
          cardH = 460;
        let body = timeline(
          steps.map((s) => ({ title: s.title, sub: s.sub, accent: s.accent, titleSize: 20 })),
          { y, cardH },
        );
        const gap = 1440 / 5;
        steps.forEach((st, i) => {
          const bx = 80 + gap * i + 8;
          const bw = gap - 16;
          const ly = cardTop + 236;
          body += `<line x1="${bx + 16}" y1="${ly - 34}" x2="${bx + bw - 16}" y2="${ly - 34}" stroke="${C.stroke}" stroke-width="1.5"/>`;
          body += text(bx + 16, ly - 4, "WHERE TO GO", {
            size: 12,
            weight: 700,
            fill: C.amber,
            ls: 2,
          });
          let cy = ly + 30;
          st.links.forEach((l) => {
            body += `<circle cx="${bx + 21}" cy="${cy - 5}" r="3.5" fill="${C.amber}"/>`;
            const t = text(bx + 34, cy, l, {
              size: 15,
              maxWidth: bw - 50,
              lh: 20,
            });
            body += t;
            cy += (t.match(/<tspan/g) || []).length * 20 + 10;
          });
        });
        return frame({
          kicker: K,
          title: "Find a solution by project stage",
          subtitle: "Pick the stage your project is at today and go straight to the right guide.",
          body,
        });
      },
    },
    // 5 ─ When blockchain isn't the right tool
    {
      file: "when-blockchain-isnt-the-right-tool-decision-flow.webp",
      placement: '"When blockchain isn\'t the right tool"',
      alt: "Decision flow: four checks showing when a conventional database fits better than a blockchain",
      svg: () => {
        const steps = [
          {
            q: "Can one organization be trusted to run the system?",
            yes: "No",
            no: "Yes",
            out: "Use a conventional database",
            outSub: "Access controls and audit logs are simpler and faster.",
          },
          {
            q: "Will records hold personal data that may need correcting or deleting?",
            yes: "No",
            no: "Yes",
            out: "Keep personal data off-chain",
            outSub: "Immutable ledgers make that harder. Or reconsider the design.",
          },
          {
            q: "Are partners willing to participate?",
            yes: "Yes",
            no: "No",
            out: "Rethink the shared network",
            outSub: "Without participants it is just an expensive database.",
          },
          {
            q: "Do you need high-volume, low-latency private processing?",
            yes: "No",
            no: "Yes",
            out: "Use conventional systems",
            outSub: "They are built for that workload.",
          },
        ];
        let body = decisionChain(
          steps,
          {
            kicker: "RESULT",
            title: "Blockchain may be worth its costs",
            sub: "Several parties need to rely on shared records without a single trusted operator.",
          },
          { y: 220, qh: 190, oy: 520, oh: 190 },
        );
        body += rect(80, 752, 1440, 64, { r: 14, fill: "rgba(21,31,54,0.6)" });
        body += text(
          800,
          792,
          "A blockchain adds coordination, governance and operating costs.",
          { size: 19, anchor: "middle", weight: 600 },
        );
        return frame({
          kicker: K,
          title: "When blockchain isn't the right tool",
          subtitle: "Four checks before you commit a budget to a shared ledger.",
          body,
        });
      },
    },
    // 6 ─ OG
    {
      file: "og-blockchain-solutions-by-use-case-industry.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain solutions by ClickMasters, organized by use case, industry and project stage",
      svg: () => {
        let body = text(80, 220, "Blockchain Solutions", { size: 54, weight: 700 });
        body += text(80, 284, "by use case, industry", { size: 46, weight: 700, fill: C.amber });
        body += text(80, 338, "and project stage", { size: 46, weight: 700, fill: C.amber });
        body += text(80, 398, "Start with the problem, not the technology.", {
          size: 21,
          fill: C.muted,
        });
        const cards = [
          ["BY BUSINESS NEED", "Smart contracts, tokenization, wallets…"],
          ["BY INDUSTRY", "Finance, supply chain, healthcare…"],
          ["BY PROJECT STAGE", "From deciding to production"],
        ];
        cards.forEach(([k, t], i) => {
          const y = 140 + i * 128;
          body += box(720, y, 400, 108, {
            kicker: k,
            title: t,
            titleSize: 18,
            align: "left",
            pad: 22,
            accent: i === 0,
          });
          if (i < 2) body += arrow(920, y + 110, 920, y + 126, { sw: 2 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
