import { C, frame, box, text, pill, arrow } from "../lib.mjs";

// Service page: /services/defi-staking-distribution-architecture
// Images are written to public/images/defi-staking-distribution-architecture/.
// All numbers come from our own Hardhat measurements (package code/).
const K = "Staking Smart Contracts";

export default {
  slug: "defi-staking-distribution-architecture",
  contentDir: "defi-staking-distribution-architecture-seo",
  images: [
    // 1 ─ Hero
    {
      file: "staking-smart-contract-reward-distribution.webp",
      placement: "Hero",
      alt: "Staking smart contract reward distribution: users stake tokens into a pool; a single reward-per-token counter rises as rewards stream in, and each staker's reward is their balance times the change in that counter since their last action, so the contract pays everyone in proportion to stake and time without looping over stakers; measured gas for stake, claim and withdraw is the same at 100 and 1,000 stakers",
      svg: () => {
        let body = "";
        body += text(80, 200, "Staking smart contracts", {
          size: 50,
          weight: 700,
        });
        body += text(80, 262, "that pay everyone correctly", {
          size: 50,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 320, "One counter, any number of stakers, flat gas.", {
          size: 22,
          fill: C.muted,
        });
        ["Accumulator", "Merkle", "ve boosts"].forEach((l, i) => {
          body += pill(80 + i * 190, 380, l, { size: 15, w: 172 });
        });
        body += text(
          80,
          486,
          "Measured: stake 120,561 gas at 100 and at 1,000 stakers.",
          { size: 19, fill: C.muted },
        );
        body += text(
          80,
          522,
          "Tested: rounding, stranded remainders, idle periods, fee tokens.",
          { size: 19, fill: C.muted },
        );
        body += box(980, 150, 520, 120, {
          kicker: "REWARD PER TOKEN",
          title: "counter += rate × Δt ÷ totalStaked",
          titleSize: 22,
          accent: true,
        });
        ["Alice", "Bob", "Carol"].forEach((n, i) => {
          const x = 980 + i * 180;
          body += box(x, 360, 160, 110, {
            title: n,
            sub: "checkpoint",
            titleSize: 19,
            subSize: 14,
          });
          body += arrow(x + 80, 274, x + 80, 356, { color: C.muted });
        });
        body += box(980, 540, 520, 110, {
          kicker: "EACH USER",
          title: "reward = balance × (counter − checkpoint)",
          titleSize: 20,
        });
        body += arrow(1240, 474, 1240, 536);
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Accumulator worked example
    {
      file: "reward-per-token-accumulator-example.webp",
      placement: 'H2 "How the Reward-Per-Token Accumulator Works"',
      alt: "Worked example of the reward-per-token accumulator from our test: a pool pays 1,000 tokens over 1,000 seconds; Alice stakes 100 and is alone for the first 500 seconds, earning 500; Bob stakes 300 at second 500, so for the last 500 seconds Alice holds a quarter of the pool and earns 125 more while Bob earns 375; final rewards are Alice 625 and Bob 375, computed without looping over stakers",
      svg: () => {
        let body = "";
        const x0 = 140,
          x1 = 1460,
          y0 = 640,
          h = 380;
        const tx = (s) => x0 + ((x1 - x0) * s) / 1000;
        body += `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="${C.stroke}" stroke-width="3"/>`;
        // Alice band: full height 0-500, quarter 500-1000.
        body += `<rect x="${tx(0)}" y="${y0 - h}" width="${tx(500) - tx(0)}" height="${h}" rx="6" fill="${C.amber}" opacity="0.85"/>`;
        body += `<rect x="${tx(500)}" y="${y0 - h / 4}" width="${tx(1000) - tx(500)}" height="${h / 4}" rx="6" fill="${C.amber}" opacity="0.85"/>`;
        body += `<rect x="${tx(500)}" y="${y0 - h}" width="${tx(1000) - tx(500)}" height="${(h * 3) / 4}" rx="6" fill="${C.blue}" opacity="0.8"/>`;
        body += text(tx(250), y0 - h / 2, "Alice: 100% of pool", {
          size: 22,
          weight: 700,
          anchor: "middle",
          fill: C.bg1,
        });
        body += text(tx(250), y0 - h / 2 + 34, "earns 500", {
          size: 20,
          anchor: "middle",
          fill: C.bg1,
        });
        body += text(tx(750), y0 - h / 2 - 20, "Bob: 75% of pool", {
          size: 22,
          weight: 700,
          anchor: "middle",
          fill: C.bg1,
        });
        body += text(tx(750), y0 - h / 2 + 14, "earns 375", {
          size: 20,
          anchor: "middle",
          fill: C.bg1,
        });
        body += text(tx(750), y0 - h / 8 + 7, "Alice 25%: earns 125", {
          size: 18,
          weight: 700,
          anchor: "middle",
          fill: C.bg1,
        });
        [0, 500, 1000].forEach((s) => {
          body += text(tx(s), y0 + 36, `${s} s`, {
            size: 17,
            anchor: "middle",
            fill: C.muted,
          });
        });
        body += text(tx(500), y0 + 70, "Bob stakes 300", {
          size: 17,
          anchor: "middle",
          fill: C.blue,
        });
        body += box(x0, 740, 620, 90, {
          title: "Alice 625 · Bob 375 (exact, from the test)",
          titleSize: 20,
          accent: true,
        });
        body += text(800, 790, "1,000 tokens over 1,000 seconds", {
          size: 18,
          fill: C.muted,
        });
        return frame({
          kicker: K,
          title: "Rewards follow stake × time, with no loop",
          body,
        });
      },
    },
    // 3 ─ Gas chart
    {
      file: "staking-reward-distribution-gas-measured.webp",
      placement: 'H2 "What Each Pattern Costs in Gas"',
      alt: "Measured gas for staking reward designs on a local Hardhat network: an accumulator claim costs 92,309 gas at both 100 and 1,000 stakers; a Merkle claim costs 84,651 gas with 16 recipients, 89,197 with 1,024 and 92,193 with 16,384; a push distribution that pays every staker in one transaction costs 337,829 gas for 10 stakers, 2,910,796 for 100 and 13,570,945 for 500, about 27,000 gas per staker",
      svg: () => {
        let body = "";
        const rows = [
          ["Accumulator claim · 100 stakers", 92309, C.green],
          ["Accumulator claim · 1,000 stakers", 92309, C.green],
          ["Merkle claim · 16 recipients", 84651, C.blue],
          ["Merkle claim · 16,384 recipients", 92193, C.blue],
          ["Push payout · 10 stakers", 337829, C.red],
          ["Push payout · 100 stakers", 2910796, C.red],
          ["Push payout · 500 stakers", 13570945, C.red],
        ];
        const x0 = 600,
          maxW = 820;
        const scale = (v) =>
          Math.max(
            6,
            ((Math.log10(v) - 4) / (Math.log10(14_000_000) - 4)) * maxW,
          );
        rows.forEach(([label, v, col], i) => {
          const y = 210 + i * 86;
          body += text(570, y + 30, label, { size: 19, anchor: "end" });
          body += `<rect x="${x0}" y="${y}" width="${scale(v)}" height="44" rx="8" fill="${col}" opacity="0.85"/>`;
          body += text(x0 + scale(v) + 14, y + 30, v.toLocaleString("en-US"), {
            size: 19,
            weight: 700,
          });
        });
        body += text(
          80,
          840,
          "Log scale · Hardhat, Solidity 0.8.28, optimizer 200, OpenZeppelin 5.4.0 · our measurements",
          { size: 16, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Gas per action: flat, slow-growing, or linear",
          body,
        });
      },
    },
    // 4 ─ Precision bug
    {
      file: "staking-rewards-precision-loss.webp",
      placement: 'H3 "1. Rewards that round to zero"',
      alt: "Precision test result: a pool with 1 billion staked 18-decimal tokens paying 1,000 USDC over seven days, updated every 12 seconds; with the common 1e18 accumulator scaling the staker earned 0 over 1,300 seconds because every increment rounded to zero; with a 1e36 accumulator and a reward rate scaled by 1e18 the staker earned exactly the scheduled 2,149,470 units, about 2.15 USDC; the 1e18 version also strands 265,600 units, 0.2656 USDC, per period through integer division",
      svg: () => {
        let body = "";
        body += box(80, 200, 680, 300, {
          title: "0 USDC earned",
          sub: "1,300 s of updates, every 12 s · each increment rounded to zero · plus 0.2656 USDC stranded per period",
          titleSize: 44,
          subSize: 17,
        });
        body += text(420, 250, "1e18 SCALING (COMMON)", {
          size: 15,
          weight: 700,
          fill: C.amber,
          anchor: "middle",
          ls: 2,
        });
        body += `<rect x="80" y="200" width="10" height="300" rx="4" fill="${C.red}"/>`;
        body += box(840, 200, 680, 300, {
          title: "2,149,470 units",
          sub: "exactly the scheduled amount (≈ 2.15 USDC) · remainder below one unit",
          titleSize: 44,
          subSize: 17,
          accent: true,
        });
        body += text(1180, 250, "1e36 ACCUMULATOR + SCALED RATE", {
          size: 15,
          weight: 700,
          fill: C.amber,
          anchor: "middle",
          ls: 2,
        });
        body += text(
          800,
          600,
          "Pool: 1 billion staked tokens (18 decimals) · reward: 1,000 USDC (6 decimals) over 7 days",
          { size: 20, anchor: "middle", fill: C.muted },
        );
        body += text(
          800,
          640,
          "Risk is highest when a low-decimal reward is paid to a large-supply staking token",
          { size: 18, anchor: "middle", fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Same pool, same schedule, different arithmetic",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-defi-staking-distribution-architecture.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Staking smart contracts: reward distribution that stays correct at any size",
      svg: () => {
        let body = text(80, 200, "Staking smart contracts", {
          size: 52,
          weight: 700,
        });
        body += text(80, 264, "reward distribution", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          324,
          "Accumulator, Merkle and push designs, measured",
          { size: 22, fill: C.muted },
        );
        ["Flat gas", "Precision tested", "Solvent"].forEach((l, i) => {
          body += pill(80 + i * 320, 390, l, { size: 15, w: 300 });
        });
        return frame({
          w: 1200,
          h: 630,
          kicker: "ClickMasters Blockchain · Service",
          body,
        });
      },
    },
  ],
};
