import { C, frame, arrow, text, pill, rect } from "../lib.mjs";

// Resource: /resources/top-blockchain-conferences
// Images are written to public/images/resources/top-blockchain-conferences/ (nested dir).
const K = "Resource · Top Blockchain Conferences 2027";

// [month index 0-11, label, colour] — dates as published by organizers, checked 11 Dec 2026.
const CAL = [
  [0, "CfC St. Moritz 13–15", C.amber],
  [1, "Consensus HK 1–3", C.blue],
  [1, "DAW Dubai 4", C.amber],
  [2, "DAW Asia 3", C.amber],
  [2, "ETHDenver 24–25", C.green],
  [2, "DAS New York 30–1 Apr", C.amber],
  [3, "EthCC Cannes 12–15", C.green],
  [3, "TOKEN2049 Dubai 21–22", C.blue],
  [4, "Consensus Miami 4–6", C.blue],
  [5, "Point Zero Zurich 28–30", C.amber],
  [6, "Signal Week Paris 6–7", C.amber],
  [6, "Bitcoin Nashville 15–17", C.blue],
  [8, "Breakpoint SF 8–10", C.green],
  [8, "Sibos Singapore 20–23", C.amber],
  [8, "EBC Barcelona 23–24", C.amber],
  [9, "TOKEN2049 SG 6–7", C.blue],
  [9, "Devcon Lisbon 12–14", C.green],
];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default {
  slug: "resources/top-blockchain-conferences",
  contentDir: "top-blockchain-conferences-seo",
  images: [
    // 1 ─ Hero
    {
      file: "top-blockchain-conferences-2027-hero.webp",
      placement: "Hero",
      alt: "Top blockchain conferences to attend in 2027: Consensus Hong Kong and Miami, ETHDenver, Digital Asset Summit New York, EthCC Cannes, TOKEN2049 Dubai and Singapore, Signal Week Paris, Solana Breakpoint San Francisco and Devcon Lisbon, with dates checked on organizer sites on 11 December 2026",
      svg: () => {
        let body = "";
        body += text(80, 220, "Top blockchain", { size: 56, weight: 700 });
        body += text(80, 288, "conferences 2027", { size: 56, weight: 700, fill: C.amber });
        body += text(80, 350, "Dates, cities and who should go", { size: 30, weight: 600 });
        body += text(80, 412, "Every date read on the organizer's own site.\nConfirmed, partly announced and not yet\nannounced events labelled separately.", { size: 21, fill: C.muted, lh: 31 });
        ["Developers", "Enterprise", "Institutions", "Founders"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 260, 540 + Math.floor(i / 2) * 56, l, { size: 15, w: 240 });
        });
        body += text(80, 730, "Last reviewed 11 December 2026.", { size: 18, fill: C.text });
        const rows = [
          ["Feb · May", "Consensus HK · Miami", C.blue],
          ["Mar", "ETHDenver · DAS New York", C.green],
          ["Apr", "EthCC · TOKEN2049 Dubai", C.green],
          ["Jul", "Signal Week Paris", C.amber],
          ["Sep", "Breakpoint San Francisco", C.green],
          ["Oct", "TOKEN2049 SG · Devcon Lisbon", C.blue],
        ];
        rows.forEach(([m, n, col], i) => {
          const y = 160 + i * 106;
          body += rect(860, y, 660, 88, { r: 16, stroke: col, sw: 2, fill: C.card });
          body += text(890, y + 54, m, { size: 18, weight: 700, fill: col });
          body += text(1040, y + 55, n, { size: 23, weight: 700 });
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Timeline
    {
      file: "blockchain-conferences-2027-timeline.webp",
      placement: 'H2 "Blockchain Conferences 2027 Calendar"',
      alt: "Blockchain conferences 2027 timeline by month, dates as published by organizers and checked 11 December 2026: January CfC St. Moritz; February Consensus Hong Kong and Digital Assets Week Dubai; March Digital Assets Week Asia, ETHDenver and Digital Asset Summit New York; April EthCC Cannes and TOKEN2049 Dubai; May Consensus Miami; June Point Zero Forum Zurich; July Signal Week Paris and Bitcoin 2027 Nashville; September Solana Breakpoint San Francisco, Sibos Singapore and European Blockchain Convention Barcelona; October TOKEN2049 Singapore and Devcon Lisbon",
      svg: () => {
        let body = "";
        const x0 = 80, colW = 120, top = 180;
        MONTHS.forEach((m, i) => {
          const x = x0 + i * colW;
          body += rect(x + 4, top, colW - 8, 44, { r: 10, fill: C.card2 });
          body += text(x + colW / 2, top + 29, m, { size: 17, weight: 700, anchor: "middle", fill: C.amber });
        });
        const perMonth = {};
        CAL.forEach(([mi, label, col]) => {
          const k = (perMonth[mi] = (perMonth[mi] || 0) + 1) - 1;
          const y = top + 70 + k * 150;
          const x = x0 + mi * colW;
          body += rect(x + 4, y, colW - 8, 136, { r: 12, stroke: col, sw: 2, fill: C.card });
          body += text(x + 14, y + 30, label, { size: 15, weight: 600, maxWidth: colW - 26, lh: 21 });
        });
        body += `<circle cx="96" cy="822" r="8" fill="${C.green}"/>`;
        body += text(112, 828, "Developer", { size: 16, fill: C.muted });
        body += `<circle cx="246" cy="822" r="8" fill="${C.amber}"/>`;
        body += text(262, 828, "Institutional / enterprise", { size: 16, fill: C.muted });
        body += `<circle cx="496" cy="822" r="8" fill="${C.blue}"/>`;
        body += text(512, 828, "Industry-wide", { size: 16, fill: C.muted });
        body += text(700, 828, "Money20/20 editions and dates still to be announced are in the table.", { size: 16, fill: C.muted });
        return frame({ kicker: K, title: "The 2027 calendar at a glance", body });
      },
    },
    // 3 ─ Goal → event
    {
      file: "choose-blockchain-conference-by-goal-2027.webp",
      placement: 'H2 "How to Choose the Right Blockchain Conference in 2027"',
      alt: "How to choose a blockchain conference in 2027 by goal: hiring or evaluating developers, ETHDenver, EthCC, Devcon and Breakpoint; finding enterprise partners, Signal Week, European Blockchain Convention and Consensus; meeting banks and asset managers, Digital Asset Summit, Digital Assets Week, Sibos and Point Zero Forum; raising capital, TOKEN2049, Consensus and Breakpoint; regulation, Point Zero Forum, Consensus and Signal Week; regional markets, TOKEN2049 Dubai, Korea Blockchain Week, EBC and Money20/20",
      svg: () => {
        const rows = [
          ["Hire or evaluate developers", "ETHDenver · EthCC · Devcon · Breakpoint"],
          ["Find enterprise partners", "Signal Week · EBC · Consensus"],
          ["Meet banks and asset managers", "DAS · Digital Assets Week · Sibos · Point Zero"],
          ["Raise capital, meet funds", "TOKEN2049 · Consensus · Breakpoint"],
          ["Understand regulation", "Point Zero Forum · Consensus · Signal Week"],
          ["Enter a regional market", "TOKEN2049 Dubai · KBW · EBC · Money20/20"],
        ];
        let body = "";
        rows.forEach(([g, e], i) => {
          const y = 180 + i * 102;
          body += rect(80, y, 560, 84, { r: 16, fill: C.card });
          body += text(108, y + 52, g, { size: 22, weight: 700, maxWidth: 510 });
          body += arrow(648, y + 42, 708, y + 42);
          body += rect(716, y, 804, 84, { r: 16, stroke: C.amber, sw: 2, fill: "#1f2033" });
          body += text(746, y + 52, e, { size: 21, weight: 600, fill: C.amber, maxWidth: 750 });
        });
        body += text(80, 826, "Then check audience fit, region, budget (passes, travel, hotel, staff time) and format. No event is best for everyone.", { size: 16, fill: C.muted, maxWidth: 1440 });
        return frame({ kicker: K, title: "Choose by what you need to come home with", body });
      },
    },
    // 4 ─ Regions
    {
      file: "blockchain-conferences-2027-by-region.webp",
      placement: 'H2 "Blockchain Conferences by Region"',
      alt: "Blockchain conferences in 2027 by region: North America with ETHDenver, Digital Asset Summit New York, Consensus Miami, Bitcoin 2027 Nashville, Breakpoint San Francisco and Money20/20 USA; Europe with CfC St. Moritz, EthCC Cannes, Money20/20 Europe, Point Zero Forum Zurich, Signal Week Paris, European Blockchain Convention Barcelona and Devcon Lisbon; Asia-Pacific with Consensus Hong Kong, Digital Assets Week Asia, Money20/20 Asia, Sibos and TOKEN2049 Singapore; Middle East with Digital Assets Week Dubai, TOKEN2049 Dubai and Money20/20 Middle East",
      svg: () => {
        const regions = [
          ["NORTH AMERICA", C.blue, ["ETHDenver · Mar", "DAS New York · Mar–Apr", "Consensus Miami · May", "Bitcoin Nashville · Jul", "Breakpoint SF · Sep", "Money20/20 USA · Oct"]],
          ["EUROPE", C.green, ["CfC St. Moritz · Jan", "EthCC Cannes · Apr", "Money20/20 Europe · Jun", "Point Zero Zurich · Jun", "Signal Week Paris · Jul", "EBC Barcelona · Sep", "Devcon Lisbon · Oct"]],
          ["ASIA-PACIFIC", C.amber, ["Consensus HK · Feb", "DAW Asia HK · Mar", "Money20/20 Asia · Apr", "Sibos Singapore · Sep", "TOKEN2049 SG · Oct", "KBW Seoul · dates TBA"]],
          ["MIDDLE EAST", C.amber, ["DAW Dubai · Feb", "TOKEN2049 Dubai · Apr", "Money20/20 ME · Sep"]],
        ];
        const cw = 345, gx = 20;
        let body = "";
        regions.forEach(([r, col, ev], i) => {
          const x = 80 + i * (cw + gx), y = 180;
          body += rect(x, y, cw, 620, { r: 18, stroke: col, sw: 2, fill: C.card });
          body += text(x + 26, y + 50, r, { size: 17, weight: 700, fill: col, ls: 2 });
          body += `<line x1="${x + 26}" y1="${y + 74}" x2="${x + cw - 26}" y2="${y + 74}" stroke="${C.stroke}" stroke-width="1.5"/>`;
          ev.forEach((e, j) => {
            body += text(x + 26, y + 122 + j * 68, e, { size: 20, maxWidth: cw - 52 });
          });
        });
        body += text(80, 836, "2027 dates as published by organizers, checked 11 December 2026.", { size: 16, fill: C.muted });
        return frame({ kicker: K, title: "2027 conferences by region", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-top-blockchain-conferences.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Top blockchain conferences in 2027: dates, cities and who should go, checked on organizer sites",
      svg: () => {
        let body = text(80, 190, "Top Blockchain", { size: 54, weight: 700 });
        body += text(80, 256, "Conferences 2027", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 308, "Dates, cities and who should go", { size: 23, fill: C.muted });
        ["Verified dates", "By audience", "By region"].forEach((l, i) => {
          body += pill(80 + i * 190, 370, l, { size: 15, w: 175 });
        });
        [["Consensus", "Feb · May"], ["ETHDenver", "Mar"], ["EthCC · TOKEN2049", "Apr"], ["Signal Week", "Jul"], ["Devcon · TOKEN2049", "Oct"]].forEach(([n, m], i) => {
          const y = 120 + i * 82;
          body += rect(740, y, 380, 64, { r: 14, stroke: C.amber, sw: 2, fill: C.card });
          body += text(764, y + 41, n, { size: 20, weight: 700 });
          body += text(1096, y + 41, m, { size: 17, fill: C.amber, anchor: "end" });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain · Resource", body });
      },
    },
  ],
};
