import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Blockchain Consulting for Banks";

export default {
  slug: "blockchain-consulting-banks",
  contentDir: "blockchain-consulting-banks-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-consulting-banks-hub.webp",
      placement: "Hero",
      alt: "Blockchain consulting for banks and credit unions: a permission map by charter and regulator, a use case and business case, the choice between a tokenized deposit, a stablecoin subsidiary or a partner, a custody and key management model, network choice, vendor due diligence and a controls pack for the board and examiners, before any build",
      svg: () => {
        let body = "";
        body += text(80, 236, "Permission is easier now.", { size: 46, weight: 700 });
        body += text(80, 296, "Readiness is the work.", { size: 46, weight: 700, fill: C.amber });
        body += text(80, 352, "Digital asset strategy for US banks and\ncredit unions: what to offer, under which\npermissions, with which vendors and controls.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "You own every deliverable"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 300 });
        });
        const b = [
          ["Permission map", "Charter, regulator, letters, rules"],
          ["Use case + business case", "Demand, deposits, fees, cost, risk"],
          ["Instrument", "Tokenized deposit, stablecoin\nsubsidiary, partner or wait"],
          ["Custody + keys", "Build, technology partner\nor sub-custodian"],
          ["Vendors + exit", "Third-party risk life cycle"],
          ["Controls pack", "Runbooks, GL, AML, board paper"],
        ];
        b.forEach(([t, s], i) => {
          const x = 680 + (i % 2) * 430;
          const y = 170 + Math.floor(i / 2) * 165;
          body += box(x, y, 400, 140, { title: t, sub: s, titleSize: 24, subSize: 17, accent: i === 2 });
        });
        body += text(680, 690, "Advisers and engineers, not a law firm, custodian or regulator.\nYour counsel makes the legal calls; we bring the evidence.", { size: 16, fill: C.dim, lh: 24 });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ What changed timeline
    {
      file: "bank-digital-asset-rules-2025-2026.webp",
      heading: "What Changed for Banks in 2025 and 2026",
      placement: 'H2 "What Changed for Banks in 2025 and 2026"',
      alt: "US bank digital asset rule changes in 2025 and 2026: OCC Interpretive Letter 1183 removed the non-objection step on 7 March 2025; FDIC FIL-7-2025 removed prior approval on 28 March 2025; the Federal Reserve withdrew its crypto notice letters on 24 April 2025; the agencies issued a joint statement on crypto safekeeping on 14 July 2025; the GENIUS Act became law on 18 July 2025; the Fed sunset its novel activities program on 15 August 2025; OCC letters 1186 and 1188 covered network fees and riskless principal trades in November and December 2025; the FDIC proposed GENIUS standards with a technology-neutral deposit definition on 7 April 2026; the agencies proposed new third-party risk guidance on 11 September 2026; the OCC issued its final GENIUS rule on 21 October 2026; the Act takes effect on 18 January 2027",
      svg: () => {
        let body = "";
        const ev = [
          ["7 Mar 2025", "OCC IL 1183", "Custody, stablecoin, nodes;\nno non-objection step"],
          ["28 Mar 2025", "FDIC FIL-7-2025", "No prior FDIC approval"],
          ["24 Apr 2025", "Fed withdraws", "SR 22-6, SR 23-8 and the\n2023 joint statements"],
          ["14 Jul 2025", "Safekeeping", "Joint statement: keys are\na primary risk"],
          ["18 Jul 2025", "GENIUS Act law", "Bank issuance only via\nan approved subsidiary"],
          ["15 Aug 2025", "Fed program ends", "Novel activities program\nsunset; SR 23-7 rescinded"],
          ["Nov–Dec 2025", "OCC IL 1186, 1188", "Network fees; riskless\nprincipal trades"],
          ["7 Apr 2026", "FDIC proposal", "Tokenized deposits stay\ndeposits; no pass-through"],
          ["11 Sep 2026", "Vendor guidance", "Proposal to replace 2023\nthird-party guidance"],
          ["21 Oct 2026", "OCC final rule", "First final GENIUS rule"],
        ];
        ev.forEach(([d, t, s], i) => {
          const col = i % 5;
          const row = Math.floor(i / 5);
          const x = 80 + col * 292;
          const y = 200 + row * 250;
          const hi = i === 0 || i === 4 || i === 9;
          body += rect(x, y, 272, 220, { r: 14, stroke: hi ? C.amber : C.stroke, fill: hi ? "#1f2033" : C.card });
          body += text(x + 22, y + 44, d, { size: 17, weight: 700, fill: C.amber, ls: 1 });
          body += text(x + 22, y + 92, t, { size: 21, weight: 700, maxWidth: 232, lh: 27 });
          body += text(x + 22, y + 150, s, { size: 16, fill: C.muted, lh: 22 });
        });
        body += text(80, 728, "Next: GENIUS Act and OCC rule effective 18 January 2027. FDIC, Fed and NCUA rules still proposals on 8 December 2026.", { size: 17, fill: C.text, weight: 600 });
        return frame({ kicker: K, title: "What changed for banks in 2025 and 2026", subtitle: "Sources: OCC, FDIC, Federal Reserve, Congress. Not legal advice.", body });
      },
    },
    // 3 ─ Instrument choice
    {
      file: "tokenized-deposit-vs-stablecoin-subsidiary-vs-partner.webp",
      heading: "Choose the Instrument: Tokenized Deposit, Stablecoin Subsidiary or Partner",
      placement: 'H2 "Choose the Instrument: Tokenized Deposit, Stablecoin Subsidiary or Partner"',
      alt: "Four options for a bank's on-chain dollar: a tokenized deposit stays an insured deposit on the bank's balance sheet, can pay interest and usually moves only among the bank's customers or network; a payment stablecoin needs an approved subsidiary, one-for-one reserves, redemption and AML programs, pays no yield and its reserves get no pass-through insurance; a partner's stablecoin or custody is the fastest route, with vendor risk instead of build risk; waiting keeps a permission map and vendor shortlist current until demand is clear",
      svg: () => {
        let body = "";
        const cols = [
          ["TOKENIZED DEPOSIT", "Still a deposit", "On your balance sheet;\ninsured; can pay interest", "Moves among your\ncustomers or a bank\nnetwork", "Commercial clients", C.green],
          ["STABLECOIN SUBSIDIARY", "Approved subsidiary", "1:1 reserves, redemption,\nmonthly disclosure", "No yield to holders.\nReserves not pass-\nthrough insured", "Banks able to run an issuer", C.amber],
          ["PARTNER", "Regulated third party", "Their stablecoin, custody\nor trading for your clients", "Fastest route. Vendor\nrisk replaces build\nrisk; shared revenue", "Community banks, CUs", C.blue],
          ["WAIT AND PREPARE", "No product yet", "Permission map and\nvendor shortlist kept current", "Revisit when demand\nor final FDIC, Fed\nand NCUA rules arrive", "No clear demand", C.red],
        ];
        const w = 340, gap = 26;
        cols.forEach(([k, who, how, what, fit, col], i) => {
          const x = 80 + i * (w + gap);
          body += rect(x, 200, w, 520, { r: 16, stroke: col, fill: i === 0 ? "#1f2033" : C.card });
          body += text(x + 24, 240, k, { size: 15, weight: 700, fill: col, ls: 2 });
          body += text(x + 24, 292, who, { size: 23, weight: 700, maxWidth: w - 48, lh: 29 });
          body += text(x + 24, 352, how, { size: 17, fill: C.text, lh: 25 });
          body += `<line x1="${x + 24}" y1="420" x2="${x + w - 24}" y2="420" stroke="${C.stroke}" stroke-width="1.5"/>`;
          body += text(x + 24, 460, what, { size: 17, fill: C.muted, lh: 25 });
          body += pill(x + 24, 640, fit, { size: 14, w: w - 48, color: col, fill: "rgba(255,255,255,0.03)" });
        });
        body += text(80, 775, "GENIUS Act: a deposit recorded on a distributed ledger is not a payment stablecoin. That line decides insurance, interest and regulator.", { size: 17, fill: C.text, weight: 600 });
        return frame({ kicker: K, title: "Which on-chain dollar, if any?", subtitle: "Start with the narrowest option that answers real customer demand. Not legal advice.", body });
      },
    },
    // 4 ─ Engagement steps
    {
      file: "bank-blockchain-consulting-engagement-steps.webp",
      heading: "How an Engagement Works",
      placement: 'H2 "How an Engagement Works"',
      alt: "Six steps of a bank blockchain consulting engagement: discovery and a permission map reviewed by counsel; a use case and instrument decision; architecture and a scored vendor shortlist; controls and documentation including key management runbooks, BSA/AML touchpoints and a board paper; a bounded pilot with launch limits and an independent audit of a frozen commit; then handover to the bank's team or a build, with the bank owning every deliverable, key and account",
      svg: () => {
        let body = "";
        const steps = [
          ["Discover", "Charter, demand,\nrisk appetite;\npermission map"],
          ["Decide", "Ranked use cases,\nbusiness case,\ninstrument"],
          ["Design", "Custody, network,\ncore + GL plan,\nvendor scores"],
          ["Document", "Risk assessment,\nrunbooks, AML,\nboard paper"],
          ["Pilot", "One process,\nlimits, audit of\na frozen commit"],
          ["Hand over", "Your team or\nvendor builds,\nor we build"],
        ];
        const w = 222, gap = 26, y = 250;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          body += numCircle(x + w / 2, y - 8, i + 1, { r: 21 });
          body += box(x, y + 30, w, 200, { title: t, sub: s, titleSize: 22, subSize: 16, accent: i === 0 || i === 3, pad: 14 });
          if (i < steps.length - 1) body += arrow(x + w + 2, y + 130, x + w + gap - 2, y + 130, { sw: 2 });
        });
        body += rect(80, 550, 700, 170, { r: 14, stroke: C.stroke, fill: C.card });
        body += text(110, 588, "YOUR COUNSEL DECIDES THE LAW", { size: 14, weight: 700, fill: C.amber, ls: 2 });
        body += text(110, 626, "We map permissions and gather technical, operational\nand vendor evidence. Legal opinions and filings stay\nwith your lawyers and compliance team.", { size: 17, fill: C.muted, lh: 26 });
        body += rect(820, 550, 700, 170, { r: 14, stroke: C.stroke, fill: C.card });
        body += text(850, 588, "FOUR WAYS TO WORK, ONE PROJECT LEAD", { size: 14, weight: 700, fill: C.amber, ls: 2 });
        body += text(850, 626, "Advice only, consulting then build, team extension,\nor review and rescue. You own the documents, code,\nkeys and vendor accounts from the start.", { size: 17, fill: C.muted, lh: 26 });
        return frame({ kicker: K, title: "From permission map to pilot", subtitle: "Stop or go decisions at every step, written down for the board", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-consulting-banks.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain consulting for banks and credit unions: permission map, tokenized deposit or stablecoin decision, custody, vendor due diligence and controls",
      svg: () => {
        let body = text(80, 220, "Blockchain Consulting", { size: 54, weight: 700 });
        body += text(80, 286, "for Banks", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Digital asset strategy for US banks and credit unions", { size: 22, fill: C.muted });
        ["Permission map", "Deposit or stablecoin", "Custody + keys", "Vendor diligence", "Board-ready controls"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
