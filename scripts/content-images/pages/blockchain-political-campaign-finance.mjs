import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Blockchain Campaign Finance";

export default {
  slug: "blockchain-political-campaign-finance",
  contentDir: "blockchain-political-campaign-finance-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-campaign-finance-contribution-controls.webp",
      placement: "Hero",
      alt: "Blockchain campaign finance for US campaign committees, PACs and their vendors: every crypto contribution passes four controls before it counts — the contributor is identified before a one-time deposit address is issued, the contribution is valued in dollars at receipt, it is aggregated with the same person's card and check gifts against the limits and screened for prohibited sources, and it is reported like an in-kind contribution and sold before anything is spent; contributor data stays in the committee's systems and only record hashes go on a ledger",
      svg: () => {
        let body = "";
        body += text(80, 236, "A crypto contribution", { size: 48, weight: 700 });
        body += text(80, 300, "is still a contribution", { size: 48, weight: 700, fill: C.amber });
        body += text(80, 356, "Identification, limits, source checks and\nreporting for campaign committees, PACs\nand the vendors that serve them.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "You own code, keys + data"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 280 });
        });
        const b = [
          ["Identify first", "Name, address,\noccupation, employer\nbefore an address"],
          ["Value at receipt", "Dollar value when\nit arrives, rate\nand source kept"],
          ["Limits + sources", "One person across\ncard, check, crypto;\nflags held"],
          ["Report + sell", "In-kind entry,\nsold before any\nspending"],
        ];
        b.forEach(([t, s], i) => {
          const x = 720 + (i % 2) * 420;
          const y = 190 + Math.floor(i / 2) * 210;
          body += box(x, y, 390, 180, { title: t, sub: s, titleSize: 24, subSize: 18, accent: i === 0 });
        });
        body += text(720, 650, "Your treasurer and counsel decide; the system applies it", { size: 18, fill: C.muted });
        body += text(720, 686, "Rules checked 9 Dec 2026 · nonpartisan · not legal advice", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Six steps
    {
      file: "crypto-campaign-contribution-six-steps.webp",
      heading: "Accepting Crypto Contributions Step by Step",
      placement: 'H2 "Accepting Crypto Contributions Step by Step"',
      alt: "Accepting a crypto campaign contribution in six steps: identify the contributor first with name, mailing address, occupation, employer and attestations; issue a one-time deposit address linked to that person; value the contribution at market value when received, keeping the rate, its source, the time and the transaction hash; check it against the person's other contributions and the limits and screen for prohibited sources; hold it in the committee wallet, convert it through a processor or refund the excess in dollars, and sell before spending; and report it like an in-kind contribution with an offsetting memo, then report the sale as a separate receipt. Based on FEC Advisory Opinion 2014-02 and FEC guidance",
      svg: () => {
        let body = "";
        const steps = [
          ["Identify", "Name, address,\noccupation,\nemployer +\nattestations"],
          ["One address", "One-time deposit\naddress linked\nto that person"],
          ["Value", "Market value at\nreceipt; rate,\nsource, time,\ntx hash"],
          ["Check", "Aggregate with\nother gifts;\nlimits + source\nscreening"],
          ["Hold or convert", "Wallet or\nprocessor; refund\nexcess in $;\nsell first"],
          ["Report", "In-kind entry +\nmemo; sale as\nseparate receipt"],
        ];
        const w = 218, gap = 26;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          const y = 300;
          body += numCircle(x + 30, y - 30, i + 1);
          body += box(x, y, w, 250, { title: t, sub: s, titleSize: 21, subSize: 17, top: true, accent: i === 0 || i === 3 });
          if (i < 5) body += arrow(x + w + 3, y + 125, x + w + gap - 3, y + 125);
        });
        body += rect(80, 615, 1440, 140, { r: 12, stroke: C.stroke, fill: C.bg2 });
        body += text(110, 660, "No address until the person is identified; no spending until the crypto is sold.", { size: 19, weight: 600 });
        body += text(110, 698, "FEC Advisory Opinion 2014-02 (8 May 2014) and FEC guidance on bitcoin contributions and liquidation.", { size: 18, fill: C.muted });
        body += text(110, 732, "With a processor that converts to dollars, the same steps run inside the processor and your compliance software.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Six steps for every crypto contribution", body });
      },
    },
    // 3 ─ Aggregation
    {
      file: "campaign-contributor-aggregation-thresholds.webp",
      heading: "Contributor Identification and Aggregation",
      placement: 'H2 "Contributor Identification and Aggregation"',
      alt: "Contributor identification and aggregation: card, check, processor and crypto contributions from two wallets are matched to one contributor record by name, mailing address, occupation and employer, with close matches reviewed by a person; each counts in dollars at its value when received, toward the right election or calendar year; thresholds then act — over $50 name and address recorded, over $200 identification required and the contributor itemized, at the limit further money is held, and $1,000 or more in the last 20 days before an election triggers a 48-hour notice. For 2025–2026 an individual may give $3,500 per election to a candidate committee",
      svg: () => {
        let body = "";
        const ins = ["Card, March", "Check at an event", "Crypto, wallet A", "Crypto, wallet B"];
        ins.forEach((l, i) => {
          const y = 210 + i * 110;
          body += box(80, y, 330, 86, { title: l, sub: "value at receipt", titleSize: 21, subSize: 16 });
          body += arrow(415, y + 43, 575, 410, { dash: "6 5" });
        });
        body += rect(580, 300, 400, 220, { r: 16, stroke: C.amber, fill: C.bg2 });
        body += text(610, 350, "One contributor", { size: 26, weight: 700, fill: C.amber });
        body += text(610, 395, "Name, mailing address,\noccupation, employer;\nclose matches reviewed\nby a person", { size: 19, fill: C.muted, lh: 27 });
        body += arrow(985, 410, 1045, 410);
        const th = [
          ["Over $50", "Name + address recorded"],
          ["Over $200", "Identified + itemized"],
          ["At the limit", "Further money held"],
          ["$1,000+, last 20 days", "48-hour notice"],
        ];
        th.forEach(([t, s], i) => {
          const y = 200 + i * 112;
          body += box(1050, y, 470, 92, { title: t, sub: s, titleSize: 21, subSize: 17, accent: i === 2 });
        });
        body += text(80, 700, "2025–2026: $3,500 per election to a candidate committee; $5,000 per year to a PAC.", { size: 19, weight: 600 });
        body += text(80, 738, "Limits apply to people, not wallets. Refunds and redesignations reduce the total with a dated entry.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Many channels, one contributor, one total", body });
      },
    },
    // 4 ─ Reporting
    {
      file: "campaign-finance-reporting-audit-trail.webp",
      heading: "Reporting and the Audit Trail",
      placement: 'H2 "Reporting and the Audit Trail"',
      alt: "One contribution record feeds every report: each contribution with its value at receipt, rate source, transaction hash, checks run and who cleared each flag is recorded once; from it come FEC report entries (itemized receipts, the in-kind entry and memo for crypto not yet sold, sale proceeds, refunds and processor fees), state reports mapped to each state's forms, and the auditor's view; contributor data stays in the committee's compliance database, only hashes of signed record batches go on a ledger, wrong entries are reversed by new signed entries, and records are kept for 3 years after the related report is filed",
      svg: () => {
        let body = "";
        body += rect(80, 230, 560, 420, { r: 16, stroke: C.amber, fill: C.bg2 });
        body += text(110, 280, "One contribution record", { size: 26, weight: 700, fill: C.amber });
        ["Value at receipt + rate source", "Transaction hash", "Checks run + who cleared", "Refunds + redesignations", "Corrections with a reason"].forEach((l, i) => {
          body += text(110, 340 + i * 56, "• " + l, { size: 20 });
        });
        const outs = [
          ["FEC report entries", "Itemized receipts, in-kind\nmemo, sale, refunds, fees"],
          ["State reports", "Each state's forms\nand thresholds"],
          ["Auditor's view", "Every check, who\ncleared it and when"],
          ["Ledger", "Hashes of signed batches\nonly, no contributor data"],
        ];
        outs.forEach(([t, s], i) => {
          const y = 200 + i * 118;
          body += box(900, y, 620, 100, { title: t, sub: s, titleSize: 21, subSize: 17, accent: i === 3 });
          body += arrow(645, 440, 895, y + 50, { dash: "6 5" });
        });
        body += text(80, 720, "Contributor details stay in your compliance database; the filed report stays the official disclosure.", { size: 19, weight: 600 });
        body += text(80, 756, "Records kept 3 years after the report they relate to is filed (11 CFR 102.9).", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "One record, every report", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-political-campaign-finance.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain campaign finance: crypto contributions, contributor checks, limits and FEC reporting",
      svg: () => {
        let body = text(80, 220, "Blockchain Campaign", { size: 54, weight: 700 });
        body += text(80, 286, "Finance", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Crypto contributions, limits and reporting for campaigns and PACs", { size: 22, fill: C.muted });
        ["Identify first", "Value at receipt", "Aggregation", "Source checks", "FEC reporting"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
