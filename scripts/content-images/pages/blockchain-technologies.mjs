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
} from "../lib.mjs";

const K = "Blockchain Platforms";

/** Text block that returns its svg and rendered height. */
function para(x, y, str, o = {}) {
  const size = o.size ?? 17;
  const lh = o.lh ?? Math.round(size * 1.35);
  const s = text(x, y, str, { ...o, size, lh });
  const n = (s.match(/<tspan/g) || []).length;
  return { s, h: n * lh };
}

/** Small amber caps label. */
const cap = (x, y, str, fill = C.amber, o = {}) =>
  text(x, y, str, { size: 13, weight: 700, fill, ls: 2, ...o });

/** Labelled rows (label above value). Returns {s, h}. */
function rows(x, y, items, o = {}) {
  const w = o.w ?? 400;
  let s = "",
    cy = y;
  items.forEach(([label, value, col]) => {
    s += cap(x, cy, label, col ?? C.amber);
    const p = para(x, cy + 26, value, {
      size: o.size ?? 17,
      maxWidth: w,
      fill: o.fill ?? C.text,
    });
    s += p.s;
    cy += 26 + p.h + (o.gap ?? 14);
  });
  return { s, h: cy - y };
}

/** Row of pills that wraps inside width w. */
function pills(x, y, labels, w, o = {}) {
  const size = o.size ?? 13;
  let s = "",
    cx = x,
    cy = y;
  labels.forEach((l) => {
    const pw = l.length * size * 0.6 + 26;
    if (cx + pw > x + w && cx > x) {
      cx = x;
      cy += size + 24;
    }
    s += pill(cx, cy, l, { size, w: pw, color: o.color, fill: o.fill });
    cx += pw + 10;
  });
  return s;
}

/** Simple glyphs for the four platform types. */
function glyph(kind, cx, cy) {
  const a = C.amber;
  if (kind === "l2") {
    // settlement layer with two layers above
    return (
      `<rect x="${cx - 36}" y="${cy + 10}" width="72" height="16" rx="4" fill="${a}"/>` +
      `<rect x="${cx - 36}" y="${cy - 12}" width="32" height="14" rx="4" fill="none" stroke="${a}" stroke-width="2.5"/>` +
      `<rect x="${cx + 4}" y="${cy - 12}" width="32" height="14" rx="4" fill="none" stroke="${a}" stroke-width="2.5"/>` +
      `<line x1="${cx - 20}" y1="${cy + 2}" x2="${cx - 20}" y2="${cy + 10}" stroke="${a}" stroke-width="2.5"/>` +
      `<line x1="${cx + 20}" y1="${cy + 2}" x2="${cx + 20}" y2="${cy + 10}" stroke="${a}" stroke-width="2.5"/>` +
      `<rect x="${cx - 36}" y="${cy - 30}" width="72" height="10" rx="3" fill="${a}" opacity="0.25"/>`
    );
  }
  if (kind === "public") {
    const pts = [
      [0, -28],
      [27, -9],
      [17, 23],
      [-17, 23],
      [-27, -9],
    ];
    let s = "";
    pts.forEach(([x1, y1], i) =>
      pts.forEach(([x2, y2], j) => {
        if (j > i)
          s += `<line x1="${cx + x1}" y1="${cy + y1}" x2="${cx + x2}" y2="${cy + y2}" stroke="${a}" stroke-opacity="0.45" stroke-width="2"/>`;
      }),
    );
    pts.forEach(
      ([x1, y1]) =>
        (s += `<circle cx="${cx + x1}" cy="${cy + y1}" r="7" fill="${C.bg2}" stroke="${a}" stroke-width="2.5"/>`),
    );
    return s;
  }
  if (kind === "app") {
    let s = "";
    [-26, 0, 26].forEach((dx, i) => {
      s += `<rect x="${cx + dx - 11}" y="${cy - 11}" width="22" height="22" rx="5" fill="${i === 1 ? a : "none"}" stroke="${a}" stroke-width="2.5"/>`;
    });
    s += `<line x1="${cx - 15}" y1="${cy}" x2="${cx - 11}" y2="${cy}" stroke="${a}" stroke-width="2.5"/>`;
    s += `<line x1="${cx + 11}" y1="${cy}" x2="${cx + 15}" y2="${cy}" stroke="${a}" stroke-width="2.5"/>`;
    s += `<path d="M${cx - 30},${cy + 22} q30,14 60,0" stroke="${a}" stroke-opacity="0.5" stroke-width="2" fill="none"/>`;
    return s;
  }
  // permissioned: lock
  return (
    `<path d="M${cx - 13},${cy - 4} v-10 a13,13 0 0 1 26,0 v10" stroke="${a}" stroke-width="3" fill="none"/>` +
    `<rect x="${cx - 22}" y="${cy - 4}" width="44" height="32" rx="6" fill="${a}"/>` +
    `<circle cx="${cx}" cy="${cy + 9}" r="4.5" fill="${C.bg1}"/>` +
    `<rect x="${cx - 2}" y="${cy + 10}" width="4" height="10" fill="${C.bg1}"/>`
  );
}

const TYPES = [
  {
    g: "l2",
    title: "Ethereum and layer 2s",
    what: "Ethereum is a public settlement layer. Layer 2 rollups execute elsewhere and post data and proofs back to it",
    fit: "You want Ethereum's assets, users and tooling, with lower costs on a layer 2",
    trade: "Each layer 2 adds its own trust assumptions: proof system, upgrade keys, sequencer",
    ex: ["Ethereum", "Base", "Arbitrum"],
  },
  {
    g: "public",
    title: "Other public networks",
    what: "Public chains with their own validator or operator sets",
    fit: "You need specific performance, ecosystem or cost characteristics outside Ethereum",
    trade: "You rely on that network's own security, decentralisation and track record",
    ex: ["Solana", "BNB Chain", "Polygon PoS"],
  },
  {
    g: "app",
    title: "Appchain frameworks",
    what: "Toolkits for launching a chain dedicated to one application",
    fit: "You need custom rules, fees or governance",
    trade: "You take on validators, infrastructure and interoperability",
    ex: ["Cosmos SDK", "Avalanche L1s", "Polkadot SDK"],
  },
  {
    g: "perm",
    title: "Permissioned ledgers",
    what: "Networks run by known member organisations",
    fit: "Identified participants need a shared, private record",
    trade: "Consortium governance and onboarding, and a shared database may be simpler",
    ex: ["Hyperledger Fabric"],
  },
];

export default {
  slug: "blockchain-technologies",
  contentDir: "blockchain-technologies-hub-seo",
  images: [
    // 1 ─ Hero: four platform types
    {
      file: "blockchain-platform-types-overview.webp",
      placement: "Hero",
      alt: "Four blockchain platform types: Ethereum and layer 2s, other public networks, appchain frameworks, permissioned ledgers",
      svg: () => {
        const w = 339,
          g = 28,
          y = 190,
          h = 620;
        let body = "";
        TYPES.forEach((t, i) => {
          const x = 80 + i * (w + g);
          body += rect(x, y, w, h, {
            fill: i === 0 ? "#1f2033" : C.card,
            stroke: i === 0 ? C.amber : C.stroke,
            sw: i === 0 ? 2 : 1.5,
            r: 18,
          });
          body += `<circle cx="${x + 56}" cy="${y + 60}" r="36" fill="${C.amberDim}"/>`;
          body += glyph(t.g, x + 56, y + 60);
          body += cap(x + 110, y + 52, `TYPE ${i + 1}`);
          body += text(x + 24, y + 132, t.title, {
            size: 23,
            weight: 700,
            maxWidth: w - 48,
            lh: 29,
          });
          const r = rows(
            x + 24,
            y + 174,
            [
              ["WHAT IT IS", t.what],
              ["OFTEN A FIT WHEN", t.fit, C.green],
              ["MAIN TRADE-OFF", t.trade, C.red],
            ],
            { w: w - 48, size: 16, gap: 12, fill: C.muted },
          );
          body += r.s;
          body += `<line x1="${x + 24}" y1="${y + h - 130}" x2="${x + w - 24}" y2="${y + h - 130}" stroke="${C.stroke}"/>`;
          body += cap(x + 24, y + h - 102, "EXAMPLES", C.muted);
          body += pills(x + 24, y + h - 88, t.ex, w - 48, {
            color: C.text,
            fill: "rgba(255,255,255,0.05)",
          });
        });
        body += text(
          80,
          852,
          "No platform is best for every project. Sometimes the right answer is a conventional database.",
          { size: 17, fill: C.muted, italic: true },
        );
        return frame({
          kicker: K,
          title: "Start with four blockchain platform types",
          body,
        });
      },
    },
    // 2 ─ Ethereum and layer 2s
    {
      file: "ethereum-layer-2-rollup-settlement-finality.webp",
      placement: '"Ethereum and Ethereum layer 2s"',
      alt: "Base and Arbitrum rollups post data and proofs to Ethereum: soft confirmations, Ethereum finality and withdrawal delays",
      svg: () => {
        let body = "";
        const l2 = [
          {
            name: "Base",
            tag: "STAGE 1 ON ETHBEAT",
            items: [
              ["TYPE", "Optimistic rollup with additional proof systems"],
              ["SECURITY MODEL", "Settles to Ethereum. Coinbase runs the sequencer"],
              ["CONFIRMATION", "Fast soft confirmations from the sequencer", C.green],
              ["WITHDRAWALS TO ETHEREUM", "Wait for a challenge period", C.red],
            ],
          },
          {
            name: "Arbitrum",
            tag: "STAGE 1 ON ETHBEAT",
            items: [
              ["TYPE", "Optimistic rollup with permissionless fraud proofs (BoLD)"],
              ["SECURITY MODEL", "Anyone can challenge invalid state. A Security Council holds emergency powers"],
              ["CONFIRMATION", "Sub-second soft confirmations", C.green],
              ["WITHDRAWALS TO ETHEREUM", "Wait about 6.4 days", C.red],
            ],
          },
        ];
        const cw = 680,
          cy = 180,
          ch = 392;
        l2.forEach((c, i) => {
          const x = 80 + i * (cw + 80);
          body += rect(x, cy, cw, ch, { r: 18 });
          body += cap(x + 28, cy + 40, "ETHEREUM LAYER 2", C.blue);
          body += text(x + 28, cy + 80, c.name, { size: 28, weight: 700 });
          body += pill(x + cw - 28 - (c.tag.length * 12 * 0.62 + 30), cy + 26, c.tag, {
            size: 12,
            ls: 1,
          });
          const half = (cw - 56 - 30) / 2;
          c.items.forEach(([l, v, col], j) => {
            const rx = x + 28 + (j % 2) * (half + 30);
            const ry = cy + 130 + Math.floor(j / 2) * 128;
            body += cap(rx, ry, l, col ?? C.amber);
            body += text(rx, ry + 28, v, {
              size: 18,
              maxWidth: half,
              lh: 25,
              fill: col ? C.text : C.muted,
              weight: col ? 600 : 400,
            });
          });
        });
        // arrows L2 -> Ethereum
        const ey = 668;
        [420, 1180].forEach((ax) => {
          body += arrow(ax, cy + ch + 4, ax, ey - 6, { sw: 3 });
          body += text(ax + 16, cy + ch + 56, "posts data and proofs", {
            size: 16,
            fill: C.amberSoft,
            weight: 600,
          });
        });
        body += box(80, ey, 1440, 150, {
          fill: "#1f2033",
          accent: true,
        });
        body += cap(108, ey + 40, "SETTLEMENT LAYER · PUBLIC PROOF-OF-STAKE LAYER 1");
        body += text(108, ey + 84, "Ethereum", { size: 30, weight: 700 });
        body += text(108, ey + 120, "Its own large validator set, with multiple independent client implementations", {
          size: 17,
          fill: C.muted,
        });
        // finality facts on the right
        [
          ["BLOCKS", "Every 12 seconds"],
          ["ECONOMIC FINALITY", "After two epochs, typically about 13–15 minutes"],
        ].forEach(([l, v], i) => {
          const fx = 900 + i * 300;
          body += `<line x1="${fx - 24}" y1="${ey + 30}" x2="${fx - 24}" y2="${ey + 120}" stroke="${C.stroke}"/>`;
          body += cap(fx, ey + 52, l);
          body += text(fx, ey + 84, v, {
            size: 19,
            weight: 600,
            maxWidth: 270,
            lh: 25,
          });
        });
        body += text(
          80,
          858,
          "A rollup's quick confirmation comes from its sequencer. Full finality depends on posting to Ethereum.",
          { size: 16, fill: C.muted, italic: true },
        );
        return frame({
          kicker: K,
          title: "Ethereum and its layer 2s: where finality comes from",
          body,
        });
      },
    },
    // 3 ─ Appchain frameworks
    {
      file: "appchain-frameworks-cosmos-avalanche-polkadot.webp",
      placement: '"Application-specific chain frameworks"',
      alt: "Appchain frameworks compared: Cosmos SDK, Avalanche L1s and Polkadot SDK on security source, languages and finality",
      svg: () => {
        const cols = [
          {
            name: "Cosmos SDK",
            what: "Sovereign appchains using CometBFT consensus and IBC interoperability",
            sec: "Own validators",
            secNote: "Each chain is secured by its own validators unless it opts into shared security",
            build: "Go modules, CosmWasm (Rust) or Cosmos EVM (Solidity)",
            fin: "Deterministic, typically within seconds",
            watch: "Recruiting and incentivising validators, and running infrastructure",
          },
          {
            name: "Avalanche L1s",
            what: "Custom chains (formerly subnets), alongside the EVM C-Chain",
            sec: "Own validator set",
            secNote: "Runs the same consensus software but does not inherit the main network's security",
            build: "EVM: Solidity",
            fin: "Fast, typically about a second",
            watch: "Validator recruitment and operating costs for a dedicated L1",
          },
          {
            name: "Polkadot SDK",
            what: "Chains that share security from a central relay chain; blockspace bought as coretime",
            sec: "Shared relay-chain security",
            secNote: "Connected chains share the relay chain's validators and run their own collators",
            build: "Rust runtime modules. Smart contracts on Polkadot Hub",
            fin: "Deterministic, via GRANDPA",
            watch: "A Rust-based, Polkadot-specific toolchain",
          },
        ];
        const w = 460,
          g = 30,
          y = 180,
          h = 640;
        let body = "";
        cols.forEach((c, i) => {
          const x = 80 + i * (w + g);
          body += rect(x, y, w, h, { r: 18 });
          body += text(x + 28, y + 52, c.name, { size: 27, weight: 700 });
          body += text(x + 28, y + 88, c.what, {
            size: 16,
            fill: C.muted,
            maxWidth: w - 56,
            lh: 22,
          });
          // security band
          const by = y + 150;
          const shared = i === 2;
          body += rect(x + 20, by, w - 40, 150, {
            fill: shared ? "rgba(96,165,250,0.08)" : "rgba(245,165,36,0.08)",
            stroke: shared ? "rgba(96,165,250,0.5)" : "rgba(245,165,36,0.5)",
            r: 12,
          });
          body += cap(x + 40, by + 32, "SECURITY", shared ? C.blue : C.amber);
          body += text(x + 40, by + 64, c.sec, {
            size: 21,
            weight: 700,
            fill: shared ? C.blue : C.amber,
          });
          body += text(x + 40, by + 94, c.secNote, {
            size: 15.5,
            fill: C.text,
            maxWidth: w - 80,
            lh: 21,
          });
          const r = rows(
            x + 28,
            by + 192,
            [
              ["CONTRACTS AND MODULES", c.build],
              ["FINALITY", c.fin],
              ["WATCH FOR", c.watch, C.red],
            ],
            { w: w - 56, size: 17, gap: 18, fill: C.muted },
          );
          body += r.s;
        });
        body += text(
          80,
          858,
          "All three suit products that need their own fee, governance or execution rules.",
          { size: 16, fill: C.muted, italic: true },
        );
        return frame({
          kicker: K,
          title: "Appchain frameworks: who secures your chain?",
          body,
        });
      },
    },
    // 4 ─ How to choose
    {
      file: "how-to-choose-a-blockchain-platform-seven-steps.webp",
      placement: '"How to choose a blockchain platform"',
      alt: "Seven steps to choose a blockchain platform, from confirming you need one to prototyping and planning an exit",
      svg: () => {
        let body = "";
        const w1 = 332,
          g1 = 37,
          y1 = 196,
          h1 = 300;
        const top = [
          {
            t: "Confirm you need a blockchain",
            d: "If one trusted organisation can run the system, a conventional database is usually simpler and cheaper",
          },
          {
            t: "Pick the network model",
            d: "Based on who participates, what must stay private, and who should govern",
            pills: ["Public", "Layer 2", "Appchain", "Permissioned"],
          },
          {
            t: "Set hard constraints",
            list: [
              "How quickly transactions must be final",
              "The peak load you actually expect",
              "The most a user should pay per action",
              "Languages your team can write and audit",
              "Data-location or regulatory limits",
            ],
          },
          {
            t: "Shortlist two or three platforms",
            d: "Only those that meet every hard constraint",
            accent: true,
          },
        ];
        top.forEach((s, i) => {
          const x = 80 + i * (w1 + g1);
          body += rect(x, y1, w1, h1, {
            fill: s.accent ? "#1f2033" : C.card,
            stroke: s.accent ? C.amber : C.stroke,
            sw: s.accent ? 2 : 1.5,
            r: 16,
          });
          body += numCircle(x + 46, y1 + 46, i + 1, { r: 20 });
          body += text(x + 80, y1 + 42, s.t, {
            size: 20,
            weight: 700,
            maxWidth: w1 - 100,
            lh: 25,
          });
          let cy = y1 + 112;
          if (s.d) {
            const p = para(x + 24, cy, s.d, {
              size: 16,
              fill: C.muted,
              maxWidth: w1 - 48,
              lh: 22,
            });
            body += p.s;
            cy += p.h + 10;
          }
          if (s.pills) body += pills(x + 24, cy, s.pills, w1 - 48, { size: 13 });
          if (s.list)
            s.list.forEach((l, j) => {
              const ly = y1 + 106 + j * 36;
              body += `<circle cx="${x + 30}" cy="${ly - 5}" r="3.5" fill="${C.amber}"/>`;
              body += text(x + 44, ly, l, { size: 15.5, fill: C.text });
            });
          if (i < 3)
            body += arrow(x + w1 + 3, y1 + 46, x + w1 + g1 - 3, y1 + 46);
        });
        // step 1 "no" note
        body += pill(104, y1 + h1 - 56, "Not needed? Use a database", {
          size: 13,
          color: C.red,
          fill: "rgba(248,113,113,0.1)",
        });
        // connector from step 4 to step 5
        const x4c = 80 + 3 * (w1 + g1) + w1 / 2;
        const w2 = 455,
          g2 = 37.5,
          y2 = 572,
          h2 = 222;
        const x5c = 80 + w2 / 2;
        body += path(
          [
            [x4c, y1 + h1 + 4],
            [x4c, 534],
            [x5c, 534],
            [x5c, y2 - 6],
          ],
          { sw: 2.5 },
        );
        const bottom = [
          {
            t: "Compare the shortlist on current, dated data",
            d: "Security and trust assumptions, observed performance, fees under load, tooling, wallets and interoperability, maturity, upgrade path",
          },
          {
            t: "Prototype the riskiest assumption",
            d: "On a test network: realistic load, an integration or the privacy approach",
          },
          {
            t: "Plan operations and an exit",
            d: "Audits, key management, monitoring, upgrades, and what you would do if the platform or a managed service changed",
            accent: true,
          },
        ];
        bottom.forEach((s, i) => {
          const x = 80 + i * (w2 + g2);
          body += rect(x, y2, w2, h2, {
            fill: s.accent ? "#1f2033" : C.card,
            stroke: s.accent ? C.amber : C.stroke,
            sw: s.accent ? 2 : 1.5,
            r: 16,
          });
          body += numCircle(x + 46, y2 + 46, i + 5, { r: 20 });
          body += text(x + 80, y2 + 42, s.t, {
            size: 20,
            weight: 700,
            maxWidth: w2 - 100,
            lh: 25,
          });
          body += text(x + 24, y2 + 112, s.d, {
            size: 16,
            fill: C.muted,
            maxWidth: w2 - 48,
            lh: 22,
          });
          if (i < 2)
            body += arrow(x + w2 + 3, y2 + 46, x + w2 + g2 - 3, y2 + 46);
        });
        return frame({
          kicker: K,
          title: "How to choose a blockchain platform",
          body,
        });
      },
    },
    // 5 ─ Reading the numbers
    {
      file: "reading-blockchain-throughput-fee-finality-claims.webp",
      placement: '"How to read throughput, fee and finality claims"',
      alt: "How to read blockchain claims: advertised TPS, fee quotes, block time, value locked and platform status vs what to check",
      svg: () => {
        const items = [
          ["Advertised TPS", "Is not observed TPS. Real throughput depends on demand and on what counts as a transaction: some networks counted consensus votes, and one transaction can bundle many user actions"],
          ["Fee quotes", "Are snapshots that move with demand and token prices. Compare fees for your own transaction types, with a date attached"],
          ["Block time", "Is not finality. A rollup's quick confirmation comes from its sequencer; withdrawals from optimistic rollups wait for a challenge period"],
          ["Value locked and L2 stages", "Value locked is a market measure, not a quality score. An ETHBEAT stage describes trust assumptions; it does not certify security"],
          ["Platform status", "Platforms change. In 2026 alone, Immutable X and Polygon zkEVM were shut down and Base changed its stack"],
        ];
        const lw = 360,
          gap = 70,
          rw = 1440 - lw - gap,
          rh = 108,
          y0 = 176;
        let body = "";
        body += cap(80, y0 - 4, "THE HEADLINE", C.muted);
        body += cap(80 + lw + gap, y0 - 4, "WHAT TO CHECK INSTEAD");
        items.forEach(([h, d], i) => {
          const y = y0 + 14 + i * (rh + 14);
          body += rect(80, y, lw, rh, { r: 14 });
          body += text(80 + 28, y + rh / 2 + 8, h, {
            size: 22,
            weight: 700,
          });
          body += arrow(80 + lw + 6, y + rh / 2, 80 + lw + gap - 6, y + rh / 2);
          body += rect(80 + lw + gap, y, rw, rh, {
            fill: "#1f2033",
            stroke: "rgba(245,165,36,0.45)",
            r: 14,
          });
          body += text(80 + lw + gap + 28, y + rh / 2, d, {
            size: 17.5,
            maxWidth: rw - 56,
            lh: 25,
            vcenter: true,
          });
        });
        body += text(
          80,
          858,
          "Live sources: ETHBEAT (formerly L2BEAT) for layer 2 risk · DefiLlama for DeFi value by chain · official docs",
          { size: 16, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Reading throughput, fee and finality claims",
          body,
        });
      },
    },
    // 6 ─ OG
    {
      file: "og-blockchain-platforms-compared.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain platforms compared by ClickMasters: layer 1s, layer 2s, appchain frameworks and permissioned ledgers",
      svg: () => {
        let body = text(80, 214, "Blockchain Platforms", { size: 52, weight: 700 });
        body += text(80, 278, "Compare and choose", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          336,
          "Security, finality, fees and tooling,\ncompared on the same criteria.",
          { size: 22, fill: C.muted, lh: 30 },
        );
        const cw = 220,
          chh = 150;
        TYPES.forEach((t, i) => {
          const x = 660 + (i % 2) * (cw + 20),
            y = 150 + Math.floor(i / 2) * (chh + 20);
          body += rect(x, y, cw, chh, {
            fill: i === 0 ? "#1f2033" : C.card,
            stroke: i === 0 ? C.amber : C.stroke,
            sw: i === 0 ? 2 : 1.5,
            r: 16,
          });
          body += `<circle cx="${x + 48}" cy="${y + 50}" r="32" fill="${C.amberDim}"/>`;
          body += glyph(t.g, x + 48, y + 50);
          body += text(x + 18, y + 118, t.title, {
            size: 16,
            weight: 700,
            maxWidth: cw - 26,
            lh: 21,
          });
        });
        body += pills(80, 420, ["Ethereum", "Solana", "Cosmos SDK", "Fabric"], 520, {
          size: 14,
          color: C.text,
          fill: "rgba(255,255,255,0.05)",
        });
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
