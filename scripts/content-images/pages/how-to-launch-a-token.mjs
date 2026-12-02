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
  linesOf,
} from "../lib.mjs";

const K = "How to Launch a Token";
const PURPLE = "#A78BFA";
const SLATE = "#94A3B8";

const hypo = (w = 1600) =>
  pill(w - 80 - 204, 96, "HYPOTHETICAL EXAMPLE", { size: 14, w: 204 });

/** Donut slice path between angles a0..a1 (radians, 0 = 12 o'clock). */
function slice(cx, cy, r0, r1, a0, a1, fill) {
  const p = (r, a) => [cx + r * Math.sin(a), cy - r * Math.cos(a)];
  const large = a1 - a0 > Math.PI ? 1 : 0;
  const [x0, y0] = p(r1, a0),
    [x1, y1] = p(r1, a1),
    [x2, y2] = p(r0, a1),
    [x3, y3] = p(r0, a0);
  return `<path d="M${x0},${y0} A${r1},${r1} 0 ${large} 1 ${x1},${y1} L${x2},${y2} A${r0},${r0} 0 ${large} 0 ${x3},${y3} Z" fill="${fill}" stroke="${C.bg1}" stroke-width="4"/>`;
}

/** Simple chart axes with gridlines. */
function axes({ x0, x1, y0, y1, xt, yt, xl, yl, xTitle, yTitle }) {
  let s = "";
  yt.forEach((v) => {
    const y = yl(v);
    s += `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="#ffffff" stroke-opacity="0.07" stroke-width="1.2"/>`;
    s += text(x0 - 14, y + 5, v.label ?? String(v.v ?? v), {
      size: 15,
      fill: C.muted,
      anchor: "end",
    });
  });
  xt.forEach((v) => {
    const x = xl(v.v ?? v);
    s += `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y1 + 8}" stroke="${C.stroke}" stroke-width="2"/>`;
    s += text(x, y1 + 30, v.label ?? String(v.v ?? v), {
      size: 15,
      fill: C.muted,
      anchor: "middle",
    });
  });
  s += `<line x1="${x0}" y1="${y1}" x2="${x1}" y2="${y1}" stroke="${C.stroke}" stroke-width="2"/>`;
  s += `<line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y1}" stroke="${C.stroke}" stroke-width="2"/>`;
  if (xTitle)
    s += text((x0 + x1) / 2, y1 + 62, xTitle, {
      size: 16,
      fill: C.muted,
      anchor: "middle",
      weight: 600,
    });
  if (yTitle)
    s += `<g transform="rotate(-90 ${x0 - 70} ${(y0 + y1) / 2})">${text(x0 - 70, (y0 + y1) / 2, yTitle, { size: 16, fill: C.muted, anchor: "middle", weight: 600 })}</g>`;
  return s;
}

function dot(x, y, col = C.amber, r = 8) {
  return `<circle cx="${x}" cy="${y}" r="${r + 5}" fill="${col}" opacity="0.2"/><circle cx="${x}" cy="${y}" r="${r}" fill="${col}" stroke="${C.bg1}" stroke-width="2"/>`;
}

export default {
  slug: "how-to-launch-a-token",
  contentDir: "how-to-launch-a-token-seo",
  images: [
    // 1. HERO ------------------------------------------------------------
    {
      file: "how-to-launch-a-token-14-step-roadmap.webp",
      placement: 'Hero (below the H1, before "Quick answer")',
      alt: "Token launch roadmap in 14 steps, from deciding if you need a token to TGE, DEX liquidity and post-launch operations",
      svg: () => {
        const steps = [
          ["Decide if you need a token", "Only if it does something the product can't do without it"],
          ["Define the token's role", "Access, governance, rewards, payments or assets"],
          ["Choose chain & standard", "ERC-20, SPL / Token-2022, native or CW20"],
          ["Design the tokenomics", "Supply, allocations, emissions, demand drivers"],
          ["Vesting, unlocks & treasury", "Enforced on-chain, treasury in a multisig"],
          ["Legal, tax & regulatory advice", "Every jurisdiction you offer or market in"],
          ["Build the smart contracts", "Token, vesting, distribution, governance"],
          ["Test, audit & harden", "Publish what the admin keys can do"],
          ["Plan the distribution", "Sales, airdrop, launchpad or LBP"],
          ["Run the TGE", "From a rehearsed runbook"],
          ["Seed DEX liquidity", "Sized to the trade sizes you expect"],
          ["Data sites & exchanges", "Acceptance is at their discretion"],
          ["Communicate", "Through verified official channels"],
          ["Operate after launch", "Monitoring, unlocks, governance, security"],
        ];
        const gap = 24,
          w = (1440 - 6 * gap) / 7,
          h = 244;
        let body = "";
        steps.forEach(([t, sub], i) => {
          const row = Math.floor(i / 7),
            col = i % 7;
          const x = 80 + col * (w + gap),
            y = 180 + row * 300;
          const accent = i === 9;
          body += rect(x, y, w, h, {
            fill: accent ? "#1f2033" : C.card,
            stroke: accent ? C.amber : C.stroke,
            sw: accent ? 2 : 1.5,
            filter: accent ? "glow" : undefined,
          });
          body += numCircle(x + w / 2, y + 44, i + 1, { r: 22 });
          const tl = linesOf(t, w - 26, 19);
          body += text(x + w / 2, y + 102, t, {
            size: 19,
            weight: 700,
            anchor: "middle",
            maxWidth: w - 26,
            lh: 24,
          });
          body += text(x + w / 2, y + 102 + tl * 24 + 10, sub, {
            size: 15.5,
            anchor: "middle",
            maxWidth: w - 24,
            fill: C.muted,
            lh: 21,
          });
          if (col < 6)
            body += arrow(x + w + 3, y + 44, x + w + gap - 3, y + 44, {
              sw: 2.2,
            });
        });
        const x7 = 80 + 6 * (w + gap) + w / 2,
          x8 = 80 + w / 2;
        body += path(
          [
            [x7, 424],
            [x7, 452],
            [x8, 452],
            [x8, 476],
          ],
          { sw: 2.2 },
        );
        body += text(
          80,
          792,
          "Creating a basic token contract takes minutes. A launch is everything around it.",
          { size: 22, weight: 600, fill: C.text },
        );
        body += text(
          80,
          826,
          "Economics, legal structure, security, distribution, liquidity and operations. Some stages overlap.",
          { size: 18, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "How to launch a token: the 14 stages",
          body,
        });
      },
    },

    // 2. WORKSTREAMS -----------------------------------------------------
    {
      file: "token-launch-five-workstreams-dependencies.webp",
      placement: 'H2 "What launching a token actually involves"',
      alt: "Five token launch workstreams (product, economics, legal, engineering, market) and how they depend on each other",
      svg: () => {
        const ws = [
          ["PRODUCT & PURPOSE", "Why does this token exist, and who needs it?", "Token role definition, utility map"],
          ["ECONOMICS", "How much supply exists, who gets it, and when?", "Tokenomics model, allocation and vesting schedule"],
          ["LEGAL & COMPLIANCE", "What rules apply to this token, sale and marketing, in these countries?", "Legal analysis, offering structure, distribution restrictions"],
          ["ENGINEERING & SECURITY", "Do the contracts do exactly what the design says, and nothing else?", "Contracts, tests, audit report, deployment runbook"],
          ["MARKET & COMMUNITY", "How do holders receive, trade and learn about the token?", "Distribution plan, liquidity plan, communications plan"],
        ];
        const gap = 24,
          w = (1440 - 4 * gap) / 5;
        let body = "";
        ws.forEach(([k, q, out], i) => {
          const x = 80 + i * (w + gap),
            y = 190,
            h = 300;
          body += rect(x, y, w, h, {});
          body += numCircle(x + 40, y + 42, i + 1, { r: 19 });
          body += text(x + 22, y + 100, k, {
            size: 14,
            weight: 700,
            fill: C.amber,
            ls: 1.5,
          });
          const ql = linesOf(q, w - 44, 19);
          body += text(x + 22, y + 134, q, {
            size: 19,
            weight: 600,
            maxWidth: w - 44,
            lh: 25,
          });
          const oy = y + 134 + ql * 25 + 16;
          body += `<line x1="${x + 22}" y1="${oy - 6}" x2="${x + w - 22}" y2="${oy - 6}" stroke="${C.stroke}"/>`;
          body += text(x + 22, oy + 18, "OUTPUTS", {
            size: 12,
            weight: 700,
            fill: C.muted,
            ls: 1.5,
          });
          body += text(x + 22, oy + 42, out, {
            size: 16,
            fill: C.muted,
            maxWidth: w - 44,
            lh: 21,
          });
        });
        body += text(80, 548, "HOW THE WORKSTREAMS FEED EACH OTHER", {
          size: 15,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        const deps = [
          ["LEGAL", "ECONOMICS", "Legal advice can change who may receive tokens, and therefore your allocations"],
          ["ECONOMICS", "ENGINEERING", "Tokenomics decides what the contracts must enforce"],
          ["ENGINEERING", "MARKET", "Audit findings can delay the token generation event"],
          ["ECONOMICS", "MARKET", "Your liquidity plan depends on how many tokens circulate on day one"],
        ];
        const dw = (1440 - 3 * gap) / 4;
        deps.forEach(([a, b, t], i) => {
          const x = 80 + i * (dw + gap),
            y = 572;
          body += rect(x, y, dw, 170, { fill: C.card2 });
          body += text(x + 22, y + 38, a, { size: 14, weight: 700, ls: 1.5 });
          const aw = a.length * 14 * 0.66 + 1.5 * a.length;
          body += arrow(x + 30 + aw, y + 33, x + 30 + aw + 40, y + 33, {
            sw: 2.2,
          });
          body += text(x + 30 + aw + 52, y + 38, b, {
            size: 14,
            weight: 700,
            ls: 1.5,
            fill: C.amber,
          });
          body += text(x + 22, y + 78, t, {
            size: 18,
            maxWidth: dw - 44,
            lh: 25,
          });
        });
        body += text(
          80,
          800,
          "A plan that treats these as one strictly sequential list usually ends in rework.",
          { size: 19, fill: C.muted, italic: true },
        );
        return frame({
          kicker: K,
          title: "A token launch is five connected workstreams",
          body,
        });
      },
    },

    // 3. ALLOCATION DONUT -------------------------------------------------
    {
      file: "hypothetical-token-allocation-and-fdv.webp",
      placement: 'H3 "A hypothetical allocation" (under H2 "4. Design the tokenomics")',
      alt: "Hypothetical token allocation donut: community 38%, treasury 20%, team 18%, investors 16%, liquidity 5%, advisors 3%",
      svg: () => {
        const parts = [
          ["Community & ecosystem", 38, C.amber, "Airdrops, usage incentives, grants"],
          ["Treasury", 20, C.blue, "Long-term operations, governed spending"],
          ["Team & contributors", 18, PURPLE, "Current and future contributors"],
          ["Investors", 16, C.green, "Private funding rounds"],
          ["Liquidity", 5, C.red, "Initial DEX liquidity and market operations"],
          ["Advisors", 3, SLATE, "Advisors and partners"],
        ];
        const cx = 420,
          cy = 520,
          r1 = 260,
          r0 = 160;
        let body = "",
          a = 0;
        parts.forEach(([, pct, col]) => {
          const a1 = a + (pct / 100) * Math.PI * 2;
          body += slice(cx, cy, r0, r1, a, a1, col);
          // percentage label on ring
          const mid = (a + a1) / 2,
            rr = (r0 + r1) / 2;
          if (pct >= 5)
            body += text(cx + rr * Math.sin(mid), cy - rr * Math.cos(mid) + 8, `${pct}%`, {
              size: pct >= 10 ? 24 : 19,
              weight: 700,
              anchor: "middle",
              fill: "#0a1020",
            });
          a = a1;
        });
        body += text(cx, cy - 8, "1,000,000,000", {
          size: 30,
          weight: 700,
          anchor: "middle",
        });
        body += text(cx, cy + 26, "total supply", {
          size: 18,
          anchor: "middle",
          fill: C.muted,
        });
        // legend
        const lx = 790;
        parts.forEach(([name, pct, col, purpose], i) => {
          const y = 196 + i * 66;
          body += `<rect x="${lx}" y="${y + 6}" width="22" height="22" rx="5" fill="${col}"/>`;
          body += text(lx + 40, y + 24, `${pct}%`, { size: 22, weight: 700 });
          body += text(lx + 110, y + 24, name, { size: 20, weight: 600 });
          body += text(lx + 110, y + 50, purpose, { size: 16, fill: C.muted });
        });
        // FDV panel
        const py = 610;
        body += rect(lx, py, 730, 200, { fill: C.card2, stroke: C.amber, sw: 1.5 });
        body += text(lx + 28, py + 38, "FLOAT AND FDV AT LAUNCH", {
          size: 14,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        body += text(lx + 28, py + 72, "Launch price $0.05 · 9% of supply circulating at TGE", {
          size: 17,
          fill: C.muted,
        });
        body += text(lx + 28, py + 120, "FDV", { size: 17, fill: C.muted });
        body += text(lx + 28, py + 156, "$50,000,000", { size: 32, weight: 700 });
        body += text(lx + 380, py + 120, "Circulating market value", {
          size: 17,
          fill: C.muted,
        });
        body += text(lx + 380, py + 156, "$4,500,000", {
          size: 32,
          weight: 700,
          fill: C.amber,
        });
        body += text(lx + 28, py + 186, "The other 91% is priced in as it unlocks.", {
          size: 15.5,
          fill: C.muted,
        });
        body += hypo();
        return frame({
          kicker: K,
          title: "A hypothetical token allocation",
          body,
        });
      },
    },

    // 4. CLIFF VS DELAYED LINEAR --------------------------------------------
    {
      file: "token-vesting-cliff-vs-delayed-linear-schedule.webp",
      placement: 'H3 "Vesting terms" (under H2 "5. Plan vesting, unlocks and treasury controls")',
      alt: "Two vesting schedules compared: nothing for 12 months then linear, vs 48-month linear with a 12-month cliff releasing 25%",
      svg: () => {
        let body = "";
        const panels = [
          {
            k: "SCHEDULE A",
            t: "“Nothing for 12 months, then linear over 36 months”",
            s: "No tokens are released at the 12-month mark",
            pts: [[0, 0], [12, 0], [48, 100]],
          },
          {
            k: "SCHEDULE B",
            t: "“48-month linear vesting with a 12-month cliff”",
            s: "Accrues from day one, claimable only after 12 months",
            pts: [[0, 0], [12, 0], [12, 25], [48, 100]],
            accrued: true,
          },
        ];
        panels.forEach((p, i) => {
          const px = 80 + i * 740,
            pw = 700,
            py = 180,
            ph = 610;
          body += rect(px, py, pw, ph, {
            stroke: i === 1 ? C.amber : C.stroke,
            sw: i === 1 ? 2 : 1.5,
          });
          body += text(px + 30, py + 42, p.k, {
            size: 14,
            weight: 700,
            fill: C.amber,
            ls: 2,
          });
          body += text(px + 30, py + 80, p.t, { size: 23, weight: 700 });
          body += text(px + 30, py + 112, p.s, { size: 17, fill: C.muted });
          const x0 = px + 110,
            x1 = px + pw - 40,
            y0 = py + 170,
            y1 = py + 500;
          const xl = (m) => x0 + (m / 48) * (x1 - x0);
          const yl = (v) => y1 - ((v.v ?? v) / 100) * (y1 - y0);
          body += axes({
            x0,
            x1,
            y0,
            y1,
            xl,
            yl,
            xt: [0, 12, 24, 36, 48],
            yt: [0, 25, 50, 75, 100].map((v) => ({ v, label: `${v}%` })),
            xTitle: "Months after TGE",
            yTitle: "Share of allocation released",
          });
          // cliff marker
          body += `<line x1="${xl(12)}" y1="${y0 - 10}" x2="${xl(12)}" y2="${y1}" stroke="${C.amber}" stroke-opacity="0.45" stroke-width="2" stroke-dasharray="5 6"/>`;
          body += text(xl(12) + 8, y0 - 14, "12 months", {
            size: 15,
            fill: C.amber,
            weight: 600,
          });
          if (p.accrued) {
            body += `<path d="M${xl(0)},${yl(0)} L${xl(12)},${yl(25)}" stroke="${C.muted}" stroke-width="2.5" stroke-dasharray="7 6" fill="none"/>`;
            body += text(xl(1), yl(25) - 2, "accrued, not yet claimable", {
              size: 15,
              fill: C.muted,
            });
          }
          const d = p.pts.map(([m, v], j) => `${j ? "L" : "M"}${xl(m)},${yl(v)}`).join(" ");
          body += `<path d="${d} L${xl(48)},${y1} L${xl(0)},${y1} Z" fill="${C.amber}" fill-opacity="0.10"/>`;
          body += `<path d="${d}" stroke="${C.amber}" stroke-width="4" fill="none" stroke-linejoin="round"/>`;
          if (p.accrued) {
            body += dot(xl(12), yl(25));
            body += text(xl(12) + 22, yl(25) + 28, "25% available at once", {
              size: 18,
              weight: 700,
              fill: C.amber,
            });
            body += text(xl(12) + 22, yl(25) + 52, "at the cliff", {
              size: 16,
              fill: C.muted,
            });
          } else {
            body += dot(xl(12), yl(0));
            body += text(xl(12) + 22, yl(0) - 30, "0% at month 12,", {
              size: 18,
              weight: 700,
              fill: C.amber,
            });
            body += text(xl(12) + 22, yl(0) - 8, "then 36 months linear", {
              size: 16,
              fill: C.muted,
            });
          }
          body += dot(xl(48), yl(100), C.green, 7);
        });
        body += text(
          80,
          846,
          "Both are common. Make sure contracts, legal agreements and public documents describe the same one.",
          { size: 18, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Two vesting schedules that sound alike",
          body,
        });
      },
    },

    // 5. CIRCULATING SUPPLY ------------------------------------------------
    {
      file: "hypothetical-token-unlock-calendar-circulating-supply.webp",
      placement: 'H3 "Hypothetical vesting schedule" (under H2 "5. Plan vesting, unlocks and treasury controls")',
      alt: "Hypothetical circulating token supply over 48 months: about 9% at TGE, 18.5% at month 12 and 43% at month 24",
      svg: () => {
        const lin = (m, start, dur, pct) =>
          m <= start ? 0 : Math.min(1, (m - start) / dur) * pct;
        const series = [
          ["Liquidity", "5% · available at TGE", C.red, () => 5],
          ["Community & ecosystem", "4% airdrop + 34% over 48 months", C.amber, (m) => 4 + lin(m, 0, 48, 34)],
          ["Advisors", "3% · nothing for 6 months, then 18", SLATE, (m) => lin(m, 6, 18, 3)],
          ["Investors", "16% · nothing for 12 months, then 24", C.green, (m) => lin(m, 12, 24, 16)],
          ["Team", "18% · nothing for 12 months, then 36", PURPLE, (m) => lin(m, 12, 36, 18)],
        ];
        const x0 = 170,
          x1 = 1120,
          y0 = 200,
          y1 = 740;
        const xl = (m) => x0 + (m / 48) * (x1 - x0);
        const yl = (v) => y1 - ((v.v ?? v) / 100) * (y1 - y0);
        let body = axes({
          x0,
          x1,
          y0,
          y1,
          xl,
          yl,
          xt: [0, 6, 12, 18, 24, 30, 36, 42, 48].map((v) => ({
            v,
            label: v === 0 ? "TGE" : `M${v}`,
          })),
          yt: [0, 20, 40, 60, 80, 100].map((v) => ({ v, label: `${v}%` })),
          xTitle: "Months after TGE",
          yTitle: "Circulating, % of total supply",
        });
        const months = Array.from({ length: 49 }, (_, i) => i);
        let base = months.map(() => 0);
        series.forEach(([, , col, f]) => {
          const top = months.map((m, i) => base[i] + f(m));
          const up = months.map((m, i) => `${xl(m)},${yl(top[i])}`);
          const down = months.map((m, i) => `${xl(m)},${yl(base[i])}`).reverse();
          body += `<polygon points="${[...up, ...down].join(" ")}" fill="${col}" fill-opacity="0.78" stroke="${C.bg1}" stroke-width="1"/>`;
          base = top;
        });
        body += `<polyline points="${months.map((m, i) => `${xl(m)},${yl(base[i])}`).join(" ")}" fill="none" stroke="${C.text}" stroke-width="2.5"/>`;
        // callouts
        [
          [0, 9, "TGE ≈ 9%", "Liquidity + airdrop", 22, -70],
          [12, 18.5, "Month 12 ≈ 18.5%", "Community programs, advisors", -10, -110],
          [24, 43, "Month 24 ≈ 43%", "Team and investor releases dominate", -10, -110],
        ].forEach(([m, v, t, s, dx, dy]) => {
          const x = xl(m),
            y = yl(v);
          body += `<line x1="${x}" y1="${y}" x2="${x + dx + 10}" y2="${y + dy + 26}" stroke="${C.text}" stroke-opacity="0.6" stroke-width="1.5"/>`;
          body += rect(x + dx, y + dy - 30, 300, 66, { fill: C.bg2, stroke: C.amber, r: 10 });
          body += text(x + dx + 14, y + dy - 4, t, { size: 19, weight: 700, fill: C.amber });
          body += text(x + dx + 14, y + dy + 22, s, { size: 15, fill: C.muted });
          body += dot(x, y, C.text, 6);
        });
        // legend
        const lx = 1170;
        body += text(lx, 214, "RELEASE SCHEDULE", {
          size: 14,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        [...series].reverse().forEach(([n, s, col], i) => {
          const y = 244 + i * 76;
          body += `<rect x="${lx}" y="${y}" width="20" height="20" rx="4" fill="${col}"/>`;
          body += text(lx + 34, y + 17, n, { size: 18, weight: 600 });
          body += text(lx + 34, y + 43, s, { size: 15, fill: C.muted, maxWidth: 320 });
        });
        body += rect(lx, 640, 350, 100, { fill: C.card2, dash: "6 5" });
        body += text(lx + 20, 676, "Treasury (20%) excluded", { size: 17, weight: 600 });
        body += text(lx + 20, 702, "Released only through approved", { size: 15, fill: C.muted });
        body += text(lx + 20, 724, "budgets", { size: 15, fill: C.muted });
        body += hypo();
        return frame({
          kicker: K,
          title: "Circulating supply as tokens unlock",
          body,
        });
      },
    },

    // 6. SECURITY LAYERS ---------------------------------------------------
    {
      file: "token-smart-contract-security-layers.webp",
      placement: 'H2 "8. Test, audit and harden the contracts"',
      alt: "Seven token security layers, from unit tests and fuzzing to an independent audit, bug bounty and monitoring",
      svg: () => {
        const rows = [
          ["Unit & integration tests", "Expected behaviour and known edge cases", "Only tests what the team thought of"],
          ["Fuzzing & invariant tests", "Unexpected inputs; rules that must always hold", "Only as good as the invariants you define"],
          ["Static analysis tools", "Known vulnerability patterns", "False positives; no understanding of business logic"],
          ["Internal security review", "Design and logic flaws", "Reviewer familiarity bias"],
          ["Independent audit", "Expert adversarial review of a frozen codebase", "Point-in-time, limited to the agreed scope. Not a guarantee"],
          ["Bug bounty", "Ongoing outside research after launch", "Requires funding, triage and fast response"],
          ["Monitoring & incident response", "Live attacks and abnormal activity", "Only useful with prepared runbooks and clear authority"],
        ];
        let body = "";
        const cols = [168, 540, 1030];
        ["LAYER", "WHAT IT CATCHES", "LIMITATION"].forEach((h, i) =>
          (body += text(cols[i], 196, h, { size: 14, weight: 700, fill: C.amber, ls: 2 })),
        );
        rows.forEach(([n, c, l], i) => {
          const y = 214 + i * 86,
            h = 74;
          const acc = i === 4;
          body += rect(80, y, 1440, h, {
            fill: acc ? "#1f2033" : C.card,
            stroke: acc ? C.amber : C.stroke,
            sw: acc ? 2 : 1.5,
            r: 12,
          });
          body += numCircle(124, y + h / 2, i + 1, { r: 18 });
          body += text(cols[0], y + h / 2, n, {
            size: 20,
            weight: 700,
            vcenter: true,
            maxWidth: 340,
            lh: 24,
          });
          body += text(cols[1], y + h / 2, c, {
            size: 17,
            vcenter: true,
            maxWidth: 450,
            lh: 22,
          });
          body += text(cols[2], y + h / 2, l, {
            size: 17,
            vcenter: true,
            maxWidth: 460,
            lh: 22,
            fill: acc ? C.amber : C.muted,
          });
        });
        body += `<line x1="510" y1="214" x2="510" y2="${214 + 6 * 86 + 74}" stroke="${C.stroke}" stroke-opacity="0.6"/>`;
        body += `<line x1="1000" y1="214" x2="1000" y2="${214 + 6 * 86 + 74}" stroke="${C.stroke}" stroke-opacity="0.6"/>`;
        return frame({
          kicker: K,
          title: "Token security is layered",
          body,
        });
      },
    },

    // 7. TGE ---------------------------------------------------------------
    {
      file: "token-generation-event-allocation-flow-runbook.webp",
      placement: 'H2 "10. Prepare the token generation event"',
      alt: "Token generation event: tokens created on-chain and moved to vesting, treasury multisig, DEX liquidity and claim contracts",
      svg: () => {
        let body = "";
        body += box(80, 280, 400, 190, {
          kicker: "TOKEN GENERATION EVENT",
          title: "Tokens are created on-chain",
          sub: "Planned allocations move to their destinations",
          accent: true,
          titleSize: 26,
          subSize: 17,
        });
        const dests = [
          ["Vesting contracts", "Locked allocations: team, investors, advisors"],
          ["Treasury", "Multisig wallet or qualified custodian"],
          ["Liquidity", "DEX pool, timed relative to claims"],
          ["Claim contracts", "Airdrops and sale deliveries"],
        ];
        dests.forEach(([t, s], i) => {
          const y = 182 + i * 98;
          body += box(820, y, 700, 80, {
            title: t,
            sub: s,
            align: "left",
            pad: 26,
            titleSize: 21,
            subSize: 16,
          });
          body += path(
            [
              [484, 375],
              [650, 375],
              [650, y + 40],
              [814, y + 40],
            ],
            { sw: 2.4 },
          );
        });
        body += `<circle cx="650" cy="375" r="7" fill="${C.amber}"/>`;
        body += text(80, 618, "YOUR TGE RUNBOOK SHOULD INCLUDE", {
          size: 15,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        const rb = [
          ["Exact transaction sequence", "Who signs each one, expected result"],
          ["Custody readiness", "Accounts set up and tested"],
          ["Test transfers", "To every destination first"],
          ["Full rehearsal", "Testnet or fork, real signers"],
          ["Verify & publish", "Every address, right after deploy"],
          ["Go / no-go criteria", "And a plan for delaying"],
        ];
        const gap = 16,
          w = (1440 - 5 * gap) / 6;
        rb.forEach(([t, s], i) => {
          body += box(80 + i * (w + gap), 640, w, 150, {
            title: t,
            sub: s,
            titleSize: 18.5,
            subSize: 15.5,
            pad: 16,
            top: true,
          });
        });
        return frame({
          kicker: K,
          title: "What happens at the TGE",
          subtitle: "A good TGE is predictable: every step rehearsed, signed off and published.",
          body,
        });
      },
    },

    // 8. PRICE IMPACT -------------------------------------------------------
    {
      file: "constant-product-amm-token-price-impact-example.webp",
      placement: 'H3 "Worked example: price impact (hypothetical)" (under H2 "11. Launch liquidity on a decentralized exchange")',
      alt: "Constant-product AMM curve: a 1,000 USDC buy moves the token price about 2%, a 10,000 USDC buy about 21%",
      svg: () => {
        const k = 2e11;
        const x0 = 190,
          x1 = 880,
          y0 = 210,
          y1 = 720;
        const ux = (u) => x0 + ((u - 92000) / (118000 - 92000)) * (x1 - x0);
        const ty = (t) => y1 - ((t - 1.65e6) / (2.25e6 - 1.65e6)) * (y1 - y0);
        let body = axes({
          x0,
          x1,
          y0,
          y1,
          xl: ux,
          yl: (v) => ty(v.v ?? v),
          xt: [95, 100, 105, 110, 115].map((v) => ({ v: v * 1000, label: `${v}k` })),
          yt: [1.7, 1.8, 1.9, 2.0, 2.1, 2.2].map((v) => ({ v: v * 1e6, label: `${v.toFixed(1)}M` })),
          xTitle: "USDC in the pool",
          yTitle: "Tokens in the pool",
        });
        const pts = [];
        for (let u = 92000; u <= 118000; u += 500) pts.push(`${ux(u)},${ty(k / u)}`);
        body += `<polyline points="${pts.join(" ")}" fill="none" stroke="${C.amber}" stroke-width="4"/>`;
        body += text(ux(115500), ty(k / 115500) - 22, "x · y = k", {
          size: 20,
          weight: 700,
          fill: C.amber,
          anchor: "middle",
          mono: true,
        });
        // tokens-out bracket for the 10k buy
        const A = [ux(100000), ty(2e6)],
          B = [ux(101000), ty(k / 101000)],
          Cc = [ux(110000), ty(k / 110000)];
        body += `<line x1="${A[0]}" y1="${A[1]}" x2="${Cc[0]}" y2="${A[1]}" stroke="${C.muted}" stroke-width="1.5" stroke-dasharray="5 5"/>`;
        body += arrow(Cc[0] + 16, A[1] + 4, Cc[0] + 16, Cc[1] - 4, {
          color: C.green,
          sw: 2,
          both: true,
        });
        body += text(Cc[0] + 30, (A[1] + Cc[1]) / 2 + 6, "181,818 tokens out", {
          size: 16,
          fill: C.green,
          weight: 600,
        });
        body += dot(...A, C.text, 8);
        body += dot(...B, C.blue, 7);
        body += dot(...Cc, C.red, 8);
        body += text(A[0] - 18, A[1] - 22, "Start · $0.0500", {
          size: 17,
          weight: 700,
          anchor: "end",
        });
        body += text(B[0] + 18, B[1] + 34, "After 1,000 USDC buy · ~$0.0510", {
          size: 16,
          weight: 600,
          fill: C.blue,
        });
        body += text(Cc[0] - 18, Cc[1] + 34, "After 10,000 USDC buy · ~$0.0605", {
          size: 16,
          weight: 600,
          fill: C.red,
          anchor: "end",
        });
        // right panel
        const px = 960;
        body += box(px, 190, 560, 96, {
          kicker: "STARTING POOL",
          title: "2,000,000 tokens + 100,000 USDC",
          sub: "Starting price $0.05 · constant product, fees ignored",
          align: "left",
          pad: 24,
          titleSize: 21,
          subSize: 15.5,
          top: true,
        });
        [
          ["1,000 USDC buy", C.blue, ["~19,802", "~$0.0505", "~$0.0510", "~+2%"]],
          ["10,000 USDC buy", C.red, ["~181,818", "~$0.0550", "~$0.0605", "~+21%"]],
        ].forEach(([t, col, vals], i) => {
          const y = 306 + i * 222;
          body += rect(px, y, 560, 206, { stroke: col, sw: 1.8 });
          body += text(px + 24, y + 38, t, { size: 21, weight: 700, fill: col });
          ["Tokens received", "Average price paid", "Pool price after", "Price move"].forEach((lab, j) => {
            const yy = y + 78 + j * 34;
            body += text(px + 24, yy, lab, { size: 17, fill: C.muted });
            body += text(px + 536, yy, vals[j], {
              size: j === 3 ? 20 : 18,
              weight: 700,
              anchor: "end",
              fill: j === 3 ? col : C.text,
            });
          });
        });
        body += text(px, 790, "Price impact depends on trade size relative to pool depth.", {
          size: 17,
          weight: 600,
          maxWidth: 560,
          lh: 23,
        });
        body += hypo();
        return frame({
          kicker: K,
          title: "How trade size moves a new token's price",
          body,
        });
      },
    },

    // 9. TIMELINE -----------------------------------------------------------
    {
      file: "token-launch-timeline-phases-dependencies.webp",
      placement: 'H2 "How long does a token launch take?"',
      alt: "Token launch phases from foundation, design, build and audit to TGE and operations, with what each phase depends on",
      h: 800,
      svg: () => {
        const phases = [
          ["Foundation", "Token purpose, network choice, initial tokenomics, first legal consultation", "A working product, or a clear plan for one"],
          ["Design", "Final tokenomics, vesting, legal structure, distribution rules", "Legal feedback on structure and eligibility"],
          ["Build", "Contracts, tests, internal review, testnet deployment", "Final tokenomics and legal structure"],
          ["Assure", "Independent audit, fixes, re-review, custody onboarding", "Code freeze; auditor scheduling"],
          ["Prepare", "TGE runbook, rehearsal, liquidity plan, comms, listing applications", "Audit sign-off; custody readiness"],
          ["Launch", "TGE, distribution, liquidity, announcements", "All of the above"],
          ["Operate", "Monitoring, unlocks, governance, reporting", "Ongoing"],
        ];
        let body = timeline(
          phases.map(([t, s], i) => ({ title: t, sub: s, accent: i === 5 })),
          { y: 236, cardH: 210 },
        );
        const gap = 1440 / 7;
        phases.forEach(([, , d], i) => {
          const cx = 80 + gap * i + gap / 2,
            w = gap - 16;
          body += `<line x1="${cx}" y1="${494}" x2="${cx}" y2="${516}" stroke="${C.stroke}" stroke-width="2" stroke-dasharray="3 4"/>`;
          body += rect(cx - w / 2, 516, w, 140, { fill: "#11192d", dash: "6 5" });
          body += text(cx - w / 2 + 16, 546, "DEPENDS ON", {
            size: 12,
            weight: 700,
            fill: C.amber,
            ls: 1.5,
          });
          body += text(cx - w / 2 + 16, 576, d, {
            size: 15.5,
            maxWidth: w - 32,
            lh: 21,
          });
        });
        body += text(
          80,
          728,
          "Auditor lead times and custody onboarding often decide the final date.",
          { size: 19, weight: 600 },
        );
        return frame({
          h: 800,
          kicker: K,
          title: "Token launch phases and their dependencies",
          subtitle: "The phases overlap, but several have hard dependencies.",
          body,
        });
      },
    },

    // 10. OG -----------------------------------------------------------------
    {
      file: "how-to-launch-a-token-guide-og.webp",
      og: true,
      placement: "OG / social image (1200×630)",
      alt: "How to launch a token: five workstreams converging on the token generation event, then operations",
      svg: () => {
        let body = "";
        body += text(80, 190, "How to Launch a Token", { size: 56, weight: 700 });
        body += text(80, 254, "Step-by-Step Guide", {
          size: 56,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 302, "From token design to post-launch", {
          size: 22,
          fill: C.muted,
        });
        const lanes = ["Purpose", "Economics", "Legal", "Engineering", "Market"];
        const tx = 860,
          ty = 452;
        lanes.forEach((l, i) => {
          const y = 346 + i * 44;
          body += rect(80, y, 520, 34, { r: 17, fill: C.card2 });
          body += `<rect x="80" y="${y}" width="8" height="34" rx="4" fill="${C.amber}"/>`;
          body += text(104, y + 23, l, { size: 17, weight: 600 });
          body += path(
            [
              [602, y + 17],
              [700, y + 17],
              [tx - 64, ty],
            ],
            { noHead: true, sw: 2, color: C.amberSoft },
          );
        });
        body += `<circle cx="${tx}" cy="${ty}" r="62" fill="${C.amberDim}" stroke="${C.amber}" stroke-width="3" filter="url(#glow)"/>`;
        body += text(tx, ty + 10, "TGE", {
          size: 30,
          weight: 700,
          anchor: "middle",
          fill: C.amber,
        });
        body += arrow(tx + 66, ty, 970, ty, { sw: 2.6 });
        body += box(974, ty - 36, 150, 72, {
          title: "Operate",
          titleSize: 21,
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
