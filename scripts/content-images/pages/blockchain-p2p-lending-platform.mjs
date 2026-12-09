import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "P2P Lending Platform Development";

export default {
  slug: "blockchain-p2p-lending-platform",
  contentDir: "blockchain-p2p-lending-platform-seo",
  images: [
    // 1 ─ Hero
    {
      file: "p2p-lending-platform-shared-loan-record.webp",
      placement: "Hero",
      alt: "Blockchain P2P lending platform: borrowers apply and are matched with individual and institutional lenders; a partner bank makes each loan under its credit policy; lenders hold notes or whole loans tied to specific borrower loans; servicing splits each payment and handles returns, late payments and collections; and a shared, append-only loan and payment record lets the bank, platform, trustee, investors and a backup servicer check the same entries, while money moves through bank accounts and no credit data goes on-chain",
      svg: () => {
        let body = "";
        body += text(80, 236, "P2P lending platforms", { size: 50, weight: 700 });
        body += text(80, 296, "on a shared loan record", { size: 50, weight: 700, fill: C.amber });
        body += text(80, 352, "Matching, loan notes, servicing and collections.\nMoney moves through bank accounts; credit data\nstays off-chain. Not legal advice.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "You own code + loan data"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 280 });
        });
        const b = [
          ["Matching", "Borrowers and lenders;\nbank makes the loan"],
          ["Loan notes", "Paid only from\nthat loan's payments"],
          ["Servicing", "Split, reverse, late,\nhardship, collections"],
          ["Shared record", "Bank, trustee, investors,\nbackup servicer"],
        ];
        b.forEach(([t, s], i) => {
          const x = 720 + (i % 2) * 420;
          const y = 200 + Math.floor(i / 2) * 200;
          body += box(x, y, 390, 170, { title: t, sub: s, titleSize: 24, subSize: 18, accent: i === 3 });
        });
        body += text(720, 640, "Marketplace lending, not pooled DeFi money markets", { size: 18, fill: C.muted });
        body += text(720, 676, "US rules checked 9 Dec 2026 · not legal advice", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Matching and notes
    {
      file: "p2p-lending-borrower-lender-matching-notes.webp",
      heading: "Borrower-Lender Matching and Loan Notes",
      placement: 'H2 "Borrower-Lender Matching and Loan Notes"',
      alt: "How a loan moves through a US P2P lending platform in the bank partnership model, in six steps: the borrower applies and identity, income and credit checks run under the bank's credit policy; the model grades the loan and sets the rate or declines with specific reasons; the approved loan is listed for lenders without identifying the borrower; lenders commit amounts or an institution buys the whole loan, within each lender's limits and state eligibility; the partner bank makes the loan and pays the borrower; and the bank sells the loan to the platform, which issues notes that pay only from that loan's payments, less the servicing fee",
      svg: () => {
        let body = "";
        const steps = [
          ["Application", "ID, income and\ncredit checks under\nthe bank's policy"],
          ["Decision", "Grade and rate,\nor a decline with\nspecific reasons"],
          ["Listing", "Grade, term, rate;\nnothing that\nidentifies borrower"],
          ["Commitments", "Lender limits and\nstate eligibility;\nor whole-loan buyer"],
          ["Origination", "Partner bank\nmakes the loan,\npays the borrower"],
          ["Sale + notes", "Platform buys loan;\nnotes pay only from\nits payments"],
        ];
        const w = 222, gap = 22;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          const y = 300;
          body += numCircle(x + 30, y - 30, i + 1);
          body += box(x, y, w, 230, { title: t, sub: s, titleSize: 21, subSize: 16, top: true, accent: i === 5 });
          if (i < 5) body += arrow(x + w + 2, y + 115, x + w + gap - 2, y + 115);
        });
        body += rect(80, 610, 1440, 150, { r: 12, stroke: C.stroke, fill: C.bg2 });
        body += text(110, 660, "Retail notes usually need SEC registration or an exemption; whole loans go to institutions.", { size: 19, weight: 600 });
        body += text(110, 700, "Fractional notes: every payment is split to the cent across holders, rounding on purpose.", { size: 18, fill: C.muted });
        body += text(110, 736, "Lenders hold claims on specific loans, not a share of a pool.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "From application to loan notes", body });
      },
    },
    // 3 ─ Servicing
    {
      file: "p2p-lending-servicing-payments-collections.webp",
      heading: "Servicing, Payments and Collections",
      placement: 'H2 "Servicing, Payments and Collections"',
      alt: "Loan servicing on a P2P lending platform: when a payment is due the borrower gets reminders and can use autopay or other ways to pay, since autopay cannot be required; a received payment is split into principal, interest and fees and then into each lender's share after the servicing fee; a returned bank debit is reversed as a new entry rather than edited; late loans get fees within state limits, hardship plans and accurate credit bureau reporting; defaulted loans are charged off under a written policy and placed with a collection agency with their history; and a backup servicer holds the same record so it can take over",
      svg: () => {
        let body = "";
        const rows = [
          ["Payment due", "Reminders; autopay offered, never required; card, transfer or check"],
          ["Payment received", "Split into principal, interest, fees, then each lender's share"],
          ["Payment returned", "Reversed as a new entry that points to the original"],
          ["Late", "Fees within state limits, hardship plans, accurate bureau reporting"],
          ["Default", "Charge-off by written policy; collections get the full history"],
        ];
        body += text(80, 222, "STAGE", { size: 15, weight: 700, fill: C.amber, ls: 2 });
        body += text(470, 222, "WHAT THE PLATFORM DOES", { size: 15, weight: 700, fill: C.amber, ls: 2 });
        rows.forEach(([r, what], i) => {
          const y = 240 + i * 86;
          body += rect(80, y, 360, 70, { r: 12, stroke: i === 2 ? C.amber : C.stroke, fill: i === 2 ? "#1f2033" : C.card });
          body += text(104, y + 44, r, { size: 21, weight: 700 });
          body += text(470, y + 44, what, { size: 19, fill: C.text });
        });
        body += rect(80, 690, 1440, 100, { r: 12, stroke: C.stroke, fill: C.bg2 });
        body += text(110, 732, "Backup servicer: holds the same loan and payment record, entry by entry,", { size: 19, weight: 600 });
        body += text(110, 766, "so it can take over if the platform cannot service its loans.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Servicing a marketplace loan", body });
      },
    },
    // 4 ─ Credit data
    {
      file: "p2p-lending-credit-data-off-chain.webp",
      heading: "Credit Data, Scoring and Adverse Action",
      placement: 'H2 "Credit Data, Scoring and Adverse Action"',
      alt: "Why credit scores do not go on a public chain: an on-chain score per wallet cannot be corrected after a dispute, cannot give the specific reasons Regulation B requires for a denial, exposes private credit data to anyone, and can be escaped by opening a new wallet; instead, underwriting runs in the platform under the bank's credit policy, each decision stores the model version, inputs and reasons, declined applicants get a notice with specific reasons, payment history is reported to credit bureaus from the servicing record where it can be corrected, and the ledger records only a hash of the decision and model version",
      svg: () => {
        let body = "";
        body += rect(80, 200, 690, 520, { r: 12, stroke: C.stroke, fill: C.card });
        body += text(110, 250, "Credit score on a public chain", { size: 24, weight: 700 });
        ["Cannot be corrected after a dispute", "No specific reasons for a denial", "Private credit data visible to anyone", "A new wallet escapes a bad history"].forEach((l, i) => {
          body += text(110, 320 + i * 70, "✕  " + l, { size: 20, fill: C.muted });
        });
        body += rect(830, 200, 690, 520, { r: 12, stroke: C.amber, fill: "#1f2033" });
        body += text(860, 250, "What works instead", { size: 24, weight: 700, fill: C.amber });
        ["Underwriting under the bank's policy", "Decision stores model, inputs, reasons", "Adverse action notice, specific reasons", "Bureau reporting from servicing record", "Ledger holds only a decision hash"].forEach((l, i) => {
          body += text(860, 320 + i * 70, "✓  " + l, { size: 20, fill: C.text });
        });
        body += text(80, 780, "Regulation B (12 CFR 1002.9), FCRA furnisher rules (12 CFR 1022.42), CFPB Circular 2023-03 · not legal advice", { size: 17, fill: C.dim });
        return frame({ kicker: K, title: "Keep credit data off the chain", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-p2p-lending-platform.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain P2P lending platform development: borrower-lender matching, loan notes, servicing and collections on a shared loan record",
      svg: () => {
        let body = text(80, 220, "P2P Lending Platform", { size: 54, weight: 700 });
        body += text(80, 286, "Development", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Matching, loan notes, servicing and a shared loan record", { size: 22, fill: C.muted });
        ["Borrower matching", "Loan notes", "Servicing", "Collections", "2026 US rules"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
