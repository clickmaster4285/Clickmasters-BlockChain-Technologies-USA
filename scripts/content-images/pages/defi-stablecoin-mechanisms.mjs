import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Stablecoin Mechanisms";

export default {
  slug: "defi-stablecoin-mechanisms",
  contentDir: "defi-stablecoin-mechanisms-seo",
  images: [
    // 1 ─ Hero
    {
      file: "stablecoin-mechanisms-five-designs.webp",
      placement: "Hero",
      alt: "Stablecoin mechanisms: five designs and what backs one token in each: reserve-backed coins hold cash, bank deposits and short-dated Treasuries; overcollateralized CDP coins lock more crypto than the coins minted; delta-neutral synthetic dollars hold crypto hedged with short perpetual futures; yield-bearing tokenized funds hold fund shares; algorithmic coins rely mainly on a second token from the same project; every peg rests on someone being able to redeem one token for about a dollar",
      svg: () => {
        let body = "";
        body += text(80, 236, "What keeps a", { size: 50, weight: 700 });
        body += text(80, 296, "token at $1", { size: 50, weight: 700, fill: C.amber });
        body += text(80, 352, "Five stablecoin designs, what backs each one,\nand how each has lost its peg. Built, simulated\nand audited before launch.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "Audit before launch"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 280 });
        });
        const b = [
          ["Reserve-backed", "Cash, deposits, T-bills"],
          ["Overcollateralized CDP", "More crypto than coins"],
          ["Delta-neutral synthetic", "Crypto + short futures"],
          ["Tokenized fund", "Fund shares (a security)"],
          ["Algorithmic", "Mainly its own 2nd token"],
        ];
        b.forEach(([t, s], i) => {
          const y = 150 + i * 106;
          body += box(720, y, 800, 88, { title: t, sub: s, titleSize: 23, subSize: 18, accent: i === 1 });
        });
        body += text(720, 712, "Peg = redeem one token for about $1 of something", { size: 18, fill: C.muted });
        body += text(720, 746, "Rules checked 9 Dec 2026 · not legal advice", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Peg loop
    {
      file: "stablecoin-peg-arbitrage-loop.webp",
      heading: "How a Stablecoin Holds Its Peg",
      placement: 'H2 "How a Stablecoin Holds Its Peg"',
      alt: "How a stablecoin holds its peg through arbitrage: when the market price is below $1, traders buy the token cheaply and redeem it with the issuer or protocol for $1 of cash or collateral, and buying pushes the price up; when it is above $1, traders deposit $1 of cash or collateral, mint a new token and sell it, and selling pushes the price down; the loop works only while redemption is open, fast and trusted and the backing is worth at least a dollar per token; who may mint and redeem directly and where prices come from decide how it behaves under stress",
      svg: () => {
        let body = "";
        body += rect(640, 380, 320, 120, { r: 60, stroke: C.amber, fill: "#1f2033" });
        body += text(800, 432, "Market price", { size: 22, weight: 700, anchor: "middle" });
        body += text(800, 466, "target $1.00", { size: 19, fill: C.amber, anchor: "middle" });
        body += box(80, 240, 480, 200, { title: "Below $1", sub: "Buy cheap on the market,\nredeem for $1 of cash\nor collateral\n→ buying lifts the price", titleSize: 24, subSize: 18, top: true });
        body += box(1040, 240, 480, 200, { title: "Above $1", sub: "Deposit $1, mint a new\ntoken, sell it above $1\n\n→ selling lowers the price", titleSize: 24, subSize: 18, top: true });
        body += arrow(565, 340, 635, 420);
        body += arrow(1035, 340, 965, 420);
        body += rect(80, 560, 1440, 190, { r: 12, stroke: C.stroke, fill: C.bg2 });
        body += text(110, 610, "The loop holds only while:", { size: 21, weight: 700 });
        body += text(110, 650, "1. redemption is open, fast and trusted", { size: 19, fill: C.muted });
        body += text(110, 686, "2. the backing is worth at least $1 per token when people want out", { size: 19, fill: C.muted });
        body += text(110, 722, "Under stress: who may mint and redeem directly, and where prices come from", { size: 19, fill: C.muted });
        return frame({ kicker: K, title: "Arbitrage pulls the price back to $1", body });
      },
    },
    // 3 ─ Design comparison
    {
      file: "stablecoin-designs-compared.webp",
      heading: "The Five Stablecoin Designs Compared",
      placement: 'H2 "The Five Stablecoin Designs Compared"',
      alt: "Five stablecoin designs compared by backing, peg defense and main failure: reserve-backed coins such as USDC hold cash and Treasuries, are redeemed by the issuer, and break when reserves become hard to reach; overcollateralized CDP coins such as DAI, USDS and BOLD lock more crypto than they mint, defend the peg with liquidations, redemptions or a stability module, and break when collateral falls faster than liquidations; delta-neutral synthetic dollars such as USDe hedge crypto with short futures and break on negative funding, exchange failure or bad prices; tokenized funds redeem at net asset value and are usually securities; algorithmic coins such as UST relied on their own second token and collapsed in a spiral in May 2022",
      svg: () => {
        let body = "";
        const rows = [
          ["Reserve-backed", "Cash, deposits, T-bills", "Issuer redeems $1", "Reserves unreachable"],
          ["CDP", "Excess crypto collateral", "Liquidation, redemption, PSM", "Collateral falls too fast"],
          ["Delta-neutral", "Crypto + short perps", "Approved mint/redeem", "Funding, exchange, price feed"],
          ["Tokenized fund", "Fund shares or a note", "Redeem at NAV", "A security, transfer limits"],
          ["Algorithmic", "Its own second token", "Mint/burn vs token", "Spiral: backing falls too"],
        ];
        const cols = [80, 380, 760, 1140];
        ["DESIGN", "BACKING", "PEG DEFENSE", "MAIN WAY IT BREAKS"].forEach((h, i) => {
          body += text(cols[i], 225, h, { size: 15, weight: 700, fill: i === 3 ? C.muted : C.amber, ls: 2 });
        });
        rows.forEach((r, i) => {
          const y = 248 + i * 104;
          const last = i === 4;
          body += rect(70, y, 1460, 86, { r: 12, stroke: last ? C.stroke : C.stroke, fill: last ? C.card : C.bg2, dash: last ? "6 5" : undefined });
          r.forEach((c, j) => {
            body += text(cols[j], y + 52, c, { size: j === 0 ? 22 : 19, weight: j === 0 ? 700 : 400, fill: j === 0 ? C.text : j === 3 ? C.muted : C.text });
          });
        });
        body += text(80, 800, "Examples: USDC; DAI/USDS, BOLD, crvUSD; USDe; tokenized Treasury funds; UST (collapsed May 2022). No relationship with any.", { size: 16, fill: C.muted });
        return frame({ kicker: K, title: "Five designs, five ways to break", body });
      },
    },
    // 4 ─ Failure timeline
    {
      file: "stablecoin-depeg-events-timeline.webp",
      heading: "How Stablecoins Have Lost Their Peg",
      placement: 'H2 "How Stablecoins Have Lost Their Peg"',
      alt: "Stablecoin failures by date and what each taught: March 2020, MakerDAO liquidation auctions cleared at zero bids during network congestion, so liquidations need to settle instantly and be tested under high gas; May 2022, UST and LUNA collapsed because the backing was the project's own token, so backing must be external; March 2023, USDC fell to about $0.88 while $3.3 billion of reserves sat at Silicon Valley Bank and DAI followed through its stability module, so reserves must be spread and module exposure capped; 2025, Liquity V2 Stability Pools were withdrawn and redeployed after a flaw was found, so launch with audits, caps and a pause path; October 2025, USDe traded at about $0.65 on one exchange while on-chain markets held near $1, so price from several sources",
      svg: () => {
        let body = "";
        const ev = [
          ["Mar 2020", "MakerDAO", "Zero-bid auctions\nin congestion", "Instant-settling\nliquidations"],
          ["May 2022", "UST / LUNA", "Own token as\nbacking spiraled", "External\ncollateral only"],
          ["Mar 2023", "USDC, DAI", "$3.3B reserves\nat failed bank", "Spread reserves;\ncap PSM exposure"],
          ["2025", "Liquity V2", "Flaw found;\npools redeployed", "Audit, caps,\npause path"],
          ["Oct 2025", "USDe", "~$0.65 on one\nexchange only", "Several price\nsources"],
        ];
        const w = 262, gap = 32;
        body += rect(80, 300, 1440, 4, { r: 2, stroke: C.stroke, fill: C.stroke });
        ev.forEach(([d, who, what, lesson], i) => {
          const x = 80 + i * (w + gap);
          body += numCircle(x + 30, 302, i + 1);
          body += text(x + 70, 312, d, { size: 20, weight: 700, fill: C.amber });
          body += box(x, 350, w, 200, { title: who, sub: what, titleSize: 22, subSize: 18, top: true });
          body += rect(x, 580, w, 140, { r: 12, stroke: C.amber, fill: "#1f2033" });
          body += text(x + 20, 620, "Design lesson", { size: 15, weight: 700, fill: C.amber, ls: 1 });
          body += text(x + 20, 656, lesson, { size: 18, fill: C.text, lh: 26 });
        });
        body += text(80, 790, "Sources and dates on the page (SEC, Circle, Sky, Liquity, Ethena docs; checked 9 Dec 2026).", { size: 16, fill: C.muted });
        return frame({ kicker: K, title: "What each stablecoin failure taught", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-defi-stablecoin-mechanisms.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Stablecoin mechanisms: how reserve-backed, CDP, delta-neutral and algorithmic stablecoins hold their peg",
      svg: () => {
        let body = text(80, 220, "Stablecoin", { size: 54, weight: 700 });
        body += text(80, 286, "Mechanisms", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "How each design holds its peg, and how each has failed", { size: 22, fill: C.muted });
        ["Reserve-backed", "CDP", "Delta-neutral", "Algorithmic", "GENIUS Act 2027"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
