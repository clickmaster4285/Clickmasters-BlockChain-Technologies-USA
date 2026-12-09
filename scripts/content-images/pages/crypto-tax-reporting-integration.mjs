import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Crypto Tax Reporting Integration";

export default {
  slug: "crypto-tax-reporting-integration",
  contentDir: "crypto-tax-reporting-integration-seo",
  images: [
    // 1 ─ Hero
    {
      file: "crypto-tax-reporting-integration-1099-da.webp",
      placement: "Hero",
      alt: "Crypto tax reporting integration for US brokers, exchanges, wallets and DeFi apps: trades, transfers and on-chain events become Form 1099-DA records, cost basis tracked lot by lot in each wallet or account, customer exports, and reconciliation against the ledger; tax advisers decide the positions and the system applies them",
      svg: () => {
        let body = "";
        body += text(80, 236, "Tax records that", { size: 50, weight: 700 });
        body += text(80, 296, "match the ledger", { size: 50, weight: 700, fill: C.amber });
        body += text(80, 352, "Form 1099-DA files, wallet-by-wallet cost basis,\ncustomer exports and reconciliation, built for\nUS brokers, exchanges, wallets and DeFi apps.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "You own code + tax data"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 280 });
        });
        const b = [
          ["Form 1099-DA", "Proceeds from 2025,\nbasis for covered units\nfrom 2026"],
          ["Lots per wallet", "Earliest first or\nthe customer's choice,\nnever pooled"],
          ["Exports", "Full history for users\nand their preparers"],
          ["Reconciliation", "Forms checked against\nthe ledger before filing"],
        ];
        b.forEach(([t, s], i) => {
          const x = 720 + (i % 2) * 420;
          const y = 190 + Math.floor(i / 2) * 210;
          body += box(x, y, 390, 180, { title: t, sub: s, titleSize: 24, subSize: 18, accent: i === 1 });
        });
        body += text(720, 650, "Your tax advisers decide; the system applies it", { size: 18, fill: C.muted });
        body += text(720, 686, "Rules checked 9 Dec 2026 · not tax advice", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Timeline
    {
      file: "form-1099-da-timeline-2024-2027.webp",
      heading: "What Changed: Form 1099-DA From 2025 to 2027",
      placement: 'H2 "What Changed: Form 1099-DA From 2025 to 2027"',
      alt: "Form 1099-DA timeline checked 9 December 2026: final custodial broker regulations in June 2024, published July 2024; gross proceeds reporting and wallet-by-wallet basis rules from 1 January 2025; the separate DeFi broker rule repealed under the Congressional Review Act on 10 April 2025; Notice 2025-33 in June 2025 removing backup withholding for 2025 and 2026 sales; basis reporting for covered units from 1 January 2026; first statements due 17 February 2026 and electronic filing through IRIS by 31 March 2026; Notice 2026-20 extending lot identification relief through 2026; backup withholding from 1 January 2027",
      svg: () => {
        let body = "";
        const steps = [
          ["Jun–Jul 2024", "Final rules for\ncustodial brokers\n(T.D. 10000)"],
          ["1 Jan 2025", "Gross proceeds\nreported; basis\nper wallet"],
          ["10 Apr 2025", "DeFi broker rule\nrepealed (CRA)"],
          ["1 Jan 2026", "Basis reported\nfor covered units"],
          ["Feb–Mar 2026", "First statements\n17 Feb; IRIS\nfiling 31 Mar"],
          ["1 Jan 2027", "Backup\nwithholding\nstarts"],
        ];
        const w = 222, gap = 22;
        body += rect(80, 396, 1440, 4, { r: 2, fill: C.stroke, stroke: C.stroke });
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          const accent = i === 3 || i === 5;
          body += numCircle(x + 30, 398, i + 1);
          body += box(x, 440, w, 200, { title: t, sub: s, titleSize: 21, subSize: 17, top: true, accent });
        });
        body += text(80, 250, "Relief along the way", { size: 22, weight: 700, fill: C.amber });
        body += text(80, 290, "Notice 2025-33: no backup withholding on 2025 or 2026 sales.", { size: 19, fill: C.text });
        body += text(80, 324, "Notice 2026-20: lots can be identified in the customer's own records through 2026.", { size: 19, fill: C.text });
        body += text(80, 720, "Basis appears only for covered units: acquired after 2025 and held in the same custodial account until sold.", { size: 18, fill: C.muted });
        body += text(80, 756, "Units transferred in from another broker or a wallet are generally noncovered.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Form 1099-DA, step by step", body });
      },
    },
    // 3 ─ Wallet-by-wallet lots
    {
      file: "wallet-by-wallet-cost-basis-lots.webp",
      heading: "Cost Basis Wallet by Wallet",
      placement: 'H2 "Cost Basis Wallet by Wallet"',
      alt: "Wallet-by-wallet cost basis: one customer holds the same asset in account A and account B, each with its own lots; a sale of 3 units from account A draws only on account A's two earliest lots, unless the customer identified specific lots, leaving its later lot and all of account B's lots untouched; units transferred in from another broker or wallet are noncovered, and customer-provided acquisition information may choose lots but may not set the basis reported on Form 1099-DA",
      svg: () => {
        let body = "";
        const acct = (x, label, lots, hi) => {
          let s = rect(x, 210, 660, 400, { r: 16, stroke: hi ? C.amber : C.stroke, fill: C.bg2 });
          s += text(x + 30, 256, label, { size: 24, weight: 700, fill: hi ? C.amber : C.text });
          lots.forEach(([t, sub, used], i) => {
            const y = 290 + i * 100;
            s += rect(x + 30, y, 600, 80, { r: 12, stroke: used ? C.amber : C.stroke, fill: used ? "#1f2033" : C.card, dash: used ? undefined : "6 5" });
            s += text(x + 54, y + 34, t, { size: 20, weight: 600 });
            s += text(x + 54, y + 62, sub, { size: 16, fill: C.muted });
          });
          return s;
        };
        body += acct(80, "Account A: sale of 3 units", [
          ["Lot 1 · 2 units · Jan 2026", "Covered · sold first (earliest)", true],
          ["Lot 2 · 1 unit · Feb 2026", "Covered · sold second", true],
          ["Lot 3 · 4 units · Apr 2026", "Covered · later lot, not needed for this sale", false],
        ], true);
        body += acct(860, "Account B: no sale", [
          ["Lot 4 · 5 units · Dec 2025", "Noncovered · not used by A's sale", false],
          ["Lot 5 · 2 units · Mar 2026", "Covered · not used by A's sale", false],
        ], false);
        body += arrow(745, 410, 855, 410, { dash: "6 5" });
        body += text(800, 390, "never pooled", { size: 15, fill: C.muted, anchor: "middle" });
        body += text(80, 680, "Default: earliest units in that account first. The customer may identify lots instead.", { size: 19, weight: 600 });
        body += text(80, 716, "Customer-provided acquisition information may choose lots, not set reported basis.", { size: 18, fill: C.muted });
        body += text(80, 750, "Rev. Proc. 2024-28 let taxpayers allocate pre-2025 basis to each wallet as of 1 January 2025.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Lots belong to one wallet or account", body });
      },
    },
    // 4 ─ Pipeline
    {
      file: "crypto-tax-data-pipeline.webp",
      heading: "The Tax Data Pipeline We Build",
      placement: 'H2 "The Tax Data Pipeline We Build"',
      alt: "Crypto tax data pipeline in six stages: ingest trades, deposits, withdrawals, fees, rewards and on-chain events with their source; classify each event into types defined by tax advisers, sending unknown events to review; price each event in dollars from a documented source; apply lots per wallet or account, keeping covered and noncovered apart; produce Form 1099-DA records, state files and customer exports; and reconcile totals against the ledger and custody balances before filing, with corrected returns from the same pipeline",
      svg: () => {
        let body = "";
        const steps = [
          ["Ingest", "Ledger, fills,\ndeposits, chain\nevents + source"],
          ["Classify", "Adviser-defined\ntypes; unknowns\nto review"],
          ["Price", "Dollar value at\nthe event from a\nnamed source"],
          ["Lots", "Per wallet or\naccount; covered\nvs noncovered"],
          ["Forms + exports", "1099-DA, state\nfiles, customer\nexports"],
          ["Reconcile", "Check against\nledger; corrected\nreturns"],
        ];
        const w = 214, gap = 31;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          const y = 300;
          body += numCircle(x + 30, y - 30, i + 1);
          body += box(x, y, w, 220, { title: t, sub: s, titleSize: 21, subSize: 17, top: true, accent: i === 3 });
          if (i < 5) body += arrow(x + w + 3, y + 110, x + w + gap - 3, y + 110);
        });
        body += rect(80, 600, 1440, 150, { r: 12, stroke: C.stroke, fill: C.bg2 });
        body += text(110, 650, "Tax positions come from your advisers, written down and versioned by year.", { size: 19, weight: 600 });
        body += text(110, 690, "Units in integers, money in cents; every number traceable to its inputs.", { size: 18, fill: C.muted });
        body += text(110, 726, "Last year's forms must regenerate exactly from stored inputs and the rule version used.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "From ledger to Form 1099-DA in six stages", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-crypto-tax-reporting-integration.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Crypto tax reporting integration: Form 1099-DA, wallet-by-wallet cost basis and reconciliation",
      svg: () => {
        let body = text(80, 220, "Crypto Tax Reporting", { size: 54, weight: 700 });
        body += text(80, 286, "Integration", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Form 1099-DA, cost basis and reconciliation for US brokers", { size: 22, fill: C.muted });
        ["Form 1099-DA", "Lots per wallet", "Exports", "Reconciliation", "2025–2027 rules"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
