import { C, frame, box, arrow, text, pill, rect, numCircle, stack, timeline } from "../lib.mjs";

const K = "DeFi Development Company";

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


/** Horizontal bar list. */
function bars(items, x, y, w, max, step = 118) {
  let s = "";
  items.forEach(([label, v, cap, col], i) => {
    const yy = y + i * step;
    s += text(x, yy, label, { size: 21, weight: 700 });
    s += rect(x, yy + 14, w, 32, { r: 10, fill: "rgba(255,255,255,0.04)" });
    s += rect(x, yy + 14, Math.max(8, Math.round((v / max) * w)), 32, { r: 10, fill: col ?? C.amber, stroke: "none" });
    s += text(x, yy + 72, cap, { size: 17, fill: C.muted });
  });
  return s;
}

export default {
  slug: "defi-development-company",
  contentDir: "defi-development-company-seo",
  images: [
    {
      file: "defi-development-company-protocol-stack.webp",
      placement: "Hero",
      alt: "DeFi development company: DEXs and Uniswap v4 hooks, lending markets, ERC-4626 vaults, staking, perpetuals and stablecoins, built through mechanism specification and simulation, independent audit, and a guarded launch with caps and monitoring",
      svg: () => {
        let body = "";
        body += text(80, 250, "DeFi development", { size: 44, weight: 700 });
        body += text(80, 304, "built for real capital", { size: 44, weight: 700, fill: C.amber });
        body += text(80, 358, "Economics and admin keys designed first,\nindependently audited, launched with caps\nthat rise as the protocol proves itself.", { size: 20, fill: C.muted, lh: 29 });
        ["DEXs and v4 hooks", "Lending markets", "ERC-4626 vaults", "Staking", "Perpetuals", "Stablecoins"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 290, 480 + Math.floor(i / 2) * 56, l, { size: 15, w: 270 });
        });
        body += stack(
          [
            { title: "Specify and simulate", sub: "Mechanism, parameters, oracles, keys", kicker: "BEFORE CODE" },
            { title: "Build and audit", sub: "Invariant tests, independent audit, fixes reviewed", kicker: "BEFORE MAINNET", accent: true },
            { title: "Launch guarded, then scale", sub: "Caps, timelock, monitoring, bounty", kicker: "AFTER LAUNCH" },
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
    {
      file: "defi-defillama-market-snapshot-2026.webp",
      placement: 'H2 "The DeFi Market in December 2026"',
      alt: "DeFi market in December 2026: about $63 billion locked, down from about $117 billion a year earlier; Ethereum about 55% of TVL; lending about $41 billion and liquid staking about $37 billion; DEXs traded about $249 billion in 30 days with Uniswap v4 at $25.9 billion; perpetual DEXs traded about $7.9 trillion in 2025",
      svg: () => {
        let body = board([
          { label: "VALUE LOCKED", col: C.blue, items: [["About $63B in DeFi", "Down from about $117B a year earlier"], ["Ethereum: about 55%", "Of all DeFi TVL"]] },
          { label: "LARGEST CATEGORIES", col: C.amber, accent: true, items: [["Lending: about $41B", "Led by Aave V3 and Morpho"], ["Liquid staking: about $37B", "Led by Lido"]] },
          { label: "TRADING", col: C.green, items: [["DEXs: about $249B in 30 days", "Uniswap v4 second at $25.9B"], ["Perp DEXs: about $7.9T", "Traded in 2025"]] },
        ], 210, 180);
        body += text(80, 730, "Sources: DefiLlama data, 4 December 2026; perp DEX volume via Cointelegraph (January 2026).", { size: 17, fill: C.muted, maxWidth: 1440 });
        body += text(80, 775, "A smaller market means less liquidity to buy and closer scrutiny from the users who remain.", { size: 19, fill: C.text, maxWidth: 1440 });
        return frame({ kicker: K, title: "The DeFi market, December 2026", body });
      },
    },
    {
      file: "defi-fork-license-table.webp",
      placement: 'H2 "Build, Fork or Integrate"',
      alt: "Licenses of common DeFi code in December 2026: Uniswap v3 GPL, Uniswap v4 core Business Source License until 15 June 2027 then MIT, Aave V3 restricted until 6 March 2027, Curve stableswap-ng all rights reserved, Balancer v3 GPL-3.0, ERC-4626 a final standard",
      svg: () =>
        frame({
          kicker: K,
          title: "Build, fork or integrate: start with the license",
          subtitle: "What you may reuse depends on the license. Some popular code is not open source.",
          body: rowsTable(
            [
              ["Uniswap v3", "GPL-2.0-or-later since April 2023", "Fork; changes stay GPL"],
              ["Uniswap v4 core", "BUSL until 15 June 2027, then MIT", "Build hooks on the live deployment"],
              ["Aave V3", "BUSL, bars competing forks to Mar 2027", "Permission needed for a competing fork"],
              ["Curve stableswap-ng", "All rights reserved", "Clean-room code or a license"],
              ["Balancer v3", "GPL-3.0", "Fork under GPL"],
              ["ERC-4626 vaults", "Final Ethereum standard", "Audited code plus inflation guard"],
            ],
            "LICENSE · DECEMBER 2026",
            "WHAT IT MEANS FOR YOU",
            1,
          ),
        }),
    },
    {
      file: "defi-exploits-2025-2026-timeline.webp",
      placement: 'H2 "How DeFi Protocols Failed in 2025 and 2026"',
      alt: "DeFi incidents 2025–2026: Cetus about $223 million in May 2025 from an overflow check; Resupply $9.6 million in June 2025 from an empty-vault donation attack; GMX v1 about $42 million in July 2025 from re-entrancy; Balancer v2 about $95–128 million in November 2025 from rounding; Drift about $280 million in April 2026 from an admin takeover; Kelp DAO about $292 million in April 2026 from a single bridge verifier; Tectonic about $120 million borrowed in August 2026 against pumped collateral",
      svg: () =>
        frame({
          kicker: K,
          title: "How DeFi protocols failed, 2025–2026",
          subtitle: "Code bugs in 2025; keys, bridges and collateral in 2026.",
          body:
            timeline(
              [
                { kicker: "MAY 2025", title: "Cetus", sub: "~$223M · overflow check" },
                { kicker: "JUN 2025", title: "Resupply", sub: "$9.6M · empty vault" },
                { kicker: "JUL 2025", title: "GMX v1", sub: "~$42M · re-entrancy" },
                { kicker: "NOV 2025", title: "Balancer v2", sub: "$95–128M · rounding" },
                { kicker: "APR 2026", title: "Drift", sub: "~$280M · admin takeover", accent: true },
                { kicker: "APR 2026", title: "Kelp DAO", sub: "~$292M · 1-of-1 verifier" },
                { kicker: "AUG 2026", title: "Tectonic", sub: "~$120M · pumped collateral" },
              ],
              { y: 420, cardH: 160 },
            ) +
            text(80, 720, "Sources: Dedaub, Ackee, The Block, Trail of Bits, CoinDesk. Amounts are reported estimates.", { size: 18, fill: C.muted, maxWidth: 1440 }),
        }),
    },
    {
      file: "defi-losses-by-cause-2026.webp",
      placement: 'H2 "Three Failure Modes in DeFi Projects"',
      alt: "DeFi losses in 2026 to date by cause, excluding centralized exchanges: bridges about $703 million, access control about $371 million, key compromise about $325 million, accounting errors about $264 million, oracle and flash-loan manipulation about $80 million; in 2025 accounting and rounding errors caused about $401 million of roughly $826 million",
      svg: () => {
        let body = pill(80, 200, "2026 TO DATE · NON-CEX LOSSES BY CAUSE (DEFILLAMA)", { size: 14, w: 900, ls: 2 });
        body += bars(
          [
            ["Bridge or cross-chain", 703, "About $703M"],
            ["Access control", 371, "About $371M"],
            ["Key compromise", 325, "About $325M"],
            ["Accounting and rounding", 264, "About $264M", C.blue],
            ["Oracle and flash-loan manipulation", 80, "About $80M", C.blue],
          ],
          80, 300, 900, 703, 122,
        );
        body += box(1060, 260, 460, 240, { title: "2025 was different", sub: "Accounting and rounding errors caused about $401M of roughly $826M lost.", align: "left", titleSize: 24, subSize: 19, pad: 28, accent: true });
        body += box(1060, 530, 460, 240, { title: "What it means", sub: "Test the maths with invariants and fuzzing, and secure keys and bridges as hard as code.", align: "left", titleSize: 24, subSize: 19, pad: 28 });
        return frame({ kicker: K, title: "Where DeFi losses came from", body });
      },
    },
    {
      file: "defi-spec-to-mainnet-flow.webp",
      placement: 'H2 "From Specification to Mainnet, Step by Step"',
      alt: "Nine steps from specification to mainnet: write the mechanism specification; decide build, fork or integrate; simulate the economics; build with invariant and fuzz tests; internal review; independent audit of a frozen commit; rehearse on testnet and a mainnet fork; launch with caps, guardian and timelock; monitor, reward reports and raise limits",
      svg: () =>
        frame({
          kicker: K,
          title: "From specification to mainnet in nine steps",
          subtitle: "Caps go up only after the evidence does.",
          body:
            timeline(
              [
                { kicker: "SPEC", title: "Mechanism", sub: "Flows, roles, oracles" },
                { kicker: "REUSE", title: "Build or fork", sub: "Licenses, audit scope" },
                { kicker: "MODEL", title: "Simulate", sub: "Parameters, caps" },
                { kicker: "BUILD", title: "Invariants", sub: "Fuzz on mainnet forks" },
                { kicker: "REVIEW", title: "Internal", sub: "Static, manual, formal" },
                { kicker: "AUDIT", title: "Independent", sub: "Frozen commit, fixes", accent: true },
                { kicker: "REHEARSE", title: "Testnet + fork", sub: "Deploy, pause, upgrade" },
                { kicker: "LAUNCH", title: "Guarded", sub: "Caps, timelock" },
                { kicker: "OPERATE", title: "Monitor", sub: "Bounty, raise caps" },
              ],
              { y: 420, cardH: 170 },
            ),
        }),
    },
    {
      file: "defi-on-chain-vs-off-chain-architecture.webp",
      placement: 'H2 "Reference Architecture: What Goes On-Chain"',
      alt: "DeFi reference architecture: pools and vaults, prices, liquidations and harvests, parameters, admin and upgrades, and the user interface, showing what runs on-chain and what runs off-chain",
      svg: () =>
        frame({
          kicker: K,
          title: "What goes on-chain and what stays off-chain",
          subtitle: "Admin power sits in a multisig and a timelock. The guardian can only pause.",
          body: rowsTable(
            [
              ["Pools and vaults", "Core contracts with caps and pause", "Analytics and risk monitoring"],
              ["Prices", "Reads with staleness and deviation checks", "Oracle networks, fallbacks, alerts"],
              ["Liquidations", "Permissionless liquidate and harvest", "Keepers: CRE, Gelato or self-run"],
              ["Parameters", "Bounded risk-steward contracts", "Simulation models and proposals"],
              ["Admin", "Multisig, timelock, pause guardian", "Hardware signers, runbooks"],
              ["Interface", "—", "Web app, simulation, geoblocking"],
            ],
            "ON-CHAIN",
            "OFF-CHAIN",
            4,
          ),
        }),
    },
    {
      file: "defi-us-rules-by-date.webp",
      placement: 'H2 "US Regulatory and Legal Requirements"',
      alt: "US rules affecting DeFi by date: the Ooki DAO judgment in June 2023; the IRS DeFi broker rule repealed in April 2025; Roman Storm's conviction on the money-transmitting count in August 2025; SEC staff guidance on non-custodial front ends in April 2026; CFTC perpetuals actions in May 2026; the CLARITY Act stalled in September 2026; the GENIUS Act effective in January 2027; the Storm retrial set for April 2027",
      svg: () =>
        frame({
          kicker: K,
          title: "US rules for DeFi, by date",
          subtitle: "Current to 4 December 2026. Staff statements are not rules. Not legal advice.",
          body:
            timeline(
              [
                { kicker: "JUN 2023", title: "Ooki DAO", sub: "A DAO can be liable" },
                { kicker: "APR 2025", title: "Broker rule", sub: "Repealed" },
                { kicker: "AUG 2025", title: "Storm verdict", sub: "Money transmitting" },
                { kicker: "APR 2026", title: "SEC staff", sub: "Front ends, conditions", accent: true },
                { kicker: "MAY 2026", title: "CFTC", sub: "Perps as futures" },
                { kicker: "SEP 2026", title: "CLARITY Act", sub: "Stalls in Senate" },
                { kicker: "JAN 2027", title: "GENIUS Act", sub: "Takes effect" },
                { kicker: "APR 2027", title: "Storm retrial", sub: "Remaining counts" },
              ],
              { y: 420, cardH: 160 },
            ),
        }),
    },
    {
      file: "defi-capital-delivery-method.webp",
      placement: 'H2 "The CAPITAL Delivery Method"',
      alt: "Seven-stage DeFi delivery: concept validation; architecture; protocol economics; implementation; testing and audit; assurance and launch; long-term operation",
      svg: () =>
        frame({
          kicker: K,
          title: "Seven stages from concept to live protocol",
          body:
            timeline(
              [
                { kicker: "1–2 WEEKS", title: "Concept", sub: "Mechanism, licenses" },
                { kicker: "2–3 WEEKS", title: "Architecture", sub: "Oracles, keys, threats" },
                { kicker: "2–4 WEEKS", title: "Protocol economics", sub: "Simulated parameters", accent: true },
                { kicker: "8–16 WEEKS", title: "Implementation", sub: "Contracts, tests, app" },
                { kicker: "4–8 WEEKS", title: "Testing and audit", sub: "Independent audit" },
                { kicker: "1–3 WEEKS", title: "Assurance, launch", sub: "Rehearsal, caps" },
                { kicker: "ONGOING", title: "Long-term", sub: "Monitoring, re-audits" },
              ],
              { y: 420, cardH: 170 },
            ),
        }),
    },
    {
      file: "og-defi-development-company.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "DeFi development company: DEXs, lending, vaults and perpetuals, simulated, audited and launched with caps",
      svg: () => {
        let body = text(80, 220, "DeFi Development", { size: 54, weight: 700 });
        body += text(80, 286, "Company", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "DEXs · Lending · Vaults · Perps", { size: 22, fill: C.muted });
        ["Simulate", "Audit", "Launch"].forEach((l, i) => {
          body += box(80 + i * 220, 400, 200, 64, { title: l, titleSize: 18, accent: i === 1 });
        });
        body += stack(
          [
            { title: "Mechanism spec", titleSize: 18 },
            { title: "Independent audit", titleSize: 18, accent: true },
            { title: "Caps, then scale", titleSize: 18 },
          ],
          { x: 790, y: 150, w: 330, h: 84, gap: 30 },
        );
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
