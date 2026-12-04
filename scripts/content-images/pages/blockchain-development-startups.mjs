import { C, frame, box, arrow, text, pill, rect, numCircle, stack, timeline } from "../lib.mjs";

const K = "Blockchain Development for Startups";

/** Card with numbered badge and labelled text sections, stacked top-down. */
function sectionCard(x, y, w, h, n, title, sections) {
  let s = rect(x, y, w, h, { r: 18 });
  s += numCircle(x + 46, y + 46, n, { r: 22 });
  s += text(x + 84, y + 54, title, { size: 24, weight: 700, maxWidth: w - 110, lh: 30 });
  let cy = y + 140;
  for (const [label, body, col] of sections) {
    s += text(x + 28, cy, label.toUpperCase(), { size: 14, weight: 700, fill: col ?? C.amber, ls: 2 });
    const t = text(x + 28, cy + 32, body, { size: 19, fill: C.text, maxWidth: w - 56, lh: 27 });
    s += t;
    cy += 32 + (t.match(/<tspan/g) || []).length * 27 + 34;
  }
  return s;
}

/** Three-column comparison rows: label | left | right. */
function rowsTable(rows, leftLabel, rightLabel, accentRow = -1) {
  let body = "";
  body += pill(360, 192, leftLabel, { size: 14, w: 560, ls: 2 });
  body += pill(960, 192, rightLabel, { size: 14, w: 560, color: C.blue, fill: "rgba(96,165,250,0.1)", ls: 2 });
  rows.forEach(([layer, l, r], i) => {
    const y = 246 + i * 92;
    body += box(80, y, 260, 80, { title: layer, titleSize: 19, align: "left", pad: 20 });
    body += box(360, y, 560, 80, { sub: l, subSize: 17, align: "left", pad: 22, accent: i === accentRow });
    body += box(960, y, 560, 80, { sub: r, subSize: 17, align: "left", pad: 22, stroke: "rgba(96,165,250,0.45)" });
  });
  return body;
}

/** Column board: labelled columns of cards. */
function board(cols, top = 200, cardH = 165) {
  let body = "";
  cols.forEach((c, i) => {
    const x = 80 + i * 490;
    body += pill(x, top, c.label, { size: 15, color: c.col, fill: "rgba(255,255,255,0.03)", w: 460, ls: 2 });
    c.items.forEach(([t, sub], j) => {
      body += box(x, top + 58 + j * (cardH + 18), 460, cardH, {
        title: t,
        sub,
        align: "left",
        titleSize: 22,
        subSize: 18,
        pad: 24,
        stroke: c.col === C.red ? C.stroke : c.col,
        accent: c.accent && j === 0,
      });
    });
  });
  return body;
}

export default {
  slug: "blockchain-development-startups",
  contentDir: "blockchain-development-startups-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-development-startups-stage-roadmap.webp",
      placement: "Hero",
      alt: "Blockchain development for startups in three stages: at pre-seed prove demand with a testnet MVP and no real funds; at seed launch on mainnet with an independent audit, caps, multisig and timelock; at Series A scale what works with re-audits and a bug bounty",
      svg: () => {
        let body = "";
        body += text(80, 250, "Blockchain development", { size: 44, weight: 700 });
        body += text(80, 304, "for startups", { size: 44, weight: 700, fill: C.amber });
        body += text(80, 358, "Build the smallest product that proves it,\nthen launch with the security and checks\ninvestors ask about.", {
          size: 20,
          fill: C.muted,
          lh: 29,
        });
        ["Smart contracts", "Apps and wallets", "Audits and keys", "Launch and operate"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 290, 490 + Math.floor(i / 2) * 56, l, { size: 15, w: 270 });
        });
        body += stack(
          [
            { title: "Pre-seed: prove it", sub: "Testnet MVP, real users, no real funds", kicker: "8–14 WEEKS" },
            { title: "Seed: launch guarded", sub: "Independent audit, caps, multisig, timelock", kicker: "5–7 MONTHS FROM START", accent: true },
            { title: "Series A: scale what works", sub: "Re-audits, bug bounty, more chains if users are there", kicker: "PER MAJOR RELEASE" },
          ],
          { x: 820, y: 190, w: 700, h: 130, gap: 50, arrows: false },
        );
        for (let i = 0; i < 2; i++) {
          const gy = 190 + (i + 1) * 130 + i * 50;
          body += arrow(1460, gy + 8, 1460, gy + 42, { sw: 2.2 });
        }
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ On-chain decision
    {
      file: "startup-blockchain-on-chain-decision-table.webp",
      placement: 'H2 "Should Your Startup Build On-Chain at All?"',
      alt: "Should a startup build on-chain: user-held assets yes; stablecoin payments often, through a provider first; shared records sometimes; loyalty points rarely at MVP; a token not at MVP; cheaper storage no",
      svg: () =>
        frame({
          kicker: K,
          title: "Should your startup build on-chain at all?",
          subtitle: "A blockchain earns its cost only where trust, ownership or open access matter.",
          body: rowsTable(
            [
              ["User-held assets", "Yes: wallet sign-in, smallest asset contract", "Assets you cannot freeze or lose"],
              ["Stablecoin payments", "Often: a provider's API first", "Custom contracts for missing logic"],
              ["Shared records", "Sometimes: if parties verify it", "Else a shared database, signed records"],
              ["Loyalty or points", "Rarely at MVP: off-chain points", "On-chain if points leave your app"],
              ["A token", "Not at MVP: traction first", "Design after legal review"],
              ["Cheaper storage", "No: use a database", "Faster and cheaper"],
            ],
            "ON-CHAIN? WHAT TO BUILD FIRST",
            "WHY OR WHEN",
            0,
          ),
        }),
    },
    // 3 ─ Funding picture
    {
      file: "startup-crypto-venture-funding-2025-2026.webp",
      placement: 'H2 "The Startup Funding Picture in 2026"',
      alt: "Crypto venture funding: about $20 billion across 1,660 deals in 2025 with 57% to later-stage companies; in Q1 2026 pre-seed fell to 19% of deals, median deal size passed $4.5 million and only eight new funds closed; in Q3 2026 pre-seed and seed were 44.9% of deals but about 6% of capital",
      svg: () => {
        let body = board([
          {
            label: "2025",
            col: C.blue,
            items: [
              ["About $20B invested", "Across 1,660 deals, most since 2022"],
              ["57% to later stage", "Capital went to proven companies"],
            ],
          },
          {
            label: "Q1 2026",
            col: C.amber,
            accent: true,
            items: [
              ["Pre-seed: 19% of deals", "A smaller share of deals"],
              ["Median deal over $4.5M", "A record; only 8 new funds closed"],
            ],
          },
          {
            label: "Q3 2026",
            col: C.red,
            items: [
              ["Seed + pre-seed: 44.9%", "Of deals, but only about 6% of capital"],
              ["$4.5B across 296 deals", "Down 20% on the second quarter"],
            ],
          },
        ], 210, 180);
        body += text(80, 730, "Sources: Galaxy Research (Feb and May 2026); Q3 2026 Galaxy data as reported by Crypto Briefing (Oct 2026).", {
          size: 17,
          fill: C.muted,
          maxWidth: 1440,
        });
        body += text(80, 775, "What it means: spend the first budget on proof (users, transactions, retention), not a feature list.", {
          size: 19,
          fill: C.text,
          maxWidth: 1440,
        });
        return frame({ kicker: K, title: "The startup funding picture, 2025–2026", body });
      },
    },
    // 4 ─ Failure modes
    {
      file: "startup-blockchain-failure-modes.webp",
      placement: 'H2 "Three Failure Modes in Startup Blockchain Projects"',
      alt: "Three failure modes in startup blockchain projects: launching the token before the product, securing the code but not the keys, and building the Series A product at pre-seed",
      svg: () => {
        const cards = [
          [
            "Token before the product",
            [
              ["What happens", "Token launched to raise or reward."],
              ["Result", "Legal, tax and price pressure; no proof of demand.", C.red],
              ["Prevention", "Traction first; token after legal review.", C.green],
            ],
          ],
          [
            "Code audited, keys not",
            [
              ["What happens", "Admin key on one founder's laptop."],
              ["Result", "Wallet compromise and phishing lost the most in H1 2026.", C.red],
              ["Prevention", "Multisig, hardware signers, timelock.", C.green],
            ],
          ],
          [
            "Series A scope at pre-seed",
            [
              ["What happens", "Cross-chain, governance, bridges first."],
              ["Result", "Audit cost and delay before any users.", C.red],
              ["Prevention", "One chain, smallest contract set.", C.green],
            ],
          ],
        ];
        let body = "";
        cards.forEach(([t, secs], i) => {
          body += sectionCard(80 + i * 490, 230, 460, 540, i + 1, t, secs);
        });
        return frame({ kicker: K, title: "Three failure modes in startup blockchain projects", body });
      },
    },
    // 5 ─ Stage plan
    {
      file: "startup-blockchain-stage-plan.webp",
      placement: 'H2 "A Stage-by-Stage Plan From Pre-Seed to Series A"',
      alt: "Stage-by-stage startup blockchain plan: pre-seed testnet proof of concept with tests and internal review; seed mainnet v1 on one chain with an independent audit, multisig and timelock; Series A new features with re-audits, bug bounty and an in-house team",
      svg: () => {
        let body = board([
          {
            label: "PRE-SEED · PROVE IT",
            col: C.blue,
            items: [
              ["Build", "Prototype or testnet MVP; no real funds"],
              ["Security", "Tests, static analysis, internal review"],
              ["Team", "Founder + 2–3 engineers, part-time design"],
            ],
          },
          {
            label: "SEED · FIRST REAL USERS",
            col: C.amber,
            accent: true,
            items: [
              ["Build", "Mainnet v1, one chain, value caps"],
              ["Security", "Independent audit, multisig, timelock"],
              ["Team", "Add QA, DevOps, security reviewer"],
            ],
          },
          {
            label: "SERIES A · SCALE",
            col: C.green,
            items: [
              ["Build", "New features; more chains where users are"],
              ["Security", "Re-audits, bug bounty, on-call"],
              ["Team", "In-house lead + 2–3; agency for peaks"],
            ],
          },
        ], 200, 150);
        body += text(80, 790, "No real funds before an audit. No second chain before the first has users. No token before traction.", {
          size: 19,
          fill: C.text,
          maxWidth: 1440,
        });
        return frame({ kicker: K, title: "A stage-by-stage plan", body });
      },
    },
    // 6 ─ Idea to mainnet
    {
      file: "startup-idea-to-mainnet-launch-flow.webp",
      placement: 'H2 "How a Startup Goes From Idea to Mainnet, Step by Step"',
      alt: "Eight steps from idea to mainnet: write the thesis; choose architecture and chain; build contracts with tests; deploy to Sepolia testnet with real users; freeze code for an independent audit; launch on mainnet with caps, multisig and timelock; monitor with a bug bounty; raise limits as evidence grows",
      svg: () =>
        frame({
          kicker: K,
          title: "From idea to mainnet in eight steps",
          subtitle: "No real funds in the contracts until step 6.",
          body:
            timeline(
              [
                { kicker: "FOUNDER", title: "Thesis", sub: "User, problem, metric" },
                { kicker: "DESIGN", title: "Architecture", sub: "On-chain scope, chain, keys" },
                { kicker: "BUILD", title: "Build + tests", sub: "Unit, fuzz, invariants" },
                { kicker: "TESTNET", title: "Testnet", sub: "Sepolia, real users" },
                { kicker: "AUDITOR", title: "Audit", sub: "Frozen commit, fixes reviewed", accent: true },
                { kicker: "LAUNCH", title: "Mainnet", sub: "Caps, multisig, timelock" },
                { kicker: "OPERATE", title: "Monitor", sub: "Alerts, runbook, bounty" },
                { kicker: "GROW", title: "Raise limits", sub: "Re-audit major changes" },
              ],
              { y: 420, cardH: 160 },
            ) +
            text(80, 720, "Holesky is shut down; use Sepolia for applications. Stay on testnet until the code stops changing.", {
              size: 18,
              fill: C.muted,
              maxWidth: 1440,
            }),
        }),
    },
    // 7 ─ Architecture
    {
      file: "startup-blockchain-on-chain-vs-off-chain-architecture.webp",
      placement: 'H2 "Reference Architecture: What Goes On-Chain and What Stays Off-Chain"',
      alt: "Startup blockchain reference architecture: what goes on-chain and what stays off-chain for balances, business rules, identity, admin control, analytics and documents",
      svg: () =>
        frame({
          kicker: K,
          title: "What goes on-chain and what stays off-chain",
          subtitle: "Most of an MVP's code is off-chain. Admin keys sit in a multisig you own.",
          body: rowsTable(
            [
              ["Balances", "Token and vault contracts", "Display, history, notifications"],
              ["Money rules", "Contracts with caps and pause", "Oracle or signed price inputs"],
              ["Identity", "Wallet or smart account address", "Profile, email, KYC where required"],
              ["Admin control", "Multisig and timelock contracts", "Signer devices, policies, runbooks"],
              ["Analytics", "Events emitted by contracts", "Indexer, database, dashboards"],
              ["Documents", "A hash, if proof is needed", "Files in your storage or IPFS"],
            ],
            "ON-CHAIN · PUBLIC AND PERMANENT",
            "OFF-CHAIN · YOUR SYSTEMS",
            3,
          ),
        }),
    },
    // 8 ─ Security: losses by vector + audit budget
    {
      file: "startup-blockchain-security-losses-and-audit-costs.webp",
      placement: 'H2 "Security and Audits on a Startup Budget"',
      alt: "Crypto losses in the first half of 2026 by cause: wallet compromise $444.5 million, phishing $366.3 million and code vulnerabilities $151.6 million across 204 incidents; 2026 audit ranges of $5,000–$20,000 for a simple token, $25,000–$100,000 for most DeFi, and $5,000–$20,000 per re-audit",
      svg: () => {
        let body = "";
        body += pill(80, 200, "LOSSES BY CAUSE · H1 2026 (CERTIK)", { size: 14, w: 700, ls: 2 });
        const bars = [
          ["Wallet compromise", 444.5, "$444.5M · 33 incidents"],
          ["Phishing", 366.3, "$366.3M · 63 incidents"],
          ["Code vulnerabilities", 151.6, "$151.6M · 204 incidents"],
        ];
        bars.forEach(([label, v, cap], i) => {
          const y = 280 + i * 145;
          body += text(80, y, label, { size: 22, weight: 700 });
          body += rect(80, y + 20, 700, 44, { r: 10, fill: "rgba(255,255,255,0.04)" });
          body += rect(80, y + 20, Math.round((v / 444.5) * 700), 44, { r: 10, fill: i === 2 ? C.blue : C.amber, stroke: "none" });
          body += text(80, y + 94, cap, { size: 18, fill: C.muted });
        });
        body += text(80, 730, "Keys and people caused most of the loss.\nCode flaws were the most frequent.", { size: 20, fill: C.text, lh: 28 });
        body += pill(880, 200, "AUDIT BUDGET · 2026 (SHERLOCK)", { size: 14, w: 640, color: C.blue, fill: "rgba(96,165,250,0.1)", ls: 2 });
        [
          ["Simple token audit", "$5,000–$20,000"],
          ["Most DeFi audits", "$25,000–$100,000", true],
          ["Each re-audit pass", "$5,000–$20,000"],
          ["Median critical bounty", "$20,000 (Immunefi)"],
        ].forEach(([t, sub, acc], i) => {
          body += box(880, 258 + i * 126, 640, 108, { title: t, sub, align: "left", titleSize: 22, subSize: 19, pad: 24, accent: !!acc });
        });
        return frame({ kicker: K, title: "Where startups lose money, and what security costs", body });
      },
    },
    // 9 ─ US rules timeline
    {
      file: "startup-blockchain-us-rules-by-date.webp",
      placement: 'H2 "US Regulatory and Legal Requirements"',
      alt: "US rules affecting blockchain startups by date: the CLARITY Act passed the House and the GENIUS Act was signed in July 2025; the SEC and CFTC token taxonomy in March 2026; California's DFAL licence deadline in July 2026; the SEC's proposed Regulation Crypto Assets in August 2026; the CLARITY Act stalled in the Senate in September 2026; the GENIUS Act takes effect in January 2027",
      svg: () =>
        frame({
          kicker: K,
          title: "US rules for blockchain startups, by date",
          subtitle: "Current to 4 December 2026. Not legal advice; take these questions to securities counsel.",
          body:
            timeline(
              [
                { kicker: "JUL 2025", title: "CLARITY Act", sub: "Passes the House" },
                { kicker: "JUL 2025", title: "GENIUS Act", sub: "Signed into law" },
                { kicker: "MAR 2026", title: "SEC + CFTC", sub: "Five-category taxonomy", accent: true },
                { kicker: "JUL 2026", title: "California DFAL", sub: "Licence or application" },
                { kicker: "AUG 2026", title: "Reg Crypto Assets", sub: "Proposed, not adopted" },
                { kicker: "SEP 2026", title: "CLARITY Act", sub: "Senate vote fails 49–50" },
                { kicker: "JAN 2027", title: "GENIUS Act", sub: "Takes effect" },
              ],
              { y: 420, cardH: 160 },
            ) +
            text(80, 720, "Custody of user funds can trigger FinCEN and state licences. Tokens or equity given for work are taxable when they vest.", {
              size: 18,
              fill: C.muted,
              maxWidth: 1440,
            }),
        }),
    },
    // 10 ─ Delivery method
    {
      file: "startup-blockchain-prove-delivery-method.webp",
      placement: 'H2 "The PROVE Delivery Method"',
      alt: "Five-stage startup blockchain delivery: problem fit; rules and risks; on-chain MVP; verify with an independent audit; expand with a guarded mainnet launch",
      svg: () =>
        frame({
          kicker: K,
          title: "Five stages, each with something to show investors",
          body:
            timeline(
              [
                { kicker: "WEEK 1", title: "Problem fit", sub: "Thesis, on-chain scope or no-build" },
                { kicker: "1–2 WEEKS", title: "Rules and risks", sub: "Chain, keys, threats, fixed quote" },
                { kicker: "8–14 WEEKS", title: "On-chain MVP", sub: "Testnet product, usage data", accent: true },
                { kicker: "3–8 WEEKS", title: "Verify", sub: "Independent audit, runbook" },
                { kicker: "ONGOING", title: "Expand", sub: "Guarded mainnet, monitoring" },
              ],
              { y: 420, cardH: 170 },
            ) +
            text(80, 730, "Any stage can end with a decision to stop or narrow the scope.", {
              size: 18,
              fill: C.muted,
              maxWidth: 1440,
            }),
        }),
    },
    // 11 ─ OG
    {
      file: "og-blockchain-development-startups.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain development for startups: from a testnet MVP to an audited mainnet launch",
      svg: () => {
        let body = text(80, 220, "Blockchain Development", { size: 50, weight: 700 });
        body += text(80, 284, "for Startups", { size: 50, weight: 700, fill: C.amber });
        body += text(80, 340, "MVP · Audit · Mainnet · Scale", { size: 22, fill: C.muted });
        ["Pre-seed", "Seed", "Series A"].forEach((l, i) => {
          body += box(80 + i * 220, 400, 200, 64, { title: l, titleSize: 18, accent: i === 1 });
        });
        body += stack(
          [
            { title: "Prove it", titleSize: 18 },
            { title: "Launch guarded", titleSize: 18, accent: true },
            { title: "Scale", titleSize: 18 },
          ],
          { x: 790, y: 150, w: 330, h: 84, gap: 30 },
        );
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
