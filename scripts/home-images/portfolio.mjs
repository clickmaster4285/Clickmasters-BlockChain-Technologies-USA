// Generates the homepage "Selected work" concept mockups (illustrative UI screens).
// Usage: node scripts/home-images/portfolio.mjs
// Output: public/media/portfolio/<name>.webp (2400x1500, rendered from vector)
//
// These are ILLUSTRATIVE concept screens, not screenshots of client products.
// They show realistic SAMPLE data so the product reads as working software,
// but every product, collection, token and figure is fictional, numbers are
// internally consistent, and each screen carries a "Sample data" tag. The
// homepage also labels the cards "Illustrative concept". Never put real client
// names or real results here.
import sharp from "sharp";
import { writeAvifVariants } from "../content-images/avif.mjs";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const outDir = path.join(root, "public", "media", "portfolio");
const W = 1200, H = 750, SCALE = 2;
const FONT = `font-family="Segoe UI, Inter, Arial, sans-serif"`;
const MONO = `font-family="Cascadia Code, Consolas, Menlo, monospace"`;

const C = {
  bg: "#070b16", panel: "#0d1424", panel2: "#111a2e", line: "#1e2a44",
  text: "#e2e8f0", sub: "#94a3b8", muted: "#64748b", dim: "#334155",
  amber: "#fbbf24", amber2: "#f59e0b", green: "#34d399", red: "#fb7185",
  blue: "#60a5fa", violet: "#a78bfa",
};

const rect = (x, y, w, h, r, fill, extra = "") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
const text = (x, y, s, size, fill, weight = 600, extra = "") =>
  `<text x="${x}" y="${y}" ${FONT} font-size="${size}" font-weight="${weight}" fill="${fill}" ${extra}>${s}</text>`;
const mono = (x, y, s, size, fill, extra = "") =>
  `<text x="${x}" y="${y}" ${MONO} font-size="${size}" fill="${fill}" ${extra}>${s}</text>`;
const right = `text-anchor="end"`;
const center = `text-anchor="middle"`;
const circle = (cx, cy, r, fill, extra = "") => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" ${extra}/>`;
/** Token badge: coloured circle with a short ticker initial. */
const token = (cx, cy, r, fill, label) =>
  circle(cx, cy, r, fill) + text(cx, cy + r * 0.36, label, r * 0.95, "#0b1020", 800, center);

/** Background with soft glows, a framed app window and a "Sample data" tag. */
function frame(inner, { glow = C.amber2, url = "", x = 70, y = 60, w = 1060, h = 630, chrome = true } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <radialGradient id="g1" cx="85%" cy="0%" r="70%"><stop offset="0" stop-color="${glow}" stop-opacity=".35"/><stop offset="1" stop-color="${glow}" stop-opacity="0"/></radialGradient>
    <radialGradient id="g2" cx="0%" cy="100%" r="60%"><stop offset="0" stop-color="#6366f1" stop-opacity=".22"/><stop offset="1" stop-color="#6366f1" stop-opacity="0"/></radialGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#ffffff" stroke-opacity=".035"/></pattern>
    <filter id="sh" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="24" stdDeviation="28" flood-color="#000" flood-opacity=".55"/></filter>
  </defs>
  <rect width="${W}" height="${H}" fill="${C.bg}"/>
  <rect width="${W}" height="${H}" fill="url(#grid)"/>
  <rect width="${W}" height="${H}" fill="url(#g1)"/>
  <rect width="${W}" height="${H}" fill="url(#g2)"/>
  ${chrome ? `<g filter="url(#sh)">${rect(x, y, w, h, 18, C.panel, `stroke="${C.line}" stroke-width="1.5"`)}</g>
  ${rect(x, y, w, 44, 18, C.panel2)}${rect(x, y + 26, w, 18, 0, C.panel2)}
  ${circle(x + 24, y + 22, 6, "#f87171")}${circle(x + 44, y + 22, 6, C.amber)}${circle(x + 64, y + 22, 6, C.green)}
  ${rect(x + 300, y + 11, w - 600, 22, 11, C.bg, `stroke="${C.line}"`)}
  ${text(x + 320, y + 27, url, 12, C.muted, 500)}` : ""}
  ${inner}
  ${rect(W - 132, H - 36, 112, 24, 12, "#0b1222", `stroke="${C.line}"`)}${text(W - 76, H - 19, "SAMPLE DATA", 10, C.muted, 700, `${center} letter-spacing="1.5"`)}
</svg>`;
}

/* ── 1. Lending dashboard ─────────────────────────────────────────────── */
function lending() {
  const x0 = 70, y0 = 104;
  let s = "";
  // sidebar
  s += rect(x0, y0, 200, 586, 0, "#0a1120");
  s += circle(x0 + 34, y0 + 36, 14, C.amber) + text(x0 + 58, y0 + 42, "Aurora", 17, C.text, 700);
  ["Dashboard", "Markets", "Supply", "Borrow", "Governance"].forEach((n, i) => {
    const y = y0 + 90 + i * 46;
    if (i === 0) s += rect(x0 + 14, y - 22, 172, 36, 10, "#1a2236");
    s += rect(x0 + 28, y - 11, 14, 14, 4, i === 0 ? C.amber : C.dim) + text(x0 + 54, y, n, 14, i === 0 ? C.text : C.muted, 600);
  });
  // connected wallet at the bottom of the sidebar
  s += rect(x0 + 14, y0 + 520, 172, 46, 12, "#121b30", `stroke="${C.line}"`);
  s += circle(x0 + 36, y0 + 543, 9, C.green) + mono(x0 + 54, y0 + 548, "0x7a3f…c21e", 12, C.sub);

  // stat cards
  const cx = x0 + 230;
  [
    ["Total supplied", "$4.82M", "+3.2% this week", C.green],
    ["Total borrowed", "$2.16M", "45% utilization", C.blue],
    ["Health factor", "1.84", "Safe · liquidation at 1.00", C.amber],
  ].forEach(([l, v, sub, c], i) => {
    const x = cx + i * 272;
    s += rect(x, y0 + 26, 252, 104, 14, C.panel2, `stroke="${C.line}"`);
    s += text(x + 22, y0 + 56, l, 13, C.muted, 600);
    s += text(x + 22, y0 + 92, v, 28, C.text, 700);
    s += text(x + 22, y0 + 116, sub, 12, c, 600);
  });

  // chart card
  s += rect(cx, y0 + 152, 796, 250, 14, C.panel2, `stroke="${C.line}"`);
  s += text(cx + 24, y0 + 184, "Supply vs. borrow", 15, C.text, 700);
  s += text(cx + 24, y0 + 204, "Last 7 days · USD", 12, C.muted, 500);
  s += rect(cx + 640, y0 + 168, 64, 26, 13, "#2a2412") + text(cx + 672, y0 + 186, "Supply", 12, C.amber, 700, center);
  s += rect(cx + 712, y0 + 168, 64, 26, 13, "#16203a") + text(cx + 744, y0 + 186, "Borrow", 12, C.blue, 700, center);
  const gx = cx + 64, gy = y0 + 220, gw = 708, gh = 140;
  ["$5M", "$4M", "$3M", "$2M"].forEach((l, i) => {
    const y = gy + i * 42;
    s += `<line x1="${gx}" x2="${gx + gw}" y1="${y}" y2="${y}" stroke="${C.line}" stroke-dasharray="4 6"/>`;
    s += text(gx - 12, y + 4, l, 11, C.muted, 500, right);
  });
  ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].forEach((d, i) =>
    (s += text(gx + (i * gw) / 6, gy + gh + 22, d, 11, C.muted, 500, center)));
  const sup = `M${gx} ${gy + 70} C ${gx + 90} ${gy + 62}, ${gx + 150} ${gy + 40}, ${gx + 236} ${gy + 44} S ${gx + 400} ${gy + 22}, ${gx + 472} ${gy + 26} S ${gx + 620} ${gy + 6}, ${gx + gw} ${gy + 8}`;
  const bor = `M${gx} ${gy + 124} C ${gx + 120} ${gy + 120}, ${gx + 190} ${gy + 104}, ${gx + 300} ${gy + 108} S ${gx + 460} ${gy + 92}, ${gx + 560} ${gy + 96} S ${gx + 650} ${gy + 84}, ${gx + gw} ${gy + 86}`;
  s += `<defs><linearGradient id="af" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.amber2}" stop-opacity=".38"/><stop offset="1" stop-color="${C.amber2}" stop-opacity="0"/></linearGradient></defs>`;
  s += `<path d="${sup} L${gx + gw} ${gy + gh} L${gx} ${gy + gh} Z" fill="url(#af)"/>`;
  s += `<path d="${sup}" fill="none" stroke="${C.amber}" stroke-width="3"/><path d="${bor}" fill="none" stroke="${C.blue}" stroke-width="2.5"/>`;
  s += circle(gx + gw, gy + 8, 5, C.amber) + rect(gx + gw - 92, gy - 26, 84, 22, 6, "#2a2412") + text(gx + gw - 50, gy - 11, "$4.82M", 11, C.amber, 700, center);

  // markets table
  const ty = y0 + 424;
  s += rect(cx, ty, 796, 146, 14, C.panel2, `stroke="${C.line}"`);
  [["Asset", 24], ["Supply APY", 260], ["Borrow APY", 400], ["Liquidity", 540]].forEach(([h, dx]) =>
    (s += text(cx + dx, ty + 26, h, 11, C.muted, 700, `letter-spacing="0.5"`)));
  [
    ["ETH", "#8b9cf7", "2.14%", "3.05%", "$1.21M"],
    ["USDC", "#3b82f6", "4.61%", "5.87%", "$2.40M"],
    ["WBTC", "#f7931a", "0.82%", "1.94%", "$640K"],
  ].forEach(([t, c, sa, ba, liq], i) => {
    const y = ty + 58 + i * 32;
    s += token(cx + 34, y - 5, 11, c, t[0]) + text(cx + 54, y, t, 14, C.text, 700);
    s += text(cx + 260, y, sa, 14, C.green, 700) + text(cx + 400, y, ba, 14, C.text, 600) + text(cx + 540, y, liq, 14, C.sub, 600);
    s += rect(cx + 700, y - 17, 70, 24, 12, "#2a2412") + text(cx + 735, y, "Supply", 11, C.amber, 700, center);
  });
  return frame(s, { url: "aurora.example/dashboard" });
}

/* ── 2. NFT marketplace ───────────────────────────────────────────────── */
function nft() {
  const x0 = 70, y0 = 104;
  let s = "";
  s += circle(x0 + 34, y0 + 32, 13, C.violet) + text(x0 + 56, y0 + 38, "Stratos", 17, C.text, 700);
  s += rect(x0 + 200, y0 + 14, 420, 38, 19, C.panel2, `stroke="${C.line}"`) + text(x0 + 226, y0 + 38, "Search collections and creators", 13, C.muted, 500);
  ["Explore", "Collections", "Create"].forEach((n, i) => (s += text(x0 + 660 + i * 100, y0 + 38, n, 14, i === 0 ? C.text : C.muted, 600)));
  s += rect(x0 + 930, y0 + 16, 110, 34, 17, C.amber) + text(x0 + 985, y0 + 38, "Connect", 14, "#111", 700, center);
  s += text(x0 + 30, y0 + 100, "Trending collections", 22, C.text, 700);
  s += text(x0 + 1030, y0 + 100, "24h volume · 1,284 ETH", 13, C.muted, 600, right);
  const items = [
    ["Neon Drift", "@driftlabs", "0.42", "1,024", "5%", ["#7c3aed", "#ec4899"]],
    ["Ember Keys", "@emberworks", "0.18", "3,333", "7.5%", ["#f59e0b", "#ef4444"]],
    ["Tidal Forms", "@tidalstudio", "1.05", "512", "5%", ["#06b6d4", "#2563eb"]],
    ["Verdant Club", "@verdant", "0.26", "2,000", "6%", ["#10b981", "#0f766e"]],
    ["Prism Pass", "@prismhq", "0.75", "777", "5%", ["#8b5cf6", "#3b82f6"]],
    ["Solar Bloom", "@solarbloom", "0.09", "5,000", "4%", ["#f97316", "#facc15"]],
  ];
  let defs = "<defs>";
  items.forEach(([, , , , , [a, b]], i) => (defs += `<linearGradient id="n${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`));
  s += defs + "</defs>";
  items.forEach(([name, by, floor, count, royalty], i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = x0 + 30 + col * 336, y = y0 + 124 + row * 232;
    s += rect(x, y, 316, 216, 16, C.panel2, `stroke="${C.line}"`);
    s += `<clipPath id="c${i}"><rect x="${x + 10}" y="${y + 10}" width="140" height="196" rx="12"/></clipPath>`;
    s += `<g clip-path="url(#c${i})">${rect(x + 10, y + 10, 140, 196, 12, `url(#n${i})`)}`;
    for (let k = 0; k < 4; k++) s += circle(x + 80 + ((i * 17 + k * 23) % 50) - 25, y + 108 + ((i * 31 + k * 19) % 80) - 40, 46 - k * 10, "#fff", `opacity="${0.12 + k * 0.06}"`);
    s += `</g>`;
    s += text(x + 166, y + 38, name, 16, C.text, 700) + text(x + 166, y + 58, by, 12, C.muted, 500);
    s += text(x + 166, y + 92, "Floor", 11, C.muted, 600) + text(x + 300, y + 92, `${floor} ETH`, 13, C.amber, 700, right);
    s += text(x + 166, y + 116, "Items", 11, C.muted, 600) + text(x + 300, y + 116, count, 13, C.text, 600, right);
    s += text(x + 166, y + 140, "Royalty", 11, C.muted, 600) + text(x + 300, y + 140, `${royalty} · ERC-2981`, 11, C.violet, 700, right);
    s += rect(x + 166, y + 164, 134, 32, 16, "#1f2740") + text(x + 233, y + 185, "Mint", 13, C.text, 700, center);
  });
  return frame(s, { glow: "#a855f7", url: "stratos.example/explore" });
}

/* ── 3. Mobile wallet ─────────────────────────────────────────────────── */
function wallet() {
  let s = "";
  const px = 380, py = 40, pw = 300, ph = 640;
  s += `<g filter="url(#sh)">${rect(px, py, pw, ph, 44, "#0b0f1a", `stroke="#2b3550" stroke-width="3"`)}</g>`;
  s += rect(px + 110, py + 14, 80, 20, 10, "#000");
  const ix = px + 22;
  s += text(ix, py + 76, "Nexus", 16, C.text, 700) + rect(px + pw - 118, py + 58, 96, 24, 12, "#121b30") + mono(px + pw - 70, py + 75, "0x4f3a…9c21", 10, C.sub, center);
  // balance card
  s += `<defs><linearGradient id="bal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f59e0b"/><stop offset="1" stop-color="#b45309"/></linearGradient></defs>`;
  s += rect(ix, py + 96, pw - 44, 130, 22, "url(#bal)");
  s += text(ix + 20, py + 128, "Total balance", 13, "#fff7ed", 600);
  s += text(ix + 20, py + 168, "$12,480.36", 30, "#fff", 800);
  s += text(ix + 20, py + 200, "▲ $292.18 (2.4%) today", 12, "#fef3c7", 700);
  [["Send", "↑"], ["Receive", "↓"], ["Swap", "⇄"]].forEach(([n, g], i) => {
    const x = ix + 8 + i * 84;
    s += circle(x + 30, py + 262, 22, "#1a2236") + text(x + 30, py + 269, g, 18, C.amber, 700, center);
    s += text(x + 30, py + 302, n, 12, C.muted, 600, center);
  });
  s += text(ix, py + 344, "Assets", 15, C.text, 700) + text(px + pw - 22, py + 344, "4 networks", 11, C.muted, 600, right);
  // values add up to the total balance: 8,104.27 + 1,812.50 + 2,049.85 + 513.74 = 12,480.36
  [
    ["ETH", "#8b9cf7", "Ethereum", "3.2100 ETH", "$8,104.27"],
    ["SOL", "#a78bfa", "Solana", "12.50 SOL", "$1,812.50"],
    ["USDC", "#3b82f6", "Base", "2,050.00 USDC", "$2,049.85"],
    ["POL", "#8247e5", "Polygon", "900.00 POL", "$513.74"],
  ].forEach(([t, c, chain, amt, usd], i) => {
    const y = py + 380 + i * 58;
    s += rect(ix, y - 24, pw - 44, 50, 14, C.panel2);
    s += token(ix + 26, y + 1, 15, c, t[0]) + text(ix + 50, y - 2, t, 14, C.text, 700) + text(ix + 50, y + 15, chain, 11, C.muted, 600);
    s += text(px + pw - 36, y - 2, usd, 13, C.text, 700, right) + text(px + pw - 36, y + 15, amt, 10, C.muted, 600, right);
  });
  // floating transaction sheet
  const tx = 720, ty = 190;
  s += `<g filter="url(#sh)">${rect(tx, ty, 330, 300, 22, C.panel, `stroke="${C.line}" stroke-width="1.5"`)}</g>`;
  s += text(tx + 24, ty + 40, "Confirm transaction", 17, C.text, 700);
  s += text(tx + 24, ty + 64, "Send 250 USDC", 13, C.amber, 700);
  [["To", "0x9b1e…44d0", true], ["Network", "Base", false], ["Network fee", "$0.03", false], ["Total", "$250.03", false]].forEach(([l, v, isMono], i) => {
    const y = ty + 104 + i * 34;
    s += text(tx + 24, y, l, 13, C.muted, 600);
    s += isMono ? mono(tx + 306, y, v, 13, C.text, right) : text(tx + 306, y, v, 13, i === 3 ? C.text : C.sub, i === 3 ? 700 : 600, right);
    if (i === 2) s += `<line x1="${tx + 24}" x2="${tx + 306}" y1="${y + 14}" y2="${y + 14}" stroke="${C.line}"/>`;
  });
  s += rect(tx + 24, ty + 232, 136, 46, 23, "#1a2236") + text(tx + 92, ty + 261, "Reject", 14, C.text, 700, center);
  s += rect(tx + 170, ty + 232, 136, 46, 23, C.amber) + text(tx + 238, ty + 261, "Approve", 14, "#111", 700, center);
  // hardware key chip
  s += `<g filter="url(#sh)">${rect(150, 470, 190, 76, 18, C.panel, `stroke="${C.line}"`)}</g>`;
  s += rect(170, 490, 36, 36, 9, "#1a2236") + rect(180, 500, 16, 16, 3, C.green);
  s += text(218, 506, "Hardware key", 13, C.text, 700) + text(218, 526, "Connected · USB", 12, C.green, 600);
  return frame(s, { glow: C.amber2, chrome: false });
}

/* ── 4. DAO governance ────────────────────────────────────────────────── */
function dao() {
  const x0 = 70, y0 = 104;
  let s = "";
  s += circle(x0 + 34, y0 + 32, 13, C.green) + text(x0 + 56, y0 + 38, "Quorum", 17, C.text, 700);
  ["Proposals", "Treasury", "Delegates"].forEach((n, i) => (s += text(x0 + 220 + i * 110, y0 + 38, n, 14, i === 0 ? C.text : C.muted, 600)));
  s += text(x0 + 1030, y0 + 38, "Your voting power · 12,400 QRM", 13, C.sub, 600, right);
  // proposal card
  const px = x0 + 30, py = y0 + 76;
  s += rect(px, py, 620, 480, 16, C.panel2, `stroke="${C.line}"`);
  s += rect(px + 24, py + 24, 74, 26, 13, "#0f2e25") + text(px + 61, py + 42, "Active", 12, C.green, 700, center);
  s += text(px + 112, py + 42, "QIP-14 · Ends in 2d 14h", 12, C.muted, 600);
  s += text(px + 24, py + 88, "Fund a six-month developer grants round", 22, C.text, 700);
  s += text(px + 24, py + 124, "Allocate 250,000 QRM from the treasury to a grants", 14, C.sub, 500);
  s += text(px + 24, py + 146, "program for tooling, audits and ecosystem integrations.", 14, C.sub, 500);
  s += text(px + 24, py + 178, "Proposed by", 12, C.muted, 600) + mono(px + 110, py + 178, "0x2c8d…7e19", 12, C.sub);
  s += text(px + 24, py + 238, "Current results", 15, C.text, 700) + text(px + 596, py + 238, "Quorum reached · 2.56M / 2.00M QRM", 12, C.green, 600, right);
  [
    ["For", C.green, 0.72, "72%", "1.84M"],
    ["Against", C.red, 0.2, "20%", "512K"],
    ["Abstain", C.muted, 0.08, "8%", "205K"],
  ].forEach(([l, c, f, pct, amt], i) => {
    const y = py + 280 + i * 46;
    s += text(px + 24, y, l, 13, C.sub, 600);
    s += rect(px + 110, y - 11, 360, 12, 6, "#1a2236") + rect(px + 110, y - 11, Math.round(360 * f), 12, 6, c);
    s += text(px + 500, y, pct, 13, C.text, 700) + text(px + 596, y, amt, 12, C.muted, 600, right);
  });
  s += rect(px + 24, py + 420, 180, 40, 20, C.amber) + text(px + 114, py + 446, "Cast vote", 14, "#111", 700, center);
  s += text(px + 220, py + 446, "Votes are weighted by delegated QRM", 12, C.muted, 500);
  // lifecycle + treasury
  const sx = x0 + 680, sy = y0 + 76;
  s += rect(sx, sy, 350, 250, 16, C.panel2, `stroke="${C.line}"`);
  s += text(sx + 24, sy + 40, "Proposal lifecycle", 15, C.text, 700);
  [["Created", "Mar 3"], ["Voting", "Mar 4–10"], ["Timelock", "48 hours"], ["Executed", "Pending"]].forEach(([n, when], i) => {
    const y = sy + 82 + i * 44, done = i < 2;
    s += circle(sx + 34, y - 5, 9, done ? C.green : "none", `stroke="${done ? C.green : C.dim}" stroke-width="2"`);
    if (i < 3) s += `<line x1="${sx + 34}" x2="${sx + 34}" y1="${y + 6}" y2="${y + 30}" stroke="${C.dim}" stroke-width="2"/>`;
    s += text(sx + 58, y, n, 14, done ? C.text : C.muted, 600) + text(sx + 326, y, when, 12, C.muted, 600, right);
  });
  s += rect(sx, sy + 270, 350, 210, 16, C.panel2, `stroke="${C.line}"`);
  s += text(sx + 24, sy + 308, "Treasury", 15, C.text, 700) + rect(sx + 236, sy + 290, 90, 24, 12, "#16203a") + text(sx + 281, sy + 307, "4-of-7 multisig", 10, C.blue, 700, center);
  s += text(sx + 24, sy + 352, "$3.60M", 30, C.text, 800);
  // 1.90 + 1.10 + 0.60 = 3.60
  [["USDC", C.blue, "$1.90M", "53%"], ["ETH", C.violet, "$1.10M", "31%"], ["QRM", C.amber, "$0.60M", "16%"]].forEach(([t, c, v, pct], i) => {
    const y = sy + 392 + i * 28;
    s += circle(sx + 32, y - 4, 7, c) + text(sx + 48, y, t, 13, C.sub, 600) + text(sx + 250, y, pct, 12, C.muted, 600, right) + text(sx + 326, y, v, 13, C.text, 700, right);
  });
  return frame(s, { glow: "#10b981", url: "quorum.example/proposals/14" });
}

await fs.mkdir(outDir, { recursive: true });
for (const [name, svg] of Object.entries({
  "lending-dashboard": lending(),
  "nft-marketplace": nft(),
  "mobile-wallet": wallet(),
  "dao-governance": dao(),
})) {
  const out = path.join(outDir, `${name}.webp`);
  // Lossless: these are UI screens with small text (see content-images/generate.mjs).
  await sharp(Buffer.from(svg), { density: 72 * SCALE })
    .resize(W * SCALE, H * SCALE)
    .webp({ lossless: true, effort: 6 })
    .toFile(out);
  console.log(`${name}.webp ${((await fs.stat(out)).size / 1024).toFixed(0)} KB`);
  // AVIF 4:4:4 copies for the homepage cards (components/landing/Portfolio.tsx).
  await writeAvifVariants(out, { force: true, widths: [800, 1200] });
}
