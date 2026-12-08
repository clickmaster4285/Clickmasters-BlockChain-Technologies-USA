import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Food Safety Blockchain";

export default {
  slug: "blockchain-development-food-safety",
  contentDir: "blockchain-development-food-safety-seo",
  images: [
    // 1 ─ Hero
    {
      file: "food-safety-blockchain-fsma-204-hub.webp",
      placement: "Hero",
      alt: "Food safety blockchain: a shared, permissioned record used by packers, food manufacturers and processors, distributors and grocers, holding fingerprints of shipping and receiving Key Data Elements, links from input lots to new traceability lot codes, the history behind FDA's 24-hour sortable spreadsheet, recall scope and supplier document fingerprints, while full records stay in each company's ERP, warehouse and traceability systems",
      svg: () => {
        let body = "";
        body += text(80, 236, "One lot history every", { size: 44, weight: 700 });
        body += text(80, 294, "food partner can check.", { size: 44, weight: 700, fill: C.amber });
        body += text(80, 350, "For US processors, distributors, grocers\nand their software: shared FSMA 204\nrecords on top of GS1 data exchange.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "You own code, keys, accounts"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 320 });
        });
        const b = [
          ["Shipping KDEs", "Signed by the shipper,\nconfirmed by the receiver"],
          ["Lot code links", "Input lots to the new\ntraceability lot code"],
          ["24-hour request", "Spreadsheet rows from\none shared history"],
          ["Recall scope", "Which lots went to\nwhich customers"],
          ["Supplier documents", "Certificate fingerprints\nwith expiry dates"],
          ["Lot code source", "Where each code was\nassigned (GLN)"],
        ];
        b.forEach(([t, s], i) => {
          const x = 680 + (i % 2) * 430;
          const y = 170 + Math.floor(i / 2) * 165;
          body += box(x, y, 400, 140, { title: t, sub: s, titleSize: 23, subSize: 17, accent: i === 2 });
        });
        body += text(680, 690, "Full records, prices and recipes stay in your own systems.\nThe rule does not require blockchain; we test your existing data first.", { size: 16, fill: C.dim, lh: 24 });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Rule status timeline
    {
      file: "fsma-204-dates-2022-2028.webp",
      heading: "Where the Food Traceability Rule Stands in December 2026",
      placement: 'H2 "Where the Food Traceability Rule Stands in December 2026"',
      alt: "FDA Food Traceability Rule dates from 2022 to 2028: final rule published on 21 November 2022 with an original compliance date of 20 January 2026; FDA proposed a 30-month extension on 7 August 2025; Public Law 119-37 of 12 November 2025 directed FDA not to enforce the rule before 20 July 2028; question-and-answer guidance in February 2026; a lot-level tracking discussion paper on 27 May 2026; a draft enforcement policy for retailers and restaurants with $250,000 to $1 million in food sales on 8 October 2026; a public meeting on 6 November 2026; and enforcement no earlier than 20 July 2028",
      svg: () => {
        let body = "";
        const ev = [
          ["21 Nov 2022", "Final rule", "21 CFR Part 1,\nSubpart S published"],
          ["7 Aug 2025", "Extension proposed", "30 months, to\n20 July 2028"],
          ["12 Nov 2025", "Congress", "Public Law 119-37:\nno enforcement before\n20 July 2028"],
          ["20 Jan 2026", "Original date passes", "First compliance\ndate, not enforced"],
          ["19 Feb 2026", "Q&A guidance", "Answers for farms,\nrestaurants, vessels"],
          ["27 May 2026", "Lot-level paper", "FDA consults on\nlot-level flexibilities"],
          ["8 Oct / 6 Nov 2026", "Draft policy, meeting", "Retail and restaurants\n$250K to $1M: draft\nenforcement discretion"],
          ["20 Jul 2028", "Enforcement", "Earliest date FDA\nmay enforce the rule"],
        ];
        ev.forEach(([d, t, s], i) => {
          const col = i % 4;
          const row = Math.floor(i / 4);
          const x = 80 + col * 366;
          const y = 200 + row * 260;
          const hi = i === 2 || i === 7;
          body += rect(x, y, 342, 232, { r: 14, stroke: hi ? C.amber : C.stroke, fill: hi ? "#1f2033" : C.card });
          body += text(x + 24, y + 46, d, { size: 17, weight: 700, fill: C.amber, ls: 1 });
          body += text(x + 24, y + 94, t, { size: 23, weight: 700, maxWidth: 300, lh: 28 });
          body += text(x + 24, y + 146, s, { size: 17, fill: C.muted, lh: 24 });
        });
        body += text(80, 760, "The rule names records, not technology. Status as of 8 December 2026; no final rule on the extension found.", { size: 17, fill: C.text, weight: 600 });
        return frame({ kicker: K, title: "Where the Food Traceability Rule stands", subtitle: "Sources: Federal Register 2022 and 2025; FDA rule page and updates of Feb, Oct and Nov 2026. Not legal advice.", body });
      },
    },
    // 3 ─ CTE / KDE flow
    {
      file: "fsma-204-tracking-events-lot-codes.webp",
      heading: "Critical Tracking Events and Key Data Elements",
      placement: 'H2 "Critical Tracking Events and Key Data Elements"',
      alt: "Critical Tracking Events past the farm gate: a packer assigns a traceability lot code at initial packing and ships it with seven Key Data Elements; the processor records receiving, then transformation, where input lot codes are linked to a new traceability lot code at a new lot code source; the distributor receives and ships without creating a new code; the grocer receives; FDA can ask any of them for records within 24 hours, with a sortable spreadsheet during an outbreak or recall",
      svg: () => {
        let body = "";
        const steps = [
          ["Packer", "Initial packing:\nassigns lot code A"],
          ["Processor", "Receives A, transforms:\nA + B into new code C"],
          ["Distributor", "Receives and ships C;\nno new lot code"],
          ["Grocer", "Receives C with\nits lot code source"],
        ];
        const w = 320, gap = 46, y = 230;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          body += numCircle(x + w / 2, y - 14, i + 1, { r: 21 });
          body += box(x, y + 22, w, 160, { title: t, sub: s, titleSize: 24, subSize: 17, accent: i === 1 });
          if (i < steps.length - 1) body += arrow(x + w + 4, y + 102, x + w + gap - 4, y + 102, { sw: 2 });
        });
        body += rect(80, 470, 700, 260, { r: 14, stroke: C.green, fill: C.card });
        body += text(110, 510, "SHIPPING KDEs PASSED ON", { size: 15, weight: 700, fill: C.green, ls: 2 });
        body += text(110, 552, "Traceability lot code and its source\nQuantity, unit and product description\nRecipient and ship-from locations\nShip date", { size: 18, fill: C.text, lh: 32 });
        body += rect(820, 470, 700, 260, { r: 14, stroke: C.amber, fill: C.card });
        body += text(850, 510, "ON REQUEST FROM FDA", { size: 15, weight: 700, fill: C.amber, ls: 2 });
        body += text(850, 552, "Records within 24 hours\nSortable spreadsheet in an outbreak\nor recall (smaller firms may use\nanother format); keep records 2 years", { size: 18, fill: C.text, lh: 32 });
        return frame({ kicker: K, title: "Tracking events and lot codes past the farm gate", subtitle: "Lot codes are assigned only at initial packing, first land-based receiving and transformation (21 CFR Part 1, Subpart S)", body });
      },
    },
    // 4 ─ Platform vs ledger
    {
      file: "traceability-platform-vs-shared-ledger.webp",
      heading: "What a Shared Ledger Adds to a Traceability Platform, and Where It Doesn't",
      placement: 'H2 "What a Shared Ledger Adds to a Traceability Platform, and Where It Doesn\'t"',
      alt: "A traceability platform compared with a shared ledger: the baseline is ERP and warehouse data, a traceability platform or GS1 EDI and EPCIS exchange; a ledger can add signed proof of what each partner shipped and received, a lot graph that no single company controls, shared rules for corrections and access and one confirmed history for the FDA spreadsheet; it cannot fix wrong lot codes, relabelled cases or suppliers who send nothing, and it adds nothing when one company collects all the records",
      svg: () => {
        let body = "";
        const steps = [
          ["ERP and WMS", "Your shipping and\nreceiving records"],
          ["GS1 exchange", "EDI 856 notices and\nEPCIS events"],
          ["Traceability tool", "Collects lots and\nbuilds the spreadsheet"],
        ];
        const w = 420, gap = 90, y = 210;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          body += box(x, y, w, 140, { title: t, sub: s, titleSize: 24, subSize: 17, accent: i === 1 });
          if (i < steps.length - 1) body += arrow(x + w + 8, y + 70, x + w + gap - 8, y + 70, { sw: 2 });
        });
        body += text(80, 400, "BASELINE: most food companies meet the rule with these, and no ledger", { size: 16, weight: 700, fill: C.amber, ls: 1 });
        body += rect(80, 440, 700, 240, { r: 14, stroke: C.green, fill: C.card });
        body += text(110, 480, "A LEDGER CAN ADD", { size: 15, weight: 700, fill: C.green, ls: 2 });
        body += text(110, 524, "Signed proof of what each partner shipped\nA lot graph no single company controls\nShared rules for corrections and access\nOne confirmed history for the spreadsheet", { size: 18, fill: C.text, lh: 32 });
        body += rect(820, 440, 700, 240, { r: 14, stroke: C.red, fill: C.card });
        body += text(850, 480, "IT CANNOT", { size: 15, weight: 700, fill: C.red, ls: 2 });
        body += text(850, 524, "Fix a wrong or relabelled lot code\nRecord data a supplier never sent\nMeet the rule by being a blockchain\nAdd value if one company holds it all", { size: 18, fill: C.text, lh: 32 });
        return frame({ kicker: K, title: "Traceability platform first, then decide on a ledger", subtitle: "FSMA 204 requires records within 24 hours, not blockchain", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-development-food-safety.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Food safety blockchain development: FSMA 204 Key Data Elements, traceability lot codes, the 24-hour FDA sortable spreadsheet, recall scope and supplier records",
      svg: () => {
        let body = text(80, 220, "Food Safety", { size: 54, weight: 700 });
        body += text(80, 286, "Blockchain", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Shared FSMA 204 lot records for food companies", { size: 22, fill: C.muted });
        ["Key Data Elements", "Traceability lot codes", "24-hour spreadsheet", "Recall scope", "Supplier records"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 330, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 310 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
