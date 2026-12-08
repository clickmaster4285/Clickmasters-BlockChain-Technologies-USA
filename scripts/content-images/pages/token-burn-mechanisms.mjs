import { C, frame, box, text, pill, rect } from "../lib.mjs";

const K = "Token Burn Mechanisms";

// ETH supply (millions), first reading of each month since the Merge, from the
// ultrasound.money API (/api/v2/fees/supply-over-time, read 8 December 2026).
const ETH = [
  ["2022-09-15", 120.521], ["2022-10-01", 120.5299], ["2022-11-01", 120.5234], ["2022-12-01", 120.5211],
  ["2023-01-01", 120.5259], ["2023-02-01", 120.515], ["2023-03-01", 120.48], ["2023-04-01", 120.4467],
  ["2023-05-01", 120.3903], ["2023-06-01", 120.2467], ["2023-07-01", 120.2383], ["2023-08-01", 120.2187],
  ["2023-09-01", 120.214], ["2023-10-01", 120.2366], ["2023-11-01", 120.2674], ["2023-12-01", 120.2352],
  ["2024-01-01", 120.182], ["2024-02-01", 120.1785], ["2024-03-01", 120.1376], ["2024-04-01", 120.0666],
  ["2024-04-14", 120.0634], ["2024-05-01", 120.0865], ["2024-06-01", 120.1378], ["2024-07-01", 120.1872],
  ["2024-08-01", 120.2495], ["2024-09-01", 120.3151], ["2024-10-01", 120.367], ["2024-11-01", 120.4073],
  ["2024-12-01", 120.4378], ["2025-01-01", 120.4709], ["2025-02-01", 120.5172], ["2025-03-01", 120.5786],
  ["2025-04-01", 120.6556], ["2025-05-01", 120.7265], ["2025-06-01", 120.7992], ["2025-07-01", 120.8689],
  ["2025-08-01", 120.9454], ["2025-09-01", 121.0243], ["2025-10-01", 121.0994], ["2025-11-01", 121.1778],
  ["2025-12-01", 121.2552], ["2026-01-01", 121.3363], ["2026-02-01", 121.4204], ["2026-03-01", 121.4926],
  ["2026-04-01", 121.577], ["2026-05-01", 121.6575], ["2026-06-01", 121.7422], ["2026-07-01", 121.8252],
  ["2026-08-01", 121.9131], ["2026-09-01", 122.0028], ["2026-10-01", 122.0888], ["2026-11-01", 122.1785],
  ["2026-12-01", 122.2671], ["2026-12-08", 122.2837],
];

export default {
  slug: "token-burn-mechanisms",
  contentDir: "token-burn-mechanisms-seo",
  images: [
    // 1 ─ Hero
    {
      file: "token-burn-mechanisms-hub.webp",
      placement: "Hero",
      alt: "Token burn mechanisms we design and build: fee burns, buyback-and-burn with on-chain limits, redemption burns for stablecoins and wrapped tokens, burn-and-mint models, ERC-20 and Solana burn contracts, and public supply reporting; a burn reduces supply but does not create demand or guarantee price",
      svg: () => {
        let body = "";
        body += text(80, 236, "Burn by rule.", { size: 48, weight: 700 });
        body += text(80, 296, "Report the real supply.", { size: 48, weight: 700, fill: C.amber });
        body += text(80, 352, "Fee burns, buybacks, redemption burns\nand burn contracts, with limits the\ncontract enforces and audited code.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "You own code + keys"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 280 });
        });
        const b = [
          ["Fee burns", "Share of each fee destroyed"],
          ["Buyback-and-burn", "Size, cooldown, min output"],
          ["Redemption burns", "Stablecoins · wrapped tokens"],
          ["Burn-and-mint", "Usage burns, rewards mint"],
          ["Burn contracts", "ERC20Burnable · SPL Burn"],
          ["Supply reporting", "totalSupply that tells the truth"],
        ];
        b.forEach(([t, s], i) => {
          const x = 680 + (i % 2) * 430;
          const y = 170 + Math.floor(i / 2) * 165;
          body += box(x, y, 400, 140, { title: t, sub: s, titleSize: 24, subSize: 17, accent: i === 1 });
        });
        body += text(680, 690, "A burn lowers supply. It does not create demand\nor guarantee price. No price views, no market making.", { size: 16, fill: C.dim, lh: 24 });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ What counts as a burn
    {
      file: "token-burn-methods-total-supply.webp",
      heading: "What a Token Burn Is, and What Only Looks Like One",
      placement: 'H2 "What a Token Burn Is, and What Only Looks Like One"',
      alt: "Four ways tokens are called burned and whether each lowers the total supply a token contract reports: a contract burn such as ERC20Burnable or Solana's Burn instruction lowers totalSupply; a protocol-level burn such as Ethereum's EIP-1559 base fee means the native supply grows more slowly or shrinks; sending tokens to a dead address leaves totalSupply unchanged, as with Uniswap's 100 million UNI treasury burn; tokens treated as burned at an address with no key depend on how supply is reported, as with Hyperliquid's Assistance Fund",
      svg: () => {
        let body = "";
        const rows = [
          ["Contract burn", "_burn() / SPL Burn", "totalSupply() falls", C.green, "Yes", "OpenZeppelin ERC20Burnable"],
          ["Protocol-level burn", "Fees never credited", "Native supply grows slower or shrinks", C.green, "Yes", "Ethereum base fee (EIP-1559)"],
          ["Dead-address transfer", "Send to 0x…dEaD", "totalSupply() unchanged", C.red, "No", "Uniswap 100M UNI, Dec 2025"],
          ["\"Treated as burned\"", "No-key address + agreement", "Depends on supply reporting", C.amber, "Varies", "Hyperliquid Assistance Fund, Dec 2025"],
        ];
        const top = 205, rh = 128;
        body += text(110, top - 14, "METHOD", { size: 13, weight: 700, fill: C.dim, ls: 2 });
        body += text(560, top - 14, "SUPPLY THE CONTRACT REPORTS", { size: 13, weight: 700, fill: C.dim, ls: 2 });
        body += text(1080, top - 14, "EXAMPLE", { size: 13, weight: 700, fill: C.dim, ls: 2 });
        rows.forEach(([m, how, eff, col, tag, ex], i) => {
          const y = top + i * rh;
          body += rect(80, y, 1440, 112, { r: 14, stroke: i === 0 ? C.amber : C.stroke, fill: i === 0 ? "#1f2033" : C.card });
          body += text(110, y + 48, m, { size: 25, weight: 700 });
          body += text(110, y + 82, how, { size: 17, fill: C.muted, mono: true });
          body += pill(560, y + 26, tag, { size: 15, w: 96, color: col, fill: "rgba(255,255,255,0.04)" });
          body += text(675, y + 50, eff, { size: 19, weight: 600, maxWidth: 380, lh: 25 });
          body += text(1080, y + 62, ex, { size: 18, fill: C.muted, maxWidth: 410, lh: 24 });
        });
        body += text(80, top + 4 * rh + 26, "A contract burn cannot be undone by the burn itself, but a remaining mint role or supply cap can replace burned tokens.", { size: 16, fill: C.dim });
        return frame({ kicker: K, title: "Not every \"burn\" lowers total supply", subtitle: "Sources: OpenZeppelin Contracts 5.x docs, EIP-1559, Uniswap vote 93, Hyperliquid docs", body });
      },
    },
    // 3 ─ ETH supply since the Merge
    {
      file: "token-burn-eth-supply-since-merge.webp",
      heading: "How the Largest Burns Work",
      placement: 'H2 "How the Largest Burns Work"',
      alt: "Line chart of ETH supply since the Merge, from ultrasound.money: 120.52 million ETH on 15 September 2022, falling to a low of 120.06 million on 14 April 2024 while mainnet fees were high, then rising after the Dencun upgrade of 13 March 2024 and the Pectra upgrade of 7 May 2025 to 122.28 million on 8 December 2026, despite about 4.65 million ETH burned since August 2021; supply rose 0.83 percent in the last 12 months",
      svg: () => {
        let body = "";
        const x0 = 170, x1 = 1180, y0 = 230, y1 = 700;
        const vMin = 119.9, vMax = 122.5;
        const t = (d) => Date.parse(d);
        const tMin = t(ETH[0][0]), tMax = t(ETH[ETH.length - 1][0]);
        const X = (d) => x0 + ((t(d) - tMin) / (tMax - tMin)) * (x1 - x0);
        const Y = (v) => y1 - ((v - vMin) / (vMax - vMin)) * (y1 - y0);
        // gridlines + y labels
        [120.0, 120.5, 121.0, 121.5, 122.0].forEach((v) => {
          body += `<line x1="${x0}" y1="${Y(v)}" x2="${x1}" y2="${Y(v)}" stroke="#ffffff" stroke-opacity="0.07" stroke-width="1"/>`;
          body += text(x0 - 16, Y(v) + 6, v.toFixed(1) + "M", { size: 15, fill: C.dim, anchor: "end" });
        });
        ["2023", "2024", "2025", "2026"].forEach((yr) => {
          const x = X(`${yr}-01-01`);
          body += `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y1 + 8}" stroke="${C.dim}" stroke-width="1.5"/>`;
          body += text(x, y1 + 32, yr, { size: 15, fill: C.dim, anchor: "middle" });
        });
        body += `<line x1="${x0}" y1="${y1}" x2="${x1}" y2="${y1}" stroke="${C.stroke}" stroke-width="1.5"/>`;
        // upgrade markers
        [["2024-03-13", "Dencun"], ["2025-05-07", "Pectra"], ["2025-12-03", "Fusaka"]].forEach(([d, l]) => {
          const x = X(d);
          body += `<line x1="${x}" y1="${y0 - 10}" x2="${x}" y2="${y1}" stroke="${C.muted}" stroke-opacity="0.55" stroke-width="1.5" stroke-dasharray="5 6"/>`;
          body += text(x, y0 - 18, l, { size: 15, weight: 600, fill: C.muted, anchor: "middle" });
        });
        // series
        const pts = ETH.map(([d, v]) => `${X(d).toFixed(1)},${Y(v).toFixed(1)}`).join(" ");
        body += `<polyline points="${pts}" fill="none" stroke="${C.amber}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>`;
        // direct labels on three points
        const mark = (d, v, label, dx, dy, anchor) => {
          const x = X(d), y = Y(v);
          let s = `<circle cx="${x}" cy="${y}" r="7" fill="${C.amber}" stroke="${C.bg1}" stroke-width="3"/>`;
          s += text(x + dx, y + dy, label, { size: 16, weight: 600, anchor, lh: 21 });
          return s;
        };
        body += mark("2022-09-15", 120.521, "Merge\n120.52M", 14, -34, "start");
        body += mark("2024-04-14", 120.0634, "Low, 14 Apr 2024\n120.06M", 0, 30, "middle");
        body += mark("2026-12-08", 122.2837, "8 Dec 2026\n122.28M", -18, -34, "end");
        // side boxes
        body += box(1240, 230, 290, 200, { kicker: "BURNED SINCE AUG 2021", title: "≈ 4.65M ETH", sub: "Base fees (EIP-1559)\nplus blob fees since\nMarch 2024", titleSize: 30, subSize: 16, accent: true });
        body += box(1240, 460, 290, 200, { kicker: "LAST 12 MONTHS", title: "+0.83%", sub: "Supply still grew: the\nburn did not outpace\nstaking issuance", titleSize: 30, subSize: 16 });
        return frame({ kicker: K, title: "ETH supply since the Merge, in millions", subtitle: "Source: ultrasound.money, read 8 December 2026. A burn shrinks supply only while it outpaces issuance.", body });
      },
    },
    // 4 ─ 2025–2026 changes
    {
      file: "token-burn-changes-2025-2026.webp",
      heading: "What Changed in 2025 and 2026",
      placement: 'H2 "What Changed in 2025 and 2026"',
      alt: "Token burn changes in 2025 and 2026: Ethereum's Pectra upgrade doubles the blob target on 7 May 2025; Fusaka adds a blob fee reserve price on 3 December 2025; Hyperliquid's Assistance Fund HYPE is treated as burned in December 2025; Uniswap executes UNIfication with a 100 million UNI burn on 29 December 2025; SOF and LAXO burn-from-pool exploits in February 2026; SEC Release 33-11412 withdraws the 2019 framework on 17 March 2026; BFB price-defense burn exploit on 8 July 2026; CLARITY Act cloture fails on 15 September 2026; SEC staff FAQ on buybacks on 25 and 28 September 2026; BNB's 37th quarterly burn on 19 October 2026",
      svg: () => {
        let body = "";
        const ev = [
          ["7 May 2025", "Pectra", "Blob target doubled; less ETH burned"],
          ["3 Dec 2025", "Fusaka", "Reserve price for blob fees"],
          ["Dec 2025", "Hyperliquid", "Assistance Fund HYPE treated as burned"],
          ["29 Dec 2025", "Uniswap UNIfication", "100M UNI burn; fees claimed in UNI"],
          ["Feb 2026", "SOF and LAXO", "Burns from the pool before pricing"],
          ["17 Mar 2026", "SEC Release 33-11412", "2019 framework withdrawn"],
          ["8 Jul 2026", "BFB exploit", "Price-defense burn run ~151 times"],
          ["15 Sep 2026", "CLARITY stalls", "Senate cloture vote fails"],
          ["25 + 28 Sep 2026", "SEC staff FAQ 2.5", "Buyback announcements"],
          ["19 Oct 2026", "BNB 37th burn", "1.65M BNB by published formula"],
        ];
        ev.forEach(([d, t, s], i) => {
          const col = i % 5;
          const row = Math.floor(i / 5);
          const x = 80 + col * 292;
          const y = 200 + row * 260;
          const hi = i === 3 || i === 8;
          body += rect(x, y, 272, 220, { r: 14, stroke: hi ? C.amber : C.stroke, fill: hi ? "#1f2033" : C.card });
          body += text(x + 22, y + 44, d, { size: 17, weight: 700, fill: C.amber, ls: 1 });
          body += text(x + 22, y + 92, t, { size: 21, weight: 700, maxWidth: 232, lh: 27 });
          body += text(x + 22, y + 160, s, { size: 16, fill: C.muted, maxWidth: 232, lh: 22 });
        });
        return frame({ kicker: K, title: "What changed in 2025 and 2026", subtitle: "Sources: Ethereum Foundation, Uniswap, Hyperliquid, SEC, CertiK, Verichains, BNB Chain, CNBC", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-token-burn-mechanisms.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Token burn mechanisms: fee burns, buyback-and-burn, redemption burns and audited burn contracts",
      svg: () => {
        let body = text(80, 220, "Token Burn", { size: 54, weight: 700 });
        body += text(80, 286, "Mechanisms", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Fee burns, buybacks and audited burn contracts", { size: 22, fill: C.muted });
        ["Fee burns", "Buyback-and-burn", "Redemption burns", "ERC-20 + Solana", "Audited"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
