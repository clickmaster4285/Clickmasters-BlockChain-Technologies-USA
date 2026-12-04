import { C, frame, box, text, pill, arrow, timeline } from "../lib.mjs";

const K = "Case study · Stablecoin payroll";

export default {
  slug: "case-studies",
  contentDir: "case-study-stablecoin-payroll-protocol-seo",
  images: [
    {
      file: "payroll-magic-link-onboarding.webp",
      placement: 'H3 "Contractor onboarding with Magic Link"',
      alt: "Contractor onboarding with Magic Link: an email invitation, email login that creates a USDC wallet without a seed phrase, confirmation of payment details, then the first USDC pay run; average 8 minutes, 94% of 340 contractors onboarded within 7 days",
      svg: () => {
        const steps = [
          { title: "Email invitation", sub: "“Claim your USDC wallet in 2 minutes”" },
          { title: "Email login", sub: "Magic Link creates the wallet; no seed phrase, no app" },
          { title: "Confirm details", sub: "Contractor checks payment details", accent: true },
          { title: "First pay run", sub: "USDC arrives in under 4 minutes" },
        ];
        let body = timeline(steps, { y: 320, cardH: 130 });
        body += box(80, 640, 460, 140, { title: "8 minutes", sub: "average onboarding time", titleSize: 44, subSize: 19, accent: true });
        body += box(580, 640, 460, 140, { title: "94%", sub: "of 340 contractors onboarded within 7 days", titleSize: 44, subSize: 19, stroke: C.green });
        body += box(1080, 640, 440, 140, { title: "Opt-in", sub: "USDC stays the contractor's choice", titleSize: 34, subSize: 19 });
        return frame({ kicker: K, title: "Onboarding a contractor without crypto knowledge", body });
      },
    },
    {
      file: "payroll-batchpay-one-transaction.webp",
      placement: 'H3 "The payroll contract: one transaction for 340 payments"',
      alt: "Batch payroll on Polygon PoS: finance approves 340 invoices, the treasury wallet funds the payroll contract, and a single batchPay() call sends each contractor the exact USDC invoice amount in one transaction for $0.08 to $0.12 in gas",
      svg: () => {
        let body = box(80, 230, 380, 130, { title: "Approved invoices", sub: "340 contractors, exact USD amounts", titleSize: 24, subSize: 18 });
        body += box(80, 420, 380, 130, { title: "Treasury wallet", sub: "Funds the contract with the run total", titleSize: 24, subSize: 18 });
        body += pill(560, 252, "ONE TRANSACTION", { size: 14, w: 200, ls: 2 });
        body += box(560, 300, 440, 200, { title: "batchPay()", sub: "Payroll contract on Polygon PoS", titleSize: 40, subSize: 19, accent: true });
        body += arrow(466, 295, 552, 360);
        body += arrow(466, 485, 552, 440);
        const ys = [210, 330, 450, 570];
        ["Contractor 1", "Contractor 2", "Contractor 3", "… Contractor 340"].forEach((t, i) => {
          body += box(1140, ys[i], 380, 90, { title: t, sub: "USDC = invoice amount", titleSize: 21, subSize: 16, dash: i === 3 ? "8 6" : undefined });
          body += arrow(1006, 400, 1132, ys[i] + 45, { color: C.green });
        });
        body += pill(560, 560, "GAS FOR THE WHOLE RUN: $0.08–$0.12", { size: 16, w: 440, color: C.green, fill: "rgba(52,211,153,0.08)" });
        body += box(80, 700, 1180, 100, { title: "One event per payment, so accounting matches every transfer to its invoice", titleSize: 23, align: "left", pad: 28 });
        return frame({ kicker: K, title: "One contract call pays 340 contractors", body });
      },
    },
    {
      file: "payroll-wire-vs-usdc-contractor-view.webp",
      placement: 'H2 "What Changed for Contractors"',
      alt: "Wire transfers compared with USDC payroll after 12 months: arrival time 3 to 7 business days versus under 4 minutes, failed or returned payments 8.4 a month versus 0, contractor satisfaction 54% versus 91%, and monthly processing cost $52,500 versus $180",
      svg: () => {
        let body = pill(560, 190, "INTERNATIONAL WIRE", { size: 15, w: 420, ls: 2, color: C.red, fill: "rgba(248,113,113,0.08)" });
        body += pill(1100, 190, "USDC PAYROLL", { size: 15, w: 420, ls: 2, color: C.green, fill: "rgba(52,211,153,0.08)" });
        const rows = [
          ["Time to arrive", "3–7 business days", "Under 4 minutes"],
          ["Failed or returned", "8.4 a month", "0"],
          ["Contractor satisfaction", "54%", "91%"],
          ["Monthly processing cost", "$52,500", "$180"],
        ];
        rows.forEach(([m, a, b], i) => {
          const y = 250 + i * 135;
          body += text(80, y + 68, m, { size: 24, weight: 600 });
          body += box(560, y, 420, 112, { title: a, titleSize: 32, stroke: C.red });
          body += box(1100, y, 420, 112, { title: b, titleSize: 32, stroke: C.green, accent: i === 2 });
          body += arrow(988, y + 56, 1092, y + 56);
        });
        return frame({ kicker: K, title: "What changed after 12 months", body });
      },
    },
  ],
};
