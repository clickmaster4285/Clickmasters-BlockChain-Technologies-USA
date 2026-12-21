import { C, frame, box, text, pill, arrow, path, rect } from "../lib.mjs";

// Blog post: /blogs/institutional-crypto-exchange-architecture
// Images are written to public/images/blogs/institutional-crypto-exchange-architecture/.
// Diagrams only: no exchange, custodian or vendor logos, and no latency,
// volume or liquidity figures.
const K = "Guide · Institutional Crypto Exchange Architecture";

export default {
  slug: "blogs/institutional-crypto-exchange-architecture",
  contentDir: "blog-institutional-crypto-exchange-architecture-seo",
  images: [
    // 1 ─ Hero
    {
      file: "institutional-crypto-exchange-architecture-hero.webp",
      placement: "Hero",
      alt: "Institutional crypto exchange architecture: client order flow passes a gateway, a sequencer, a pre-trade risk stage and the matching engine, and every event feeds the ledger, drop copy, surveillance and settlement",
      svg: () => {
        let body = "";
        body += text(80, 200, "Institutional crypto", {
          size: 52,
          weight: 700,
        });
        body += text(80, 264, "exchange architecture", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          322,
          "Matching, liquidity, risk controls and settlement",
          {
            size: 23,
            fill: C.muted,
          },
        );
        [
          "Order book, RFQ, auctions",
          "Pre-trade risk controls",
          "FIX and drop copy",
          "Off-exchange settlement",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 330, 380 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 310,
          });
        });
        body += text(
          80,
          560,
          "Built around the questions institutions ask, not a headline speed.",
          { size: 19, fill: C.muted },
        );
        const steps = [
          ["Client order", "FIX · REST · WebSocket"],
          ["Gateway", "Authentication · throttles"],
          ["Sequencer", "One order for every command"],
          ["Pre-trade risk", "Credit reserved in sequence"],
          ["Matching engine", "Per market"],
        ];
        steps.forEach(([t, s], i) => {
          const y = 130 + i * 112;
          if (i) body += arrow(1180, y - 38, 1180, y - 4);
          body += box(900, y, 560, 74, {
            title: t,
            sub: s,
            titleSize: 19,
            subSize: 14,
            accent: i === 3,
          });
        });
        body += arrow(1180, 656, 1180, 686);
        body += box(900, 690, 560, 70, {
          title: "Ledger · drop copy · surveillance · settlement",
          titleSize: 17,
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Reference architecture
    {
      file: "institutional-exchange-reference-architecture.webp",
      placement: 'H2 "A Reference Architecture for Institutional Trading"',
      alt: "Reference architecture for an institutional crypto exchange: client order management systems connect to a gateway with throttles, commands pass a sequencer and a pre-trade risk stage that reads the account and credit service, the matching engine writes an event journal, and the journal feeds the ledger, market data, drop copy, surveillance and settlement connectors",
      svg: () => {
        let body = "";
        body += box(80, 180, 250, 96, {
          title: "Client OMS / EMS",
          sub: "Funds · market makers · brokers",
          titleSize: 19,
          subSize: 14,
        });
        body += box(680, 180, 250, 96, {
          title: "Account and credit",
          sub: "Firm · sub-account · key limits",
          titleSize: 19,
          subSize: 14,
        });
        const core = [
          ["Gateway", "Sessions · throttles"],
          ["Sequencer", "Total order"],
          ["Pre-trade risk", "Reserve credit"],
          ["Matching engine", "Per market"],
          ["Event journal", "Replayable"],
        ];
        core.forEach(([t, s], i) => {
          const x = 80 + i * 300;
          if (i) body += arrow(x - 50, 375, x - 4, 375);
          body += box(x, 330, 250, 90, {
            title: t,
            sub: s,
            titleSize: 19,
            subSize: 14,
            accent: i === 2,
          });
        });
        body += arrow(205, 280, 205, 326);
        body += arrow(805, 280, 805, 326);
        // Bus from the journal to the consumers
        body += path(
          [
            [1405, 424],
            [1405, 500],
            [205, 500],
          ],
          { noHead: true },
        );
        const out = [
          ["Ledger", "Balances · reservations"],
          ["Market data", "Sequenced book"],
          ["Drop copy", "Read-only fills"],
          ["Surveillance", "Orders and cancels"],
          ["Settlement", "Custodians · networks"],
        ];
        out.forEach(([t, s], i) => {
          const x = 80 + i * 300;
          body += arrow(x + 125, 500, x + 125, 556);
          body += box(x, 560, 250, 90, {
            title: t,
            sub: s,
            titleSize: 19,
            subSize: 14,
          });
        });
        body += text(
          80,
          730,
          "Risk sits in the sequenced path: two orders cannot each pass a limit that together they exceed.",
          { size: 18, fill: C.text },
        );
        body += text(
          80,
          764,
          "Every consumer reads the same journal, so fills, reports and surveillance agree.",
          { size: 16, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Reference architecture",
          body,
        });
      },
    },
    // 3 ─ Pre-trade risk pipeline
    {
      file: "pre-trade-risk-controls-pipeline.webp",
      placement: 'H2 "Pre-Trade Risk Controls Institutions Expect"',
      alt: "Where pre-trade risk controls run: message throttles at the gateway; credit and position limits, maximum order size and price bands in the sequenced risk stage; self-trade prevention and circuit breakers in the matching engine; cancel-on-disconnect, the dead man's switch and the kill switch send cancels back through the sequencer",
      svg: () => {
        let body = "";
        const stages = [
          ["GATEWAY", "Message throttles", "Per key and session"],
          [
            "RISK STAGE",
            "Credit · size · price bands",
            "Reserve before matching",
          ],
          ["MATCHING ENGINE", "Self-trade prevention", "Circuit breakers"],
        ];
        stages.forEach(([k, t, s], i) => {
          const x = 80 + i * 500;
          if (i) body += arrow(x - 60, 290, x - 4, 290);
          body += box(x, 220, 420, 140, {
            kicker: k,
            title: t,
            sub: s,
            titleSize: 22,
            subSize: 15,
            accent: i === 1,
          });
        });
        body += text(80, 200, "Order enters", { size: 15, fill: C.muted });
        body += rect(80, 470, 1340, 150, {
          r: 16,
          fill: C.bg1,
          stroke: C.red,
          sw: 1.5,
          dash: "8 6",
        });
        body += text(110, 510, "CANCEL TRIGGERS · SEQUENCED LIKE ANY COMMAND", {
          size: 14,
          weight: 700,
          fill: C.red,
          ls: 2,
        });
        [
          ["Cancel-on-disconnect", "Connection closes"],
          ["Dead man's switch", "Timer not reset"],
          ["Kill switch", "Client or operator"],
        ].forEach(([t, s], i) => {
          body += box(110 + i * 440, 530, 400, 72, {
            title: t,
            sub: s,
            titleSize: 18,
            subSize: 14,
          });
        });
        body += arrow(290, 466, 290, 366, { color: C.red });
        body += text(
          310,
          422,
          "cancels re-enter at the gateway and take a place in the sequence",
          {
            size: 15,
            fill: C.red,
          },
        );
        body += text(
          80,
          700,
          "Every rejection and cancel carries a stable reason code in the API, FIX and drop copy.",
          { size: 18, fill: C.text },
        );
        body += text(
          80,
          734,
          "Scope each control to the account hierarchy: key, sub-account or firm.",
          { size: 16, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Where pre-trade risk controls run",
          body,
        });
      },
    },
    // 4 ─ Settlement models
    {
      file: "prefunded-vs-off-exchange-settlement.webp",
      placement: 'H2 "Custody and Off-Exchange Settlement"',
      alt: "Prefunded versus off-exchange settlement: in the prefunded model the client deposits assets to exchange wallets and trades against the on-exchange balance; in the off-exchange model assets stay with a custodian or segregated wallet, the exchange extends credit against reported collateral and net positions settle each cycle",
      svg: () => {
        let body = "";
        const cols = [
          [
            "PREFUNDED",
            [
              ["Client deposits", "Assets move to exchange wallets"],
              ["Trades against balance", "Risk checks the on-exchange balance"],
              ["Withdraws", "Assets leave when the client asks"],
            ],
            "Exposure to the venue while assets sit there",
            C.red,
          ],
          [
            "OFF-EXCHANGE SETTLEMENT",
            [
              ["Collateral stays put", "Custodian or segregated wallet"],
              ["Trades against credit", "Risk checks reported collateral"],
              [
                "Net settlement each cycle",
                "Instructed, confirmed, reconciled",
              ],
            ],
            "Legal structure and failure rules set by the network",
            C.green,
          ],
        ];
        cols.forEach(([k, steps, note, col], c) => {
          const x = 80 + c * 740;
          body += text(x, 200, k, {
            size: 15,
            weight: 700,
            fill: C.amber,
            ls: 2,
          });
          steps.forEach(([t, s], i) => {
            const y = 230 + i * 130;
            if (i) body += arrow(x + 330, y - 40, x + 330, y - 4);
            body += box(x, y, 660, 90, {
              title: t,
              sub: s,
              titleSize: 21,
              subSize: 15,
            });
          });
          body += rect(x, 630, 660, 64, {
            r: 14,
            fill: C.bg1,
            stroke: col,
            sw: 1.5,
            dash: "6 5",
          });
          body += text(x + 330, 670, note, {
            size: 16,
            fill: C.text,
            anchor: "middle",
          });
        });
        body += text(
          80,
          760,
          "Vendor networks differ: assess each one's custody model, settlement cycle and default handling with counsel.",
          { size: 16, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Prefunded vs off-exchange settlement",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-institutional-crypto-exchange-architecture.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Institutional crypto exchange architecture: matching, liquidity, risk controls and settlement",
      svg: () => {
        let body = text(80, 200, "Institutional crypto", {
          size: 54,
          weight: 700,
        });
        body += text(80, 266, "exchange architecture", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          326,
          "Matching, liquidity, risk controls and settlement",
          {
            size: 22,
            fill: C.muted,
          },
        );
        ["Execution models", "Risk controls", "Settlement"].forEach((l, i) => {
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
