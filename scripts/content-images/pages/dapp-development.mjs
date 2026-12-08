import {
  C,
  frame,
  box,
  arrow,
  text,
  timeline,
  pill,
  rect,
  path,
  numCircle,
} from "../lib.mjs";

const K = "DApp Development";

/** Status dot with a check mark (done) or solid fill (current). */
function statusDot(cx, cy, col, done = true, r = 14) {
  let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${done ? col : "none"}" stroke="${col}" stroke-width="2.5"/>`;
  if (done)
    s += `<path d="M${cx - r * 0.45},${cy} L${cx - r * 0.1},${cy + r * 0.38} L${cx + r * 0.5},${cy - r * 0.35}" stroke="#0a1020" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  return s;
}

/** Bulleted list. */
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

/** Mini browser window with a transaction stepper (hero and OG). */
function txWindow(x, y, w, h, o = {}) {
  const sc = o.compact;
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="#0d1426" stroke="#3a4766" stroke-width="2.5"/>`;
  s += `<path d="M${x},${y + 18} a18,18 0 0 1 18,-18 h${w - 36} a18,18 0 0 1 18,18 v28 h-${w} z" fill="#121a2e"/>`;
  ["#F87171", "#F5A524", "#34D399"].forEach(
    (c, i) =>
      (s += `<circle cx="${x + 26 + i * 22}" cy="${y + 23}" r="6.5" fill="${c}" opacity="0.8"/>`),
  );
  s += `<rect x="${x + 110}" y="${y + 11}" width="${w - 140}" height="24" rx="12" fill="#0a1020" stroke="${C.stroke}"/>`;
  const p = sc ? 20 : 32;
  const top = y + 46;
  s += text(x + p, top + (sc ? 40 : 52), "Vault", {
    size: sc ? 20 : 26,
    weight: 700,
  });
  s += pill(x + w - p - (sc ? 130 : 186), top + (sc ? 20 : 28), "Wallet connected", {
    size: sc ? 11 : 13,
    w: sc ? 130 : 186,
    color: C.green,
    fill: "rgba(52,211,153,0.1)",
  });
  const steps = [
    [
      "Preview",
      "What you give, what you get, estimated and maximum fee",
      C.green,
      true,
    ],
    ["Confirm in your wallet", "“Open wallet” button on mobile", C.green, true],
    [
      "Pending",
      "Transaction hash, explorer link. Safe to leave the page",
      C.green,
      true,
    ],
    ["Confirmed", "Deposited 2 ETH to Vault", C.amber, true],
  ];
  const rowH = sc ? 74 : 112;
  const y0 = top + (sc ? 76 : 104);
  steps.forEach(([t, d, col, done], i) => {
    const ry = y0 + i * rowH;
    const last = i === steps.length - 1;
    if (!sc || true) {
      if (!last)
        s += `<line x1="${x + p + 16}" y1="${ry + 18}" x2="${x + p + 16}" y2="${ry + rowH - 16}" stroke="${C.green}" stroke-opacity="0.5" stroke-width="2.5"/>`;
    }
    if (last && !sc)
      s += rect(x + p - 12, ry - 22, w - (p - 12) * 2, rowH - 6, {
        fill: "rgba(245,165,36,0.08)",
        stroke: C.amber,
        r: 14,
      });
    s += statusDot(x + p + 16, ry, col, done, sc ? 11 : 14);
    s += text(x + p + 46, ry + (sc ? 6 : 7), t, {
      size: sc ? 16 : 21,
      weight: 600,
      fill: last ? C.amber : C.text,
    });
    s += text(x + p + 46, ry + (sc ? 30 : 38), d, {
      size: sc ? 13 : 16,
      fill: last ? C.text : C.muted,
      weight: last ? 600 : 400,
    });
  });
  return s;
}

export default {
  slug: "dapp-development",
  contentDir: "dapp-development-seo",
  images: [
    // 1 ─ Hero
    {
      file: "dapp-development-services-production-grade-ux.webp",
      placement: "Hero",
      alt: "DApp development: a decentralized app showing a transaction moving from wallet confirmation to confirmed",
      svg: () => {
        let body = "";
        body += text(80, 250, "Decentralized apps", { size: 42, weight: 700 });
        body += text(80, 302, "with production-grade UX", {
          size: 42,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          350,
          "Smart contracts, Web3 frontend and backend,\nbuilt and tested as one product.",
          { size: 20, fill: C.muted, lh: 28 },
        );
        [
          ["Wallet onboarding", "Explore first, connect only when needed"],
          ["Transaction feedback", "Every state shown, from preview to result"],
          ["Error recovery", "What happened, did funds move, what next"],
          ["Fast on-chain data", "Indexed events instead of slow chain queries"],
        ].forEach(([t, d], i) => {
          const y = 440 + i * 92;
          body += numCircle(104, y + 26, i + 1, { r: 20 });
          body += text(142, y + 22, t, { size: 21, weight: 600 });
          body += text(142, y + 48, d, { size: 16, fill: C.muted });
        });
        body += txWindow(780, 180, 740, 620);
        return frame({
          kicker: K,
          title: "DApps that work for the people who use them",
          body,
        });
      },
    },
    // 2 ─ How a DApp works
    {
      file: "how-a-dapp-works-transaction-flow.webp",
      placement: '"How a DApp works"',
      alt: "Five-step DApp flow: connect wallet, read data, sign an action, network processes it, interface shows the result",
      svg: () => {
        const steps = [
          [
            "Connect a wallet",
            "MetaMask, a WalletConnect mobile wallet, or an embedded wallet (email or social login)",
            "Wallet",
          ],
          [
            "Read data",
            "From the blockchain, and from an indexer that organizes on-chain events",
            "Interface + indexer",
          ],
          [
            "Take an action",
            "Swap, mint, vote or payment. Outcome and fee previewed, then the wallet signs",
            "Interface + wallet",
          ],
          [
            "Network processes it",
            "Broadcast, included in a block and eventually finalized",
            "Blockchain network",
          ],
          [
            "Reflect the result",
            "Contract emits events, indexer records them, interface confirms or explains a failure",
            "Contract → indexer → UI",
          ],
        ];
        let body = "";
        const w = 256,
          gap = 40,
          y = 230,
          h = 330;
        steps.forEach(([t, d, who], i) => {
          const x = 80 + i * (w + gap);
          body += rect(x, y, w, h, {
            fill: i === 4 ? "#1f2033" : C.card,
            stroke: i === 4 ? C.amber : C.stroke,
            sw: i === 4 ? 2 : 1.5,
            r: 16,
          });
          body += numCircle(x + w / 2, y, i + 1, { r: 24 });
          body += text(x + w / 2, y + 74, t, {
            size: 21,
            weight: 700,
            anchor: "middle",
            maxWidth: w - 30,
          });
          body += text(x + w / 2, y + 122, d, {
            size: 16,
            fill: C.muted,
            anchor: "middle",
            maxWidth: w - 36,
            lh: 22,
          });
          body += pill(x + w / 2, y + h - 54, who, {
            size: 13,
            anchor: "middle",
            w: w - 40,
            color: i === 3 ? C.blue : C.amber,
            fill: i === 3 ? "rgba(96,165,250,0.12)" : C.amberDim,
          });
          if (i < 4)
            body += arrow(x + w + 4, y + h / 2, x + w + gap - 4, y + h / 2);
        });
        // feedback loop: step 5 back to step 2
        const x2 = 80 + 1 * (w + gap) + w / 2;
        const x5 = 80 + 4 * (w + gap) + w / 2;
        body += path(
          [
            [x5, y + h + 4],
            [x5, 660],
            [x2, 660],
            [x2, y + h + 8],
          ],
          { color: C.muted, dash: "7 6", sw: 2.2 },
        );
        body += text(
          (x2 + x5) / 2,
          650,
          "The interface reads the new state and updates",
          { size: 17, fill: C.muted, anchor: "middle", weight: 500 },
        );
        body += rect(80, 710, 1440, 84, {
          fill: "rgba(21,31,54,0.6)",
          r: 14,
        });
        body += text(
          800,
          760,
          "A clear confirmation on success, or a clear explanation if the transaction failed",
          { size: 19, anchor: "middle", weight: 600 },
        );
        return frame({
          kicker: K,
          title: "How a DApp works, step by step",
          body,
        });
      },
    },
    // 3 ─ DApp vs traditional
    {
      file: "dapp-vs-traditional-application-comparison.webp",
      placement: '"DApp vs traditional application"',
      alt: "Comparison of a DApp and a traditional application: logic, identity, rule changes, data, fees, speed and bug fixes",
      svg: () => {
        const rows = [
          ["Business logic", "Company-controlled servers", "Smart contracts on a blockchain network"],
          ["User identity", "Username, password, account database", "Wallet address and cryptographic signatures"],
          ["Who changes the rules", "The operator, at any time", "Only mechanisms coded into the contracts"],
          ["Data integrity", "Trust the operator's database", "Verifiable by anyone on a public chain"],
          ["Cost per action", "Absorbed by the business", "Network fee on each write, paid or sponsored"],
          ["Speed of a write", "Milliseconds", "Seconds or more, depending on the network"],
          ["Fixing a bug", "Deploy a patch", "Upgrade path planned in advance, or a migration"],
        ];
        const x0 = 80,
          lw = 330,
          cw = 545,
          cg = 10;
        const c1 = x0 + lw + cg,
          c2 = c1 + cw + cg;
        let body = "";
        body += box(c1, 180, cw, 64, { title: "Traditional application", titleSize: 22 });
        body += box(c2, 180, cw, 64, {
          title: "Decentralized application",
          titleSize: 22,
          accent: true,
          titleFill: C.amber,
        });
        rows.forEach(([l, a, b], r) => {
          const y = 258 + r * 80;
          body += rect(x0, y, 1440, 72, {
            fill: r % 2 ? "rgba(21,31,54,0.35)" : "rgba(21,31,54,0.75)",
            stroke: "transparent",
            r: 12,
          });
          body += text(x0 + 24, y + 43, l, { size: 19, weight: 700 });
          body += text(c1 + 24, y + 43, a, { size: 18, fill: C.muted });
          body += `<circle cx="${c2 + 22}" cy="${y + 36}" r="5" fill="${C.amber}"/>`;
          body += text(c2 + 40, y + 43, b, { size: 18 });
        });
        return frame({
          kicker: K,
          title: "DApp vs traditional application",
          body,
        });
      },
    },
    // 4 ─ Wallet onboarding
    {
      file: "dapp-wallet-onboarding-options.webp",
      placement: '"1. Wallet Onboarding That Doesn\'t Lose Users"',
      alt: "DApp wallet onboarding: browse read-only, then connect a browser, mobile or embedded wallet, sign in and start gasless",
      svg: () => {
        let body = "";
        // left: explore first
        body += box(80, 260, 320, 150, {
          kicker: "STEP 1",
          title: "Explore first",
          sub: "Browse the app read-only, no wallet needed",
          titleSize: 23,
          subSize: 16,
        });
        body += arrow(240, 414, 240, 486);
        body += box(80, 490, 320, 150, {
          kicker: "STEP 2",
          title: "Action needs a wallet",
          sub: "Connection is requested only now",
          titleSize: 23,
          subSize: 16,
        });
        // middle: three paths
        body += text(760, 214, "CHOOSE HOW TO CONNECT", {
          size: 14,
          weight: 700,
          fill: C.amber,
          ls: 2,
          anchor: "middle",
        });
        const paths = [
          ["Browser extension wallet", "EIP-6963 lists every installed wallet that supports it"],
          ["Mobile wallet", "WalletConnect: QR code on desktop, deep link on phones"],
          ["Embedded wallet", "Start with email, social account or passkey; self-custody later"],
        ];
        paths.forEach(([t, d], i) => {
          const y = 240 + i * 180;
          body += box(500, y, 520, 150, {
            title: t,
            sub: d,
            titleSize: 22,
            subSize: 16.5,
            accent: i === 2,
            align: "left",
            pad: 26,
          });
          body += arrow(404, 565, 494, y + 75, { sw: 2.2 });
          body += arrow(1024, y + 75, 1114, 400, { sw: 2.2, color: C.muted });
        });
        // right: SIWE + gasless
        body += box(1120, 300, 400, 200, {
          kicker: "STEP 3",
          title: "Sign in without spending gas",
          sub: "Sign-In with Ethereum (ERC-4361) creates a session from a signed message",
          titleSize: 22,
          subSize: 16,
        });
        body += arrow(1320, 504, 1320, 566);
        body += box(1120, 570, 400, 200, {
          kicker: "STEP 4",
          title: "Gasless first steps",
          sub: "ERC-4337 paymasters let the app sponsor the fee for first actions, where the model allows",
          titleSize: 22,
          subSize: 16,
          accent: true,
        });
        return frame({
          kicker: K,
          title: "Wallet onboarding that doesn't lose users",
          body,
        });
      },
    },
    // 5 ─ Transaction states
    {
      file: "dapp-transaction-states-preview-to-confirmed.webp",
      placement: '"2. Transactions Users Can Follow"',
      alt: "DApp transaction states: simulate, preview, awaiting signature, pending, confirmed, plus cancelled, slow and failed",
      svg: () => {
        const W = 256,
          G = 40.5,
          Y = 220,
          H = 190;
        const xs = [0, 1, 2, 3, 4].map((i) => 80 + i * (W + G));
        const main = [
          ["Simulate", "Checked before the wallet opens", C.blue],
          ["Preview", "What they give and get, estimated and maximum fee", C.amber],
          ["Awaiting signature", "“Confirm in your wallet”, with an Open wallet button on mobile", C.amber],
          ["Pending", "Transaction hash, explorer link, elapsed time; safe to leave", C.amber],
          ["Confirmed", "The outcome in plain words, e.g. “You received 120 USDC”, and the next step", C.green],
        ];
        let body = "";
        main.forEach(([t, d, col], i) => {
          body += rect(xs[i], Y, W, H, {
            fill: i === 4 ? "rgba(52,211,153,0.08)" : C.card,
            stroke: i === 4 ? C.green : C.stroke,
            sw: i === 4 ? 2 : 1.5,
            r: 16,
          });
          body += `<circle cx="${xs[i] + 30}" cy="${Y + 36}" r="8" fill="${col}"/>`;
          body += text(xs[i] + 48, Y + 43, t, { size: 21, weight: 700 });
          body += text(xs[i] + 22, Y + 82, d, {
            size: 16,
            fill: C.muted,
            maxWidth: W - 40,
            lh: 22,
          });
          if (i < 4)
            body += arrow(xs[i] + W + 3, Y + H / 2, xs[i + 1] - 3, Y + H / 2, {
              color: i === 3 ? C.green : C.amberSoft,
            });
        });
        // branches
        const BY = 540,
          BH = 170;
        const branches = [
          [0, "Would fail", "Insufficient balance, expired sale or slippage limit: the user learns now, without paying a fee", C.red, "if it would fail"],
          [2, "Cancelled", "A neutral note that nothing was sent, and a way to try again", C.muted, "user rejects"],
          [3, "Taking longer than usual", "Network fees may have risen; guidance on speeding it up from the wallet", C.amber, "slow"],
          [4, "Failed", "The reason in plain language, the fee spent, and how to fix it", C.red, ""],
        ];
        branches.forEach(([i, t, d, col, lbl]) => {
          body += rect(xs[i], BY, W, BH, {
            fill: col === C.red ? "#1d1a2a" : C.card,
            stroke: col === C.red ? "rgba(248,113,113,0.55)" : C.stroke,
            r: 16,
            dash: col === C.muted ? "6 5" : undefined,
          });
          body += `<circle cx="${xs[i] + 30}" cy="${BY + 36}" r="8" fill="${col}"/>`;
          body += text(xs[i] + 48, BY + 43, t, {
            size: t.length > 16 ? 18 : 21,
            weight: 700,
          });
          body += text(xs[i] + 22, BY + 80, d, {
            size: 15.5,
            fill: C.muted,
            maxWidth: W - 40,
            lh: 21,
          });
          if (i !== 4)
            body += arrow(xs[i] + W / 2, Y + H + 4, xs[i] + W / 2, BY - 4, {
              color: col === C.red ? C.red : C.muted,
              label: lbl,
              lx: 0,
              ly: 0,
              lfill: col === C.red ? C.red : C.muted,
            });
        });
        // pending -> failed (diagonal)
        body += arrow(xs[3] + W - 30, Y + H + 4, xs[4] + 60, BY - 4, {
          color: C.red,
          label: "reverts",
          lx: 34,
          ly: 0,
          lfill: C.red,
        });
        // label backgrounds are unnecessary because labels sit between rows
        body += text(
          800,
          790,
          "Exact-amount approvals by default  ·  Pending transactions survive a refresh  ·  Readable history labels",
          { size: 17, fill: C.muted, anchor: "middle" },
        );
        return frame({
          kicker: K,
          title: "Every transaction state, shown to the user",
          body,
        });
      },
    },
    // 6 ─ Architecture
    {
      file: "dapp-architecture-technology-stack.webp",
      placement: '"DApp Architecture and Technology Stack"',
      alt: "DApp architecture: frontend and wallet layer, RPC access, on-chain contracts and network, off-chain indexing and backend",
      svg: () => {
        let body = "";
        // top row
        body += box(80, 180, 700, 104, {
          title: "Frontend",
          sub: "React, Next.js, TypeScript · viem and wagmi",
          titleSize: 22,
          subSize: 16,
          align: "left",
          pad: 26,
          accent: true,
        });
        body += box(820, 180, 700, 104, {
          title: "Wallet connectivity",
          sub: "EIP-6963 · WalletConnect (Reown AppKit) · embedded · hardware",
          titleSize: 22,
          subSize: 16,
          align: "left",
          pad: 26,
        });
        body += arrow(780 + 3, 232, 820 - 3, 232, { both: true, sw: 2 });
        // zones
        const zy = 340,
          zh = 370;
        body += rect(80, zy, 610, zh, {
          fill: "rgba(21,31,54,0.45)",
          stroke: C.stroke,
          dash: "8 6",
          r: 20,
        });
        body += text(104, zy + 34, "OFF-CHAIN", {
          size: 14,
          weight: 700,
          fill: C.muted,
          ls: 2,
        });
        body += rect(910, zy, 610, zh, {
          fill: "rgba(245,165,36,0.05)",
          stroke: C.amber,
          dash: "8 6",
          r: 20,
        });
        body += text(934, zy + 34, "ON-CHAIN", {
          size: 14,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        const off = [
          ["Indexing", "The Graph subgraphs or custom indexers"],
          ["Backend services", "Node.js, REST and GraphQL, workers"],
          ["Data and caching", "PostgreSQL, Redis"],
          ["Storage", "IPFS with pinning, Arweave"],
        ];
        off.forEach(([t, d], i) => {
          const x = 104 + (i % 2) * 290,
            y = zy + 54 + Math.floor(i / 2) * 140;
          body += box(x, y, 272, 122, {
            title: t,
            sub: d,
            titleSize: 20,
            subSize: 15.5,
          });
        });
        body += box(934, zy + 54, 562, 122, {
          title: "Smart contracts",
          sub: "Solidity, Vyper, Rust/Anchor · OpenZeppelin · Foundry, Hardhat",
          titleSize: 21,
          subSize: 15.5,
          accent: true,
        });
        body += box(934, zy + 194, 272, 122, {
          title: "Blockchain network",
          sub: "Execution and settlement, selected per project",
          titleSize: 20,
          subSize: 15.5,
        });
        body += box(1224, zy + 194, 272, 122, {
          title: "Oracles",
          sub: "Chainlink price feeds, VRF and Automation",
          titleSize: 20,
          subSize: 15.5,
        });
        body += text(
          104,
          zy + zh - 18,
          "Search, history, preferences, media, personal data and KYC",
          { size: 15, fill: C.muted },
        );
        body += text(
          934,
          zy + zh - 18,
          "Ownership, balances, settlement, votes, escrow",
          { size: 15, fill: C.muted },
        );
        // RPC column
        body += box(714, 390, 172, 170, {
          title: "RPC access",
          sub: "Managed providers with fallback",
          titleSize: 20,
          subSize: 15,
          fill: C.card2,
        });
        body += arrow(800, 288, 800, 386, {
          both: true,
          label: "reads + transactions",
          lx: 0,
          ly: 4,
          lsize: 14,
        });
        body += arrow(890, 475, 930, 475, { sw: 2.2 });
        // frontend -> off-chain
        body += arrow(330, 288, 330, 336, {
          both: true,
          label: "APIs and indexed data",
          lx: 110,
          ly: 6,
          lsize: 14,
        });
        // events from chain to indexer
        body += path(
          [
            [934, 640],
            [800, 640],
            [800, 612],
            [690, 612],
          ],
          { color: C.green, dash: "7 6", sw: 2.2, noHead: true },
        );
        body += arrow(706, 612, 690, 612, { color: C.green, sw: 2.2 });
        body += text(800, 600, "events", {
          size: 15,
          fill: C.green,
          anchor: "middle",
          weight: 600,
        });
        // monitoring bar
        body += box(80, 740, 1220, 76, {
          title: "Infrastructure and monitoring",
          sub: "AWS, Docker, CI/CD · on-chain event alerts · RPC and indexer health checks",
          titleSize: 19,
          subSize: 15.5,
          align: "left",
          pad: 26,
          fill: C.card2,
        });
        return frame({
          kicker: K,
          title: "DApp architecture: on-chain and off-chain layers",
          body,
        });
      },
    },
    // 7 ─ Network comparison
    {
      file: "dapp-blockchain-network-comparison.webp",
      placement: '"Choosing a Blockchain Network for Your DApp"',
      alt: "Comparison of blockchain networks for DApps: Ethereum, Layer 2s, Polygon, BNB, Avalanche, Solana, Cosmos, Fabric",
      svg: () => {
        const rows = [
          ["Ethereum", "High-value settlement, deep liquidity, maximum decentralization", "Highest fees; slower UX for frequent actions"],
          ["Arbitrum", "DeFi and DApps wanting Ethereum security at lower cost", "Rollup withdrawal delays; sequencer dependence", "L2"],
          ["Optimism", "Consumer and DeFi apps in the OP Stack ecosystem", "Similar rollup trade-offs", "L2"],
          ["Base", "Consumer apps close to Coinbase's user base", "Sequencer currently operated by Coinbase", "L2"],
          ["Polygon", "Low-fee NFT, gaming and consumer DeFi", "Different security model from an Ethereum rollup"],
          ["BNB Chain", "EVM apps targeting its large retail user base", "More concentrated validator set"],
          ["Avalanche C-Chain", "EVM apps with an option to move to dedicated chains", "Smaller ecosystem than Ethereum"],
          ["Solana", "High-throughput, low-fee consumer and trading apps", "Non-EVM model; separate wallet ecosystem"],
          ["Cosmos SDK appchain", "Custom execution, fees or governance", "You bootstrap validators and security; longer timeline"],
          ["Hyperledger Fabric / Besu", "Enterprise consortia needing privacy, known participants", "Not public; no open composability"],
        ];
        const x0 = 80,
          c1 = 400,
          c2 = 960;
        let body = "";
        const hy = 168;
        body += text(x0 + 20, hy + 26, "NETWORK", { size: 14, weight: 700, fill: C.amber, ls: 2 });
        body += text(c1 + 20, hy + 26, "BEST SUITED TO", { size: 14, weight: 700, fill: C.green, ls: 2 });
        body += text(c2 + 20, hy + 26, "TRADE-OFFS TO WEIGH", { size: 14, weight: 700, fill: C.red, ls: 2 });
        const rh = 56;
        rows.forEach(([n, b, t, tag], r) => {
          const y = 208 + r * (rh + 4);
          body += rect(x0, y, 1440, rh, {
            fill: tag ? "rgba(245,165,36,0.07)" : r % 2 ? "rgba(21,31,54,0.35)" : "rgba(21,31,54,0.75)",
            stroke: tag ? "rgba(245,165,36,0.35)" : "transparent",
            r: 10,
          });
          body += text(x0 + 20, y + 35, n, { size: n.length > 20 ? 17 : 19, weight: 700 });
          if (tag)
            body += pill(c1 - 74, y + 13, "EVM L2", { size: 11, w: 64, ls: 0.5 });
          body += text(c1 + 20, y + 34, b, { size: 16.5 });
          body += text(c2 + 20, y + 34, t, { size: 16.5, fill: C.muted });
        });
        body += text(
          x0,
          846,
          "An EVM Layer 2 is a strong default for many consumer and DeFi products; the final choice follows discovery.",
          { size: 16, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Choosing a blockchain network for your DApp",
          body,
        });
      },
    },
    // 8 ─ Security layers
    {
      file: "dapp-security-testing-layers.webp",
      placement: '"DApp Security and Quality Assurance"',
      alt: "Layered DApp security: contract risks, testing layers, app and wallet security, reviews and audits, monitoring",
      svg: () => {
        const cols = [
          ["Smart contract security", ["Reentrancy (checks-effects-interactions)", "Access control", "Logic and input validation", "Oracle manipulation, flash loans", "Signature replay", "MEV: slippage limits, deadlines"]],
          ["Testing layers", ["Unit and integration", "Fuzz and invariant", "Mainnet-fork", "Static analysis (Slither)", "Testnet with real wallets", "Frontend end-to-end", "Performance under load"]],
          ["App and wallet security", ["Readable, domain-bound signatures", "Limited approvals", "Short-lived sessions", "Locked, reviewed dependencies", "Authenticated, rate-limited APIs", "Admin keys in hardware wallets or multisigs"]],
          ["Reviews and audits", ["Internal code and security review on every DApp", "Independent audit coordinated for high-value contracts", "Audit-ready codebase"]],
          ["Monitoring after launch", ["Alerts on contract events and admin actions", "RPC and indexer health", "Frontend error tracking", "Incident runbook, pause or guardian roles"]],
        ];
        const w = 268,
          g = 25,
          y = 190,
          h = 570;
        let body = "";
        cols.forEach(([t, items], i) => {
          const x = 80 + i * (w + g);
          body += rect(x, y, w, h, {
            fill: i === 1 ? "#1f2033" : C.card,
            stroke: i === 1 ? C.amber : C.stroke,
            sw: i === 1 ? 2 : 1.5,
            r: 16,
          });
          body += text(x + 22, y + 40, `LAYER ${i + 1}`, {
            size: 13,
            weight: 700,
            fill: C.amber,
            ls: 2,
          });
          body += text(x + 22, y + 72, t, {
            size: 21,
            weight: 700,
            maxWidth: w - 40,
            lh: 26,
          });
          body += `<line x1="${x + 22}" y1="${y + 128}" x2="${x + w - 22}" y2="${y + 128}" stroke="${C.stroke}"/>`;
          body += bullets(x + 22, y + 164, items, {
            size: 16,
            maxWidth: w - 62,
            gap: 12,
          });
          if (i < 4)
            body += arrow(x + w + 2, y + h / 2, x + w + g - 2, y + h / 2, {
              sw: 2.2,
            });
        });
        body += text(
          80,
          808,
          "No method guarantees perfect security, but layering reduces risk significantly.",
          { size: 18, fill: C.muted, italic: true },
        );
        return frame({
          kicker: K,
          title: "Layered DApp security and quality assurance",
          body,
        });
      },
    },
    // 9 ─ Process
    {
      file: "dapp-development-process-nine-stages.webp",
      placement: '"Our DApp Development Process"',
      alt: "Nine-stage DApp development process from discovery and UX planning to deployment, monitoring and maintenance",
      svg: () => {
        const steps = [
          ["Discovery and requirements", "Requirements, risk list, scope and estimate"],
          ["Product and UX planning", "User flows, wireframes, wallet plan, UX state map"],
          ["Blockchain and architecture selection", "Network recommendation, admin-powers table"],
          ["Smart contract development", "Contract source, test suite, gas reports", true],
          ["Frontend and backend development", "Working application on a test network", true],
          ["Wallet and blockchain integration", "Build covering every transaction state", true],
          ["Testing and security validation", "Test reports, fixes, audit-ready codebase"],
          ["Deployment", "Testnet, then staged mainnet with verified contracts"],
          ["Monitoring and maintenance", "Dashboards, runbooks, maintenance plan"],
        ].map(([title, sub, accent]) => ({ title, sub, accent }));
        let body = timeline(steps, { y: 490, alternate: true });
        body += text(
          80,
          800,
          "Highlighted: stages 4 to 6 often overlap. Frontend work starts against contract interfaces while contracts are finalized.",
          { size: 17, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Our nine-stage DApp development process",
          body,
        });
      },
    },
    // 10 ─ OG
    {
      file: "og-dapp-development-services.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "DApp development services by ClickMasters: smart contracts, Web3 frontend and production-grade UX",
      svg: () => {
        let body = text(80, 236, "DApp Development", { size: 58, weight: 700 });
        body += text(80, 304, "Services", { size: 58, weight: 700, fill: C.amber });
        body += text(80, 360, "Smart contracts · Web3 frontend · Wallet UX", {
          size: 22,
          fill: C.muted,
        });
        ["Contracts", "Frontend", "Wallets"].forEach(
          (l, i) =>
            (body += box(80 + i * 190, 410, 170, 64, {
              title: l,
              titleSize: 19,
              accent: i === 2,
            })),
        );
        body += txWindow(720, 120, 410, 430, { compact: true });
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
