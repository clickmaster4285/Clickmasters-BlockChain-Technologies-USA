import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Real Estate Crowdfunding on Blockchain";

export default {
  slug: "blockchain-real-estate-crowdfunding",
  contentDir: "blockchain-real-estate-crowdfunding-seo",
  images: [
    // 1 ─ Hero
    {
      file: "real-estate-crowdfunding-reg-cf-reg-a-records.webp",
      placement: "Hero",
      alt: "Blockchain real estate crowdfunding: a property raise from the public under Regulation Crowdfunding or Regulation A+, with four parts around the property interest token: the offering run by one registered funding portal or broker-dealer, with investor funds held by a qualified third party until the close; investment limits per investor across all Reg CF offerings in 12 months; a one-year resale restriction enforced by the token with Rule 501 exceptions recorded; and an investor register kept by the issuer or a registered transfer agent for annual reports and holder counts; the ledger records the investment, it does not replace the intermediary",
      svg: () => {
        let body = "";
        body += text(80, 236, "Crowdfunded property,", { size: 50, weight: 700 });
        body += text(80, 296, "one clean record", { size: 50, weight: 700, fill: C.amber });
        body += text(80, 352, "Reg CF and Reg A+ offerings with a\ntoken that enforces the resale rules and\na register that lasts after the raise.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "You own code + investor data"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 300 });
        });
        const b = [
          ["The offering", "One portal or broker-dealer;\nfunds with a third party"],
          ["Investment limits", "Per investor, across all\nReg CF raises in 12 months"],
          ["One-year lock", "Token blocks transfers;\nRule 501 exceptions logged"],
          ["Investor register", "Issuer or registered transfer\nagent; reports, holder counts"],
        ];
        b.forEach(([t, s], i) => {
          const x = 720 + (i % 2) * 420;
          const y = 200 + Math.floor(i / 2) * 200;
          body += box(x, y, 390, 170, { title: t, sub: s, titleSize: 24, subSize: 18, accent: i === 2 });
        });
        body += text(720, 640, "The ledger records the raise; it does not replace the portal", { size: 18, fill: C.muted });
        body += text(720, 676, "Rules checked 10 Dec 2026 · not legal or investment advice", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Offering flow
    {
      file: "reg-cf-offering-flow-commitments-escrow-close.webp",
      heading: "The Offering Flow on a Ledger: Commitments, Escrow and Closing",
      placement: 'H2 "The Offering Flow on a Ledger: Commitments, Escrow and Closing"',
      alt: "A Regulation Crowdfunding property offering in six steps: the issuer's Form C information is listed on the platform and starts the 21-day clock; the investor gives income, net worth and other Reg CF purchases and the platform sets their limit; the investor commits and sends funds directly to a qualified third party, a bank, credit union or registered broker-dealer, and can cancel until 48 hours before the deadline; a material change needs reconfirmation within five business days; at the close the third party releases funds to the issuer, or refunds everyone if the target is missed; only then are tokens issued to registered wallets with the date their one-year restriction ends; before the close the ledger adds little, after it the ledger holds the record",
      svg: () => {
        let body = "";
        const steps = [
          ["List", "Form C info\npublic; 21-day\nclock starts"],
          ["Limit", "Income, net worth,\nother Reg CF buys\nin 12 months"],
          ["Commit", "Funds go to the\nqualified third\nparty, not the portal"],
          ["Cancel or\nreconfirm", "Until 48 hours\nbefore deadline;\n5 days on changes"],
          ["Close", "Target met:\nfunds to issuer.\nMissed: refunds"],
          ["Issue tokens", "To registered\nwallets, with the\nlock end date"],
        ];
        const w = 222, gap = 22;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          const y = 300;
          body += numCircle(x + 30, y - 30, i + 1);
          body += box(x, y, w, 200, { title: t, sub: s, titleSize: 21, subSize: 16, top: true, accent: i === 5 });
          if (i < 5) body += arrow(x + w + 2, y + 100, x + w + gap - 2, y + 100);
        });
        body += rect(80, 590, 930, 170, { r: 12, stroke: C.stroke, fill: C.card, dash: "6 5" });
        body += text(110, 638, "Before the close: off-chain, cancellable", { size: 22, weight: 700 });
        body += text(110, 678, "Commitments on the platform; money with a bank,\ncredit union or broker-dealer. No portal-held escrow.", { size: 18, fill: C.muted, lh: 28 });
        body += rect(1040, 590, 480, 170, { r: 12, stroke: C.amber, fill: "#1f2033" });
        body += text(1070, 638, "After the close: on-chain", { size: 22, weight: 700, fill: C.amber });
        body += text(1070, 678, "One register, the resale lock,\nrecord-date snapshots", { size: 18, fill: C.text, lh: 28 });
        body += text(80, 820, "17 CFR 227.303(e), 227.304. Checked 10 Dec 2026. Not legal advice.", { size: 17, fill: C.dim });
        return frame({ kicker: K, title: "Keep the offering's shape; put the ledger after the money moves", body });
      },
    },
    // 3 ─ Resale restriction
    {
      file: "reg-cf-one-year-resale-restriction-token.webp",
      heading: "The One-Year Resale Restriction in the Token",
      placement: 'H2 "The One-Year Resale Restriction in the Token"',
      alt: "How a Regulation Crowdfunding interest token enforces the Rule 501 resale restriction: for one year from issuance an ordinary transfer from the holder fails; a transfer inside the year goes through the issuer's record keeper only under one of the exceptions, to the issuer, to an accredited investor, as part of a registered offering, to a family member or a trust the purchaser controls, or on death or divorce, with the evidence referenced by hash; after the year transfers between registered investors are allowed, but matching buyers and sellers still needs a registered broker-dealer or ATS, because a funding portal may not run that market",
      svg: () => {
        let body = "";
        // timeline bar
        body += rect(80, 250, 1000, 70, { r: 12, stroke: C.amber, fill: "#1f2033" });
        body += text(110, 294, "Year 1 from issuance: locked", { size: 24, weight: 700, fill: C.amber });
        body += rect(1100, 250, 420, 70, { r: 12, stroke: C.stroke, fill: C.card });
        body += text(1130, 294, "After year 1", { size: 24, weight: 700 });
        // exceptions
        body += text(80, 380, "Inside the year: only through the record keeper, with evidence", { size: 22, weight: 700 });
        const ex = ["To the issuer", "To an accredited investor", "In a registered offering", "Family member or trust", "Death or divorce"];
        ex.forEach((l, i) => {
          const x = 80 + (i % 3) * 340;
          const y = 410 + Math.floor(i / 3) * 70;
          body += pill(x, y, l, { size: 16, w: 320 });
        });
        body += text(80, 590, "Every other transfer fails in the contract.", { size: 19, fill: C.muted });
        body += box(1100, 360, 420, 260, { title: "After the year", sub: "Transfers between registered\ninvestors allowed by the token.\nA market still needs a\nregistered broker-dealer or ATS;\na funding portal cannot run it.", titleSize: 22, subSize: 17 });
        body += rect(80, 650, 1440, 110, { r: 12, stroke: C.stroke, fill: C.card, dash: "6 5" });
        body += text(110, 698, "Exception checked off-chain (accreditation, certificate, court order); reason and evidence hash recorded on-chain.", { size: 18, fill: C.text });
        body += text(110, 734, "Wallets must be on the register; investor data stays off-chain.", { size: 18, fill: C.muted });
        body += text(80, 820, "17 CFR 227.501; Exchange Act 3(a)(80). Checked 10 Dec 2026. Not legal advice.", { size: 17, fill: C.dim });
        return frame({ kicker: K, title: "Rule 501 is a rule a token can enforce exactly", body });
      },
    },
    // 4 ─ Records after the raise
    {
      file: "reg-cf-investor-register-annual-reports-12g.webp",
      heading: "Investor Records After the Raise: Register, Annual Reports and the 12(g) Count",
      placement: 'H2 "Investor Records After the Raise: Register, Annual Reports and the 12(g) Count"',
      alt: "Investor records after a crowdfunding raise: a register of investor IDs, units, restriction dates and tax data kept by the issuer or a registered transfer agent, with personal data encrypted off-chain and a daily reconciliation that stops transfers on any difference; holders of record counted by investor, not wallet, for the 300-holder test that can end annual reports and for the Section 12(g) count; Form C annual report data within 120 days after year end; record-date snapshots for distributions; Rule 12g-6 leaves Reg CF holders out of the 12(g) count only if the issuer is current in annual reports, has total assets of 25 million dollars or less and uses a registered transfer agent",
      svg: () => {
        let body = "";
        const items = [
          ["Register", "Investor IDs, units,\nlock dates, tax data"],
          ["Reconcile", "Chain vs register daily;\ntransfers stop on a gap"],
          ["Count holders", "Investors, not wallets:\n300 test and 12(g)"],
          ["Annual report", "Form C data due within\n120 days of year end"],
          ["Distributions", "Record-date snapshot;\neach payment once"],
        ];
        const w = 262, gap = 32;
        items.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          body += box(x, 230, w, 160, { title: t, sub: s, titleSize: 22, subSize: 17, top: true, accent: i === 2 });
        });
        body += rect(80, 480, 1440, 270, { r: 14, stroke: C.amber, fill: "#1f2033" });
        body += text(110, 530, "Rule 12g-6: Reg CF holders stay out of the 12(g) count only if the issuer", { size: 23, weight: 700, fill: C.amber });
        ["is current in its Reg CF annual reports", "has total assets of $25 million or less", "uses a transfer agent registered under Section 17A(c)"].forEach((s, j) => {
          body += text(130, 584 + j * 44, "•  " + s, { size: 20, fill: C.text });
        });
        body += text(110, 724, "One building can pass $25 million. Count holders every day, not once a year.", { size: 18, fill: C.muted });
        body += text(80, 820, "17 CFR 227.202; 17 CFR 240.12g-6. Checked 10 Dec 2026. Kept by the issuer or its transfer agent; we build the tools.", { size: 17, fill: C.dim });
        return frame({ kicker: K, title: "Most of the work is the record that lasts after the raise", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-real-estate-crowdfunding.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain real estate crowdfunding: Reg CF and Reg A+ property offerings with investment limit checks, a one-year resale lock in the token and an investor register kept with a registered transfer agent",
      svg: () => {
        let body = text(80, 220, "Real Estate Crowdfunding", { size: 52, weight: 700 });
        body += text(80, 286, "on Blockchain", { size: 52, weight: 700, fill: C.amber });
        body += text(80, 342, "Reg CF and Reg A+ offerings with on-chain investor records", { size: 22, fill: C.muted });
        ["Investment limits", "One-year lock", "Funds with a third party", "Investor register", "Annual reports"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 330, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 310 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
