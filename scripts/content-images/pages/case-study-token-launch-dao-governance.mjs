import { C, frame, box, text, pill, arrow } from "../lib.mjs";

const K = "Case study · Token launch and DAO governance";

export default {
  slug: "case-studies",
  contentDir: "case-study-token-launch-dao-governance-seo",
  images: [
    {
      file: "token-dao-supply-allocation.webp",
      placement: 'H2 "The Tokenomics Design"',
      alt: "Fixed supply of 100 million governance tokens: community 40% (airdrop 24 million, liquidity mining 8 million over 24 months, grants 8 million), treasury 25%, team 15% with 4-year vesting and a 12-month cliff, investors 15% with 3-year vesting and a 6-month cliff, ecosystem incentives 5%",
      svg: () => {
        let body = text(80, 205, "100,000,000 tokens · fixed supply · no inflationary emission", { size: 22, fill: C.muted });
        const segs = [["Community", 40, C.amber], ["Treasury", 25, C.blue], ["Team", 15, C.green], ["Investors", 15, C.red], ["Eco", 5, C.muted]];
        let x = 80;
        const W = 1440;
        segs.forEach(([l, p, col]) => {
          const w = (W * p) / 100;
          body += `<rect x="${x + 2}" y="240" width="${w - 4}" height="110" rx="10" fill="${col}" fill-opacity="0.16" stroke="${col}" stroke-width="2"/>`;
          body += text(x + w / 2, 288, `${p}%`, { size: 32, weight: 700, anchor: "middle", fill: col });
          body += text(x + w / 2, 324, l, { size: 19, weight: 600, anchor: "middle" });
          x += w;
        });
        // community breakdown
        const cw = (W * 40) / 100;
        const parts = [["Airdrop", "24M · by usage points", 60], ["Liquidity mining", "8M · 24 months", 20], ["Grants", "8M · in treasury", 20]];
        let cx = 80;
        body += text(80, 405, "COMMUNITY SPLIT", { size: 14, weight: 700, fill: C.amber, ls: 2 });
        parts.forEach(([t, s, p], i) => {
          body += box(80, 425 + i * 125, 580, 110, { title: `${t} · ${p}%`, sub: s, align: "left", titleSize: 21, subSize: 17, pad: 24, stroke: C.amber });
        });
        const vest = [["Team · 15%", "4-year vesting, 12-month cliff"], ["Investors · 15%", "3-year vesting, 6-month cliff + extra 6-month lock on 50%"], ["Treasury · 25%", "Controlled by governance; 2% of its USDC reserved for buy-backs"]];
        vest.forEach(([t, s], i) => {
          body += box(700, 425 + i * 125, 820, 110, { title: t, sub: s, align: "left", titleSize: 21, subSize: 17, pad: 24, stroke: i === 1 ? C.amber : undefined });
        });
        return frame({ kicker: K, title: "Supply, allocation and vesting", body });
      },
    },
    {
      file: "token-dao-unlock-stress-test.webp",
      placement: 'H2 "The Sell-Pressure Stress Test"',
      alt: "Sell-pressure stress test: at a 60% token price decline, early investor selling would exceed daily buy demand by about three times once investor tokens unlocked; mitigations were an extra 6-month lock-up on 50% of the investor allocation and a buy-back fund of 2% of treasury USDC that activates below 0.6 times the 30-day VWAP",
      svg: () => {
        let body = pill(80, 200, "SCENARIO: PRICE −60% FROM LAUNCH", { size: 15, w: 1440, ls: 2, color: C.red, fill: "rgba(248,113,113,0.08)" });
        body += text(80, 300, "Daily flow once investor tokens unlock", { size: 22, weight: 600 });
        body += `<rect x="80" y="330" width="660" height="70" rx="8" fill="${C.red}" fill-opacity="0.18" stroke="${C.red}" stroke-width="2"/>`;
        body += text(100, 375, "Investor selling ≈ 3×", { size: 22, weight: 700, fill: C.red });
        body += `<rect x="80" y="420" width="220" height="70" rx="8" fill="${C.green}" fill-opacity="0.16" stroke="${C.green}" stroke-width="2"/>`;
        body += text(100, 465, "Buy demand 1×", { size: 20, weight: 700, fill: C.green });
        body += text(80, 560, "Without changes, a falling price would", { size: 19, fill: C.muted });
        body += text(80, 588, "have met a wave of unlocked supply.", { size: 19, fill: C.muted });
        body += arrow(780, 410, 860, 410);
        body += box(880, 260, 640, 200, { kicker: "MITIGATION 1", title: "Extra investor lock-up", sub: "50% of the investor allocation stays locked 6 more months after the cliff", titleSize: 26, subSize: 18, align: "left", pad: 28, accent: true });
        body += box(880, 490, 640, 220, { kicker: "MITIGATION 2", title: "Automatic buy-back fund", sub: "2% of treasury USDC; activates when price < 0.6 × 30-day VWAP", titleSize: 26, subSize: 18, align: "left", pad: 28, accent: true });
        return frame({ kicker: K, title: "Stress-testing the unlock schedule", body });
      },
    },
    {
      file: "token-dao-governance-flow.webp",
      placement: 'H2 "Governance Contracts"',
      alt: "On-chain governance flow: a holder with 0.1% of supply (100,000 tokens) makes a proposal, voting runs for three days with a 4% quorum (4 million tokens), and a passed proposal waits 48 hours in a TimelockController before execution; built on OpenZeppelin Governor and ERC20Votes",
      svg: () => {
        const steps = [["Propose", "Needs 0.1% of supply (100,000 tokens)"], ["Vote", "3-day voting period"], ["Quorum", "4% of supply (4,000,000 tokens)"], ["Timelock", "48 hours before execution"], ["Execute", "Change applied on-chain"]];
        let body = "";
        steps.forEach(([t, s], i) => {
          const x = 80 + i * 296;
          body += box(x, 320, 256, 200, { kicker: `STEP ${i + 1}`, title: t, sub: s, titleSize: 26, subSize: 17, pad: 16, accent: i === 3 });
          if (i < 4) body += arrow(x + 260, 420, x + 292, 420);
        });
        body += text(80, 620, "ERC-20 + ERC20Votes token · OpenZeppelin Governor · TimelockController", { size: 20, fill: C.muted });
        body += text(80, 660, "First 6 months: 8 proposals, 7 reached quorum", { size: 24, weight: 700, fill: C.amber });
        return frame({ kicker: K, title: "From proposal to execution", body });
      },
    },
  ],
};
