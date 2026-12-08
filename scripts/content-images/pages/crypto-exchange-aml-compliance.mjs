import { C, frame, box, text, pill, rect, arrow, path, numCircle } from "../lib.mjs";

const K = "Crypto Exchange AML Compliance";

export default {
  slug: "crypto-exchange-aml-compliance",
  contentDir: "crypto-exchange-aml-compliance-seo",
  images: [
    // 1 ─ Hero
    {
      file: "crypto-exchange-aml-compliance-hub.webp",
      placement: "Hero",
      alt: "Crypto exchange AML compliance systems in four parts: sanctions and address screening before withdrawals are signed and deposits are credited; transaction monitoring rules; Travel Rule data exchange for transfers of $3,000 or more; and SAR case management with a 30-day filing clock; the exchange's compliance officer owns the program and every filing decision",
      svg: () => {
        let body = "";
        body += text(80, 236, "Controls that act", { size: 50, weight: 700 });
        body += text(80, 296, "before money moves", { size: 50, weight: 700, fill: C.amber });
        body += text(80, 352, "Screening, monitoring, Travel Rule and\ncase management, built into your exchange.\nYour compliance officer owns every decision.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "You own code + accounts"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 280 });
        });
        const b = [
          ["Sanctions screening", "Before signing and crediting"],
          ["Transaction monitoring", "Pattern rules (KYT)"],
          ["Travel Rule", "$3,000+ in the US"],
          ["SAR case management", "$2,000 floor · 30-day clock"],
        ];
        b.forEach(([t, s], i) => {
          const x = 720 + (i % 2) * 420;
          const y = 200 + Math.floor(i / 2) * 200;
          body += box(x, y, 390, 170, { title: t, sub: s, titleSize: 24, subSize: 18, accent: i === 0 });
        });
        body += text(720, 640, "Rules: 31 CFR 1022.210, 1022.320, 1010.410 · OFAC", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ 2025–2026 changes
    {
      file: "crypto-aml-rule-changes-2025-2026.webp",
      heading: "What Changed in 2025 and 2026",
      placement: 'H2 "What Changed in 2025 and 2026"',
      alt: "US and global crypto AML changes in 2025 and 2026: Tornado Cash removed from the SDN list on 21 March 2025; FATF revised Recommendation 16 in June 2025; GENIUS Act signed 18 July 2025 with the OCC rule effective 18 January 2027; FinCEN SAR FAQs on 9 October 2025; FinCEN AML program proposal on 10 April 2026; California DFAL licensing from 1 July 2026; FATF reports 83% of jurisdictions with Travel Rule laws in July 2026; FinCEN withdrew the unhosted wallet and mixing proposals on 6 October 2026 and the $250 Travel Rule proposal on 9 November 2026, so the US threshold stays $3,000; MEXC Global order effective 10 December 2026",
      svg: () => {
        let body = "";
        const ev = [
          ["21 Mar 2025", "Tornado Cash delisted", "OFAC"],
          ["18 Jun 2025", "FATF R.16 revised", "In force by end-2030"],
          ["18 Jul 2025", "GENIUS Act signed", "OCC rule: 18 Jan 2027"],
          ["9 Oct 2025", "FinCEN SAR FAQs", "90-day review optional"],
          ["10 Apr 2026", "AML program NPRM", "Still proposed"],
          ["1 Jul 2026", "California DFAL", "Licensing in force"],
          ["16 Jul 2026", "FATF 7th update", "83% have Travel Rule laws"],
          ["6 Oct 2026", "Proposals withdrawn", "Unhosted wallets, mixing"],
          ["9 Nov 2026", "$250 proposal withdrawn", "US threshold stays $3,000"],
          ["10 Dec 2026", "MEXC Global order", "Counterparty screening"],
        ];
        ev.forEach(([d, t, s], i) => {
          const col = i % 5;
          const row = Math.floor(i / 5);
          const x = 80 + col * 292;
          const y = 200 + row * 260;
          const hi = i === 8;
          body += rect(x, y, 272, 220, { r: 14, stroke: hi ? C.amber : C.stroke, fill: hi ? "#1f2033" : C.card });
          body += text(x + 22, y + 44, d, { size: 17, weight: 700, fill: C.amber, ls: 1 });
          body += text(x + 22, y + 92, t, { size: 21, weight: 700, maxWidth: 232, lh: 27 });
          body += text(x + 22, y + 170, s, { size: 16, fill: C.muted, maxWidth: 232, lh: 22 });
        });
        return frame({ kicker: K, title: "What changed in 2025 and 2026", subtitle: "Sources: Treasury, OFAC, FATF, FinCEN, Federal Register, California DFPI", body });
      },
    },
    // 3 ─ Architecture
    {
      file: "crypto-exchange-aml-engine-architecture.webp",
      heading: "How an Exchange AML Compliance Engine Fits Together",
      placement: 'H2 "How an Exchange AML Compliance Engine Fits Together"',
      alt: "Crypto exchange AML compliance engine architecture: the matching engine, ledger and wallet services publish deposit, withdrawal, trade and login events to an event stream; screening checks addresses and counterparty exchanges before signing and crediting; the customer risk profile from KYC sets monitoring thresholds; monitoring rules and the Travel Rule gateway raise alerts into case management; the compliance officer decides on SAR filing; an append-only evidence store keeps records for five years",
      svg: () => {
        let body = "";
        // Source systems
        const src = ["Matching engine", "Ledger", "Wallet services", "Accounts + KYC"];
        src.forEach((s, i) => {
          body += box(80, 200 + i * 112, 280, 88, { title: s, titleSize: 20 });
          body += arrow(360, 244 + i * 112, 430, 244 + i * 112, { color: C.muted });
        });
        body += box(440, 200, 170, 424, { kicker: "EVENTS", title: "Event stream", sub: "Deposits\nWithdrawals\nTrades\nLogins\nProfile changes", titleSize: 22, subSize: 16 });
        // Controls
        const ctl = [
          ["Screening", "Before signing and crediting", true],
          ["Customer risk", "KYC + expected activity → thresholds"],
          ["Monitoring rules (KYT)", "Patterns, owner, test set"],
          ["Travel Rule gateway", "IVMS101 · hold if data missing"],
        ];
        ctl.forEach(([t, s, a], i) => {
          body += arrow(610, 244 + i * 112, 680, 244 + i * 112);
          body += box(690, 200 + i * 112, 400, 88, { title: t, sub: s, titleSize: 20, subSize: 15, accent: a });
          body += arrow(1090, 244 + i * 112, 1160, 330 + 44, { color: C.muted });
        });
        body += box(1170, 270, 350, 210, { kicker: "ALERTS", title: "Case management", sub: "Owner · evidence · 30-day SAR clock", titleSize: 26, subSize: 17, accent: true });
        body += arrow(1345, 480, 1345, 540);
        body += box(1170, 550, 350, 120, { title: "Compliance officer decides", sub: "Your team files with FinCEN", titleSize: 20, subSize: 16 });
        body += rect(80, 700, 1440, 70, { r: 12, stroke: C.stroke, fill: C.bg2 });
        body += text(110, 744, "Evidence store: append-only logs, list versions, decisions · records kept 5 years · examiner and auditor exports", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Compliance sits beside the ledger, not after it", body });
      },
    },
    // 4 ─ SAR workflow
    {
      file: "crypto-exchange-sar-case-workflow.webp",
      heading: "SAR Case Management: From Alert to Filing",
      placement: 'H2 "SAR Case Management: From Alert to Filing"',
      alt: "SAR case management for a crypto exchange in six steps: alert from a rule, screening hit, Travel Rule failure or staff referral; triage by an analyst; investigation with transaction history, on-chain tracing and linked accounts; decision by the compliance officer, which records the date of initial detection that starts the 30-day SAR deadline; filing by the exchange's own team through FinCEN BSA E-Filing; follow-up reviews and five-year record retention",
      svg: () => {
        let body = "";
        const steps = [
          ["Alert", "Rule, screening hit,\nTravel Rule failure,\nstaff referral"],
          ["Triage", "Close with a reason\nor open a case"],
          ["Investigate", "History, tracing,\nKYC, linked accounts"],
          ["Decide", "Compliance officer;\ndetection date logged"],
          ["File", "Your team, via\nBSA E-Filing"],
          ["Follow up", "Your review cadence;\nrecords kept 5 years"],
        ];
        const w = 222, gap = 22, y = 300;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          body += numCircle(x + w / 2, y - 40, i + 1);
          body += box(x, y, w, 180, { title: t, sub: s, titleSize: 24, subSize: 16, top: true, accent: i === 3 });
          if (i < steps.length - 1) body += arrow(x + w + 2, y + 90, x + w + gap - 2, y + 90);
        });
        // 30-day clock bar from Decide (detection) to File
        const xa = 80 + 2 * (w + gap), xb = 80 + 4 * (w + gap) + w;
        body += path([[xa + 10, 540], [xb - 10, 540]], { color: C.amberSoft });
        body += text(xa + 10, 585, "SAR due within 30 calendar days of initial detection (MSBs, 31 CFR 1022.320)", { size: 19, weight: 600, fill: C.amber });
        body += text(80, 700, "We build the tools. We never decide whether to file, and we never file on your behalf.", { size: 19, fill: C.muted });
        return frame({ kicker: K, title: "From alert to filing, with the clock visible", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-crypto-exchange-aml-compliance.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Crypto exchange AML compliance systems: monitoring, screening and Travel Rule",
      svg: () => {
        let body = text(80, 220, "Crypto Exchange", { size: 54, weight: 700 });
        body += text(80, 286, "AML Compliance", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Monitoring, screening and Travel Rule systems", { size: 22, fill: C.muted });
        ["Sanctions screening", "KYT rules", "Travel Rule", "SAR cases", "Evidence trail"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
