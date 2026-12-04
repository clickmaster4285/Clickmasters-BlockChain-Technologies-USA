import { C, frame, box, text, pill, arrow } from "../lib.mjs";

const K = "Case study · DeFi lending protocol";

export default {
  slug: "case-studies",
  contentDir: "case-study-defi-lending-protocol-seo",
  images: [
    {
      file: "defi-lending-stress-test-before-after-fix.webp",
      placement: 'H2 "The Pre-Launch Finding That Changed the Design"',
      alt: "Stress test of a DeFi lending protocol under a 40% ETH drop in four hours: the proposed design (140% collateral ratio, flat 5% liquidation bonus) left $3.2 million of bad debt by week 3; the revised design (150% ETH and 160% WBTC ratios, tiered 5/8/12% bonus, 50% close factor) liquidated every position in time with zero bad debt",
      svg: () => {
        let body = pill(80, 200, "PROPOSED DESIGN", { size: 15, w: 680, ls: 2, color: C.red, fill: "rgba(248,113,113,0.08)" });
        body += pill(840, 200, "REVISED DESIGN", { size: 15, w: 680, ls: 2, color: C.green, fill: "rgba(52,211,153,0.08)" });
        const left = [["Collateral ratio", "140% for all collateral"], ["Liquidation bonus", "Flat 5%"], ["Under a 40% drop in 4 hours", "$3.2M bad debt by week 3"]];
        const right = [["Collateral ratio", "150% ETH · 160% WBTC"], ["Liquidation bonus", "Tiered 5% · 8% · 12%, 50% close factor"], ["Under a 40% drop in 4 hours", "Every position liquidated: zero bad debt"]];
        left.forEach(([t, s], i) => (body += box(80, 260 + i * 160, 680, 140, { title: t, sub: s, align: "left", titleSize: 20, subSize: 22, pad: 28, stroke: i === 2 ? C.red : undefined })));
        right.forEach(([t, s], i) => (body += box(840, 260 + i * 160, 680, 140, { title: t, sub: s, align: "left", titleSize: 20, subSize: 22, pad: 28, stroke: i === 2 ? C.green : undefined, accent: i === 2 })));
        body += arrow(770, 410, 830, 410);
        return frame({ kicker: K, title: "Stress test before and after the fix", body });
      },
    },
    {
      file: "defi-lending-tiered-liquidation-bonus.webp",
      placement: 'H2 "The Fix: Tiered Liquidation Bonuses and Higher Collateral Ratios"',
      alt: "Tiered liquidation bonus by health factor: 5% between 0.9 and 1.0, 8% between 0.8 and 0.9, and 12% below 0.8, so liquidators clear the riskiest positions first",
      svg: () => {
        const tiers = [["0.9 – 1.0", "5%", "Normal liquidations", 220], ["0.8 – 0.9", "8%", "Deeper positions pay more", 330], ["Below 0.8", "12%", "Riskiest positions cleared first", 470]];
        let body = text(80, 230, "Health factor", { size: 18, fill: C.muted });
        tiers.forEach(([hf, b, s, h], i) => {
          const x = 120 + i * 470, base = 760;
          body += box(x, base - h, 400, h, { title: b, sub: s, titleSize: 56, subSize: 19, accent: i === 2 });
          body += text(x + 200, base + 40, hf, { size: 22, weight: 700, anchor: "middle", fill: C.amber });
        });
        return frame({ kicker: K, title: "Liquidation bonus rises with risk", body });
      },
    },
    {
      file: "defi-lending-oracle-circuit-breaker.webp",
      placement: 'H3 "Oracle and circuit breaker"',
      alt: "Oracle and circuit breaker flow: Chainlink price feed, a staleness check that rejects prices older than one hour, and a 15% hourly deviation check that pauses new borrowing while liquidations continue",
      svg: () => {
        const steps = [["Chainlink feed", "ETH and WBTC prices"], ["Staleness check", "Reject prices older than 1 hour"], ["Deviation check", "Price moved > 15% in an hour?"]];
        let body = "";
        steps.forEach(([t, s], i) => {
          body += box(80 + i * 500, 300, 440, 150, { title: t, sub: s, titleSize: 24, subSize: 18, accent: i === 0 });
          if (i < 2) body += arrow(80 + i * 500 + 446, 375, 80 + (i + 1) * 500 - 6, 375);
        });
        body += box(580, 560, 440, 150, { title: "Pause new borrowing", sub: "Stops risky positions at bad prices", titleSize: 24, subSize: 18, stroke: C.red });
        body += box(1080, 560, 440, 150, { title: "Liquidations keep running", sub: "Never paused, so bad debt cannot build", titleSize: 24, subSize: 18, stroke: C.green, accent: true });
        body += arrow(1300, 456, 800, 552, { color: C.red });
        body += arrow(1300, 456, 1300, 552, { color: C.green });
        return frame({ kicker: K, title: "Oracle checks and the circuit breaker", body });
      },
    },
  ],
};
