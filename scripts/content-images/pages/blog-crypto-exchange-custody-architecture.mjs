import { C, frame, box, text, pill, arrow, rect, timeline } from "../lib.mjs";

// Blog post: /blogs/crypto-exchange-custody-architecture
// Images are written to public/images/blogs/crypto-exchange-custody-architecture/.
// Diagrams only: no vendor logos, no thresholds or amounts. Defensive architecture only.
const K = "Guide · Crypto Exchange Custody Architecture";
const BLUE = { fill: "rgba(96,165,250,0.14)", color: C.blue };
const GREEN = { fill: "rgba(52,211,153,0.12)", color: C.green };
const RED = { fill: "rgba(248,113,113,0.12)", color: C.red };

export default {
  slug: "blogs/crypto-exchange-custody-architecture",
  contentDir: "blog-crypto-exchange-custody-architecture-seo",
  images: [
    // 1 ─ Hero
    {
      file: "crypto-exchange-custody-architecture-hero.webp",
      placement: "Hero",
      alt: "Crypto exchange custody architecture: customer deposits sweep toward safer tiers, while every movement from cold to warm and warm to hot needs approval, and reconciliation checks on-chain balances against the customer ledger",
      svg: () => {
        let body = "";
        body += text(80, 200, "Crypto exchange", { size: 50, weight: 700 });
        body += text(80, 262, "custody architecture", {
          size: 50,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          320,
          "Wallet tiers, withdrawal controls, reconciliation",
          {
            size: 23,
            fill: C.muted,
          },
        );
        [
          "Hot, warm and cold roles",
          "Signing trust models",
          "Withdrawal policy",
          "Ledger vs chain",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 330, 380 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 310,
          });
        });
        body += text(
          80,
          560,
          "Limit what one failure can reach. Explain every movement.",
          {
            size: 19,
            fill: C.muted,
          },
        );
        body += box(1000, 120, 400, 100, {
          kicker: "HOT",
          title: "Automated, capped",
          titleSize: 20,
        });
        body += arrow(1200, 222, 1200, 276);
        body += box(1000, 282, 400, 100, {
          kicker: "WARM",
          title: "Human approval",
          titleSize: 20,
        });
        body += arrow(1200, 384, 1200, 438);
        body += box(1000, 444, 400, 120, {
          kicker: "COLD",
          title: "Quorum, offline, rarely moved",
          titleSize: 20,
          accent: true,
        });
        body += pill(1200, 600, "Reconciled against the customer ledger", {
          size: 15,
          w: 400,
          anchor: "middle",
          ...GREEN,
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Tier flows
    {
      file: "custody-tier-flows.webp",
      placement: "Hot, Warm and Cold Wallet Roles",
      alt: "Flows between custody tiers: deposit addresses sweep only to the exchange's own wallets, excess hot funds sweep back to warm and cold automatically, while cold-to-warm and warm-to-hot refills go only to registered exchange wallets and need approval; only the hot tier pays customers, within signer-enforced limits",
      svg: () => {
        let body = "";
        const tiers = [
          ["DEPOSIT ADDRESSES", "Sweep to own wallets only", {}],
          ["HOT", "Pays withdrawals within caps", RED],
          ["WARM", "Refills hot; larger payouts", BLUE],
          ["COLD", "Reserves; quorum signing", GREEN],
        ];
        tiers.forEach(([k, t, col], i) => {
          const x = 80 + i * 370;
          body += pill(x, 200, k, { size: 15, w: 330, ...col });
          body += box(x, 250, 330, 110, { title: t, titleSize: 19 });
          if (i < tiers.length - 1) body += arrow(x + 332, 290, x + 368, 290);
        });
        body += text(
          800,
          400,
          "Toward safer tiers: automatic sweeps, fixed destinations",
          {
            size: 19,
            weight: 600,
            anchor: "middle",
            fill: C.green,
          },
        );
        body += arrow(300, 425, 1300, 425, { color: C.green });
        body += arrow(1300, 470, 300, 470, { color: C.amber });
        body += text(
          800,
          530,
          "Toward less safe tiers: approved refills, registered wallets only",
          {
            size: 19,
            weight: 600,
            anchor: "middle",
            fill: C.amber,
          },
        );
        body += rect(80, 590, 1440, 150, {
          fill: "rgba(96,165,250,0.08)",
          stroke: C.blue,
        });
        body += text(
          800,
          645,
          "No tier can pull funds from a safer tier on its own.",
          {
            size: 21,
            weight: 600,
            anchor: "middle",
          },
        );
        body += text(
          800,
          695,
          "Size each tier by its job, with a hard cap in currency terms, not a fixed percentage.",
          { size: 19, fill: C.muted, anchor: "middle" },
        );
        return frame({
          kicker: K,
          title: "How funds move between custody tiers",
          body,
        });
      },
    },
    // 3 ─ Withdrawal control pipeline
    {
      file: "withdrawal-control-pipeline.webp",
      placement: "Withdrawal Workflows and Risk-Based Controls",
      alt: "Withdrawal control pipeline: account checks, destination checks and risk scoring feed a routing decision; the signer then enforces its own per-transaction, velocity and balance limits before broadcast and monitoring, so a wrong decision upstream is still caught",
      svg: () => {
        let body = timeline(
          [
            {
              title: "Account checks",
              sub: "Authentication, recent security changes, holds",
            },
            {
              title: "Destination",
              sub: "Allowlist, first-time address, screening",
            },
            { title: "Risk score", sub: "Amount, velocity, account history" },
            { title: "Route", sub: "Hot, delay, review or warm approval" },
            {
              title: "Signer limits",
              sub: "Enforced independently of the decision layer",
              accent: true,
            },
            { title: "Broadcast", sub: "Track to confirmation; no double pay" },
          ],
          { y: 300, cardH: 200 },
        );
        body += rect(80, 610, 1440, 84, {
          fill: "rgba(96,165,250,0.08)",
          stroke: C.blue,
        });
        body += text(
          800,
          661,
          "Deciding and signing are separate systems: the signer refuses what exceeds its limits, whatever it is told.",
          { size: 19, weight: 600, anchor: "middle" },
        );
        return frame({
          kicker: K,
          title: "One withdrawal, several independent checks",
          body,
        });
      },
    },
    // 4 ─ Reconciliation
    {
      file: "custody-reconciliation-checks.webp",
      placement: "Wallet Reconciliation and Internal Accounting",
      alt: "Custody reconciliation: on-chain balances across all customer wallets and tiers plus sub-custodian holdings must cover customer balances in the internal ledger; every on-chain movement must match a ledger event, in-flight items are tracked separately, and unmatched items go to investigation",
      svg: () => {
        let body = "";
        body += pill(80, 190, "ON-CHAIN", { size: 15, w: 560, ...BLUE });
        [
          "Customer wallets, all tiers",
          "Sub-custodian holdings",
          "Movements: deposits, sweeps, refills, payouts",
        ].forEach((t, i) => {
          body += box(80, 250 + i * 110, 560, 88, { title: t, titleSize: 19 });
        });
        body += pill(960, 190, "INTERNAL LEDGER", {
          size: 15,
          w: 560,
          ...GREEN,
        });
        [
          "Customer balances per asset",
          "Corporate holdings, kept apart",
          "Events: credits, withdrawals, fees",
        ].forEach((t, i) => {
          body += box(960, 250 + i * 110, 560, 88, { title: t, titleSize: 19 });
        });
        body += box(660, 330, 280, 120, {
          kicker: "RECONCILE",
          title: "Assets ≥ liabilities; every item matched",
          titleSize: 18,
          accent: true,
        });
        body += arrow(642, 390, 658, 390);
        body += arrow(958, 390, 942, 390);
        body += pill(
          80,
          620,
          "In flight: signed but unconfirmed, awaiting confirmations",
          {
            size: 15,
            w: 700,
          },
        );
        body += pill(820, 620, "Unmatched: investigate, never net away", {
          size: 15,
          w: 700,
          ...RED,
        });
        return frame({
          kicker: K,
          title: "Reconciling the chain against the ledger",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-crypto-exchange-custody-architecture.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Crypto exchange custody architecture: wallet tiers, withdrawal controls and reconciliation",
      svg: () => {
        let body = text(80, 200, "Crypto exchange", { size: 52, weight: 700 });
        body += text(80, 264, "custody architecture", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          324,
          "Wallet tiers, withdrawal controls, reconciliation",
          {
            size: 22,
            fill: C.muted,
          },
        );
        ["Hot, warm, cold", "Signing models", "Reconciliation"].forEach(
          (l, i) => {
            body += pill(80 + i * 320, 390, l, { size: 15, w: 300 });
          },
        );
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
