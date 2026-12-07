import { C, frame, box, text, pill, rect, timeline } from "../lib.mjs";

const K = "Blockchain Case Studies";

/** Column board: labelled columns of cards. */
function board(cols, top = 200, cardH = 165, colW = 460, step = 490) {
  let body = "";
  cols.forEach((c, i) => {
    const x = 80 + i * step;
    body += pill(x, top, c.label, { size: 15, color: c.col, fill: "rgba(255,255,255,0.03)", w: colW, ls: 2 });
    c.items.forEach(([t, sub], j) => {
      body += box(x, top + 58 + j * (cardH + 18), colW, cardH, {
        title: t,
        sub,
        align: "left",
        titleSize: 21,
        subSize: 17,
        pad: 22,
        stroke: c.col,
        accent: c.accent && j === 0,
      });
    });
  });
  return body;
}

export default {
  slug: "blockchain-case-studies",
  contentDir: "blockchain-case-studies-hub-seo",
  images: [
    {
      file: "blockchain-case-studies-by-industry.webp",
      placement: "Hero",
      alt: "Twenty illustrative blockchain case studies in eleven industries: DeFi (4), financial services (3), real estate (3), supply chain (3), retail, luxury goods, entertainment, gaming, climate, healthcare and government",
      svg: () => {
        const tiles = [
          ["DeFi", 4], ["Financial services", 3], ["Real estate", 3], ["Supply chain", 3],
          ["Retail", 1], ["Luxury goods", 1], ["Entertainment", 1], ["Gaming", 1],
          ["Climate", 1], ["Healthcare", 1], ["Government", 1],
        ];
        let body = text(80, 250, "20 illustrative case studies", { size: 44, weight: 700 });
        body += text(80, 304, "in 11 industries", { size: 44, weight: 700, fill: C.amber });
        body += text(80, 358, "Starting point, build, timeline and reported\noutcome for each project. Client names withheld.", { size: 20, fill: C.muted, lh: 29 });
        body += text(80, 480, "Plus public deployments and failed projects,\ncited to their own announcements.", { size: 20, fill: C.text, lh: 29 });
        tiles.forEach(([name, n], i) => {
          const col = i % 3, row = Math.floor(i / 3);
          const x = 800 + col * 245, y = 190 + row * 150;
          body += box(x, y, 225, 130, { title: String(n), sub: name, titleSize: 40, subSize: 17, accent: i === 0 });
        });
        return frame({ kicker: K, body });
      },
    },
    {
      file: "blockchain-case-studies-public-vs-permissioned-networks.webp",
      placement: 'H2 "Illustrative Case Studies by Industry"',
      alt: "Network choice across the illustrative case studies: public networks (Arbitrum, Polygon, Ethereum) for DeFi, payments, payroll, tokenized real estate, ticketing, loyalty, authentication and carbon credits; permissioned Hyperledger Fabric for procurement, clinical trials, pharmaceutical and automotive traceability and interbank settlement",
      svg: () => {
        let body = board(
          [
            { label: "PUBLIC NETWORKS", col: C.amber, accent: true, items: [["Arbitrum", "DeFi lending, vaults, yield aggregator"], ["Polygon", "Payments, payroll, ticketing, loyalty, carbon credits, tokenized fund"], ["Ethereum", "Luxury goods authentication"]] },
            { label: "PERMISSIONED (HYPERLEDGER FABRIC)", col: C.blue, items: [["Government", "Procurement audit trail"], ["Healthcare and pharma", "Clinical trial records; DSCSA traceability"], ["Manufacturing and finance", "Automotive suppliers; settlement network"]] },
          ],
          200,
          140,
          700,
          740,
        );
        body += text(80, 800, "Public chains where users hold assets or value moves; Fabric where several companies share confidential records.", { size: 19, fill: C.muted, maxWidth: 1440 });
        return frame({ kicker: K, title: "Which network each kind of project used", body });
      },
    },
    {
      file: "blockchain-case-study-results-before-after.webp",
      placement: 'H2 "Selected Figures From the Illustrative Case Studies"',
      alt: "Modeled before and after figures from five illustrative case studies: payment rail costs $24,000 to $1,400 a month; procurement complaints 34 to 7.5 a year; audit preparation 60 days to about 4 hours; FDA data requests 2–5 days to about 15 minutes; lending protocol $3.2 million undercollateralized scenario found before launch, zero bad debt at 12 months",
      svg: () => {
        const rows = [
          ["US–Philippines payment rail", "$24,000 / month", "$1,400 / month"],
          ["Procurement complaints", "34 a year", "7.5 a year"],
          ["Procurement audit preparation", "60 days", "about 4 hours"],
          ["Clinical trial data requests", "2–5 days", "about 15 minutes"],
          ["DeFi lending launch", "$3.2M bad-debt scenario", "Zero bad debt at 12 months"],
        ];
        let body = pill(80, 192, "PROJECT", { size: 14, w: 470, ls: 2 });
        body += pill(570, 192, "BEFORE", { size: 14, w: 420, ls: 2, color: C.red, fill: "rgba(248,113,113,0.1)" });
        body += pill(1010, 192, "MODELED AFTER", { size: 14, w: 510, ls: 2, color: C.green, fill: "rgba(52,211,153,0.1)" });
        rows.forEach(([p, b, a], i) => {
          const y = 244 + i * 92;
          body += box(80, y, 470, 78, { title: p, titleSize: 19, align: "left", pad: 22 });
          body += box(570, y, 420, 78, { title: b, titleSize: 19, align: "left", pad: 22, stroke: "rgba(248,113,113,0.45)" });
          body += box(1010, y, 510, 78, { title: a, titleSize: 19, align: "left", pad: 22, stroke: "rgba(52,211,153,0.5)", accent: i === 0 });
        });
        body += text(80, 750, "Modeled figures from illustrative scenarios, not verified client results.", { size: 18, fill: C.muted, maxWidth: 1440 });
        return frame({ kicker: K, title: "Before and after, as modeled", body });
      },
    },
    {
      file: "blockchain-public-deployments-at-scale.webp",
      placement: 'H2 "What Public Blockchain Deployments Show"',
      alt: "Public blockchain deployments: JPMorgan Kinexys over $7 billion average daily transactions (June 2026); Broadridge Distributed Ledger Repo $345 billion average daily volume (October 2026); Visa stablecoin settlement $7 billion annualized run rate (April 2026); Franklin Templeton BENJI $1.98 billion (April 2026); Siemens €300 million digital bond settled within minutes (2024)",
      svg: () => {
        let body = board(
          [
            { label: "SETTLEMENT", col: C.amber, accent: true, items: [["Broadridge DLR", "$345B average daily repo volume (Oct 2026)"], ["JPMorgan Kinexys", "Over $7B average daily transactions (Jun 2026)"]] },
            { label: "PAYMENTS AND SUPPLY CHAIN", col: C.blue, items: [["Visa stablecoins", "$7B annualized run rate, nine chains (Apr 2026)"], ["Walmart traceability", "Mango trace: 7 days to 2.2 seconds (pilot)"]] },
            { label: "TOKENIZED ASSETS", col: C.green, items: [["Franklin Templeton BENJI", "$1.98B; blockchain as official record (Apr 2026)"], ["Siemens digital bond", "€300M settled within minutes (2024)"]] },
          ],
          200,
          190,
        );
        body += text(80, 760, "Clickmasters was not involved in these deployments. Each figure links to its source on the page.", { size: 18, fill: C.muted, maxWidth: 1440 });
        return frame({ kicker: K, title: "Public deployments at scale", body });
      },
    },
    {
      file: "blockchain-project-failures-tradelens-asx-marco-polo.webp",
      placement: 'H2 "Blockchain Projects That Failed, and Why"',
      alt: "Three blockchain project failures: we.trade shut down in June 2022; ASX halted its distributed-ledger CHESS replacement in November 2022 with a A$245–255 million pre-tax write-off; Maersk and IBM closed TradeLens after full industry collaboration was not achieved; Marco Polo entered liquidation in February 2023 with about €5.2 million of debt",
      svg: () =>
        frame({
          kicker: K,
          title: "Blockchain projects that failed, 2022–2023",
          subtitle: "Members would not join or pay, or delivery and design problems surfaced late.",
          body: timeline(
            [
              { kicker: "JUNE 2022", title: "we.trade", sub: "Shut down after failing to secure further investment" },
              { kicker: "NOV 2022", title: "ASX CHESS", sub: "Design challenges; A$245–255M pre-tax write-off", accent: true },
              { kicker: "NOV 2022", title: "TradeLens", sub: "300+ members, but no full industry collaboration" },
              { kicker: "FEB 2023", title: "Marco Polo", sub: "Liquidators appointed; about €5.2M of debt" },
            ],
            { y: 380, cardH: 160 },
          ),
        }),
    },
    {
      file: "how-to-verify-blockchain-case-study-checklist.webp",
      placement: 'H2 "How to Check Any Vendor\'s Case Studies"',
      alt: "Checklist for verifying a blockchain vendor's case study: contract addresses with verified source code, the audit report on the auditor's own site, a reference call with the client, baselines and dates for every result, who built which part, and a working demo",
      svg: () => {
        const items = [
          ["Contract addresses", "Verified source code; deployment date matches the story"],
          ["Audit report", "On the audit firm's own site, covering the claimed contracts"],
          ["Reference call", "With the client, even if unnamed publicly"],
          ["Baselines and dates", "Before, after and the period measured"],
          ["Who did what", "Design, contracts, frontend and audit are often split"],
          ["A demo", "On a testnet or in production"],
        ];
        let body = "";
        items.forEach(([t, s], i) => {
          const col = i % 2, row = Math.floor(i / 2);
          body += box(80 + col * 740, 200 + row * 170, 700, 150, { title: t, sub: s, align: "left", titleSize: 23, subSize: 18, pad: 30, accent: i === 0 });
          body += rect(80 + col * 740 + 620, 200 + row * 170 + 50, 44, 44, { r: 10, fill: "rgba(52,211,153,0.12)", stroke: C.green });
          body += text(80 + col * 740 + 642, 200 + row * 170 + 82, "✓", { size: 26, weight: 700, fill: C.green, anchor: "middle" });
        });
        return frame({ kicker: K, title: "Evidence to ask for, from any vendor", body });
      },
    },
    {
      file: "og-blockchain-case-studies.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain case studies: 20 illustrative scenarios in 11 industries, public deployments and lessons from failures",
      svg: () => {
        let body = text(80, 220, "Blockchain", { size: 54, weight: 700 });
        body += text(80, 286, "Case Studies", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "20 illustrative scenarios · Public deployments · Failures", { size: 22, fill: C.muted });
        ["DeFi", "Payments", "Tokenization", "Supply chain", "Healthcare", "Government"].forEach((l, i) => {
          body += box(80 + (i % 3) * 230, 400 + Math.floor(i / 3) * 80, 210, 64, { title: l, titleSize: 18, accent: i === 0 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
