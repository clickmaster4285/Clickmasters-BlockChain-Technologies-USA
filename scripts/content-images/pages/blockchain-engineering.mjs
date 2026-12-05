import { C, frame, box, arrow, text, pill, rect, numCircle, stack, timeline, path } from "../lib.mjs";

const K = "Blockchain Engineering";

/** Card with numbered badge and labeled text sections, stacked top-down. */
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

/** Three-column rows: label | left | right. */
function rowsTable(rows, leftLabel, rightLabel, { accentRow = -1, top = 192, rowH = 80, gap = 12, labelW = 300 } = {}) {
  const lx = 80 + labelW + 20;
  const colW = (1520 - lx - 40) / 2;
  const rx = lx + colW + 40;
  let body = "";
  body += pill(lx, top, leftLabel, { size: 14, w: colW, ls: 2 });
  body += pill(rx, top, rightLabel, { size: 14, w: colW, color: C.blue, fill: "rgba(96,165,250,0.1)", ls: 2 });
  rows.forEach(([layer, l, r], i) => {
    const y = top + 54 + i * (rowH + gap);
    body += box(80, y, labelW, rowH, { title: layer, titleSize: 19, align: "left", pad: 20, accent: i === accentRow });
    body += box(lx, y, colW, rowH, { title: l, titleSize: 19, titleFill: C.muted, align: "left", pad: 22 });
    body += box(rx, y, colW, rowH, { title: r, titleSize: 19, titleFill: C.muted, align: "left", pad: 22, stroke: "rgba(96,165,250,0.45)" });
  });
  return body;
}

const TRACKS = [
  ["Blockchain development", "Contracts + app, end to end"],
  ["Custom blockchain", "Your own Cosmos SDK appchain"],
  ["Blockchain apps", "iOS and Android with wallets"],
  ["Smart contracts", "On-chain logic that holds value"],
  ["Enterprise blockchain", "Permissioned multi-company networks"],
  ["Blockchain integration", "Oracles, APIs, ERP connections"],
];

export default {
  slug: "blockchain-engineering",
  contentDir: "blockchain-engineering-seo",
  images: [
    // 1 ─ Hero: hub with six tracks
    {
      file: "blockchain-engineering-six-tracks-hub.webp",
      placement: "Hero",
      alt: "Blockchain engineering as one accountable discipline with six tracks: blockchain development, custom blockchain appchains, blockchain mobile apps, smart contracts, enterprise blockchain networks and blockchain integration, all sharing one architecture, security and operations layer",
      svg: () => {
        let body = "";
        body += text(80, 236, "Blockchain", { size: 50, weight: 700 });
        body += text(80, 296, "engineering", { size: 50, weight: 700, fill: C.amber });
        body += text(80, 352, "The whole system, not just the code\non-chain: architecture, contracts, apps,\nintegrations, security and operations.", {
          size: 20,
          fill: C.muted,
          lh: 29,
        });
        ["One architecture", "One security model", "One owner per layer"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 300 });
        });
        // six tracks in a 2x3 grid on the right
        TRACKS.forEach(([t, sub], i) => {
          const col = i % 2;
          const row = Math.floor(i / 2);
          body += box(700 + col * 420, 170 + row * 150, 390, 124, {
            title: t,
            sub,
            align: "left",
            titleSize: 22,
            subSize: 17,
            pad: 24,
            accent: i === 0,
          });
        });
        body += rect(700, 640, 810, 120, { r: 16, fill: "rgba(245,165,36,0.08)", stroke: C.amber, dash: "6 6" });
        body += text(1105, 690, "SHARED FOUNDATION", { size: 14, weight: 700, fill: C.amber, anchor: "middle", ls: 3 });
        body += text(1105, 730, "Architecture · Keys and admin control · Audit · Monitoring", { size: 20, anchor: "middle" });
        for (let c = 0; c < 2; c++) body += arrow(895 + c * 420, 622, 895 + c * 420, 636, { sw: 2 });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Engineering vs development vs core
    {
      file: "blockchain-engineering-vs-development-vs-core.webp",
      placement: 'H3 "Engineering, development and core protocol work"',
      alt: "Blockchain engineering, blockchain development and core protocol engineering compared: engineering covers the whole system and its lifecycle, development builds the product of contracts plus app, and core protocol work builds node clients and consensus",
      svg: () => {
        let body = "";
        const cols = [
          { k: "THE WHOLE SYSTEM", t: "Blockchain engineering", items: ["Network choice", "Contracts and apps", "Integrations and oracles", "Keys and security", "Operations after launch"], accent: true },
          { k: "THE PRODUCT", t: "Blockchain development", items: ["Smart contracts", "Backend and indexing", "Web or mobile app", "Wallet sign-in", "Launch"] },
          { k: "THE CHAIN SOFTWARE", t: "Core protocol work", items: ["Node clients", "Consensus", "Networking and data", "Chain upgrades", "Validator tooling"] },
        ];
        cols.forEach((c, i) => {
          const x = 80 + i * 490;
          body += rect(x, 200, 460, 560, { r: 18, stroke: c.accent ? C.amber : C.stroke, sw: c.accent ? 2 : 1.5, fill: c.accent ? "#1f2033" : C.card });
          body += text(x + 30, 248, c.k, { size: 14, weight: 700, fill: C.amber, ls: 2 });
          body += text(x + 30, 292, c.t, { size: 27, weight: 700 });
          c.items.forEach((it, j) => {
            body += rect(x + 30, 330 + j * 82, 400, 62, { r: 12, fill: C.card2 });
            body += text(x + 54, 369 + j * 82, it, { size: 20 });
          });
        });
        body += text(80, 810, "On this site, engineering is the umbrella. Development is one of six tracks under it.", { size: 19, fill: C.muted });
        return frame({ kicker: K, title: "Engineering, development and core protocol work", body });
      },
    },
    // 3 ─ Routing map
    {
      file: "blockchain-engineering-service-routing-map.webp",
      placement: 'H2 "Find the Right Service: Six Blockchain Engineering Tracks"',
      alt: "Which blockchain engineering service to choose: build a product end to end, blockchain development; run your own chain, custom Cosmos SDK appchain; mobile wallets and assets, blockchain app development; on-chain logic, smart contract development; shared records across companies, enterprise blockchain; outside data and systems, blockchain integration",
      svg: () => {
        const rows = [
          ["Build a product end to end", "Blockchain development"],
          ["Run your own chain and validators", "Custom blockchain (appchain)"],
          ["Wallets and assets in a mobile app", "Blockchain app development"],
          ["Write or fix logic that holds value", "Smart contract development"],
          ["Share one record across companies", "Enterprise blockchain"],
          ["Bring in prices, APIs or ERP data", "Blockchain integration"],
        ];
        let body = "";
        body += pill(80, 190, "IF YOU NEED TO…", { size: 14, w: 640, ls: 2 });
        body += pill(880, 190, "START WITH THIS TRACK", { size: 14, w: 640, ls: 2, color: C.blue, fill: "rgba(96,165,250,0.1)" });
        rows.forEach(([need, track], i) => {
          const y = 244 + i * 92;
          body += box(80, y, 640, 74, { title: need, titleSize: 20, align: "left", pad: 24 });
          body += arrow(728, y + 37, 872, y + 37, { sw: 2.2 });
          body += box(880, y, 640, 74, { title: track, titleSize: 20, align: "left", pad: 24, accent: i === 0, stroke: i === 0 ? undefined : "rgba(96,165,250,0.45)" });
        });
        body += text(80, 822, "Not sure any of these fit? Start with an architecture and scoping sprint. It can end with \"use a database.\"", { size: 18, fill: C.muted, maxWidth: 1400 });
        return frame({ kicker: K, title: "Find the right blockchain engineering track", body });
      },
    },
    // 4 ─ Layers
    {
      file: "blockchain-system-layers-stack.webp",
      placement: 'H2 "The Layers of a Blockchain System"',
      alt: "The six layers of a blockchain system, from top to bottom: apps and wallets; integrations and oracles; off-chain services and indexing; smart contracts; network and consensus; with keys, security and operations running across every layer",
      svg: () => {
        let body = stack(
          [
            { title: "Apps and wallets", sub: "Web and mobile apps, wallet type, signing and recovery", kicker: "USERS" },
            { title: "Integrations and oracles", sub: "Price feeds, APIs, ERP and banking, failure handling", kicker: "OUTSIDE WORLD" },
            { title: "Off-chain services and indexing", sub: "RPC providers, indexers, event processing, databases", kicker: "YOUR SERVERS" },
            { title: "Smart contracts", sub: "What is on-chain, roles, permissions, upgrade path", kicker: "ON-CHAIN LOGIC", accent: true },
            { title: "Network and consensus", sub: "Layer 2, layer 1, appchain or permissioned ledger", kicker: "FOUNDATION" },
          ],
          { x: 80, y: 180, w: 1060, h: 116, gap: 16, arrows: false },
        );
        body += rect(1180, 180, 340, 640, { r: 18, fill: "rgba(245,165,36,0.08)", stroke: C.amber, dash: "6 6" });
        body += text(1350, 250, "ACROSS EVERY LAYER", { size: 14, weight: 700, fill: C.amber, anchor: "middle", ls: 2 });
        ["Keys and multisig", "Timelocked admin", "Testing and audit", "Monitoring", "Incident runbook", "Upgrades"].forEach((l, i) => {
          body += box(1210, 290 + i * 84, 280, 64, { title: l, titleSize: 19 });
        });
        body += text(80, 856, "Most failures start where two layers meet and nobody owns the join.", { size: 19, fill: C.muted });
        return frame({ kicker: K, title: "The layers of a blockchain system", body });
      },
    },
    // 5 ─ Platform types
    {
      file: "blockchain-platform-types-comparison.webp",
      placement: 'H2 "Choosing Where to Build: Public Chain, Layer 2, Appchain or Permissioned Ledger"',
      alt: "Four places to build a blockchain product: an Ethereum layer 2 for most consumer, payments and DeFi products; a public layer 1 such as Ethereum or Solana for high-value settlement or high-frequency apps; your own Cosmos SDK appchain when you need your own fees and validators; a permissioned ledger such as Hyperledger Fabric or Besu for known organizations sharing a record",
      svg: () =>
        frame({
          kicker: K,
          title: "Where to build: four platform types",
          subtitle: "Pick the network where your users, partners and liquidity already are.",
          body: rowsTable(
            [
              ["Ethereum layer 2", "Most consumer, payments and DeFi products", "Sequencer and bridge assumptions"],
              ["Public layer 1", "Ethereum settlement; Solana high-frequency apps", "Higher fees; Rust audits cost more"],
              ["Your own appchain", "Own fee market, ordering, validators", "Validators and upgrades are yours to run"],
              ["Permissioned ledger", "Known organizations sharing one record", "Governance and onboarding set the pace"],
            ],
            "GOOD FOR",
            "WATCH FOR",
            { accentRow: 0, top: 210, rowH: 110, gap: 22 },
          ),
        }),
    },
    // 6 ─ Lifecycle
    {
      file: "blockchain-engineering-strata-lifecycle.webp",
      placement: 'H2 "The Blockchain Engineering Lifecycle"',
      alt: "The six-phase blockchain engineering lifecycle: scope in 1–3 weeks; threat model and architecture in 2–8 weeks; optional risk proof in 3–6 weeks; assemble and test in 2–6 months; third-party audit and launch in 3–10 weeks; always-on operations, ongoing",
      svg: () =>
        frame({
          kicker: K,
          title: "Six phases, each with a written gate",
          subtitle: "Lengths are for one product on one chain, after discovery.",
          body:
            timeline(
              [
                { kicker: "1–3 WEEKS", title: "Scope", sub: "Need a chain at all? Which kind?" },
                { kicker: "2–8 WEEKS", title: "Threat model", sub: "Architecture, keys, fixed quote" },
                { kicker: "3–6 WEEKS", title: "Risk proof", sub: "Optional testnet prototype" },
                { kicker: "2–6 MONTHS", title: "Assemble", sub: "Build with fuzz and invariant tests", accent: true },
                { kicker: "3–10 WEEKS", title: "Audit + launch", sub: "Independent audit, caps, runbooks" },
                { kicker: "ONGOING", title: "Operate", sub: "Monitor, upgrade, re-audit" },
              ],
              { y: 400, cardH: 190 },
            ) +
            text(80, 730, "Every later upgrade repeats phases 4 and 5 at a smaller scale.", { size: 19, fill: C.muted, maxWidth: 1440 }),
        }),
    },
    // 7 ─ Security
    {
      file: "blockchain-engineering-security-losses-by-layer.webp",
      placement: 'H2 "Security Engineering Across the Stack"',
      alt: "Crypto losses in the first half of 2026 by cause according to CertiK: wallet compromise $444.5 million, phishing $366.3 million and code vulnerabilities $151.6 million across 204 incidents; controls by layer cover contracts, keys, integrations, apps and people, and operations",
      svg: () => {
        let body = "";
        body += pill(80, 200, "LOSSES BY CAUSE · H1 2026 (CERTIK)", { size: 14, w: 700, ls: 2 });
        const bars = [
          ["Wallet compromise", 444.5, "$444.5M"],
          ["Phishing", 366.3, "$366.3M"],
          ["Code vulnerabilities", 151.6, "$151.6M · 204 incidents, the most frequent"],
        ];
        bars.forEach(([label, v, cap], i) => {
          const y = 284 + i * 140;
          body += text(80, y, label, { size: 22, weight: 700 });
          body += rect(80, y + 18, 700, 42, { r: 10, fill: "rgba(255,255,255,0.04)" });
          body += rect(80, y + 18, Math.round((v / 444.5) * 700), 42, { r: 10, fill: i === 2 ? C.blue : C.amber, stroke: "none" });
          body += text(80, y + 92, cap, { size: 18, fill: C.muted });
        });
        body += text(80, 726, "An audit checks code. Keys and people\ncaused most of the money lost.", { size: 20, lh: 28 });
        body += pill(880, 200, "CONTROLS BY LAYER", { size: 14, w: 640, color: C.blue, fill: "rgba(96,165,250,0.1)", ls: 2 });
        [
          ["Contracts", "Roles, fuzz + invariant tests, independent audit"],
          ["Keys", "Multisig, hardware signers, timelock", true],
          ["Integrations", "Oracle staleness and bounds checks"],
          ["Apps and people", "Readable signing, phishing-resistant sign-in"],
          ["Operations", "Alerts, runbook, rehearsed pause"],
        ].forEach(([t, sub, acc], i) => {
          body += box(880, 254 + i * 104, 640, 90, { title: t, sub, align: "left", titleSize: 21, subSize: 17, pad: 22, accent: !!acc });
        });
        return frame({ kicker: K, title: "Security engineering across the stack", body });
      },
    },
    // 8 ─ Post-launch changes
    {
      file: "blockchain-network-and-tooling-changes-2025-2026.webp",
      placement: 'H2 "Operating a Blockchain System After Launch"',
      alt: "Changes a live blockchain system had to absorb in 2025 and 2026: Ethereum Pectra upgrade in May 2025, OpenZeppelin Defender sign-ups closed in June 2025, Holesky testnet shutdown announced in September 2025, Fusaka upgrade in December 2025, Defender shutdown planned for July 2026, and Glamsterdam on Sepolia from October 2026 with no mainnet date set",
      svg: () =>
        frame({
          kicker: K,
          title: "Your code may not change. The ground under it does.",
          subtitle: "Changes a live system had to absorb, 2025–2026. Each needs a compatibility check.",
          body:
            timeline(
              [
                { kicker: "MAY 2025", title: "Pectra", sub: "EIP-7702 smart accounts" },
                { kicker: "JUN 2025", title: "Defender", sub: "New sign-ups closed" },
                { kicker: "SEP 2025", title: "Holesky", sub: "Shutdown announced; use Sepolia" },
                { kicker: "DEC 2025", title: "Fusaka", sub: "Ethereum mainnet upgrade", accent: true },
                { kicker: "JUL 2026", title: "Defender", sub: "Planned shutdown" },
                { kicker: "OCT 2026", title: "Glamsterdam", sub: "On Sepolia; mainnet date not set" },
              ],
              { y: 400, cardH: 180 },
            ) +
            text(80, 730, "Sources: Ethereum Foundation; OpenZeppelin; ethereum.org (December 2026).", { size: 17, fill: C.muted, maxWidth: 1440 }),
        }),
    },
    // 9 ─ Failure modes
    {
      file: "blockchain-engineering-failure-modes.webp",
      placement: 'H2 "Three Blockchain Engineering Failure Modes"',
      alt: "Three blockchain engineering failure modes: engineering the contract but not the system, choosing the network before the problem, and treating launch as the finish line, each with what happens and how to prevent it",
      svg: () => {
        const cards = [
          [
            "Contract, not system",
            [
              ["What happens", "Audited contract; key on a laptop, stale oracle."],
              ["Result", "Loss at the joins between layers.", C.red],
              ["Prevention", "One architecture, an owner per layer.", C.green],
            ],
          ],
          [
            "Network before problem",
            [
              ["What happens", "Chain picked for a grant or habit."],
              ["Result", "Users, partners or liquidity are elsewhere.", C.red],
              ["Prevention", "Decide who must trust whom first.", C.green],
            ],
          ],
          [
            "Launch as finish line",
            [
              ["What happens", "No budget for operations."],
              ["Result", "Unmonitored contracts holding value.", C.red],
              ["Prevention", "Monitoring and re-audits in the budget.", C.green],
            ],
          ],
        ];
        let body = "";
        cards.forEach(([t, secs], i) => {
          body += sectionCard(80 + i * 490, 220, 460, 560, i + 1, t, secs);
        });
        return frame({ kicker: K, title: "Three blockchain engineering failure modes", body });
      },
    },
    // 10 ─ OG
    {
      file: "og-blockchain-engineering.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain engineering services from architecture to production: six tracks, one accountable team",
      svg: () => {
        let body = text(80, 220, "Blockchain", { size: 54, weight: 700 });
        body += text(80, 286, "Engineering", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Architecture · Build · Secure · Operate", { size: 22, fill: C.muted });
        ["Contracts", "Chains", "Apps", "Enterprise", "Integration"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 170, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 155 });
        });
        body += stack(
          [
            { title: "Network", titleSize: 18 },
            { title: "Smart contracts", titleSize: 18, accent: true },
            { title: "Apps + integrations", titleSize: 18 },
            { title: "Keys + operations", titleSize: 18 },
          ],
          { x: 700, y: 130, w: 420, h: 74, gap: 26 },
        );
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
