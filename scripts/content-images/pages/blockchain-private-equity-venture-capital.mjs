import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "PE and VC Fund Tokenization";

export default {
  slug: "blockchain-private-equity-venture-capital",
  contentDir: "blockchain-private-equity-venture-capital-seo",
  images: [
    // 1 ─ Hero
    {
      file: "pe-vc-fund-tokenization-lp-register.webp",
      placement: "Hero",
      alt: "Private equity and venture capital fund tokenization: LP interests in a fund, or in a feeder vehicle that invests in it, issued as tokens, with four parts around the fund interest token: the administrator's LP register that maps wallets to investors and stays the official record; eligibility checks for accredited investors and qualified purchasers with expiry dates; transfer rules where the GP approves each transfer between investors, investors are counted against the holder cap and counted transfers stay within an annual budget; and record-date snapshots for distributions, consents and K-1 data; the token changes how interests are recorded, not their legal or tax position",
      svg: () => {
        let body = "";
        body += text(80, 236, "Tokenized LP interests,", { size: 50, weight: 700 });
        body += text(80, 296, "same fund rules", { size: 50, weight: 700, fill: C.amber });
        body += text(80, 352, "A fund interest token for PE and VC\nfunds and feeders, kept in step with the\nadministrator's LP register.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "You own code + investor data"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 300 });
        });
        const b = [
          ["LP register", "Wallets mapped to investors;\nadministrator controls it"],
          ["Eligibility", "Accredited or qualified\npurchaser, with expiry"],
          ["Transfer rules", "GP approval; holder cap;\nannual transfer budget"],
          ["Record dates", "Distributions, consents,\nK-1 data"],
        ];
        b.forEach(([t, s], i) => {
          const x = 720 + (i % 2) * 420;
          const y = 200 + Math.floor(i / 2) * 200;
          body += box(x, y, 390, 170, { title: t, sub: s, titleSize: 24, subSize: 18, accent: i === 2 });
        });
        body += text(720, 640, "The token records the interest; it does not make it liquid", { size: 18, fill: C.muted });
        body += text(720, 676, "Rules checked 10 Dec 2026 · not legal, tax or investment advice", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Structures
    {
      file: "pe-vc-fund-token-structures.webp",
      heading: "Fund Structures: Feeder Vehicle, Share Class or Direct Interests",
      placement: 'H2 "Fund Structures: Feeder Vehicle, Share Class or Direct Interests"',
      alt: "Three ways to tokenize a private equity or venture capital fund: a tokenized feeder vehicle, where a separate feeder invests in the main fund, the main fund sees one investor and its documents and administrator stay as they are, while the feeder needs its own register, eligibility rules, holder count and tax reporting; a tokenized class of the main fund beside conventional classes, with one register for two record formats reconciled daily; and direct tokenization of every LP interest from the first close, where the ledger is part of the main record and every LP needs a wallet or a custodian; tokens work cleanly for fully funded interests, so unfunded commitments and capital calls stay with the administrator",
      svg: () => {
        let body = "";
        const cols = [
          ["Feeder vehicle", "Feeder invests in the\nmain fund; feeder\ninterests are tokens", ["Main fund sees one investor", "Main documents unchanged", "Feeder keeps its own register", "Own holder count and K-1s"]],
          ["Class of main fund", "One class issued as\ntokens beside\nconventional classes", ["One register, two formats", "Reconciled daily", "Class fees recorded apart", "Class rights recorded apart"]],
          ["Direct interests", "Every LP interest is a\ntoken from the\nfirst close", ["Ledger is the main record", "Official from first close", "Every LP needs a wallet", "Or a custodian's wallet"]],
        ];
        cols.forEach(([t, s, items], i) => {
          const x = 80 + i * 490;
          body += rect(x, 210, 460, 520, { r: 14, stroke: i === 0 ? C.amber : C.stroke, fill: i === 0 ? "#1f2033" : C.card });
          body += text(x + 30, 262, t, { size: 28, weight: 700, fill: i === 0 ? C.amber : C.text });
          body += text(x + 30, 302, s, { size: 18, fill: C.muted, lh: 27 });
          items.forEach((it, j) => {
            body += text(x + 30, 430 + j * 56, "•  " + it, { size: 19, fill: C.text });
          });
        });
        body += text(80, 790, "Tokenize funded interests: unfunded commitments and capital calls stay with the administrator.", { size: 19, weight: 600, fill: C.amber });
        body += text(80, 836, "Structure chosen by fund counsel. Checked 10 Dec 2026. Not legal advice.", { size: 17, fill: C.dim });
        return frame({ kicker: K, title: "Where the token sits decides what changes", body });
      },
    },
    // 3 ─ Transfer rules
    {
      file: "pe-vc-fund-token-transfer-rules.webp",
      heading: "Transfer Rules in the Token: Eligibility, Holder Counts and PTP Limits",
      placement: 'H2 "Transfer Rules in the Token: Eligibility, Holder Counts and PTP Limits"',
      alt: "How a fund interest token checks a transfer between two investors in five steps: the seller requests the transfer; the GP approves it under the partnership agreement; the contract checks that the buyer's wallet is on the administrator's register with a current accredited investor or qualified purchaser check; it counts investors, not wallets, against the holder cap counsel set, 100 for a 3(c)(1) fund or 250 for a qualifying venture capital fund up to $12 million; and it counts the transfer against the annual budget for the 2% publicly traded partnership safe harbor unless it is excluded, such as a transfer at death or between family members, with the reason recorded by hash; look-through counts and the 25% plan asset test are run off-chain by the administrator and counsel",
      svg: () => {
        let body = "";
        const steps = [
          ["Request", "Seller asks to\ntransfer units"],
          ["GP approves", "Under the LPA:\nconsent, ROFR,\nbuyer documents"],
          ["Eligibility", "Buyer on register;\nAI or QP check\nnot expired"],
          ["Holder cap", "Investors, not\nwallets: 100, or\n250 for a QVCF"],
          ["Transfer budget", "Counts toward the\n2% PTP safe harbor\nunless excluded"],
        ];
        const w = 262, gap = 32;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          const y = 300;
          body += numCircle(x + 30, y - 30, i + 1);
          body += box(x, y, w, 220, { title: t, sub: s, titleSize: 22, subSize: 17, top: true, accent: i === 4 });
          if (i < 4) body += arrow(x + w + 3, y + 110, x + w + gap - 3, y + 110);
        });
        body += rect(80, 590, 700, 170, { r: 12, stroke: C.amber, fill: "#1f2033" });
        body += text(110, 638, "Checked on-chain, before settlement", { size: 22, weight: 700, fill: C.amber });
        body += text(110, 678, "Register, eligibility expiry, GP approval,\ninvestor count, annual transfer cap", { size: 18, fill: C.text, lh: 28 });
        body += rect(820, 590, 700, 170, { r: 12, stroke: C.stroke, fill: C.card, dash: "6 5" });
        body += text(850, 638, "Checked off-chain, sets the limits", { size: 22, weight: 700 });
        body += text(850, 678, "10% look-through, PTP partner count,\n25% plan asset test, block transfers", { size: 18, fill: C.muted, lh: 28 });
        body += text(80, 820, "15 U.S.C. 80a-3(c)(1), (c)(7); 17 CFR 270.3c-7; 26 CFR 1.7704-1; 29 CFR 2510.3-101. Checked 10 Dec 2026.", { size: 17, fill: C.dim });
        return frame({ kicker: K, title: "Every transfer between investors, checked first", body });
      },
    },
    // 4 ─ Onboarding and register
    {
      file: "pe-vc-lp-onboarding-fund-register.webp",
      heading: "LP Onboarding and the Fund Register",
      placement: 'H2 "LP Onboarding and the Fund Register"',
      alt: "LP onboarding and the fund register in six steps: subscription documents, questionnaire and tax forms signed by the investor; KYC, AML and sanctions screening by the administrator or compliance team; eligibility evidence, or the Rule 506(c) minimum-investment representation and digital attestation kept as a record; a wallet linked by signature or held by a qualified custodian; units issued after funds clear on the GP's closing instruction; and the register of investor IDs, classes, units and tax data with personal data encrypted off-chain, reconciled daily against the chain with transfers stopped on any difference, and record-date snapshots for distributions, consents, LPAC votes and K-1 allocations",
      svg: () => {
        let body = "";
        const steps = [
          ["Subscribe", "Documents,\nquestionnaire,\ntax forms"],
          ["KYC + AML", "Identity and\nsanctions\nscreening"],
          ["Eligibility", "AI or QP evidence,\nor 506(c) attestation\nwith records"],
          ["Link wallet", "Signature proof,\nor a qualified\ncustodian's wallet"],
          ["Issue units", "After funds clear,\non the GP's\nclosing instruction"],
        ];
        const w = 262, gap = 32;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          const y = 270;
          body += numCircle(x + 30, y - 30, i + 1);
          body += box(x, y, w, 210, { title: t, sub: s, titleSize: 22, subSize: 17, top: true });
          if (i < 4) body += arrow(x + w + 3, y + 105, x + w + gap - 3, y + 105);
        });
        body += rect(80, 540, 1440, 230, { r: 14, stroke: C.amber, fill: "#1f2033" });
        body += text(110, 590, "The register: one official record", { size: 24, weight: 700, fill: C.amber });
        const items = [
          "Investor IDs, classes, units, eligibility and tax data",
          "Personal data encrypted off-chain; the chain holds IDs and hashes",
          "Daily reconciliation with the chain; transfers stop on any difference",
          "Record-date snapshots: distributions, consents, LPAC votes, K-1s",
        ];
        items.forEach((s, j) => {
          const x = 110 + (j % 2) * 700;
          const y = 650 + Math.floor(j / 2) * 54;
          body += text(x, y, "•  " + s, { size: 18, fill: C.text });
        });
        body += text(80, 830, "Kept by the fund administrator or an appointed transfer agent. We build the tools.", { size: 17, fill: C.dim });
        return frame({ kicker: K, title: "Most of the work is the investor file, not the token", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-private-equity-venture-capital.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Private equity and venture capital fund tokenization: tokenized LP interests and feeder vehicles with an administrator-kept register, eligibility checks, holder caps and transfer rules",
      svg: () => {
        let body = text(80, 220, "PE and VC Fund", { size: 54, weight: 700 });
        body += text(80, 286, "Tokenization", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Tokenized LP interests and feeder vehicles", { size: 22, fill: C.muted });
        ["LP register", "Eligibility", "Holder caps", "GP approval", "Transfer budget"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
