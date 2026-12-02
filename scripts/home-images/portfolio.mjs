// Generates the homepage "Selected work" concept mockups (illustrative UI screens).
// Usage: node scripts/home-images/portfolio.mjs
// Output: public/media/portfolio/<name>.webp (2400x1500, rendered from vector)
//
// These are ILLUSTRATIVE concept screens, not screenshots of client products.
// Values are placeholder bars, not figures, so nothing reads as a real result.
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const outDir = path.join(root, "public", "media", "portfolio");
const W = 1200, H = 750, SCALE = 2;
const FONT = `font-family="Segoe UI, Inter, Arial, sans-serif"`;

const C = {
  bg: "#070b16", panel: "#0d1424", panel2: "#111a2e", line: "#1e2a44",
  text: "#e2e8f0", muted: "#64748b", dim: "#334155",
  amber: "#fbbf24", amber2: "#f59e0b", green: "#34d399", red: "#fb7185",
  blue: "#60a5fa", violet: "#a78bfa",
};

const rect = (x, y, w, h, r, fill, extra = "") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
const text = (x, y, s, size, fill, weight = 600, extra = "") =>
  `<text x="${x}" y="${y}" ${FONT} font-size="${size}" font-weight="${weight}" fill="${fill}" ${extra}>${s}</text>`;
/** Placeholder value bar (stands in for a number). */
const bar = (x, y, w, h = 10, fill = C.dim) => rect(x, y, w, h, h / 2, fill);
const circle = (cx, cy, r, fill, extra = "") => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" ${extra}/>`;

/** Background with soft glows + a framed app window. */
function frame(inner, { glow = C.amber2, x = 70, y = 60, w = 1060, h = 630, chrome = true } = {}) {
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
  ${rect(x + 300, y + 11, w - 600, 22, 11, C.bg, `stroke="${C.line}"`)}` : ""}
  ${inner}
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
  // stat cards
  const cx = x0 + 230;
  [["Total supplied", C.green], ["Total borrowed", C.blue], ["Health factor", C.amber]].forEach(([l, c], i) => {
    const x = cx + i * 272;
    s += rect(x, y0 + 26, 252, 104, 14, C.panel2, `stroke="${C.line}"`);
    s += text(x + 22, y0 + 58, l, 13, C.muted, 600);
    s += bar(x + 22, y0 + 76, 150, 18, C.text) + bar(x + 22, y0 + 104, 70, 10, c);
  });
  // chart card
  s += rect(cx, y0 + 152, 796, 250, 14, C.panel2, `stroke="${C.line}"`);
  s += text(cx + 24, y0 + 186, "Supply vs. borrow", 15, C.text, 700);
  s += rect(cx + 640, y0 + 168, 64, 26, 13, "#2a2412") + text(cx + 655, y0 + 186, "Supply", 12, C.amber, 700);
  s += rect(cx + 712, y0 + 168, 64, 26, 13, "#16203a") + text(cx + 726, y0 + 186, "Borrow", 12, C.blue, 700);
  const gx = cx + 24, gy = y0 + 210, gw = 748, gh = 170;
  for (let i = 0; i < 4; i++) s += `<line x1="${gx}" x2="${gx + gw}" y1="${gy + i * 56}" y2="${gy + i * 56}" stroke="${C.line}" stroke-dasharray="4 6"/>`;
  const sup = `M${gx} ${gy + 140} C ${gx + 120} ${gy + 120}, ${gx + 180} ${gy + 70}, ${gx + 300} ${gy + 84} S ${gx + 480} ${gy + 30}, ${gx + 560} ${gy + 44} S ${gx + 700} ${gy + 12}, ${gx + gw} ${gy + 18}`;
  const bor = `M${gx} ${gy + 160} C ${gx + 140} ${gy + 150}, ${gx + 220} ${gy + 118}, ${gx + 330} ${gy + 124} S ${gx + 500} ${gy + 96}, ${gx + 600} ${gy + 100} S ${gx + 700} ${gy + 76}, ${gx + gw} ${gy + 80}`;
  s += `<defs><linearGradient id="af" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.amber2}" stop-opacity=".38"/><stop offset="1" stop-color="${C.amber2}" stop-opacity="0"/></linearGradient></defs>`;
  s += `<path d="${sup} L${gx + gw} ${gy + gh} L${gx} ${gy + gh} Z" fill="url(#af)"/>`;
  s += `<path d="${sup}" fill="none" stroke="${C.amber}" stroke-width="3"/><path d="${bor}" fill="none" stroke="${C.blue}" stroke-width="2.5" stroke-dasharray="1 0" opacity=".85"/>`;
  // markets table
  s += rect(cx, y0 + 424, 796, 146, 14, C.panel2, `stroke="${C.line}"`);
  [["ETH", "#8b9cf7"], ["USDC", "#3b82f6"], ["WBTC", "#f7931a"]].forEach(([t, c], i) => {
    const y = y0 + 462 + i * 40;
    s += circle(cx + 36, y - 5, 12, c) + text(cx + 58, y, t, 14, C.text, 700);
    s += bar(cx + 260, y - 10, 90, 10) + bar(cx + 450, y - 10, 60, 10, i === 1 ? C.green : C.dim) + bar(cx + 600, y - 10, 70, 10);
    s += rect(cx + 700, y - 18, 70, 26, 13, "#2a2412") + text(cx + 716, y, "Supply", 11, C.amber, 700);
  });
  return frame(s);
}

/* ── 2. NFT marketplace ───────────────────────────────────────────────── */
function nft() {
  const x0 = 70, y0 = 104;
  let s = "";
  s += circle(x0 + 34, y0 + 32, 13, C.violet) + text(x0 + 56, y0 + 38, "Stratos", 17, C.text, 700);
  s += rect(x0 + 200, y0 + 14, 420, 38, 19, C.panel2, `stroke="${C.line}"`) + bar(x0 + 230, y0 + 28, 140, 10);
  ["Explore", "Collections", "Create"].forEach((n, i) => (s += text(x0 + 660 + i * 100, y0 + 38, n, 14, i === 0 ? C.text : C.muted, 600)));
  s += rect(x0 + 930, y0 + 16, 110, 34, 17, C.amber) + text(x0 + 950, y0 + 38, "Connect", 14, "#111", 700);
  s += text(x0 + 30, y0 + 100, "Trending collections", 22, C.text, 700);
  const arts = [
    ["#7c3aed", "#ec4899"], ["#f59e0b", "#ef4444"], ["#06b6d4", "#2563eb"],
    ["#10b981", "#0f766e"], ["#8b5cf6", "#3b82f6"], ["#f97316", "#facc15"],
  ];
  let defs = "<defs>";
  arts.forEach(([a, b], i) => (defs += `<linearGradient id="n${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`));
  defs += "</defs>";
  s += defs;
  arts.forEach((_, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = x0 + 30 + col * 336, y = y0 + 124 + row * 232;
    s += rect(x, y, 316, 216, 16, C.panel2, `stroke="${C.line}"`);
    // generative art: gradient + shapes
    s += `<clipPath id="c${i}"><rect x="${x + 10}" y="${y + 10}" width="140" height="196" rx="12"/></clipPath>`;
    s += `<g clip-path="url(#c${i})">${rect(x + 10, y + 10, 140, 196, 12, `url(#n${i})`)}`;
    for (let k = 0; k < 4; k++) s += circle(x + 80 + ((i * 17 + k * 23) % 50) - 25, y + 108 + ((i * 31 + k * 19) % 80) - 40, 46 - k * 10, "#fff", `opacity="${0.12 + k * 0.06}"`);
    s += `</g>`;
    s += bar(x + 168, y + 28, 110, 12, C.text) + bar(x + 168, y + 52, 70, 9);
    s += text(x + 168, y + 104, "Floor", 12, C.muted, 600) + bar(x + 168, y + 114, 60, 10, C.amber);
    s += text(x + 168, y + 150, "Royalty", 12, C.muted, 600) + text(x + 220, y + 150, "ERC-2981", 11, C.violet, 700);
    s += rect(x + 168, y + 168, 124, 30, 15, "#1f2740") + text(x + 205, y + 188, "Mint", 13, C.text, 700);
  });
  return frame(s, { glow: "#a855f7" });
}

/* ── 3. Mobile wallet ─────────────────────────────────────────────────── */
function wallet() {
  let s = "";
  // phone
  const px = 380, py = 40, pw = 300, ph = 640;
  s += `<g filter="url(#sh)">${rect(px, py, pw, ph, 44, "#0b0f1a", `stroke="#2b3550" stroke-width="3"`)}</g>`;
  s += rect(px + 110, py + 14, 80, 20, 10, "#000");
  const ix = px + 22;
  s += text(ix, py + 76, "Nexus", 16, C.text, 700) + circle(px + pw - 40, py + 70, 14, C.dim);
  // balance card
  s += `<defs><linearGradient id="bal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f59e0b"/><stop offset="1" stop-color="#b45309"/></linearGradient></defs>`;
  s += rect(ix, py + 96, pw - 44, 130, 22, "url(#bal)");
  s += text(ix + 20, py + 128, "Total balance", 13, "#fff7ed", 600) + bar(ix + 20, py + 146, 150, 22, "#fff") + bar(ix + 20, py + 184, 80, 10, "#fde68a");
  [["Send", "↑"], ["Receive", "↓"], ["Swap", "⇄"]].forEach(([n, g], i) => {
    const x = ix + 8 + i * 84;
    s += circle(x + 30, py + 262, 22, "#1a2236") + text(x + 30, py + 269, g, 18, C.amber, 700, `text-anchor="middle"`);
    s += text(x + 30, py + 302, n, 12, C.muted, 600, `text-anchor="middle"`);
  });
  s += text(ix, py + 344, "Assets", 15, C.text, 700);
  [["ETH", "#8b9cf7", "Ethereum"], ["SOL", "#a78bfa", "Solana"], ["USDC", "#3b82f6", "Base"], ["MATIC", "#8247e5", "Polygon"]].forEach(([t, c, chain], i) => {
    const y = py + 380 + i * 58;
    s += rect(ix, y - 24, pw - 44, 50, 14, C.panel2);
    s += circle(ix + 26, y + 1, 15, c) + text(ix + 50, y - 2, t, 14, C.text, 700) + text(ix + 50, y + 15, chain, 11, C.muted, 600);
    s += bar(ix + 170, y - 10, 70, 10, C.text) + bar(ix + 196, y + 6, 44, 8);
  });
  // floating transaction sheet
  const tx = 720, ty = 200;
  s += `<g filter="url(#sh)">${rect(tx, ty, 330, 280, 22, C.panel, `stroke="${C.line}" stroke-width="1.5"`)}</g>`;
  s += text(tx + 24, ty + 42, "Confirm transaction", 17, C.text, 700);
  [["To", C.text], ["Network", C.blue], ["Network fee", C.amber]].forEach(([l, c], i) => {
    const y = ty + 84 + i * 42;
    s += text(tx + 24, y, l, 13, C.muted, 600) + bar(tx + 190, y - 10, 110, 10, c);
  });
  s += rect(tx + 24, ty + 206, 136, 46, 23, "#1a2236") + text(tx + 92, ty + 235, "Reject", 14, C.text, 700, `text-anchor="middle"`);
  s += rect(tx + 170, ty + 206, 136, 46, 23, C.amber) + text(tx + 238, ty + 235, "Approve", 14, "#111", 700, `text-anchor="middle"`);
  // hardware key chip
  s += `<g filter="url(#sh)">${rect(150, 470, 190, 76, 18, C.panel, `stroke="${C.line}"`)}</g>`;
  s += rect(170, 490, 36, 36, 9, "#1a2236") + rect(180, 500, 16, 16, 3, C.green);
  s += text(218, 506, "Hardware key", 13, C.text, 700) + text(218, 526, "Connected", 12, C.green, 600);
  return frame(s, { glow: C.amber2, chrome: false });
}

/* ── 4. DAO governance ────────────────────────────────────────────────── */
function dao() {
  const x0 = 70, y0 = 104;
  let s = "";
  s += circle(x0 + 34, y0 + 32, 13, C.green) + text(x0 + 56, y0 + 38, "Quorum", 17, C.text, 700);
  ["Proposals", "Treasury", "Delegates"].forEach((n, i) => (s += text(x0 + 220 + i * 110, y0 + 38, n, 14, i === 0 ? C.text : C.muted, 600)));
  // proposal card
  const px = x0 + 30, py = y0 + 76;
  s += rect(px, py, 620, 480, 16, C.panel2, `stroke="${C.line}"`);
  s += rect(px + 24, py + 24, 74, 26, 13, "#0f2e25") + text(px + 38, py + 42, "Active", 12, C.green, 700);
  s += bar(px + 24, py + 72, 420, 18, C.text) + bar(px + 24, py + 102, 300, 18, C.text);
  for (let i = 0; i < 3; i++) s += bar(px + 24, py + 144 + i * 22, 560 - i * 90, 9);
  s += text(px + 24, py + 248, "Current results", 15, C.text, 700);
  [["For", C.green, 400], ["Against", C.red, 120], ["Abstain", C.muted, 50]].forEach(([l, c, w], i) => {
    const y = py + 286 + i * 50;
    s += text(px + 24, y, l, 13, C.muted, 600) + bar(px + 120, y - 11, 470, 12, "#1a2236") + bar(px + 120, y - 11, w, 12, c);
  });
  s += rect(px + 24, py + 420, 180, 40, 20, C.amber) + text(px + 114, py + 446, "Cast vote", 14, "#111", 700, `text-anchor="middle"`);
  // lifecycle + treasury
  const sx = x0 + 680, sy = y0 + 76;
  s += rect(sx, sy, 350, 250, 16, C.panel2, `stroke="${C.line}"`);
  s += text(sx + 24, sy + 40, "Proposal lifecycle", 15, C.text, 700);
  ["Created", "Voting", "Timelock", "Executed"].forEach((n, i) => {
    const y = sy + 82 + i * 44, done = i < 2;
    s += circle(sx + 34, y - 5, 9, done ? C.green : "none", `stroke="${done ? C.green : C.dim}" stroke-width="2"`);
    if (i < 3) s += `<line x1="${sx + 34}" x2="${sx + 34}" y1="${y + 6}" y2="${y + 30}" stroke="${C.dim}" stroke-width="2"/>`;
    s += text(sx + 58, y, n, 14, done ? C.text : C.muted, 600);
  });
  s += rect(sx, sy + 270, 350, 210, 16, C.panel2, `stroke="${C.line}"`);
  s += text(sx + 24, sy + 310, "Treasury", 15, C.text, 700) + rect(sx + 250, sy + 292, 76, 24, 12, "#16203a") + text(sx + 262, sy + 309, "Multisig", 11, C.blue, 700);
  s += bar(sx + 24, sy + 334, 170, 22, C.text);
  [C.blue, C.violet, C.amber].forEach((c, i) => {
    const y = sy + 392 + i * 28;
    s += circle(sx + 32, y - 4, 7, c) + bar(sx + 50, y - 9, 120, 9) + bar(sx + 250, y - 9, 70, 9, C.text);
  });
  return frame(s, { glow: "#10b981" });
}

await fs.mkdir(outDir, { recursive: true });
for (const [name, svg] of Object.entries({
  "lending-dashboard": lending(),
  "nft-marketplace": nft(),
  "mobile-wallet": wallet(),
  "dao-governance": dao(),
})) {
  const out = path.join(outDir, `${name}.webp`);
  await sharp(Buffer.from(svg), { density: 72 * SCALE })
    .resize(W * SCALE, H * SCALE)
    .webp({ quality: 88, effort: 6 })
    .toFile(out);
  console.log(`${name}.webp ${((await fs.stat(out)).size / 1024).toFixed(0)} KB`);
}
