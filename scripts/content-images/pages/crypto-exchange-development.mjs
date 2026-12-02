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
  stack,
} from "../lib.mjs";

const K = "Crypto Exchange Development";

/** Green check mark centred on (cx, cy). */
function check(cx, cy, s = 1, col = C.green) {
  return `<path d="M${cx - 9 * s},${cy} L${cx - 3 * s},${cy + 7 * s} L${cx + 10 * s},${cy - 8 * s}" stroke="${col}" stroke-width="${3.2 * s}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
}

/** Schematic order book: asks (red) above, bids (green) below. No real prices. */
function orderBook(x, y, w, h, o = {}) {
  const rows = o.rows ?? 5;
  const rh = (h - 40) / (rows * 2);
  let s = "";
  const depthA = [0.35, 0.55, 0.42, 0.7, 0.5, 0.62, 0.3];
  const depthB = [0.6, 0.45, 0.72, 0.38, 0.55, 0.4, 0.66];
  for (let i = 0; i < rows; i++) {
    const ay = y + i * rh;
    const by = y + rows * rh + 40 + i * rh;
    const da = depthA[i % depthA.length],
      db = depthB[i % depthB.length];
    s += `<rect x="${x + w * (1 - da)}" y="${ay + 3}" width="${w * da}" height="${rh - 6}" rx="3" fill="${C.red}" opacity="0.16"/>`;
    s += `<rect x="${x + 10}" y="${ay + rh / 2 - 4}" width="${w * 0.22}" height="8" rx="4" fill="${C.red}" opacity="0.75"/>`;
    s += `<rect x="${x + w * 0.62}" y="${ay + rh / 2 - 4}" width="${w * 0.18}" height="8" rx="4" fill="#4b5878"/>`;
    s += `<rect x="${x + w * (1 - db)}" y="${by + 3}" width="${w * db}" height="${rh - 6}" rx="3" fill="${C.green}" opacity="0.16"/>`;
    s += `<rect x="${x + 10}" y="${by + rh / 2 - 4}" width="${w * 0.22}" height="8" rx="4" fill="${C.green}" opacity="0.75"/>`;
    s += `<rect x="${x + w * 0.62}" y="${by + rh / 2 - 4}" width="${w * 0.18}" height="8" rx="4" fill="#4b5878"/>`;
  }
  const my = y + rows * rh + 20;
  s += `<line x1="${x}" y1="${my}" x2="${x + w}" y2="${my}" stroke="${C.stroke}" stroke-dasharray="4 5"/>`;
  if (o.spreadLabel !== false)
    s += text(x + w / 2, my + 5, "spread", {
      size: o.small ? 12 : 14,
      fill: C.muted,
      anchor: "middle",
    });
  return s;
}

function sectionLabel(x, y, t, col = C.amber) {
  return text(x, y, t, { size: 14, weight: 700, fill: col, ls: 2 });
}

export default {
  slug: "crypto-exchange-development",
  contentDir: "crypto-exchange-development-seo",
  images: [
    // 1. HERO
    {
      file: "crypto-exchange-development-hero.webp",
      placement: "Hero (below the H1)",
      alt: "Crypto exchange platform architecture from trading interface to matching engine, ledger and wallets",
      svg: () => {
        let body = "";
        // Trader screen
        body += rect(80, 190, 620, 620, { fill: "#0d1426", r: 22, sw: 2 });
        body += `<circle cx="112" cy="218" r="6" fill="${C.red}" opacity="0.7"/><circle cx="132" cy="218" r="6" fill="${C.amber}" opacity="0.7"/><circle cx="152" cy="218" r="6" fill="${C.green}" opacity="0.7"/>`;
        body += text(110, 272, "BTC/USDT", { size: 26, weight: 700 });
        body += pill(560, 248, "SPOT", { size: 13, w: 110 });
        body += sectionLabel(110, 318, "ORDER BOOK", C.muted);
        body += orderBook(110, 336, 300, 300, { rows: 5 });
        // chart area
        body += rect(436, 300, 236, 336, { fill: C.card, r: 14 });
        body += sectionLabel(456, 330, "CANDLES", C.muted);
        const cs = [
          [0, 120, 70, 1],
          [1, 100, 60, 0],
          [2, 90, 80, 1],
          [3, 70, 50, 1],
          [4, 80, 70, 0],
          [5, 55, 60, 1],
          [6, 45, 40, 1],
        ];
        cs.forEach(([i, top, hgt, up]) => {
          const cx = 470 + i * 30;
          const col = up ? C.green : C.red;
          body += `<line x1="${cx}" y1="${360 + top - 14}" x2="${cx}" y2="${360 + top + hgt + 14}" stroke="${col}" stroke-width="2" opacity="0.8"/>`;
          body += `<rect x="${cx - 8}" y="${360 + top}" width="16" height="${hgt}" rx="2" fill="${col}" opacity="0.85"/>`;
        });
        body += text(554, 616, "Real-time feeds", {
          size: 14,
          fill: C.muted,
          anchor: "middle",
        });
        // buttons
        body += `<rect x="110" y="668" width="270" height="54" rx="27" fill="${C.green}" opacity="0.9"/>`;
        body += text(245, 702, "Buy", {
          size: 19,
          weight: 700,
          anchor: "middle",
          fill: "#0a1020",
        });
        body += `<rect x="402" y="668" width="270" height="54" rx="27" fill="${C.red}" opacity="0.9"/>`;
        body += text(537, 702, "Sell", {
          size: 19,
          weight: 700,
          anchor: "middle",
          fill: "#0a1020",
        });
        body += text(390, 772, "Apps display data and submit requests.", {
          size: 16,
          fill: C.muted,
          anchor: "middle",
        });
        body += text(390, 796, "They never decide balances.", {
          size: 16,
          fill: C.muted,
          anchor: "middle",
        });
        // Stack
        const layers = [
          {
            title: "API gateway",
            sub: "Authenticates users and API keys, enforces rate limits",
          },
          {
            title: "Risk pre-check",
            sub: "Available balance, order validity, price bands",
          },
          {
            title: "Matching engine",
            sub: "Per-market order books, price-time priority",
            accent: true,
          },
          {
            title: "Ledger",
            sub: "Double-entry record of who owns what",
            accent: true,
          },
          {
            title: "Wallets & chain adapters",
            sub: "Deposits, withdrawals, hot / warm / cold tiers",
          },
          {
            title: "Blockchains & custody provider",
            sub: "Bitcoin, Ethereum, Solana and other supported chains",
          },
        ];
        body += stack(layers, { x: 820, y: 190, w: 700, h: 82, gap: 25.6 });
        body += arrow(704, 231, 816, 231, { label: "orders", lsize: 15 });
        return frame({
          kicker: K,
          title: "From trading screen to settlement on-chain",
          body,
        });
      },
    },
    // 2. MODEL COMPARISON
    {
      file: "cex-dex-hybrid-exchange-comparison.webp",
      placement: 'H3 "Comparing Exchange Models"',
      alt: "Comparison of centralized, decentralized, hybrid and P2P crypto exchange models by custody, execution, speed and risk",
      svg: () => {
        const cols = ["CEX", "DEX (AMM)", "Hybrid", "P2P"];
        const rows = [
          [
            "Who holds assets",
            [
              "The operator (in-house wallets or a custody provider)",
              "Users; pool contracts only while providing liquidity",
              "Escrow contracts or user-verifiable accounts",
              "Escrow during each trade",
            ],
          ],
          [
            "How trades execute",
            [
              "Off-chain matching engine",
              "Pricing formula in smart contracts",
              "Off-chain matching",
              "Counterparties agree directly",
            ],
          ],
          [
            "Settlement",
            [
              "Internal ledger; on-chain only for deposits and withdrawals",
              "On-chain, every trade",
              "On-chain, per trade or batched",
              "Escrow release after payment",
            ],
          ],
          [
            "Speed",
            [
              "Fastest",
              "Limited by block time",
              "Fast matching, slower settlement",
              "Human speed",
            ],
          ],
          [
            "Main risks",
            [
              "Custody theft, ledger errors, insolvency",
              "Contract bugs, MEV, pool manipulation",
              "Operator liveness, upgrade keys, data availability",
              "Fraud and disputes",
            ],
          ],
          [
            "Operator's workload",
            [
              "Highest: custody, compliance, banking, support",
              "Lower operationally; legal questions still apply",
              "Mixed",
              "Dispute and fraud operations",
            ],
          ],
        ];
        const x0 = 80,
          lw = 250,
          cg = 10,
          cw = (1440 - lw - cg * 4) / 4;
        let body = "";
        cols.forEach((c, i) => {
          const x = x0 + lw + cg + i * (cw + cg);
          body += box(x, 184, cw, 62, {
            title: c,
            titleSize: 22,
            accent: i === 0,
          });
        });
        rows.forEach(([lbl, vals], r) => {
          const y = 258 + r * 92;
          body += rect(x0, y, 1440, 84, {
            fill: r % 2 ? "rgba(21,31,54,0.35)" : "rgba(21,31,54,0.75)",
            r: 12,
            stroke: "transparent",
          });
          body += text(x0 + 22, y + 42, lbl, {
            size: 18.5,
            weight: 700,
            fill: C.amber,
            vcenter: true,
            maxWidth: lw - 30,
          });
          vals.forEach((v, i) => {
            const x = x0 + lw + cg + i * (cw + cg);
            body += text(x + 18, y + 42, v, {
              size: 16.5,
              maxWidth: cw - 36,
              vcenter: true,
              lh: 21,
            });
          });
        });
        return frame({
          kicker: K,
          title: "CEX vs DEX vs hybrid vs P2P exchanges",
          body,
        });
      },
    },
    // 3. ARCHITECTURE
    {
      file: "crypto-exchange-architecture.webp",
      placement: 'H2 "How a Crypto Exchange Is Put Together"',
      alt: "Crypto exchange architecture diagram: API gateway, risk check, matching engine, ledger, wallets and compliance systems",
      svg: () => {
        const bw = 248,
          g = 50,
          xs = [0, 1, 2, 3, 4].map((i) => 80 + i * (bw + g));
        const y1 = 190,
          y2 = 410,
          bh = 124;
        let body = "";
        const r1 = [
          ["Clients", "Web, mobile and API clients"],
          ["API gateway", "Auth, API keys, rate limits, routing"],
          ["Risk pre-check", "Balance, order validity, restrictions"],
          ["Sequencer", "One strict, ordered command stream"],
          ["Matching engines", "One per market group, in-memory books", true],
        ];
        r1.forEach(([t, s, acc], i) => {
          body += box(xs[i], y1, bw, bh, {
            title: t,
            sub: s,
            titleSize: 21,
            subSize: 15.5,
            accent: acc,
          });
          if (i < 4)
            body += arrow(xs[i] + bw + 3, y1 + bh / 2, xs[i + 1] - 3, y1 + bh / 2);
        });
        // row 2 right to left
        const r2 = [
          [4, "Ledger", "Authoritative record of who owns what", true],
          [3, "Wallet services", "Deposit addresses, signing, withdrawals"],
          [2, "Chain adapters", "One per blockchain"],
          [1, "Blockchains / custody", "Bitcoin, Ethereum, Solana or a custodian"],
        ];
        r2.forEach(([ix, t, s, acc], k) => {
          body += box(xs[ix], y2, bw, bh, {
            title: t,
            sub: s,
            titleSize: 21,
            subSize: 15.5,
            accent: acc,
          });
          if (k < 3)
            body += arrow(xs[ix] - 3, y2 + bh / 2, xs[ix - 1] + bw + 3, y2 + bh / 2);
        });
        body += arrow(xs[4] + bw / 2, y1 + bh + 4, xs[4] + bw / 2, y2 - 4, {
          label: "trade events",
          lx: -66,
          ly: 6,
        });
        // note under clients
        body += rect(xs[0], y2, bw, bh, {
          fill: "transparent",
          stroke: C.stroke,
          dash: "6 6",
        });
        body += text(
          xs[0] + bw / 2,
          y2 + bh / 2,
          "The engine decides which trades happened. The ledger decides who owns what.",
          {
            size: 15.5,
            fill: C.muted,
            anchor: "middle",
            maxWidth: bw - 36,
            vcenter: true,
            lh: 20,
          },
        );
        // side services
        body += sectionLabel(80, 600, "SIDE SERVICES · CONNECTED THROUGH EVENTS");
        const side = [
          ["Market data", "Order-book updates, trades and candles to apps and APIs"],
          ["Compliance", "KYC, sanctions, KYT analytics, Travel Rule, cases"],
          ["Admin & monitoring", "Approval queues, dashboards, alerts, audit logs"],
          ["Liquidity connectors", "Market makers and external venues"],
        ];
        const sw = (1440 - 3 * 28) / 4;
        side.forEach(([t, s], i) => {
          body += box(80 + i * (sw + 28), 620, sw, 116, {
            title: t,
            sub: s,
            titleSize: 20,
            subSize: 15.5,
            fill: C.card2,
            dash: "7 5",
          });
        });
        body += text(
          80,
          792,
          "Separate services can be scaled, restarted or audited without corrupting one another.",
          { size: 18, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "How a centralized exchange is put together",
          body,
        });
      },
    },
    // 4. MATCHING
    {
      file: "crypto-exchange-order-matching-price-time-priority.webp",
      placement: 'H3 "How Orders Are Matched"',
      alt: "Order book matching by price-time priority: a buy order fills the best ask first, earliest order first, then rests",
      svg: () => {
        let body = "";
        // order book panel
        body += rect(80, 186, 600, 450, { fill: "rgba(21,31,54,0.55)", r: 20 });
        body += text(108, 226, "Order book · BTC/USDT", { size: 21, weight: 700 });
        const chip = (x, y, id, t, col, hl) =>
          `<rect x="${x}" y="${y}" width="118" height="42" rx="10" fill="${hl ? "rgba(245,165,36,0.16)" : C.card2}" stroke="${hl ? C.amber : col}" stroke-opacity="${hl ? 1 : 0.6}" stroke-width="${hl ? 2 : 1.5}"/>` +
          text(x + 59, y + 27, `${id} · ${t}`, {
            size: 16,
            weight: 600,
            anchor: "middle",
            fill: hl ? C.amber : C.text,
          });
        const level = (y, label, sub, col, chips) => {
          let s = rect(100, y, 560, 64, { fill: C.card, r: 12 });
          s += `<rect x="100" y="${y}" width="6" height="64" rx="3" fill="${col}"/>`;
          s += text(124, y + 28, label, { size: 17, weight: 600 });
          s += text(124, y + 50, sub, { size: 14, fill: C.muted });
          chips.forEach(([id, t, hl], i) => (s += chip(272 + i * 128, y + 11, id, t, col, hl)));
          return s;
        };
        body += sectionLabel(108, 264, "SELL ORDERS (ASKS) · LOWEST PRICE FIRST", C.red);
        body += level(278, "Best ask", "lowest sell price", C.red, [
          ["A", "1st", true],
          ["B", "2nd", true],
        ]);
        body += level(352, "Next ask", "one price step up", C.red, [
          ["C", "3rd", true],
          ["D", "4th", false],
        ]);
        body += `<line x1="100" y1="440" x2="660" y2="440" stroke="${C.stroke}" stroke-dasharray="4 5"/>`;
        body += text(380, 445, " spread ", {
          size: 14,
          fill: C.muted,
          anchor: "middle",
        });
        body += sectionLabel(108, 478, "BUY ORDERS (BIDS) · HIGHEST PRICE FIRST", C.green);
        body += level(492, "Best bid", "highest buy price", C.green, [
          ["E", "1st", false],
          ["F", "2nd", false],
        ]);
        body += text(380, 616, "Within a price level, earlier orders fill first", {
          size: 15,
          fill: C.muted,
          anchor: "middle",
        });
        // incoming order
        body += box(730, 262, 240, 124, {
          title: "New buy order",
          sub: "Crosses the best ask on the other side",
          titleSize: 21,
          subSize: 15.5,
          accent: true,
        });
        body += arrow(726, 324, 664, 316);
        // steps
        body += sectionLabel(1020, 214, "MATCHING SEQUENCE");
        const steps = [
          ["Fill A", "Best price, earliest order"],
          ["Fill B", "Same price, arrived later"],
          ["Fill C", "Next price level: a large order can match several resting orders"],
          ["Remainder", "Rests on the book or is cancelled, per its instructions"],
        ];
        steps.forEach(([t, s], i) => {
          const y = 234 + i * 102;
          body += numCircle(1046, y + 44, i + 1, { r: 20 });
          body += box(1084, y, 436, 88, {
            title: t,
            sub: s,
            align: "left",
            titleSize: 19,
            subSize: 15,
            pad: 20,
          });
        });
        // time in force
        body += sectionLabel(80, 676, "TIME-IN-FORCE OPTIONS");
        const tif = [
          ["Good-till-cancelled", "Rests on the book until filled or cancelled"],
          ["Immediate-or-cancel", "Fills what it can now, cancels the rest"],
          ["Fill-or-kill", "Fills completely right away, or not at all"],
          ["Post-only", "Rejected rather than taking liquidity"],
        ];
        const tw = (1440 - 3 * 24) / 4;
        tif.forEach(([t, s], i) => {
          body += box(80 + i * (tw + 24), 694, tw, 104, {
            title: t,
            sub: s,
            titleSize: 19,
            subSize: 15,
            fill: C.card2,
          });
        });
        return frame({
          kicker: K,
          title: "How orders are matched: price-time priority",
          body,
        });
      },
    },
    // 5. LEDGER
    {
      file: "crypto-exchange-ledger-available-held-balances.webp",
      placement: 'H2 "The Exchange Ledger: Where Balances Are Decided"',
      alt: "Exchange ledger flow: placing an order moves funds from available to held, then a fill pays the counterparty and fees",
      svg: () => {
        let body = "";
        body += box(80, 220, 340, 140, {
          kicker: "USER BALANCE",
          title: "Available",
          sub: "Free to trade or withdraw",
          titleSize: 26,
          subSize: 16,
        });
        body += box(620, 220, 340, 140, {
          kicker: "USER BALANCE",
          title: "Held",
          sub: "Reserved for an open order or pending withdrawal",
          titleSize: 26,
          subSize: 16,
          accent: true,
        });
        body += arrow(424, 290, 616, 290, {
          label: "place order",
          ly: -14,
          lsize: 16,
        });
        body += box(1160, 196, 360, 92, {
          title: "Counterparty's balance",
          sub: "Receives the traded asset",
          titleSize: 20,
          subSize: 15,
        });
        body += box(1160, 300, 360, 92, {
          title: "Fee accounts",
          sub: "Maker / taker fees posted",
          titleSize: 20,
          subSize: 15,
        });
        body += arrow(964, 270, 1156, 242, { label: "fill", ly: -12, lsize: 16 });
        body += arrow(964, 310, 1156, 346, { label: "fees", ly: 26, lsize: 16 });
        body += path(
          [
            [790, 364],
            [790, 420],
            [250, 420],
            [250, 366],
          ],
          { color: C.muted, dash: "7 6" },
        );
        body += text(520, 446, "cancel releases the hold", {
          size: 16,
          fill: C.muted,
          anchor: "middle",
          weight: 500,
        });
        // engine vs ledger strip
        body += rect(80, 480, 1440, 74, { fill: C.card2, r: 14 });
        body += text(110, 525, "Matching engine", { size: 19, weight: 700, fill: C.amber });
        body += text(276, 525, "decides which trades happened", { size: 19 });
        body += text(810, 525, "Ledger", { size: 19, weight: 700, fill: C.amber });
        body += text(880, 525, "decides who owns what · each trade posted exactly once", {
          size: 19,
        });
        body += `<line x1="780" y1="494" x2="780" y2="540" stroke="${C.stroke}" stroke-width="2"/>`;
        // principles
        const cards = [
          ["Double-entry", "Debits and credits sum to zero for each asset, or an alert fires"],
          ["Idempotency", "A unique key per request; retries return the original result"],
          ["Reconciliation", "Ledger totals vs on-chain wallets, custodian and bank balances"],
          ["Audit trail", "Append-only record of every balance change and admin action"],
        ];
        const cw = (1440 - 3 * 24) / 4;
        cards.forEach(([t, s], i) => {
          body += box(80 + i * (cw + 24), 590, cw, 170, {
            title: t,
            sub: s,
            titleSize: 21,
            subSize: 16,
            top: true,
            pad: 22,
          });
        });
        return frame({
          kicker: K,
          title: "How the ledger moves balances",
          body,
        });
      },
    },
    // 6. WALLET TIERS
    {
      file: "hot-warm-cold-wallet-tiers.webp",
      placement: 'H3 "Hot, Warm and Cold Wallets"',
      alt: "Hot, warm and cold wallet tiers in a crypto exchange custody design, with MPC, HSM and multisig key protection",
      svg: () => {
        let body = "";
        const tiers = [
          ["OFFLINE", "Cold storage", "Most assets live here. Signing needs a deliberate, multi-person procedure", C.blue],
          ["APPROVAL-GATED", "Warm wallets", "Need policy checks or human approval", C.amber],
          ["ONLINE", "Hot wallet", "Signs automatically. Holds only the float for normal withdrawals", C.red],
        ];
        const tw = 330,
          gap = 70;
        tiers.forEach(([k, t, s, col], i) => {
          const x = 80 + i * (tw + gap);
          body += rect(x, 196, tw, 236, { fill: C.card, r: 18, stroke: col, sw: 2 });
          body += `<rect x="${x}" y="196" width="${tw}" height="8" rx="4" fill="${col}" opacity="0.8"/>`;
          body += text(x + 26, 244, k, { size: 13, weight: 700, fill: col, ls: 2 });
          body += text(x + 26, 284, t, { size: 26, weight: 700 });
          body += text(x + 26, 322, s, {
            size: 16.5,
            fill: C.muted,
            maxWidth: tw - 52,
            lh: 22,
          });
          if (i < 2)
            body += arrow(x + tw + 3, 314, x + tw + gap - 3, 314, {
              label: "tops up",
              ly: -14,
            });
        });
        body += arrow(1213, 314, 1277, 314);
        body += box(1280, 250, 240, 128, {
          title: "User withdrawals",
          sub: "Through the withdrawal pipeline",
          titleSize: 20,
          subSize: 15,
        });
        body += text(80, 476, "We design how funds move between tiers, how much each tier holds, and what triggers a rebalance.", {
          size: 17,
          fill: C.muted,
        });
        // key protection
        body += sectionLabel(80, 540, "KEY PROTECTION · OFTEN COMBINED");
        const kp = [
          ["MPC", "Key split into shares that are never combined; signing is a joint calculation"],
          ["HSM", "Tamper-resistant hardware that never exports keys"],
          ["Multisignature", "Several independent keys must sign, e.g. 3 of 5"],
        ];
        const kw = 330;
        kp.forEach(([t, s], i) => {
          body += box(80 + i * (kw + 24), 560, kw, 180, {
            title: t,
            sub: s,
            titleSize: 22,
            subSize: 16,
            top: true,
            pad: 22,
          });
        });
        body += box(1142, 560, 378, 180, {
          kicker: "ADDED LAYER",
          title: "Independent transaction verification",
          sub: "High-value and cold-wallet transactions decoded and simulated outside the signing interface",
          titleSize: 19,
          subSize: 15,
          accent: true,
          top: true,
          pad: 20,
        });
        body += text(80, 790, "None of these makes an exchange secure on its own.", {
          size: 17,
          fill: C.muted,
        });
        return frame({
          kicker: K,
          title: "Hot, warm and cold wallet tiers",
          body,
        });
      },
    },
    // 7. WITHDRAWAL PIPELINE
    {
      file: "crypto-exchange-withdrawal-pipeline.webp",
      placement: 'H3 "The Withdrawal Pipeline"',
      alt: "Crypto exchange withdrawal pipeline from request and risk checks to approval, signing and settlement",
      svg: () => {
        const steps = [
          { title: "Request", sub: "Carries an idempotency key" },
          { title: "Ledger hold", sub: "Funds held so they can't be spent twice" },
          { title: "Risk scoring", sub: "New address, size, velocity, sanctions, analytics" },
          { title: "Approval tier", sub: "Automatic below a threshold, then human approvers", accent: true },
          { title: "Signing", sub: "From the appropriate wallet tier" },
          { title: "Broadcast", sub: "Signed transaction sent to the blockchain" },
          { title: "Confirmation tracking", sub: "Followed until the transfer is final" },
          { title: "Final ledger settlement", sub: "The hold is settled in the ledger" },
        ];
        let body = timeline(steps, { y: 405, alternate: true, top: true });
        body += sectionLabel(80, 668, "CONTROLS AROUND THE PIPELINE");
        const ctl = [
          ["Address allowlisting", "Cooling-off period for new addresses"],
          ["Withdrawal limits", "Per-user and platform-wide"],
          ["Separation of duties", "No single person can request, approve and sign"],
        ];
        const cw = (1440 - 2 * 24) / 3;
        ctl.forEach(([t, s], i) => {
          body += box(80 + i * (cw + 24), 688, cw, 100, {
            title: t,
            sub: s,
            titleSize: 20,
            subSize: 16,
            fill: C.card2,
          });
        });
        return frame({
          kicker: K,
          title: "The withdrawal pipeline, step by step",
          body,
        });
      },
    },
    // 8. COMPLIANCE SPLIT
    {
      file: "crypto-exchange-compliance-responsibilities.webp",
      placement: "H3 \"Software Supports Compliance. It Doesn't Replace It.\"",
      alt: "Table of crypto exchange compliance duties split between the software developer and the exchange operator",
      svg: () => {
        const rows = [
          ["Exchange software and infrastructure", "We build it", "You own and operate it", true, false],
          ["KYC, analytics, Travel Rule and reporting integrations", "We build and configure them to your specification", "You choose providers and set rules and thresholds", true, false],
          ["AML programme: policies, officer, training, review", "Supporting tooling", "Your responsibility", false, true],
          ["Suspicious-activity decisions and regulatory filings", "—", "Your responsibility", false, true],
          ["Registrations and licences", "—", "Your responsibility", false, true],
          ["Custody authorisation and banking relationships", "We integrate custody and payment providers", "Your responsibility", false, true],
          ["Liquidity agreements and capital", "We build connectivity", "Your responsibility", false, true],
        ];
        const x0 = 80,
          c1 = 520,
          c2 = 460;
        const xA = x0 + c1 + 10,
          xB = xA + c2 + 10,
          wB = 1520 - xB;
        let body = "";
        body += box(xA, 180, c2, 62, { title: "ClickMasters (software developer)", titleSize: 19 });
        body += box(xB, 180, wB, 62, {
          title: "You, the exchange operator, with counsel",
          titleSize: 19,
          accent: true,
        });
        rows.forEach(([lbl, a, b, ca, cb], r) => {
          const y = 252 + r * 76;
          body += rect(x0, y, 1440, 70, {
            fill: r % 2 ? "rgba(21,31,54,0.35)" : "rgba(21,31,54,0.75)",
            r: 12,
            stroke: "transparent",
          });
          body += text(x0 + 22, y + 35, lbl, {
            size: 17.5,
            weight: 600,
            vcenter: true,
            maxWidth: c1 - 40,
            lh: 22,
          });
          const cell = (x, w, v, ok) => {
            let s = "";
            const tx = ok ? x + 52 : x + 22;
            if (ok) s += check(x + 28, y + 35);
            s += text(tx, y + 35, v, {
              size: 16.5,
              vcenter: true,
              maxWidth: w - (tx - x) - 18,
              lh: 21,
              fill: v === "—" ? C.dim : ok ? C.text : C.muted,
            });
            return s;
          };
          body += cell(xA, c2, a, ca);
          body += cell(xB, wB, b, cb);
        });
        body += text(80, 808, "Not legal advice. Licensing depends on your model, assets, custody, products and customer locations.", {
          size: 16,
          fill: C.muted,
        });
        return frame({
          kicker: K,
          title: "Software supports compliance. It doesn't replace it.",
          body,
        });
      },
    },
    // 9. PROCESS
    {
      file: "crypto-exchange-development-process.webp",
      placement: 'H2 "Our Crypto Exchange Development Process"',
      alt: "Eight-stage crypto exchange development process from discovery to handover",
      w: 1600,
      h: 800,
      svg: () => {
        const steps = [
          { title: "Discovery & requirements", sub: "Business model, markets, assets, custody and operating model" },
          { title: "Exchange architecture", sub: "Model, components, custody, ledger, targets and threats" },
          { title: "UX & product design", sub: "Trading, onboarding, deposit, withdrawal and admin journeys" },
          { title: "Core development", sub: "Engine, ledger, wallets, APIs and apps, built in iterations" },
          { title: "Integrations", sub: "Identity, analytics, custody, liquidity and payments" },
          { title: "Testing & security review", sub: "Ledger-invariant, load and failure tests, pen tests, audits" },
          { title: "Deployment preparation", sub: "Monitoring, runbooks, key ceremonies, staged go-live" },
          { title: "Handover & support", sub: "Documentation, knowledge transfer, post-launch support" },
        ];
        let body = timeline(steps, { y: 440, alternate: true, top: true });
        body += text(
          800,
          738,
          "Timeline depends on scope. You receive a phased plan after discovery.",
          { size: 18, fill: C.muted, anchor: "middle" },
        );
        return frame({
          h: 800,
          kicker: K,
          title: "Our eight-stage exchange development process",
          body,
        });
      },
    },
    // 10. OG
    {
      file: "crypto-exchange-development-og.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Crypto exchange development by ClickMasters: order book, matching engine, ledger and wallet tiers",
      svg: () => {
        let body = "";
        body += text(80, 236, "Crypto Exchange", { size: 58, weight: 700 });
        body += text(80, 306, "Development", { size: 58, weight: 700, fill: C.amber });
        body += text(80, 362, "CEX · DEX · Hybrid · P2P", { size: 24, fill: C.muted });
        body += text(80, 398, "Matching engines, ledgers, wallet custody, APIs", {
          size: 20,
          fill: C.muted,
        });
        // right column
        const x = 760,
          w = 360;
        body += rect(x, 96, w, 150, { fill: "#0d1426", r: 14 });
        body += text(x + 18, 124, "ORDER BOOK", { size: 12, weight: 700, fill: C.muted, ls: 2 });
        body += orderBook(x + 18, 136, w - 36, 100, { rows: 3, small: true, spreadLabel: false });
        body += arrow(x + w / 2, 250, x + w / 2, 272, { sw: 2 });
        body += box(x, 276, w, 62, { title: "Matching engine", titleSize: 20, accent: true });
        body += arrow(x + w / 2, 342, x + w / 2, 364, { sw: 2 });
        body += box(x, 368, w, 62, { title: "Ledger", titleSize: 20, accent: true });
        body += arrow(x + w / 2, 434, x + w / 2, 456, { sw: 2 });
        const tw = (w - 20) / 3;
        [
          ["Hot", C.red],
          ["Warm", C.amber],
          ["Cold", C.blue],
        ].forEach(([t, col], i) => {
          body += box(x + i * (tw + 10), 460, tw, 58, {
            title: t,
            titleSize: 18,
            stroke: col,
          });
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
