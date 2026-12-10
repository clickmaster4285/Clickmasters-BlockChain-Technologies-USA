import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Blockchain Development · Fort Lauderdale, Florida";

export default {
  slug: "blockchain-development-company-fort-lauderdale",
  contentDir: "blockchain-development-company-fort-lauderdale-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-development-fort-lauderdale-overview.webp",
      placement: "Hero",
      alt: "Blockchain development for Fort Lauderdale-area yacht brokers, boat dealers, yards, marine surveyors and marine lenders, delivered remotely by a US engineering firm with no local office that is not a yacht broker, marine surveyor, documentation agent, escrow agent or law firm: one shared, tamper-evident record per vessel linking its documentation or title status, liens, survey, refit work and closing, signed by each party; documents, prices and owners' names stay in your systems",
      svg: () => {
        let body = "";
        body += text(80, 226, "One record per vessel", { size: 46, weight: 700 });
        body += text(80, 282, "from listing to closing", { size: 46, weight: 700, fill: C.amber });
        body += text(80, 340, "Title and liens, survey, refit work and\nclosing documents, signed by the party\nthat delivered each one.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "Remote, US-wide, no local office"].forEach((l, i) => {
          body += pill(80, 470 + i * 56, l, { size: 15, w: 360 });
        });
        const rows = [
          ["Title and liens", "Abstract or title search"],
          ["Survey and refit", "Reports and work orders"],
          ["Closing", "Bill of sale, filings"],
        ];
        rows.forEach(([t, s], i) => {
          body += box(760, 150 + i * 120, 400, 96, { title: t, sub: s, titleSize: 22, subSize: 17 });
          body += arrow(1166, 198 + i * 120, 1226, 198 + i * 120);
        });
        body += box(1232, 150, 288, 336, { title: "Ledger", sub: "Hashes, dates,\nreferences and\nsigner roles only", titleSize: 24, subSize: 17, top: true, accent: true });
        body += rect(760, 520, 760, 110, { r: 12, stroke: C.red, fill: C.card, dash: "6 5" });
        body += text(790, 562, "Not on the ledger, not decided by it", { size: 21, weight: 700, fill: C.red });
        body += text(790, 598, "Documents, prices, owners' names, title", { size: 18, fill: C.text });
        body += text(80, 760, "Facts checked 10 Dec 2026 · not legal or maritime advice · not a broker, surveyor or documentation agent", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Economy
    {
      file: "fort-lauderdale-economy-blockchain-fit.webp",
      heading: "Where Blockchain Fits in the Fort Lauderdale Economy",
      placement: 'H2 "Where Blockchain Fits in the Fort Lauderdale Economy"',
      alt: "Fort Lauderdale economy and where a shared vessel record fits, from public data checked 10 December 2026: BLS counts 919.3 thousand nonfarm jobs in the Fort Lauderdale metropolitan division (Broward County) in October 2026 (preliminary), 200.7 thousand of them in trade, transportation and utilities, the largest supersector; Broward County boat dealers had 1,877 jobs in 2025 with a location quotient of 8.97; Port Everglades reports 5,383,972 cruise passengers in fiscal year 2026 (preliminary); fits are brokers and dealers, surveyors, yards and lenders; port, cruise and fuel records stay off this design; a single brokerage's own file is better when it holds every document",
      svg: () => {
        let body = "";
        const stats = [
          ["919.3k", "metro division nonfarm\njobs, Oct 2026 (BLS, p)"],
          ["200.7k", "trade, transportation and\nutilities jobs (BLS, p)"],
          ["8.97", "boat dealer location\nquotient, Broward 2025 (BLS)"],
          ["5.38M", "cruise passengers, FY2026\n(Port Everglades, prelim.)"],
        ];
        stats.forEach(([n, s], i) => {
          const x = 80 + i * 366;
          body += rect(x, 190, 340, 170, { r: 12, stroke: C.stroke, fill: C.card });
          body += text(x + 26, 250, n, { size: 40, weight: 700, fill: C.amber });
          body += text(x + 26, 296, s, { size: 17, fill: C.muted, lh: 25 });
        });
        const fits = [
          ["Brokers, dealers", "Listing to closing\nstatement"],
          ["Surveyors", "Which report went\nto whom"],
          ["Yards, lenders", "Work entries, liens\nand releases"],
          ["Port, cruise, fuel", "Not this design:\nsee logistics page"],
        ];
        fits.forEach(([t, s], i) => {
          const x = 80 + i * 366;
          body += box(x, 410, 340, 140, { title: t, sub: s, titleSize: 23, subSize: 18, top: true, accent: i === 0 });
        });
        body += rect(80, 600, 1438, 100, { r: 12, stroke: C.red, fill: C.card, dash: "6 5" });
        body += text(110, 642, "Not worth it", { size: 21, weight: 700, fill: C.red });
        body += text(110, 676, "when one brokerage holds every document, the yard or lender will not sign, or sales are rare.", { size: 19, fill: C.text });
        body += text(80, 770, "Sources: BLS Economy at a Glance (Oct 2026); BLS QCEW Broward County 2025; Port Everglades FY2026 chart. Checked 10 Dec 2026.", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "A marine economy: who must trust each vessel's history", body });
      },
    },
    // 3 ─ Vessel record flow
    {
      file: "vessel-record-ledger-fort-lauderdale.webp",
      heading: "One Vessel, One Record From Listing to Closing",
      placement: 'H2 "One Vessel, One Record From Listing to Closing"',
      alt: "How one shared record follows a used yacht through a sale in five steps: the listing broker opens a record with the official number or hull identification number; the party that orders the abstract of title or state title search records its fingerprint and the open liens, since only listed instruments are filed and recorded at the National Vessel Documentation Center under 46 CFR 67.200; the surveyor records a fingerprint of the report and who received it; yards sign work orders, invoices and releases; and the closing agent or broker records the bill of sale, closing statement, lien satisfactions and filing references; documents, prices and owners' names stay where they are, and a ledger does not decide whether a title is clear",
      svg: () => {
        let body = "";
        const steps = [
          ["Vessel", "Official number\nor hull ID"],
          ["Title, liens", "Abstract or title\nsearch; open items"],
          ["Survey", "Report fingerprint,\nrecipients"],
          ["Refit", "Work entries\nand releases"],
          ["Closing", "Bill of sale,\nfiling references"],
        ];
        const w = 262, gap = 32;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          body += numCircle(x + 30, 220, i + 1);
          body += box(x, 254, w, 150, { title: t, sub: s, titleSize: 22, subSize: 17, top: true, accent: i === 1 });
          if (i < 4) body += arrow(x + w + 3, 330, x + w + gap - 3, 330);
        });
        body += rect(80, 460, 680, 230, { r: 12, stroke: C.stroke, fill: C.card });
        body += text(110, 506, "On the ledger", { size: 22, weight: 700, fill: C.green });
        body += text(110, 548, "Document hashes, vessel and filing\nreferences, dates, signer roles", { size: 19, fill: C.text, lh: 30 });
        body += rect(840, 460, 680, 230, { r: 12, stroke: C.stroke, fill: C.card, dash: "6 5" });
        body += text(870, 506, "Stays where it is", { size: 22, weight: 700, fill: C.red });
        body += text(870, 548, "The documents, prices, owners'\nnames, findings and funds", { size: 19, fill: C.text, lh: 30 });
        body += text(80, 770, "Filings from 46 CFR part 67 and Florida Statutes ch. 328 (2026). Title stays with the Coast Guard or the State. Not legal advice.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "One vessel, one shared record", body });
      },
    },
    // 4 ─ Rules
    {
      file: "fort-lauderdale-vessel-blockchain-rules-2026.webp",
      heading: "Federal and Florida Rules That Shape the Design",
      placement: 'H2 "Federal and Florida Rules That Shape the Design"',
      alt: "Federal and Florida rules that shape a blockchain design for vessel records, checked 10 December 2026: 46 CFR part 67 sets Coast Guard documentation from five net tons, bills of sale on change of ownership and the instruments filed at the National Vessel Documentation Center, so the record keeps filing references and never replaces the Center's record; Florida Statutes chapter 328 titles undocumented vessels within 30 days of a transfer and gives marinas a possessory lien; the Yacht and Ship Brokers' Act, chapter 326, licenses brokers for yachts over 32 feet and requires a trust account and an itemized closing statement; Chapter 560 adds payment stablecoin issuer licensing from 1 October 2026, which matters only if a project adds token payments; not legal or maritime advice",
      svg: () => {
        let body = "";
        const rows = [
          ["46 CFR part 67 (Coast Guard documentation)", "From 5 net tons; bill of sale; filable instruments", "Filing references only"],
          ["Florida Statutes ch. 328 (vessel titles, liens)", "Title within 30 days; marina liens (s. 328.17)", "State title as reference"],
          ["Ch. 326 (Yacht and Ship Brokers' Act)", "Yachts over 32 ft; trust account; closing statement", "No funds on the ledger"],
          ["Ch. 560 (2026 stablecoin law); Digital Bill of Rights", "Issuer license from 1 Oct 2026; Act from 1 Jul 2024", "Counsel first; names off-chain"],
        ];
        rows.forEach(([who, st, fix], i) => {
          const y = 190 + i * 128;
          body += rect(80, y, 1440, 106, { r: 12, stroke: i === 0 ? C.amber : C.stroke, fill: i === 0 ? "#1f2033" : C.card });
          body += text(110, y + 46, who, { size: 25, weight: 700 });
          body += text(110, y + 84, st, { size: 19, fill: C.muted });
          body += pill(1060, y + 32, fix, { size: 17, w: 430, color: C.green, fill: "rgba(255,255,255,0.04)" });
        });
        body += text(80, 750, "Checked 10 Dec 2026 against the eCFR (current to 8 Dec 2026) and the 2026 Florida Statutes. Not legal or maritime advice.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Federal and Florida rules behind the design", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-development-company-fort-lauderdale.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Fort Lauderdale blockchain development company: remote, US-wide engineering for shared vessel records from listing to closing, with liens, surveys and refits",
      svg: () => {
        let body = text(80, 220, "Blockchain Development", { size: 54, weight: 700 });
        body += text(80, 286, "for Fort Lauderdale Marine Trades", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Shared vessel records, built remotely", { size: 22, fill: C.muted });
        ["Title and liens", "Survey delivery", "Refit work entries", "Closing records", "No local office"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
