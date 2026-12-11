import { C, frame, box, arrow, text, pill, rect, numCircle } from "../lib.mjs";

// Blog post: /blogs/crypto-aml-red-flags
// Images are written to public/images/blogs/crypto-aml-red-flags/ (nested dir).
const K = "Guide · Crypto AML Red Flags";

export default {
  slug: "blogs/crypto-aml-red-flags",
  contentDir: "blog-crypto-aml-red-flags-seo",
  images: [
    // 1 ─ Hero: flag → data → rule → review
    {
      file: "crypto-aml-red-flags-hero.webp",
      placement: "Hero",
      alt: "Crypto AML red flags turned into monitoring rules: a regulator red flag from FATF or FinCEN is matched to the data it needs, written as a rule with a trigger, window and threshold set by compliance, reviewed by an analyst, and decided by the compliance officer, with a SAR due within 30 days of initial detection for US money services businesses",
      svg: () => {
        let body = "";
        body += text(80, 220, "Crypto AML", { size: 56, weight: 700 });
        body += text(80, 288, "red flags", { size: 56, weight: 700, fill: C.amber });
        body += text(80, 348, "How exchanges turn FATF and FinCEN\nindicators into monitoring rules.", { size: 22, fill: C.muted, lh: 32 });
        ["FATF 2020: six categories", "FinCEN 2019: 30 red flags", "US SAR: $2,000 · 30 days"].forEach((l, i) => {
          body += pill(80, 450 + i * 56, l, { size: 15, w: 340 });
        });
        body += text(80, 700, "A red flag is a reason to look, not proof.", { size: 19, fill: C.text });
        const steps = [
          ["RED FLAG", "Pattern from FATF, FinCEN or your own cases"],
          ["DATA", "Ledger, analytics, KYC, device, Travel Rule"],
          ["RULE", "Trigger, window, threshold, owner, test set"],
          ["REVIEW", "Analyst triage and investigation"],
          ["DECISION", "Compliance officer: file or close, with reasons"],
        ];
        steps.forEach(([k, t], i) => {
          const y = 170 + i * 128;
          body += box(820, y, 660, 100, { kicker: k, title: t, titleSize: 20, align: "left", accent: i === 2 });
          if (i < steps.length - 1) body += arrow(1150, y + 102, 1150, y + 126);
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Six FATF categories with examples
    {
      file: "crypto-aml-red-flag-categories.webp",
      placement: 'H2 "Crypto AML Red Flags Mapped to Monitoring Rules"',
      alt: "Six categories of crypto AML red flags from the FATF 2020 report with examples: transaction size and frequency, such as several large transfers within 24 hours or structuring under limits; transaction patterns, such as deposit and withdrawal with little trading or a new user moving the whole balance out; anonymity, such as mixers, privacy coins, chain-hopping, peel chains and Tor logins; senders and recipients, such as accounts sharing devices or inconsistent KYC; source of funds, such as exposure to darknet markets, ransomware, scams or theft; and geography, such as exchanges in high-risk jurisdictions or location mismatches",
      svg: () => {
        const cats = [
          ["Size and frequency", "Large transfers in a short period; structuring under limits; first deposit out of profile"],
          ["Transaction patterns", "Deposit then withdrawal with little trading; whole balance moved out; conversions at a loss"],
          ["Anonymity", "Mixers; privacy coins; chain-hopping and bridges; peel chains; Tor or anonymizing IPs"],
          ["Senders and recipients", "Accounts sharing devices or addresses; inconsistent KYC; profile that does not fit"],
          ["Source of funds", "Exposure to darknet markets, ransomware, scams or theft; untraceable source of wealth"],
          ["Geography", "Exchanges in high-risk or sanctioned places; location that contradicts KYC"],
        ];
        let body = "";
        const cw = 450, ch = 270, gx = 35, gy = 36;
        cats.forEach(([t, sub], i) => {
          const col = i % 3, row = Math.floor(i / 3);
          const x = 80 + col * (cw + gx), y = 190 + row * (ch + gy);
          body += rect(x, y, cw, ch, { r: 18, fill: C.card });
          body += numCircle(x + 48, y + 52, i + 1, { r: 20 });
          body += text(x + 86, y + 60, t, { size: 25, weight: 700 });
          body += text(x + 30, y + 120, sub, { size: 19, fill: C.muted, maxWidth: cw - 60, lh: 28 });
        });
        body += text(80, 818, "Source: FATF, Virtual Assets Red Flag Indicators (September 2020). Examples abridged; FinCEN's 2019 advisory adds darknet, P2P and kiosk flags.", { size: 16, fill: C.muted, maxWidth: 1300 });
        return frame({ kicker: K, title: "Six categories of crypto AML red flags", body });
      },
    },
    // 3 ─ Rule anatomy
    {
      file: "crypto-aml-monitoring-rule-anatomy.webp",
      placement: 'H2 "How to Turn a Red Flag Into a Monitoring Rule"',
      alt: "Anatomy of a crypto AML monitoring rule, using rapid in and out as the example: red flag and source, risk it addresses, trigger on a withdrawal request, lookback window, condition comparing withdrawal with recent deposits and trading, customer segments, exclusions with reasons, severity and action such as alert or hold, a named owner, a test set of cases that must and must not fire, and a review date; values are set and back-tested by the compliance officer",
      svg: () => {
        const parts = [
          ["Red flag and source", "Deposit withdrawn with little trading · FATF 2020"],
          ["Risk it addresses", "Exchange used as a pass-through (layering)"],
          ["Trigger", "Any withdrawal request"],
          ["Lookback window", "Deposits in the past N hours"],
          ["Condition", "Withdrawal ≥ set share of deposits; low trading"],
          ["Segments", "Retail, high-risk and business settings"],
          ["Exclusions", "Return to own verified wallet, with a reason"],
          ["Severity and action", "Alert, or hold before signing for high risk"],
          ["Owner", "Named analyst queue and rule owner"],
          ["Test set", "Cases that must fire and must not fire"],
        ];
        let body = "";
        parts.forEach(([t, sub], i) => {
          const col = i % 2, row = Math.floor(i / 2);
          const x = 80 + col * 730, y = 180 + row * 118;
          body += rect(x, y, 700, 100, { r: 14, fill: i === 4 ? "#1f2033" : C.card, stroke: i === 4 ? C.amber : C.stroke, sw: i === 4 ? 2 : 1.5 });
          body += text(x + 24, y + 42, t.toUpperCase(), { size: 14, weight: 700, fill: C.amber, ls: 2 });
          body += text(x + 24, y + 76, sub, { size: 21, maxWidth: 650 });
        });
        body += text(80, 800, "Thresholds and windows are settings your compliance officer chooses and back-tests. They are not recommendations.", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "Anatomy of a monitoring rule: rapid in and out", body });
      },
    },
    // 4 ─ Data sources
    {
      file: "crypto-aml-red-flag-data-sources.webp",
      placement: 'H2 "The Data Each Red Flag Needs"',
      alt: "Five data sources behind crypto AML red flag rules, all joined to the internal ledger by customer, account and transaction: the ledger and trade history for size, frequency and rapid in and out; blockchain analytics for mixers, darknet, scams, peel chains and counterparty exchanges; KYC and customer profile for expected activity and source of wealth; device, IP and login data for linked accounts and location mismatch; and Travel Rule messages for missing originator data",
      svg: () => {
        let body = "";
        const cx = 800, cy = 500;
        body += rect(cx - 210, cy - 80, 420, 160, { r: 20, fill: "#1f2033", stroke: C.amber, sw: 2, filter: "glow" });
        body += text(cx, cy - 26, "MONITORING RULES", { size: 14, weight: 700, fill: C.amber, anchor: "middle", ls: 2 });
        body += text(cx, cy + 14, "joined on customer,", { size: 22, anchor: "middle" });
        body += text(cx, cy + 44, "account and transaction", { size: 22, anchor: "middle" });
        const src = [
          [80, 190, "Internal ledger", "Size, frequency, rapid in and out, dormant accounts"],
          [1120, 190, "Blockchain analytics", "Mixers, darknet, scams, peel chains, counterparties"],
          [80, 640, "KYC and profile", "Expected activity, source of wealth, vulnerable users"],
          [1120, 640, "Device, IP and logins", "Linked accounts, Tor and VPN, location mismatch"],
          [600, 190, "Travel Rule messages", "Missing or inconsistent originator data"],
        ];
        src.forEach(([x, y, t, sub]) => {
          body += box(x, y, 400, 140, { title: t, sub, titleSize: 23, subSize: 17, align: "left" });
        });
        body += arrow(480, 280, cx - 214, cy - 40);
        body += arrow(1120, 280, cx + 214, cy - 40);
        body += arrow(480, 690, cx - 214, cy + 40);
        body += arrow(1120, 690, cx + 214, cy + 40);
        body += arrow(800, 334, 800, cy - 84);
        body += text(80, 840, "Most monitoring gaps are data gaps: a rule cannot use data that never reaches it.", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "The data behind red flag rules", body });
      },
    },
    // 5 ─ Alert to SAR
    {
      file: "crypto-aml-alert-to-sar-process.webp",
      placement: 'H2 "From Alert to SAR: What Happens After a Red Flag Fires"',
      alt: "From alert to SAR at a US crypto exchange: 1 a rule fires with evidence attached, 2 an analyst triages and closes with a reason or escalates, 3 the case gathers transactions, tracing, KYC and linked accounts, 4 the compliance officer decides, 5 the team files through BSA E-Filing no later than 30 calendar days after initial detection and keeps records for five years, 6 continuing activity is reviewed; sanctions matches follow OFAC rules separately, with blocked virtual currency reported within 10 business days",
      svg: () => {
        const steps = [
          ["Alert", "Rule fires with transactions, exposure and rule version"],
          ["Triage", "Close with a written reason, or escalate"],
          ["Investigation", "Tracing, KYC, device links, earlier cases"],
          ["Decision", "Compliance officer decides; detection date recorded"],
          ["Filing", "BSA E-Filing within 30 days; keep records 5 years"],
          ["Follow-up", "Continuing activity on your program's cadence"],
        ];
        let body = "";
        const w = 220, gap = 26;
        steps.forEach(([t, sub], i) => {
          const x = 80 + i * (w + gap), y = 220;
          body += rect(x, y, w, 330, { r: 16, fill: i === 3 ? "#1f2033" : C.card, stroke: i === 3 ? C.amber : C.stroke, sw: i === 3 ? 2 : 1.5 });
          body += numCircle(x + w / 2, y + 56, i + 1, { r: 22 });
          body += text(x + w / 2, y + 130, t, { size: 24, weight: 700, anchor: "middle" });
          body += text(x + w / 2, y + 176, sub, { size: 17, fill: C.muted, anchor: "middle", maxWidth: w - 30, lh: 25 });
          if (i < steps.length - 1) body += arrow(x + w + 2, y + 165, x + w + gap - 2, y + 165);
        });
        body += rect(80, 600, 1450, 150, { r: 16, fill: C.card, stroke: C.red, dash: "6 6" });
        body += text(110, 645, "ALONGSIDE", { size: 14, weight: 700, fill: C.red, ls: 2 });
        body += text(110, 684, "Urgent cases: phone law enforcement as well as filing.   SAR confidentiality: never reveal a SAR exists.", { size: 19 });
        body += text(110, 720, "Sanctions match: OFAC rules apply separately; blocked virtual currency is reported within 10 business days.", { size: 19 });
        body += text(80, 820, "Sources: 31 CFR 1022.320 (US money services businesses); OFAC virtual currency FAQs.", { size: 16, fill: C.muted });
        return frame({ kicker: K, title: "From red flag alert to SAR decision", body });
      },
    },
    // 6 ─ OG
    {
      file: "og-crypto-aml-red-flags.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Crypto AML red flags: how exchanges turn FATF and FinCEN indicators into monitoring rules",
      svg: () => {
        let body = text(80, 200, "Crypto AML", { size: 58, weight: 700 });
        body += text(80, 270, "Red Flags", { size: 58, weight: 700, fill: C.amber });
        body += text(80, 326, "From FATF and FinCEN lists to monitoring rules", { size: 22, fill: C.muted });
        ["Red flag", "Data", "Rule", "Review", "SAR"].forEach((l, i) => {
          body += pill(80 + i * 170, 390, l, { size: 15, w: 150 });
          if (i < 4) body += arrow(80 + i * 170 + 152, 405, 80 + (i + 1) * 170 - 2, 405);
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain · Guide", body });
      },
    },
  ],
};
