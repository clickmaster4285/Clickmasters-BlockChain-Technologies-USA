import { C, frame, box, arrow, text, timeline, pill, rect, path } from "../lib.mjs";

const K = "Hire Blockchain Developers";

/** Bulleted list. Returns { s, y } with the y after the last item. */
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

const MODELS = [
  {
    t: "Dedicated developer",
    d: "A specialist joins your existing team, tools and workflow",
    who: "You manage day-to-day",
  },
  {
    t: "Dedicated team",
    d: "Smart contract and app engineers, QA and project coordination",
    who: "ClickMasters, with your product owner",
  },
  {
    t: "Fixed-scope project",
    d: "A defined outcome against an agreed specification and milestones",
    who: "ClickMasters delivers",
  },
];

export default {
  slug: "hire-blockchain-developers",
  contentDir: "hire-page-seo",
  images: [
    // 1 ─ Hero
    {
      file: "hire-blockchain-developers-engagement-models.webp",
      placement: "Hero",
      alt: "Three ways to hire blockchain developers through ClickMasters: dedicated developer, dedicated team, fixed-scope project",
      svg: () => {
        let body = "";
        body += text(80, 260, "Blockchain developers", { size: 46, weight: 700 });
        body += text(80, 316, "for your team or project", {
          size: 46,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          372,
          "Smart contract, Web3 or protocol expertise\nwithout building a full in-house team first.",
          { size: 21, fill: C.muted, lh: 30 },
        );
        const checks = [
          "Agree the people, scope and terms first",
          "Work under a mutual NDA from the start",
          "Delivery within our development and security process",
        ];
        checks.forEach((c, i) => {
          const y = 500 + i * 62;
          body += `<circle cx="96" cy="${y - 7}" r="14" fill="${C.amberDim}" stroke="${C.amber}" stroke-width="2"/>`;
          body += `<path d="M89,${y - 7} L94,${y - 2} L103,${y - 12}" stroke="${C.amber}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
          body += text(124, y, c, { size: 19, weight: 500 });
        });
        body += text(80, 720, "A development partner, not a freelance marketplace.", {
          size: 17,
          fill: C.muted,
          italic: true,
        });
        // right: model cards
        const x = 790,
          w = 730,
          h = 168,
          g = 26;
        body += text(x, 210, "WAYS TO ENGAGE", {
          size: 14,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        MODELS.forEach((m, i) => {
          const y = 232 + i * (h + g);
          body += rect(x, y, w, h, {
            fill: i === 1 ? "#1f2033" : C.card,
            stroke: i === 1 ? C.amber : C.stroke,
            sw: i === 1 ? 2 : 1.5,
            r: 16,
            filter: i === 1 ? "glow" : undefined,
          });
          body += text(x + 30, y + 50, `0${i + 1}`, {
            size: 30,
            weight: 700,
            fill: C.amber,
          });
          body += text(x + 92, y + 50, m.t, { size: 26, weight: 700 });
          body += text(x + 92, y + 88, m.d, {
            size: 17,
            fill: C.muted,
            maxWidth: w - 130,
            lh: 23,
          });
          body += pill(x + 92, y + h - 50, m.who, { size: 13 });
        });
        return frame({
          kicker: K,
          title: "Hire blockchain developers through ClickMasters",
          body,
        });
      },
    },
    // 2 ─ Roles map
    {
      file: "blockchain-developer-roles-and-expertise-map.webp",
      placement: '"Roles and expertise"',
      alt: "Map of blockchain developer roles: smart contracts, Web3 apps, Solana, Polkadot, Fabric, exchanges, startups, security",
      svg: () => {
        const groups = [
          [
            "Smart contracts and protocols",
            [
              "Smart contract and Solidity developers for Ethereum and EVM chains",
              "DeFi developers and full DeFi protocol teams",
              "Security token developers (ERC-3643)",
            ],
            true,
          ],
          [
            "Web3 applications",
            ["Web3 full-stack developers", "NFT developers", "GameFi developers"],
          ],
          [
            "Other ecosystems",
            [
              "Solana developers (Rust)",
              "Polkadot developers (Substrate / Polkadot SDK)",
              "Hyperledger Fabric for permissioned enterprise networks",
            ],
          ],
          [
            "Exchanges",
            [
              "Crypto exchange engineering teams",
              "Matching engine, wallet infrastructure and compliance integration",
            ],
          ],
          [
            "Startups",
            ["Hiring blockchain developers at each startup stage"],
          ],
          [
            "Security reviews",
            [
              "Audits by a party that didn't write the code",
              "How to choose and verify a smart contract auditor",
            ],
          ],
        ];
        const w = 460,
          g = 30,
          h = 290,
          gy = 24;
        let body = "";
        groups.forEach(([t, items, accent], i) => {
          const x = 80 + (i % 3) * (w + g);
          const y = 196 + Math.floor(i / 3) * (h + gy);
          body += rect(x, y, w, h, {
            fill: accent ? "#1f2033" : C.card,
            stroke: accent ? C.amber : C.stroke,
            sw: accent ? 2 : 1.5,
            r: 16,
          });
          body += text(x + 26, y + 46, t, { size: 23, weight: 700 });
          body += `<line x1="${x + 26}" y1="${y + 70}" x2="${x + w - 26}" y2="${y + 70}" stroke="${C.stroke}"/>`;
          body += bullets(x + 26, y + 108, items, {
            size: 17,
            maxWidth: w - 80,
            gap: 14,
            dot: i === 5 ? C.green : C.amber,
          });
        });
        body += text(
          80,
          840,
          "Each hiring guide explains the skills to look for, what to verify and how the role fits a project.",
          { size: 17, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Blockchain roles our hiring guides cover",
          body,
        });
      },
    },
    // 3 ─ Process
    {
      file: "how-hiring-blockchain-developers-works-four-steps.webp",
      placement: '"How hiring with ClickMasters works"',
      alt: "Four steps to hire blockchain developers: share requirements, receive a recommendation, review before committing, start work",
      svg: () => {
        const steps = [
          {
            title: "Share your requirements",
            sub: "Product, stack and chains, the roles you think you need, timeline, budget and how you prefer to work",
          },
          {
            title: "Receive a recommendation",
            sub: "An engagement model, the expertise and team shape we'd suggest, and how delivery would run",
          },
          {
            title: "Review before you commit",
            sub: "You review the proposed expertise, model, scope and delivery plan",
            accent: true,
          },
          {
            title: "Start work",
            sub: "The developer or team begins under the agreed workflow and terms",
          },
        ];
        let body = timeline(steps, { y: 340, cardH: 190 });
        body += rect(80, 650, 1440, 84, { fill: "rgba(21,31,54,0.6)", r: 14 });
        body += text(
          800,
          700,
          "Nothing starts until you have agreed the people, scope and terms",
          { size: 21, anchor: "middle", weight: 600 },
        );
        return frame({
          kicker: K,
          title: "How hiring with ClickMasters works",
          body,
        });
      },
    },
    // 4 ─ In-house vs freelancer vs partner
    {
      file: "in-house-vs-freelancer-vs-blockchain-delivery-partner.webp",
      placement: '"In-house hire, freelancers or a delivery partner?"',
      alt: "Comparison of an in-house blockchain hire, a freelancer and a delivery partner: when each works well and what to watch for",
      svg: () => {
        const rows = [
          [
            "In-house hire",
            "Blockchain is your core product and you need permanent, long-term ownership",
            "Recruiting takes time, and specialists are scarce and expensive",
          ],
          [
            "Freelancer",
            "The task is small and well-defined, and you can review the work yourself",
            "Continuity, security review and availability depend on one person",
          ],
          [
            "Delivery partner",
            "You need several disciplines, a security process and delivery management, quickly",
            "Choose a partner whose process, ownership terms and track record you can verify",
          ],
        ];
        const x0 = 80,
          lw = 300,
          cw = 560,
          cg = 10;
        const c1 = x0 + lw + cg,
          c2 = c1 + cw + cg;
        let body = "";
        body += text(c1 + 26, 214, "WORKS WELL WHEN", {
          size: 15,
          weight: 700,
          fill: C.green,
          ls: 2,
        });
        body += text(c2 + 26, 214, "WATCH FOR", {
          size: 15,
          weight: 700,
          fill: C.red,
          ls: 2,
        });
        const rh = 150;
        rows.forEach(([l, a, b], r) => {
          const y = 236 + r * (rh + 14);
          const hi = r === 2;
          body += rect(x0, y, 1440, rh, {
            fill: hi ? "rgba(245,165,36,0.07)" : "rgba(21,31,54,0.75)",
            stroke: hi ? C.amber : "transparent",
            sw: hi ? 2 : 1.5,
            r: 14,
          });
          body += text(x0 + 30, y + rh / 2, l, {
            size: 24,
            weight: 700,
            vcenter: true,
            fill: hi ? C.amber : C.text,
          });
          body += `<line x1="${c1}" y1="${y + 24}" x2="${c1}" y2="${y + rh - 24}" stroke="${C.stroke}"/>`;
          body += `<line x1="${c2}" y1="${y + 24}" x2="${c2}" y2="${y + rh - 24}" stroke="${C.stroke}"/>`;
          body += text(c1 + 26, y + rh / 2, a, {
            size: 19,
            maxWidth: cw - 60,
            lh: 27,
            vcenter: true,
          });
          body += text(c2 + 26, y + rh / 2, b, {
            size: 19,
            maxWidth: cw - 60,
            lh: 27,
            vcenter: true,
            fill: C.muted,
          });
        });
        // combine note
        const ny = 740;
        body += box(80, ny, 400, 76, {
          title: "Partner builds and secures the first release",
          titleSize: 18,
          pad: 20,
        });
        body += arrow(486, ny + 38, 574, ny + 38, { label: "then", ly: -12 });
        body += box(580, ny, 400, 76, {
          title: "Team hires in-house for ongoing ownership",
          titleSize: 18,
          pad: 20,
        });
        body += text(1020, ny + 46, "Many teams combine these options.", {
          size: 18,
          fill: C.muted,
          italic: true,
        });
        return frame({
          kicker: K,
          title: "In-house hire, freelancer or delivery partner?",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-hire-blockchain-developers.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Hire blockchain developers through ClickMasters: a dedicated developer, a dedicated team or a fixed-scope project",
      svg: () => {
        let body = text(80, 220, "Hire Blockchain", { size: 60, weight: 700 });
        body += text(80, 292, "Developers", { size: 60, weight: 700, fill: C.amber });
        body += text(
          80,
          350,
          "For your team or project · Smart contracts, Web3 and protocols",
          { size: 22, fill: C.muted },
        );
        ["Dedicated developer", "Dedicated team", "Fixed-scope project"].forEach(
          (l, i) =>
            (body += box(80 + i * 340, 410, 316, 84, {
              title: l,
              titleSize: 22,
              accent: i === 1,
            })),
        );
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
