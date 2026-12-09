import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "REIT Tokenization";

export default {
  slug: "blockchain-reit-tokenization",
  contentDir: "blockchain-reit-tokenization-seo",
  images: [
    // 1 ─ Hero
    {
      file: "reit-tokenization-share-token-register.webp",
      placement: "Hero",
      alt: "REIT tokenization: shares of a private, Regulation A or non-traded REIT issued as tokens, with four parts around the share token: the transfer agent's investor register that maps wallets to investors and stays the controlling record; ownership rules that enforce the charter's ownership limit per investor and track the 100-holder count; NAV and distribution records with record-date snapshots; and a capped redemption queue the board controls; the token changes how shares are recorded, not the REIT's tax or securities position",
      svg: () => {
        let body = "";
        body += text(80, 236, "Tokenized REIT shares,", { size: 50, weight: 700 });
        body += text(80, 296, "same REIT rules", { size: 50, weight: 700, fill: C.amber });
        body += text(80, 352, "A share token for private, Regulation A and\nnon-traded REITs, kept in step with the\ntransfer agent's register.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "You own code + investor data"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 300 });
        });
        const b = [
          ["Investor register", "Wallets mapped to investors;\ntransfer agent controls it"],
          ["Ownership rules", "Charter limit per investor;\n100-holder count"],
          ["NAV + distributions", "Dated NAV; record-date\nsnapshots; same rate per class"],
          ["Redemption queue", "Capped program the\nboard controls"],
        ];
        b.forEach(([t, s], i) => {
          const x = 720 + (i % 2) * 420;
          const y = 200 + Math.floor(i / 2) * 200;
          body += box(x, y, 390, 170, { title: t, sub: s, titleSize: 24, subSize: 18, accent: i === 1 });
        });
        body += text(720, 640, "The token records the shares; it does not change REIT status", { size: 18, fill: C.muted });
        body += text(720, 676, "Rules checked 9 Dec 2026 · not legal or tax advice", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Ownership limits and the 100-holder test
    {
      file: "reit-ownership-limit-100-holder-checks.webp",
      heading: "Ownership Limits and the 100-Holder Test in the Token",
      placement: 'H2 "Ownership Limits and the 100-Holder Test in the Token"',
      alt: "How a REIT share token enforces the ownership tests: the 5/50 test, where five or fewer individuals may not own more than 50% by value in the last half of the year, is protected by the charter's ownership limit, typically 9.8%, counted per investor across all wallets and checked on every issue and transfer, with board waivers recorded per investor and family or entity attribution reviewed off-chain by the transfer agent and counsel; the 100-holder test, 100 or more holders for 335 days of the year across all classes, is tracked daily with alerts and history, often met with a preferred class held by more than 100 investors; neither test applies in the first REIT year",
      svg: () => {
        let body = "";
        // Left: 5/50
        body += rect(80, 210, 700, 560, { r: 14, stroke: C.amber, fill: "#1f2033" });
        body += text(110, 262, "5/50 test", { size: 28, weight: 700, fill: C.amber });
        body += text(110, 300, "5 or fewer individuals: max 50% by value,\nlast half of the taxable year", { size: 18, fill: C.muted, lh: 27 });
        const l = [
          "Charter ownership limit, typically 9.8%",
          "Counted per investor across all wallets",
          "Checked on every issue and transfer",
          "Board waivers recorded per investor",
          "Family and entity attribution: off-chain",
          "Passive breach: flagged, handled by TA",
        ];
        l.forEach((s, i) => {
          body += numCircle(130, 396 + i * 60, i + 1, { r: 16 });
          body += text(162, 403 + i * 60, s, { size: 19, fill: C.text });
        });
        // Right: 100 holders
        body += rect(820, 210, 700, 560, { r: 14, stroke: C.stroke, fill: C.card });
        body += text(850, 262, "100-holder test", { size: 28, weight: 700 });
        body += text(850, 300, "100 or more holders for 335 days\nof the taxable year, all classes counted", { size: 18, fill: C.muted, lh: 27 });
        const r = [
          "Live holder count across classes",
          "Alerts well before it nears 100",
          "Daily history for the accountants",
          "Often met with a preferred class of 100+ holders",
        ];
        r.forEach((s, i) => {
          body += text(850, 403 + i * 52, "•  " + s, { size: 19, fill: C.text });
        });
        body += text(850, 700, "Neither test applies in the first REIT year", { size: 18, weight: 600, fill: C.amber });
        body += text(80, 830, "IRC 856(a)(5), (a)(6), (b), (h); 542(a)(2). Checked 9 Dec 2026. Not tax advice.", { size: 17, fill: C.dim });
        return frame({ kicker: K, title: "Two ownership tests, enforced in two layers", body });
      },
    },
    // 3 ─ Register
    {
      file: "reit-transfer-agent-register-reconciliation.webp",
      heading: "Transfer Agent Records and the On-Chain Register",
      placement: 'H2 "Transfer Agent Records and the On-Chain Register"',
      alt: "Tokenized REIT register flow in five steps: the transfer agent registers each investor and links their wallets; shares are issued, transferred and cancelled on-chain under the token's rules; an indexer reads every on-chain event; a daily reconciliation compares chain balances with the transfer agent's register and stops dealing on any difference until the agent clears it; and record-date snapshots feed distributions, votes, the 100-holder history and the year-end actual-owner demand letters; under the issuer-integrated model the on-chain transfer is the transfer of the security, otherwise the off-chain register stays official",
      svg: () => {
        let body = "";
        const steps = [
          ["Register", "TA links investor\nIDs and wallets;\nPII off-chain"],
          ["On-chain events", "Issue, transfer,\nfreeze, cancel\nunder token rules"],
          ["Indexer", "Reads every\nevent, read-only"],
          ["Reconcile daily", "Chain vs register;\ndealing stops on\nany difference"],
          ["Record dates", "Distributions,\nvotes, holder count,\ndemand letters"],
        ];
        const w = 262, gap = 32;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          const y = 300;
          body += numCircle(x + 30, y - 30, i + 1);
          body += box(x, y, w, 220, { title: t, sub: s, titleSize: 22, subSize: 17, top: true, accent: i === 3 });
          if (i < 4) body += arrow(x + w + 3, y + 110, x + w + gap - 3, y + 110);
        });
        body += rect(80, 590, 700, 170, { r: 12, stroke: C.amber, fill: "#1f2033" });
        body += text(110, 638, "Issuer-integrated model", { size: 22, weight: 700, fill: C.amber });
        body += text(110, 678, "The on-chain transfer is the transfer\nof the security (SEC staff, Jan 2026)", { size: 18, fill: C.text, lh: 28 });
        body += rect(820, 590, 700, 170, { r: 12, stroke: C.stroke, fill: C.card, dash: "6 5" });
        body += text(850, 638, "Not integrated", { size: 22, weight: 700 });
        body += text(850, 678, "Off-chain register stays official; a token\ntransfer is an instruction the TA records", { size: 18, fill: C.muted, lh: 28 });
        return frame({ kicker: K, title: "One official register, reconciled with the chain", body });
      },
    },
    // 4 ─ NAV, distributions, redemptions
    {
      file: "reit-nav-distribution-redemption-cycles.webp",
      heading: "NAV, Distributions and Redemptions",
      placement: 'H2 "NAV, Distributions and Redemptions"',
      alt: "Three cycles in a tokenized REIT and who decides each: NAV per share is set by the valuation advisor and fund administrator and recorded with its date, method and approval, and stale NAV blocks pricing; distributions are declared by the board per share and class with a record date, paid from a record-date snapshot at the same rate for every share in a class, with reinvestment where offered and declaration, record and payment dates stored apart; redemptions follow the board's capped repurchase program: requests lock shares, the window closes against monthly and quarterly caps, oversubscribed requests are prorated, filled shares are priced at NAV, cancelled and paid, and the board can suspend the program; on-demand redemption is avoided because it can make shares redeemable securities",
      svg: () => {
        let body = "";
        const cols = [
          ["NAV per share", "Valuation advisor +\nfund administrator", ["Dated, with method and approval", "Stale NAV blocks pricing", "Broker statement value (FINRA 2231)"]],
          ["Distributions", "Board declares per\nshare and class", ["Record-date snapshot", "Same rate per share in a class", "Reinvestment plan", "Three dates stored apart"]],
          ["Redemptions", "Board's capped\nrepurchase program", ["Request locks shares", "Window vs caps", "Prorate if oversubscribed", "Price at NAV, cancel, pay", "Board can suspend"]],
        ];
        cols.forEach(([t, who, items], i) => {
          const x = 80 + i * 490;
          body += rect(x, 210, 460, 560, { r: 14, stroke: i === 2 ? C.amber : C.stroke, fill: i === 2 ? "#1f2033" : C.card });
          body += text(x + 30, 262, t, { size: 28, weight: 700, fill: i === 2 ? C.amber : C.text });
          body += text(x + 30, 302, who, { size: 18, fill: C.muted, lh: 27 });
          items.forEach((s, j) => {
            body += text(x + 30, 400 + j * 56, "•  " + s, { size: 19, fill: C.text });
          });
        });
        body += text(80, 830, "No on-demand redemption: it can make shares redeemable securities (15 U.S.C. 80a-2(a)(32), 80a-3(c)(5)).", { size: 17, fill: C.dim });
        return frame({ kicker: K, title: "Who decides, and what the platform records", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-reit-tokenization.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "REIT tokenization: tokenized shares for private and non-traded REITs with transfer agent records, ownership limits, NAV, distributions and redemptions",
      svg: () => {
        let body = text(80, 220, "REIT", { size: 54, weight: 700 });
        body += text(80, 286, "Tokenization", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Tokenized shares for private and non-traded REITs", { size: 22, fill: C.muted });
        ["Transfer agent register", "5/50 + 100-holder", "NAV", "Distributions", "Redemptions"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
