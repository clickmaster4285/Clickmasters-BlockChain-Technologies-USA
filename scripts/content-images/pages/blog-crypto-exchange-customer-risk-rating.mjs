import { C, frame, box, text, pill, arrow } from "../lib.mjs";

// Blog post: /blogs/crypto-exchange-customer-risk-rating
// Images are written to public/images/blogs/crypto-exchange-customer-risk-rating/.
// Diagrams only; numbers come from the article's tested reference code.
const K = "Guide · Crypto Exchange Compliance";

export default {
  slug: "blogs/crypto-exchange-customer-risk-rating",
  contentDir: "blog-crypto-exchange-customer-risk-rating-seo",
  images: [
    // 1 ─ Hero
    {
      file: "crypto-exchange-customer-risk-rating-hero.webp",
      placement: "Hero",
      alt: "Customer risk rating for a crypto exchange: KYC, wallet screening, transaction monitoring and Travel Rule results feed a rating service that stores a low, medium or high rating with reasons and a model version; the rating sets withdrawal limits, monitoring thresholds, enhanced due diligence and review dates; sanctions screening runs separately and blocks regardless of rating",
      svg: () => {
        let body = "";
        body += text(80, 200, "Customer risk rating", {
          size: 50,
          weight: 700,
        });
        body += text(80, 262, "for crypto exchanges", {
          size: 50,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          320,
          "One decision that KYC, KYT and the Travel Rule all feed.",
          { size: 22, fill: C.muted },
        );
        ["Explainable", "Event-driven", "Versioned"].forEach((l, i) => {
          body += pill(80 + i * 190, 380, l, { size: 15, w: 172 });
        });
        body += text(80, 486, "Every point has a reason.", {
          size: 19,
          fill: C.muted,
        });
        body += text(80, 522, "Sanctions never go through the score.", {
          size: 19,
          fill: C.muted,
        });
        ["KYC / KYB", "Wallet screening", "Monitoring", "Travel Rule"].forEach(
          (t, i) => {
            body += box(900, 130 + i * 100, 230, 76, {
              title: t,
              titleSize: 17,
            });
            body += arrow(1134, 168 + i * 100, 1206, 300, { color: C.muted });
          },
        );
        body += box(1210, 230, 300, 150, {
          kicker: "RATING SERVICE",
          title: "low · medium · high",
          sub: "reasons · model version",
          titleSize: 20,
          subSize: 14,
          accent: true,
        });
        body += arrow(1360, 384, 1360, 456);
        body += box(1210, 460, 300, 110, {
          title: "Limits · thresholds · EDD",
          sub: "review dates",
          titleSize: 18,
          subSize: 14,
        });
        body += box(900, 560, 230, 90, {
          kicker: "SEPARATE",
          title: "Sanctions screening",
          titleSize: 16,
          dash: "6 6",
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Architecture
    {
      file: "customer-risk-rating-architecture.webp",
      placement:
        'H2 "Where the Rating Sits in an Exchange\'s Compliance Architecture"',
      alt: "Customer risk rating architecture: KYC and KYB, wallet screening, transaction monitoring, the Travel Rule gateway and case management publish events to a rating service, which applies each event once, re-rates the customer and writes an append-only history; it publishes ratings to a store that the withdrawal path reads by key lookup, and sets limits, monitoring multipliers, enhanced due diligence tasks and review dates; sanctions screening is a separate blocking control on the withdrawal path",
      svg: () => {
        let body = "";
        [
          "KYC / KYB",
          "Wallet screening",
          "Monitoring (KYT)",
          "Travel Rule gateway",
          "Case management",
        ].forEach((t, i) => {
          body += box(80, 170 + i * 112, 280, 88, { title: t, titleSize: 18 });
          body += arrow(364, 214 + i * 112, 456, 400, { color: C.muted });
        });
        body += box(460, 300, 330, 200, {
          kicker: "RATING SERVICE",
          title: "Apply each event once",
          sub: "re-rate · upgrades now · downgrades after review",
          titleSize: 20,
          subSize: 14,
          accent: true,
        });
        body += box(460, 560, 330, 100, {
          title: "Append-only history",
          sub: "event · model version · inputs hash · approver",
          titleSize: 17,
          subSize: 13,
        });
        body += arrow(625, 504, 625, 556);
        body += box(880, 330, 300, 140, {
          kicker: "RATING STORE",
          title: "Key lookup",
          sub: "no scoring on the hot path",
          titleSize: 20,
          subSize: 14,
        });
        body += arrow(794, 400, 876, 400);
        body += box(1260, 170, 260, 110, {
          title: "Withdrawal path",
          sub: "limit from rating",
          titleSize: 18,
          subSize: 14,
          accent: true,
        });
        body += arrow(1184, 370, 1256, 240);
        ["Monitoring multipliers", "EDD tasks", "Review dates"].forEach(
          (t, i) => {
            body += box(1260, 330 + i * 110, 260, 84, {
              title: t,
              titleSize: 17,
            });
            body += arrow(1184, 420, 1256, 372 + i * 110, { color: C.muted });
          },
        );
        body += box(880, 170, 300, 100, {
          kicker: "SEPARATE CONTROL",
          title: "Sanctions screening",
          titleSize: 17,
          dash: "6 6",
        });
        body += arrow(1184, 220, 1256, 220, { color: C.red });
        return frame({
          kicker: K,
          title: "Ratings computed from events, read on the hot path",
          body,
        });
      },
    },
    // 3 ─ Signals vs findings
    {
      file: "crypto-risk-signals-vs-findings.webp",
      placement: 'H2 "Risk Signals Are Not Findings"',
      alt: "Risk signals are not findings: a wallet exposure score is a provider's assessment of where funds came from; a monitoring alert is a pattern worth reviewing; a customer risk rating decides how closely to watch a customer; only a person's investigation leads to a suspicious activity determination and a SAR filing decision",
      svg: () => {
        let body = "";
        const steps = [
          [
            "Wallet exposure score",
            "Provider's view of the funds",
            "Automated",
          ],
          ["Monitoring alert", "A pattern worth looking at", "Automated"],
          [
            "Customer risk rating",
            "How closely to watch",
            "Automated + review",
          ],
          ["SAR determination", "After investigation", "People decide"],
        ];
        steps.forEach(([t, s, who], i) => {
          const x = 80 + i * 370;
          const last = i === 3;
          body += box(x, 260, 330, 220, {
            title: t,
            sub: s,
            titleSize: 21,
            subSize: 16,
            accent: last,
          });
          body += text(x + 165, 440, who, {
            size: 17,
            weight: 700,
            anchor: "middle",
            fill: last ? C.amber : C.muted,
          });
          if (i < 3)
            body += arrow(x + 334, 370, x + 366, 370, { color: C.muted });
        });
        body += box(80, 560, 1440, 90, {
          title:
            "A high rating means watch more closely. It is not a report, and not a reason to close the account on its own.",
          titleSize: 19,
          dash: "6 6",
        });
        return frame({
          kicker: K,
          title: "Signals inform people; people decide",
          body,
        });
      },
    },
    // 4 ─ Migration matrix
    {
      file: "customer-risk-rating-model-migration.webp",
      placement: 'H2 "Changing the Model Without Surprises"',
      alt: "Migration matrix from the article's test on 10,000 synthetic customers when thresholds drop from 30 and 60 to 25 and 55: 8,612 stay low, 220 move from low to medium, 1,050 stay medium, 24 move from medium to high, 94 stay high, and no customer moves down",
      svg: () => {
        let body = "";
        const L = ["Low", "Medium", "High"];
        const m = [
          [8612, 220, 0],
          [0, 1050, 24],
          [0, 0, 94],
        ];
        body += text(560, 200, "v1 rating ↓   v2 rating →", {
          size: 18,
          fill: C.muted,
        });
        L.forEach((l, j) => {
          body += text(700 + j * 200, 250, l, {
            size: 20,
            weight: 700,
            anchor: "middle",
          });
        });
        L.forEach((l, i) => {
          body += text(590, 322 + i * 110, l, {
            size: 20,
            weight: 700,
            anchor: "end",
          });
          m[i].forEach((v, j) => {
            const moved = i !== j && v > 0;
            body += `<rect x="${610 + j * 200}" y="${270 + i * 110}" width="180" height="90" rx="12" fill="${moved ? C.amber : C.card2}" opacity="${moved ? 0.9 : 1}" stroke="${C.stroke}"/>`;
            body += text(
              700 + j * 200,
              325 + i * 110,
              v.toLocaleString("en-US"),
              {
                size: 26,
                weight: 700,
                anchor: "middle",
                fill: moved ? C.bg1 : C.text,
              },
            );
          });
        });
        body += text(80, 300, "Thresholds", { size: 20, fill: C.muted });
        body += text(80, 340, "30 / 60 → 25 / 55", { size: 26, weight: 700 });
        body += text(80, 420, "220 tighter limits", { size: 20 });
        body += text(80, 456, "24 need EDD", { size: 20 });
        body += text(80, 492, "0 move down", { size: 20 });
        body += text(
          800,
          660,
          "Synthetic population: the method matters, not the counts",
          { size: 18, anchor: "middle", fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Run the migration before switching models",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-crypto-exchange-customer-risk-rating.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Customer risk rating for crypto exchanges: connecting KYC, transaction monitoring and Travel Rule data",
      svg: () => {
        let body = text(80, 200, "Customer risk rating", {
          size: 52,
          weight: 700,
        });
        body += text(80, 264, "for crypto exchanges", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          324,
          "Connecting KYC, transaction monitoring and Travel Rule data",
          { size: 22, fill: C.muted },
        );
        [
          "Explainable scores",
          "Event-driven re-rating",
          "Model migration",
        ].forEach((l, i) => {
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
