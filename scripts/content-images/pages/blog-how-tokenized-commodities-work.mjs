import { C, frame, box, text, pill, arrow, path, rect } from "../lib.mjs";

// Blog post: /blogs/how-tokenized-commodities-work
// Images are written to public/images/blogs/how-tokenized-commodities-work/.
// Diagrams only: no issuer, vault or custodian logos. Example values are the
// fictional ones in the article (content/.../code/commodity-structure-example.mjs.txt).
const K = "Guide · How Tokenized Commodities Work";

export default {
  slug: "blogs/how-tokenized-commodities-work",
  contentDir: "blog-how-tokenized-commodities-work-seo",
  images: [
    // 1 ─ Hero
    {
      file: "how-tokenized-commodities-work-hero.webp",
      placement: "Hero",
      alt: "How tokenized commodities work: physical goods in a vault, the legal documents that define the holder's claim and the on-chain token are three separate layers; the token is only as strong as the custody and legal terms behind it",
      svg: () => {
        let body = "";
        body += text(80, 200, "How tokenized", { size: 52, weight: 700 });
        body += text(80, 264, "commodities work", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          322,
          "Claim, custody, issuance, redemption, tranches",
          {
            size: 23,
            fill: C.muted,
          },
        );
        [
          "Allocated or a claim?",
          "Mint against eligible goods",
          "Whole-bar redemption",
          "Tranches only for financing",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 330, 380 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 310,
          });
        });
        body += text(
          80,
          560,
          "The ledger shows who holds the token, not who owns the goods.",
          { size: 19, fill: C.muted },
        );
        const layers = [
          ["On-chain token", "Supply, holders, transfer rules", C.green],
          ["Legal documents", "Title, claim, insolvency, redemption", C.amber],
          ["Physical commodity", "Vault or warehouse, verified", C.blue],
        ];
        layers.forEach(([t, s, col], i) => {
          const y = 150 + i * 165;
          body += box(880, y, 600, 120, {
            title: t,
            sub: s,
            titleSize: 24,
            subSize: 16,
            accent: i === 1,
          });
          body += rect(880, y, 8, 120, { fill: col, r: 2 });
          if (i < 2)
            body += arrow(1180, y + 158, 1180, y + 126, {
              color: C.muted,
              both: true,
            });
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Claim types
    {
      file: "commodity-token-claim-types.webp",
      placement: 'H2 "What a Commodity-Backed Token Actually Represents"',
      alt: "Four claim types behind commodity-backed tokens, from strongest link to the goods to weakest: allocated title to specific bars, pool-allocated co-ownership of a bar pool, an unallocated contractual claim against the issuer, and an indirect financial interest such as a fund unit, note or SPV equity; each row shows what the holder has and where they stand if the issuer fails",
      svg: () => {
        let body = "";
        const hdr = (x, l) =>
          text(x, 210, l, { size: 14, weight: 700, fill: C.amber, ls: 2 });
        body += hdr(80, "CLAIM TYPE");
        body += hdr(520, "WHAT THE HOLDER HAS");
        body += hdr(1060, "IF THE ISSUER FAILS");
        const rows = [
          [
            "Allocated",
            "Title to specific bars or lots, by serial number",
            "Goods sit outside the issuer's estate, if documented",
            C.green,
          ],
          [
            "Pool-allocated",
            "Co-ownership of a pool of allocated bars",
            "Pool ring-fenced; holders share pro rata",
            C.green,
          ],
          [
            "Unallocated",
            "A contractual promise to deliver an amount",
            "Holder is a creditor of the issuer",
            C.amber,
          ],
          [
            "Indirect interest",
            "Fund unit, note, SPV equity or derivative",
            "Set by the vehicle's documents and the law",
            C.blue,
          ],
        ];
        rows.forEach(([t, a, b, col], i) => {
          const y = 232 + i * 120;
          body += rect(80, y, 1440, 100, {
            r: 14,
            fill: C.card,
            stroke: C.stroke,
            sw: 1.5,
          });
          body += rect(80, y, 8, 100, { fill: col, r: 2 });
          body += text(112, y + 60, t, { size: 26, weight: 700 });
          body += text(520, y + 58, a, { size: 19, maxWidth: 500 });
          body += text(1060, y + 58, b, {
            size: 18,
            fill: C.muted,
            maxWidth: 440,
          });
        });
        body += path(
          [
            [60, 250],
            [60, 790],
          ],
          { color: C.muted },
        );
        body += text(
          80,
          740 + 50,
          "Closer link to the goods at the top · more reliance on the issuer at the bottom",
          { size: 16, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "What a commodity-backed token can represent",
          body,
        });
      },
    },
    // 3 ─ Lifecycle
    {
      file: "tokenized-commodity-lifecycle.webp",
      placement: 'H2 "The Tokenized Commodity Lifecycle, End to End"',
      alt: "Tokenized commodity lifecycle in nine stages: sourcing and eligibility, custody, independent verification, issuance against eligible holdings, distribution to onboarded investors, permissioned transfer, servicing and lifecycle events, redemption with tokens locked then burned after delivery, and program wind-down",
      svg: () => {
        let body = "";
        const steps = [
          ["Sourcing", "Eligible grade and origin"],
          ["Custody", "Title, segregation, insurance"],
          ["Verification", "Independent check"],
          ["Issuance", "Mint ≤ eligible goods"],
          ["Distribution", "Onboarded investors"],
          ["Transfer", "Eligibility on each move"],
          ["Servicing", "Fees, bar swaps, reports"],
          ["Redemption", "Lock → deliver → burn"],
          ["Wind-down", "Final redemption, sale"],
        ];
        steps.forEach(([t, s], i) => {
          const row = Math.floor(i / 3);
          const col = row === 1 ? 2 - (i % 3) : i % 3;
          const x = 80 + col * 490;
          const y = 200 + row * 200;
          body += box(x, y, 440, 130, {
            title: `${i + 1} · ${t}`,
            sub: s,
            titleSize: 22,
            subSize: 16,
            accent: i === 3 || i === 7,
          });
          if (i % 3 < 2) {
            if (row === 1) body += arrow(x - 4, y + 65, x - 46, y + 65);
            else body += arrow(x + 444, y + 65, x + 486, y + 65);
          }
        });
        body += arrow(1300, 334, 1300, 396);
        body += arrow(300, 534, 300, 596);
        body += text(
          80,
          820,
          "Off-chain records (custody, documents, KYC) and on-chain records (supply, holders) must agree at every stage.",
          { size: 17, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "The tokenized commodity lifecycle",
          body,
        });
      },
    },
    // 4 ─ Redemption workflow
    {
      file: "commodity-token-redemption-workflow.webp",
      placement: 'H2 "Redemption and Settlement"',
      alt: "Physical redemption workflow for a commodity token: request and eligibility check, tokens locked in redemption escrow, the custodian selects whole bars that fit within the locked tokens, goods are released or delivered, tokens are burned only after delivery is confirmed, then supply, bar list and investor register are reconciled; fractional remainders stay with the holder or settle in cash",
      svg: () => {
        let body = "";
        const steps = [
          ["Request", "KYC, sanctions, eligibility"],
          ["Lock", "Tokens to redemption escrow"],
          ["Select bars", "Whole units within the lock"],
          ["Release", "Delivery or vault transfer"],
          ["Burn", "Only after confirmation"],
          ["Reconcile", "Supply = bar list = register"],
        ];
        steps.forEach(([t, s], i) => {
          const x = 80 + i * 245;
          body += box(x, 240, 220, 150, {
            title: `${i + 1} · ${t}`,
            sub: s,
            titleSize: 20,
            subSize: 15,
            accent: i === 4,
          });
          if (i < 5) body += arrow(x + 222, 315, x + 243, 315);
        });
        body += path(
          [
            [570, 394],
            [570, 470],
            [450, 470],
          ],
          { color: C.muted },
        );
        body += box(80, 430, 370, 90, {
          title: "Remainder",
          sub: "Stays as tokens, or settles in cash",
          titleSize: 18,
          subSize: 15,
        });
        body += rect(80, 580, 1440, 200, {
          r: 16,
          fill: C.bg1,
          stroke: C.stroke,
          sw: 1.5,
          dash: "8 6",
        });
        body += text(110, 622, "WHY THIS ORDER", {
          size: 14,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        [
          "Lock before release: the same tokens cannot be sold or redeemed twice.",
          "Burn after delivery is confirmed: holders are not left with nothing if delivery fails.",
          "Physical delivery needs whole bars or lots; fractions redeem for cash or stay on-chain.",
        ].forEach((l, i) => {
          body += text(110, 664 + i * 36, l, { size: 18, fill: C.text });
        });
        return frame({
          kicker: K,
          title: "Physical redemption, step by step",
          body,
        });
      },
    },
    // 5 ─ Worked example
    {
      file: "one-vault-two-gold-programs.webp",
      placement: 'H2 "Hypothetical Example: One Vault, Two Gold Programs"',
      alt: "Hypothetical example: one vault holds two segregated accounts; Program A is a 1:1 allocated gold token of 2,402.517 fine ounces with physical bar redemption, and Program B is a 12 million dollar inventory financing facility secured by 4,000 pledged ounces, split into a 9.6 million senior tranche and a 2.4 million junior tranche with margin call and enforcement LTV triggers",
      svg: () => {
        let body = "";
        body += rect(80, 190, 1440, 620, {
          r: 18,
          fill: C.bg1,
          stroke: C.stroke,
          sw: 1.5,
          dash: "8 6",
        });
        body += text(
          110,
          228,
          "ONE VAULT · TWO SEGREGATED ACCOUNTS (FICTIONAL)",
          {
            size: 14,
            weight: 700,
            fill: C.amber,
            ls: 2,
          },
        );
        // Program A
        body += text(120, 280, "Program A · allocated token", {
          size: 26,
          weight: 700,
          fill: C.green,
        });
        body += box(120, 305, 620, 100, {
          title: "Account A-01 · 6 bars · 2,402.517 fine oz",
          sub: "1 token = 1 fine troy ounce · supply 2,402.517",
          titleSize: 20,
          subSize: 16,
        });
        body += box(120, 430, 620, 130, {
          title: "Fund X redeems 3 whole bars",
          sub: "1,204.107 oz delivered and burned · 3.010 fee · keeps 42.883",
          titleSize: 20,
          subSize: 16,
          accent: true,
        });
        body += box(120, 585, 620, 100, {
          title: "After: 1,198.410 tokens = 1,198.410 oz",
          sub: "One class · no tranches · no credit risk to divide",
          titleSize: 20,
          subSize: 16,
        });
        body += arrow(430, 409, 430, 426);
        body += arrow(430, 564, 430, 581);
        // Divider
        body += path(
          [
            [800, 260],
            [800, 780],
          ],
          { color: C.red, dash: "10 8", noHead: true },
        );
        body += text(800, 800, "Pledged bars never back Program A", {
          size: 15,
          fill: C.red,
          anchor: "middle",
        });
        // Program B
        body += text(860, 280, "Program B · tranched financing", {
          size: 26,
          weight: 700,
          fill: C.blue,
        });
        body += box(860, 305, 620, 100, {
          title: "Account B-02 · 4,000 oz pledged",
          sub: "Assumed $4,000/oz · collateral $16.0m · 75% advance",
          titleSize: 20,
          subSize: 16,
        });
        const stackY = 430;
        body += rect(860, stackY, 300, 150, {
          r: 12,
          fill: "#1f2033",
          stroke: C.amber,
          sw: 2,
        });
        body += text(1010, stackY + 70, "Senior $9.6m", {
          size: 22,
          weight: 700,
          anchor: "middle",
        });
        body += text(1010, stackY + 102, "Paid first, loses last", {
          size: 15,
          fill: C.muted,
          anchor: "middle",
        });
        body += rect(860, stackY + 160, 300, 70, {
          r: 12,
          fill: C.card,
          stroke: C.stroke,
          sw: 1.5,
        });
        body += text(1010, stackY + 202, "Junior $2.4m · first loss", {
          size: 18,
          weight: 700,
          anchor: "middle",
        });
        body += box(1180, stackY, 300, 230, {
          title: "LTV triggers",
          sub: "75% at start · 85% margin call (≈$3,529/oz) · 90% enforcement (≈$3,333/oz)",
          titleSize: 20,
          subSize: 15,
        });
        body += arrow(1170, 409, 1170, 426);
        return frame({
          kicker: K,
          title: "Hypothetical: one vault, two gold programs",
          body,
        });
      },
    },
    // 6 ─ OG
    {
      file: "og-how-tokenized-commodities-work.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "How tokenized commodities work: legal claims, custody, issuance, redemption and tranches",
      svg: () => {
        let body = text(80, 200, "How tokenized", { size: 54, weight: 700 });
        body += text(80, 266, "commodities work", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 326, "Legal claims, custody, issuance, redemption", {
          size: 22,
          fill: C.muted,
        });
        ["Allocated vs claim", "Redemption", "Tranches"].forEach((l, i) => {
          body += pill(80 + i * 320, 390, l, { size: 15, w: 300 });
        });
        return frame({
          w: 1200,
          h: 630,
          kicker: "ClickMasters Blockchain · Guide",
          body,
        });
      },
    },
  ],
};
