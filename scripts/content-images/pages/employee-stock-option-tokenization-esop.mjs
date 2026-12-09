import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "ESOP Tokenization";

export default {
  slug: "employee-stock-option-tokenization-esop",
  contentDir: "employee-stock-option-tokenization-esop-seo",
  images: [
    // 1 ─ Hero
    {
      file: "esop-tokenization-equity-records.webp",
      placement: "Hero",
      alt: "Employee stock option tokenization for US companies: three things can be tokenized: the stock ledger, kept on a distributed network as Delaware section 224 has allowed since 2017; the plan records, meaning grants, vesting, exercises and cancellations; and token grants of a network's own token for crypto-native teams; the same securities and tax rules apply on-chain as off-chain, including Rule 701, 409A, ISO limits, 83(b) and resale restrictions",
      svg: () => {
        let body = "";
        body += text(80, 236, "Same equity,", { size: 50, weight: 700 });
        body += text(80, 296, "a better record", { size: 50, weight: 700, fill: C.amber });
        body += text(80, 352, "Stock ledger, option and RSU grants, vesting,\nexercise and token grants, kept in step with the\nplan, the board and the rules behind them.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "You own code, keys + data"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 280 });
        });
        const b = [
          ["Stock ledger", "Issues, transfers and\ncancellations (DGCL §224)"],
          ["Plan records", "Grants, vesting,\nexercises, cancellations"],
          ["Token grants", "Network tokens released\non a vesting schedule"],
        ];
        b.forEach(([t, s], i) => {
          body += box(720, 170 + i * 150, 800, 128, { title: t, sub: s, titleSize: 24, subSize: 18, accent: i === 0 });
        });
        body += text(720, 652, "Rule 701 · 409A · ISO $100,000 · 83(b) · Rule 144", { size: 18, fill: C.muted });
        body += text(720, 688, "Rules checked 9 Dec 2026 · not legal or tax advice", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ On-chain vs off-chain
    {
      file: "esop-on-chain-vs-off-chain-records.webp",
      heading: "What Goes On-Chain and What Stays Off-Chain",
      placement: 'H2 "What Goes On-Chain and What Stays Off-Chain"',
      alt: "Which employee equity records go on a blockchain: share issues, transfers and cancellations, and each grant's ID, units, vesting start, cliff and end date go on the ledger, permissioned or as references without names; strike prices and valuation references stay on a permissioned ledger or off-chain with only a hash on-chain; names, addresses, tax IDs and employment status stay in HR and payroll systems; plan documents, grant agreements, board consents and 409A reports stay in a document store linked by hash; Rule 701 totals, ISO splits and 83(b) status are computed off-chain and reviewed by counsel",
      svg: () => {
        let body = "";
        body += text(80, 225, "ON THE LEDGER", { size: 15, weight: 700, fill: C.amber, ls: 2 });
        body += text(820, 225, "OFF-CHAIN (HASH ON THE LEDGER AT MOST)", { size: 15, weight: 700, fill: C.muted, ls: 2 });
        const on = [
          ["Share issues, transfers, cancellations", "Holder references, not names"],
          ["Grant ID, units, vesting dates", "Keyed by a hash of the grant"],
          ["Transfer rules", "Default deny, holding periods"],
        ];
        const off = [
          ["Strike price + 409A reference", "Confidential pay data"],
          ["Names, tax IDs, employment status", "HR and payroll systems"],
          ["Plan, grant agreements, consents", "Document store, linked by hash"],
          ["Rule 701 totals, ISO split, 83(b)", "Computed, reviewed by counsel"],
        ];
        on.forEach(([t, s], i) => {
          const y = 250 + i * 118;
          body += rect(80, y, 700, 100, { r: 12, stroke: C.amber, fill: "#1f2033" });
          body += text(104, y + 42, t, { size: 21, weight: 700 });
          body += text(104, y + 76, s, { size: 18, fill: C.muted });
        });
        off.forEach(([t, s], i) => {
          const y = 250 + i * 118;
          body += rect(820, y, 700, 100, { r: 12, stroke: C.stroke, fill: C.card, dash: "6 5" });
          body += text(844, y + 42, t, { size: 21, weight: 700 });
          body += text(844, y + 76, s, { size: 18, fill: C.muted });
        });
        body += text(80, 640, "A public chain is readable by anyone:", { size: 20, weight: 600 });
        body += text(80, 676, "grant sizes and strike prices\nwould become public and permanent.", { size: 18, fill: C.muted, lh: 28 });
        body += text(80, 790, "Delaware §224 requires a ledger that can produce the stockholder list and record every transfer. Not legal advice.", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "Ownership on the ledger, people and prices off it", body });
      },
    },
    // 3 ─ Exercise flow
    {
      file: "tokenized-option-vesting-exercise-flow.webp",
      heading: "Vesting, Cliffs and Exercise Flows",
      placement: 'H2 "Vesting, Cliffs and Exercise Flows"',
      alt: "Exercise flow for a tokenized employee stock option in six steps: the board approves the grant; the grant record stores units, vesting dates, the strike price and the 409A valuation it rests on, and updates Rule 701 usage and the ISO $100,000 test; units vest on the plan's schedule after the cliff; the employee requests an exercise and the system checks expiry, the post-termination window and, above $10 million of Rule 701 sales, delivery of the disclosure package; the employee pays and payroll withholds tax where required; shares are recorded in the stock ledger as restricted securities with the acquisition date, and an early exercise flags the 30-day 83(b) deadline",
      svg: () => {
        let body = "";
        const steps = [
          ["Board approval", "Grant approved;\nconsent linked"],
          ["Grant record", "Units, dates, strike,\n409A reference;\nRule 701 + ISO test"],
          ["Vesting", "Cliff, then the\nplan's schedule"],
          ["Exercise check", "Expiry, exit window,\n701 disclosure\nabove $10M"],
          ["Pay + withhold", "Exercise price;\npayroll withholds\nwhere required"],
          ["Share issue", "Restricted flag,\nacquisition date;\n83(b) if unvested"],
        ];
        const w = 220, gap = 24;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          const y = 300;
          body += numCircle(x + 30, y - 30, i + 1);
          body += box(x, y, w, 175, { title: t, sub: s, titleSize: 21, subSize: 16, top: true, accent: i === 3 });
          if (i < 5) body += arrow(x + w + 2, y + 88, x + w + gap - 2, y + 88);
        });
        body += rect(80, 600, 1440, 150, { r: 12, stroke: C.stroke, fill: C.bg2 });
        body += text(110, 650, "When employment ends: unvested units are cancelled; vested options stay exercisable for the plan's window.", { size: 19, weight: 600 });
        body += text(110, 690, "ISO treatment generally needs exercise within 3 months of leaving (IRC 422(a)(2)).", { size: 18, fill: C.muted });
        body += text(110, 726, "ISOs cannot be transferable (IRC 422(b)(5)), so an ISO token must not move freely.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "A tokenized option, from grant to shares", body });
      },
    },
    // 4 ─ Token grants
    {
      file: "employee-token-grant-vesting-tax.webp",
      heading: "Token Grants for Crypto-Native Teams",
      placement: 'H2 "Token Grants for Crypto-Native Teams"',
      alt: "Token grants for crypto-native teams: the company funds a vesting contract; nothing vests before the cliff, then tokens vest linearly to the end date; each release to the employee is income at fair market value in US dollars and, for employees, wages subject to withholding and Form W-2 reporting; when employment ends, the grant is ended, vested tokens stay claimable and unvested tokens return to the treasury; whether the grant is a securities offering is for counsel, and the March 2026 SEC and CFTC release does not change existing positions on employee compensation",
      svg: () => {
        let body = "";
        // timeline
        const x0 = 120, x1 = 1480, yb = 520;
        body += rect(x0, yb, x1 - x0, 4, { r: 2, stroke: C.stroke, fill: C.stroke });
        const cliffX = x0 + (x1 - x0) * 0.25;
        body += `<polyline points="${x0},${yb} ${cliffX},${yb} ${cliffX},${yb - 75} ${x1},${yb - 300}" fill="none" stroke="${C.amber}" stroke-width="5"/>`;
        body += text(x0, yb + 40, "Grant start", { size: 18, fill: C.muted });
        body += text(cliffX - 40, yb + 40, "Cliff", { size: 18, fill: C.amber, weight: 700 });
        body += text(x1 - 140, yb + 40, "Fully vested", { size: 18, fill: C.muted });
        body += text(x0, 250, "Vested tokens", { size: 18, fill: C.muted });
        body += text(x0, 290, "Nothing before the cliff, then linear to the end date", { size: 22, weight: 700 });
        const cards = [
          ["Each release", "Income at fair market value in\nUS dollars; for employees, wages\nwith withholding and a W-2"],
          ["Grant ended", "Vested tokens stay claimable;\nunvested tokens return\nto the treasury"],
          ["Securities status", "Counsel decides; the March 2026\nrelease leaves compensation\npositions unchanged"],
        ];
        cards.forEach(([t, s], i) => {
          body += box(80 + i * 490, 610, 460, 170, { title: t, sub: s, titleSize: 22, subSize: 17, accent: i === 0 });
        });
        return frame({ kicker: K, title: "Token grants: vesting, tax and leaving", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-employee-stock-option-tokenization-esop.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Employee stock option tokenization: on-chain equity records, vesting and token grants for US companies",
      svg: () => {
        let body = text(80, 220, "ESOP", { size: 54, weight: 700 });
        body += text(80, 286, "Tokenization", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "On-chain equity records, vesting and token grants", { size: 22, fill: C.muted });
        ["Stock ledger", "Options + RSUs", "Vesting", "Token grants", "US rules"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
