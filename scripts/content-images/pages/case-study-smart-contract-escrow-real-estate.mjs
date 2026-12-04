import { C, frame, box, text, pill, arrow } from "../lib.mjs";

const K = "Case study · Smart contract escrow";

export default {
  slug: "case-studies",
  contentDir: "case-study-smart-contract-escrow-real-estate-seo",
  images: [
    {
      file: "cre-escrow-sequential-vs-parallel.webp",
      placement: 'H2 "The Problem: Sequential, Manually Coordinated Closings"',
      alt: "Commercial real estate closing steps run one after another in a traditional closing: title search 7 to 14 days, financing 5 to 10 days, inspection 3 to 7 days, appraisal 5 to 10 days and documentary review 3 to 5 days, 21 to 45 days in total; with smart contract escrow the title company, lender, inspector and appraiser confirm in parallel and funds release after a 24-hour dispute window",
      svg: () => {
        let body = pill(80, 180, "TRADITIONAL: ONE STEP AFTER ANOTHER", { size: 15, w: 470, ls: 2, color: C.red, fill: "rgba(248,113,113,0.08)" });
        const seq = [["Title search", "7–14 days"], ["Financing", "5–10 days"], ["Inspection", "3–7 days"], ["Appraisal", "5–10 days"], ["Doc review", "3–5 days"]];
        seq.forEach(([t, s], i) => {
          const x = 80 + i * 292;
          body += box(x, 240, 252, 120, { title: t, sub: s, titleSize: 23, subSize: 21 });
          if (i < 4) body += arrow(x + 256, 300, x + 288, 300, { color: C.muted });
        });
        body += text(1520, 400, "Total: 21–45 days", { size: 24, weight: 700, fill: C.red, anchor: "end" });
        body += pill(80, 450, "SMART CONTRACT ESCROW: CONFIRMED IN PARALLEL", { size: 15, w: 580, ls: 2, color: C.green, fill: "rgba(52,211,153,0.08)" });
        const par = [["Title company", "Confirms title clear"], ["Lender", "Confirms financing"], ["Inspector", "Confirms inspection"], ["Appraiser", "Confirms appraisal"]];
        par.forEach(([t, s], i) => {
          const y = 510 + i * 82;
          body += box(80, y, 560, 70, { title: `${t} · ${s}`, titleSize: 21, align: "left", pad: 24, stroke: C.green });
          body += arrow(646, y + 35, 820, 640, { color: C.green });
        });
        body += box(830, 560, 330, 160, { title: "24-hour dispute window", sub: "Opens when the last condition is confirmed", titleSize: 24, subSize: 18 });
        body += arrow(1166, 640, 1204, 640);
        body += box(1210, 560, 310, 160, { title: "Release to seller", sub: "Automatic if no dispute", titleSize: 26, subSize: 19, accent: true });
        return frame({ kicker: K, title: "Sequential closing vs parallel confirmations", body });
      },
    },
    {
      file: "cre-escrow-five-conditions.webp",
      placement: 'H2 "The Solution: Five Conditions, Five Authorized Wallets"',
      alt: "Smart contract escrow with five release conditions: the buyer deposits USDC at signing; the title company, lender, inspector and appraiser each confirm one condition from their own authorized wallet; after a 24-hour dispute window with no dispute, the contract releases the funds to the seller",
      svg: () => {
        let body = box(80, 370, 290, 200, { title: "Buyer deposits USDC", sub: "At contract signing, into the escrow contract", titleSize: 25, subSize: 19, accent: true });
        const conds = [["1 · Title clear", "Title company's wallet"], ["2 · Financing confirmed", "Lender's wallet"], ["3 · Inspection passed", "Inspector's wallet"], ["4 · Appraisal at or above price", "Appraiser's wallet"]];
        conds.forEach(([t, s], i) => {
          const y = 200 + i * 140;
          body += box(470, y, 480, 115, { title: t, sub: s, titleSize: 23, subSize: 19, align: "left", pad: 26 });
          body += arrow(376, 470, 464, y + 57, { color: C.muted });
          body += arrow(956, y + 57, 1034, 470, { color: C.muted });
        });
        body += box(1040, 380, 220, 180, { title: "5 · 24-hour window", sub: "No dispute raised", titleSize: 23, subSize: 19 });
        body += arrow(1266, 470, 1300, 470);
        body += box(1306, 380, 214, 180, { title: "Funds released", sub: "To the seller's fixed address", titleSize: 23, subSize: 19, stroke: C.green, accent: true });
        return frame({ kicker: K, title: "Five conditions, five authorized wallets", body });
      },
    },
    {
      file: "cre-escrow-dispute-window.webp",
      placement: 'H3 "The 24-hour dispute window and arbitration"',
      alt: "Dispute window in smart contract escrow: after the last condition is confirmed a 24-hour window opens; with no dispute the funds release to the seller; if either party raises a dispute the funds stay locked until the neutral arbitrator named in the purchase contract submits a decision from an authorized wallet, and the contract carries it out",
      svg: () => {
        let body = box(80, 330, 360, 170, { title: "All four conditions confirmed", sub: "Title, financing, inspection, appraisal", titleSize: 25, subSize: 19 });
        body += arrow(446, 415, 524, 415);
        body += box(530, 330, 360, 170, { title: "24-hour window opens", sub: "Either party can raise a dispute", titleSize: 25, subSize: 19, accent: true });
        body += box(1010, 190, 510, 160, { title: "No dispute", sub: "Contract releases the funds to the seller", titleSize: 26, subSize: 20, stroke: C.green });
        body += box(1010, 430, 510, 160, { title: "Dispute raised", sub: "Funds stay locked in the contract", titleSize: 26, subSize: 20, stroke: C.red });
        body += arrow(896, 400, 1004, 270, { color: C.green });
        body += arrow(896, 430, 1004, 510, { color: C.red });
        body += box(1010, 650, 510, 150, { title: "Arbitrator decides", sub: "Named in the purchase contract; submits the decision from an authorized wallet; the contract carries it out", titleSize: 24, subSize: 18, stroke: C.red });
        body += arrow(1265, 596, 1265, 644, { color: C.red });
        return frame({ kicker: K, title: "The dispute window protects the buyer", body });
      },
    },
  ],
};
