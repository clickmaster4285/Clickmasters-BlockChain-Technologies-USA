import { C, frame, box, text, pill, arrow } from "../lib.mjs";

// Blog post: /blogs/crypto-market-surveillance
// Images are written to public/images/blogs/crypto-market-surveillance/.
// Diagrams only. Results match the seeded simulation in the content package.
const K = "Guide · Crypto Market Surveillance";
const heading = (y) =>
  text(80, y, "Crypto market", { size: 58, weight: 700 }) +
  text(80, y + 70, "surveillance", { size: 58, weight: 700, fill: C.amber });

export default {
  slug: "blogs/crypto-market-surveillance",
  contentDir: "blog-crypto-market-surveillance-seo",
  images: [
    {
      file: "crypto-market-surveillance-hero.webp",
      placement: "Hero",
      alt: "Crypto market surveillance: capture every order event, link accounts to owners, detect patterns, and let an analyst decide",
      svg: () => {
        let body = heading(230);
        body += text(80, 364, "From order events to a reviewed case", {
          size: 23,
          fill: C.muted,
        });
        ["Spoofing", "Wash trades", "Rings", "Review"].forEach((l, i) => {
          body += pill(80 + i * 165, 530, l, { size: 15, w: 145 });
        });
        [
          ["Capture", "Every order, change, fill and cancel"],
          ["Link", "Accounts mapped to their owners"],
          ["Detect", "Sequences, not single numbers"],
          ["Decide", "An analyst reviews the evidence"],
        ].forEach(([t, s], i) => {
          body += box(900, 140 + i * 155, 600, 128, {
            title: t,
            sub: s,
            titleSize: 25,
            subSize: 18,
            accent: i === 3,
          });
        });
        return frame({ kicker: K, body });
      },
    },
    {
      file: "crypto-market-surveillance-architecture.webp",
      placement: 'H2 "A Reference Architecture for Exchange Surveillance"',
      alt: "Illustrative market surveillance architecture for a crypto exchange: the matching engine writes order events to an append-only log, a completeness check runs, events are enriched with owners and book state, live and full-day rules detect patterns, alerts are grouped into cases, and an analyst closes, watches or escalates; replay feeds past days back through new rule versions",
      svg: () => {
        let body = "";
        const steps = [
          ["1. Capture", "Append-only log of\nevery order event"],
          ["2. Check", "No gaps, quantities\nadd up"],
          ["3. Enrich", "Owner, links and\nbook state"],
          ["4. Detect", "Live checks and\nfull-day rules"],
          ["5. Prioritise", "Alerts grouped into\none case per owner"],
          ["6. Review", "Close, watch\nor escalate"],
        ];
        steps.forEach(([t, s], i) => {
          const row = Math.floor(i / 3);
          const x = 80 + (row ? 2 - (i % 3) : i % 3) * 520;
          const y = 200 + row * 250;
          body += box(x, y, 400, 170, {
            title: t,
            sub: s,
            titleSize: 26,
            subSize: 19,
            accent: i === 5,
          });
          if (i % 3 < 2)
            body += row
              ? arrow(x, y + 85, x - 108, y + 85)
              : arrow(x + 400, y + 85, x + 508, y + 85);
        });
        body += arrow(1320, 370, 1320, 438);
        body += text(
          80,
          690,
          "Replay: run any past day through a new rule version and compare the alerts",
          { size: 21, fill: C.amber, weight: 600 },
        );
        body += text(80, 730, "Illustrative design", {
          size: 18,
          fill: C.muted,
        });
        return frame({
          kicker: K,
          title: "From matching engine to analyst decision",
          body,
        });
      },
    },
    {
      file: "spoofing-detection-sequence.webp",
      placement: 'H2 "How to Detect Spoofing and Layering"',
      alt: "Spoofing sequence compared with honest market making: a spoofer places large sell orders, gets a small buy filled, then cancels the sell orders and repeats; a market maker quotes similar sizes on both sides and replaces both when the price moves",
      svg: () => {
        let body = "";
        [
          [
            190,
            "SUSPICIOUS SEQUENCE",
            [
              ["Large sell orders", "Placed seconds earlier"],
              ["Small buy fills", "Same owner, other side"],
              ["Sells cancelled", "Almost untouched, repeated"],
            ],
            C.red,
          ],
          [
            510,
            "HONEST MARKET MAKER",
            [
              ["Quotes both sides", "Similar sizes"],
              ["One side fills", "Price moves"],
              ["Both sides replaced", "High cancel rate, no wall"],
            ],
            C.green,
          ],
        ].forEach(([y, label, items, stroke]) => {
          body += text(80, y, label, {
            size: 17,
            weight: 700,
            fill: C.amber,
            ls: 2,
          });
          items.forEach(([t, s], i) => {
            const x = 80 + i * 520;
            body += box(x, y + 30, 400, 160, {
              title: t,
              sub: s,
              titleSize: 24,
              subSize: 18,
              stroke: i === 2 ? stroke : undefined,
            });
            if (i < 2) body += arrow(x + 400, y + 110, x + 508, y + 110);
          });
        });
        return frame({
          kicker: K,
          title: "Look for the sequence, not the cancel rate",
          body,
        });
      },
    },
    {
      file: "og-crypto-market-surveillance.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Crypto market surveillance: how to detect wash trading and spoofing on an exchange",
      svg: () => {
        let body = heading(200);
        body += text(
          80,
          336,
          "Detect wash trading and spoofing on an exchange",
          {
            size: 23,
            fill: C.muted,
          },
        );
        ["Order events", "Account links", "Analyst review"].forEach((l, i) => {
          body += pill(80 + i * 320, 400, l, { size: 15, w: 300 });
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
