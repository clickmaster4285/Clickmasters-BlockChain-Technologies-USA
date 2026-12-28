import { C, frame, box, text, pill, arrow } from "../lib.mjs";

// Blog post: /blogs/how-to-build-a-real-estate-crowdfunding-platform
// Images are written to public/images/blogs/how-to-build-a-real-estate-crowdfunding-platform/.
// Diagrams only: no platform, bank or vendor logos. Figures match the
// fictional offering in the article (1,000 units at $100, 5-unit minimum).
const K = "Guide · Real Estate Crowdfunding Platform";

export default {
  slug: "blogs/how-to-build-a-real-estate-crowdfunding-platform",
  contentDir: "blog-how-to-build-a-real-estate-crowdfunding-platform-seo",
  images: [
    // 1 ─ Hero
    {
      file: "how-to-build-a-real-estate-crowdfunding-platform-hero.webp",
      alt: "How to build a real estate crowdfunding platform: an investor is onboarded and checked for eligibility, commits to an offering, sends money to an escrow agent rather than the platform, is allocated whole units at the close, and the issuer's register records the interest, with tokens as an optional record of it",
      placement: "Hero",
      svg: () => {
        let body = "";
        body += text(80, 200, "How to build a real estate", {
          size: 50,
          weight: 700,
        });
        body += text(80, 262, "crowdfunding platform", {
          size: 50,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 320, "Subscriptions, payments and allocation", {
          size: 23,
          fill: C.muted,
        });
        [
          "Onboarding and eligibility",
          "Subscription states",
          "Escrow and ACH returns",
          "Oversubscription",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 330, 378 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 310,
          });
        });
        body += text(
          80,
          560,
          "The platform records commitments. The escrow agent holds the money.",
          { size: 19, fill: C.muted },
        );
        body += text(
          80,
          592,
          "The register, not the token alone, says who owns what.",
          { size: 19, fill: C.muted },
        );
        const steps = [
          ["Onboard and check eligibility", "Identity, investor type, limits"],
          ["Commit", "One request key, one subscription"],
          ["Fund at the escrow agent", "Balance decides the state"],
          ["Close and allocate", "Whole units, refunds owed back"],
          ["Record the interest", "Register first, token optional"],
        ];
        steps.forEach(([t, s], i) => {
          const y = 110 + i * 132;
          if (i) body += arrow(1180, y - 46, 1180, y - 4);
          body += box(900, y, 560, 86, {
            title: t,
            sub: s,
            titleSize: 19,
            subSize: 14,
            accent: i === 2,
          });
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Architecture
    {
      file: "crowdfunding-platform-architecture.webp",
      placement: 'H2 "Platform Architecture: Services and Systems of Record"',
      alt: "Real estate crowdfunding platform architecture in three layers: investor app, sponsor portal and compliance console call one API; behind it, identity and eligibility, offerings, subscriptions, funds ledger, allocation and issuance, register and positions, documents and reporting services write to an append-only journal; outside the platform sit the KYC provider, e-signature, the escrow agent or qualified third party that holds the money, the transfer agent or record keeper, and an optional permissioned token on a blockchain",
      svg: () => {
        let body = "";
        const label = (y, t) =>
          (body += text(80, y, t, {
            size: 14,
            weight: 700,
            fill: C.amber,
            ls: 2,
          }));
        label(196, "WHO USES IT");
        [
          ["Investor app", "Onboard, commit, track"],
          ["Sponsor portal", "Offerings, updates"],
          ["Compliance console", "Reviews, exceptions"],
        ].forEach(([t, s], i) => {
          body += box(80 + i * 490, 212, 450, 78, {
            title: t,
            sub: s,
            titleSize: 19,
            subSize: 14,
          });
        });
        body += arrow(800, 296, 800, 328);
        label(352, "PLATFORM SERVICES · ONE API, ONE JOURNAL");
        [
          ["Identity and eligibility", "Representations, expiry"],
          ["Offerings", "Terms, min, max, dates"],
          ["Subscriptions", "State machine"],
          ["Funds ledger", "Mirror of escrow"],
          ["Allocation and issuance", "Close, units, refunds"],
          ["Register and positions", "Read models"],
          ["Documents", "Signed, hashed"],
          ["Reporting", "Investor, sponsor, filings"],
        ].forEach(([t, s], i) => {
          const x = 80 + (i % 4) * 365;
          const y = 368 + Math.floor(i / 4) * 100;
          body += box(x, y, 335, 82, {
            title: t,
            sub: s,
            titleSize: 18,
            subSize: 14,
            accent: i === 2 || i === 3,
          });
        });
        body += box(80, 572, 1440, 48, {
          title:
            "Append-only journal: every state change, with who, when and why",
          titleSize: 16,
          dash: "6 6",
        });
        body += arrow(800, 626, 800, 658);
        label(
          682,
          "OUTSIDE THE PLATFORM · EACH IS THE RECORD FOR ITS OWN PART",
        );
        [
          ["KYC provider", "Identity result"],
          ["E-signature", "Signed agreement"],
          ["Escrow agent", "Holds the money"],
          ["Transfer agent", "Official register"],
          ["Blockchain", "Optional token"],
        ].forEach(([t, s], i) => {
          body += box(80 + i * 292, 698, 268, 76, {
            title: t,
            sub: s,
            titleSize: 17,
            subSize: 14,
            accent: i === 2,
          });
        });
        return frame({
          kicker: K,
          title: "Services and systems of record",
          body,
        });
      },
    },
    // 3 ─ State machine
    {
      file: "crowdfunding-subscription-state-machine.webp",
      placement: 'H2 "The Subscription State Machine"',
      alt: "Subscription state machine for a crowdfunding offering: a commitment starts as pending funds and becomes funded only when the escrow agent's balance covers the amount due; an ACH return moves it back to pending; a material change moves pending and funded subscriptions to reconfirm, from which the investor reconfirms or the commitment is cancelled; cancelled subscriptions are refunded; at the close only funded subscriptions are allocated",
      svg: () => {
        let body = "";
        const st = (x, y, t, s, o = {}) =>
          (body += box(x, y, 300, 96, {
            title: t,
            sub: s,
            titleSize: 20,
            subSize: 14,
            ...o,
          }));
        st(80, 260, "PENDING_FUNDS", "Committed, money not in full");
        st(560, 260, "FUNDED", "Escrow balance ≥ amount due", {
          accent: true,
        });
        st(1040, 260, "ALLOCATED", "Units fixed at the close");
        st(320, 520, "RECONFIRM", "Reconfirmed: back to funded or pending");
        st(800, 520, "CANCELLED", "Investor, deadline or scale-back");
        st(1220, 520, "REFUNDED", "Money returned in full");
        body += arrow(384, 292, 556, 292);
        body += text(470, 280, "funds received", {
          size: 14,
          fill: C.muted,
          anchor: "middle",
        });
        body += arrow(556, 330, 384, 330, { color: C.red });
        body += text(470, 352, "ACH return", {
          size: 14,
          fill: C.red,
          anchor: "middle",
        });
        body += arrow(864, 308, 1036, 308);
        body += text(950, 296, "close", {
          size: 14,
          fill: C.muted,
          anchor: "middle",
        });
        body += arrow(230, 360, 400, 516);
        body += arrow(710, 360, 560, 516);
        body += text(470, 450, "material change", {
          size: 14,
          fill: C.muted,
          anchor: "middle",
        });
        body += arrow(624, 568, 796, 568);
        body += text(710, 556, "no reconfirmation", {
          size: 14,
          fill: C.muted,
          anchor: "middle",
        });
        body += arrow(780, 360, 900, 516, { color: C.red });
        body += text(880, 450, "cancel", {
          size: 14,
          fill: C.red,
          anchor: "start",
        });
        body += arrow(1104, 568, 1216, 568);
        body += text(1160, 556, "refund", {
          size: 14,
          fill: C.muted,
          anchor: "middle",
        });
        body += text(
          80,
          720,
          "The money decides the state: the platform re-derives FUNDED from the escrow balance on every event,",
          { size: 18, fill: C.text },
        );
        body += text(
          80,
          752,
          "applies each escrow event once by its ID, and allocates only FUNDED subscriptions at the close.",
          { size: 18, fill: C.text },
        );
        return frame({
          kicker: K,
          title: "The subscription state machine",
          body,
        });
      },
    },
    // 4 ─ Allocation example
    {
      file: "crowdfunding-oversubscription-allocation.webp",
      placement:
        'H2 "Closing an Oversubscribed Offering: Allocation in Whole Units"',
      alt: "Worked oversubscription example: six funded investors ask for 1,268 units of $100 against a 1,000-unit maximum with a 5-unit minimum; pro rata allocation would leave the two 5-unit investors with fewer than 5 units each, so they are dropped and refunded $500 each; the remaining four receive 557, 318, 119 and 6 units by the largest-remainder method, totalling exactly 1,000 units, and each is refunded the difference",
      svg: () => {
        let body = "";
        body += text(
          80,
          190,
          "1,268 units asked · 1,000 available · $100 a unit · minimum 5 units",
          {
            size: 20,
            fill: C.muted,
          },
        );
        const head = ["Investor", "Asked", "Allocated", "Refund owed"];
        const rows = [
          ["A", "700", "557", "$14,300"],
          ["B", "400", "318", "$8,200"],
          ["C", "150", "119", "$3,100"],
          ["D", "8", "6", "$200"],
          ["E", "5", "0 · below minimum", "$500"],
          ["F", "5", "0 · below minimum", "$500"],
        ];
        const xs = [80, 380, 680, 1120];
        head.forEach((h, i) => {
          body += text(xs[i] + 20, 252, h.toUpperCase(), {
            size: 14,
            weight: 700,
            fill: C.amber,
            ls: 2,
          });
        });
        rows.forEach((r, j) => {
          const y = 270 + j * 66;
          const dropped = j >= 4;
          body += box(80, y, 1440, 56, {
            fill: dropped ? "#2a1a24" : undefined,
            stroke: dropped ? C.red : undefined,
          });
          r.forEach((c, i) => {
            body += text(xs[i] + 20, y + 36, c, {
              size: 19,
              weight: i === 2 ? 700 : 500,
              fill: dropped && i === 2 ? C.red : C.text,
            });
          });
        });
        body += box(80, 676, 1440, 56, { accent: true });
        ["Total", "1,268", "1,000", "$26,800"].forEach((c, i) => {
          body += text(xs[i] + 20, 712, c, { size: 19, weight: 700 });
        });
        body += text(
          80,
          786,
          "Check that always holds: money received $126,800 = units allocated $100,000 + refunds owed $26,800.",
          { size: 18, fill: C.text },
        );
        return frame({
          kicker: K,
          title: "Allocation in whole units",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-how-to-build-a-real-estate-crowdfunding-platform.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "How to build a real estate crowdfunding platform: subscriptions, payments and allocation",
      svg: () => {
        let body = text(80, 200, "How to build a real estate", {
          size: 50,
          weight: 700,
        });
        body += text(80, 264, "crowdfunding platform", {
          size: 50,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 324, "Subscriptions, payments and allocation", {
          size: 22,
          fill: C.muted,
        });
        ["Subscriptions", "Escrow payments", "Allocation"].forEach((l, i) => {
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
