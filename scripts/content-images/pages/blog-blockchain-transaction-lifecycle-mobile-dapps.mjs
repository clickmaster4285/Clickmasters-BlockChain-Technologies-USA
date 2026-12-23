import { C, frame, box, text, pill, arrow, path, sequence } from "../lib.mjs";

// Blog post: /blogs/blockchain-transaction-lifecycle-mobile-dapps
// Images are written to public/images/blogs/blockchain-transaction-lifecycle-mobile-dapps/.
// Diagrams only: no wallet or vendor logos.
const K = "Guide · Mobile dApp Transactions";

export default {
  slug: "blogs/blockchain-transaction-lifecycle-mobile-dapps",
  contentDir: "blog-blockchain-transaction-lifecycle-mobile-dapps-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-transaction-lifecycle-mobile-dapps-hero.webp",
      placement: "Hero",
      alt: "Blockchain transaction lifecycle in a mobile dApp: after the wallet returns a hash, a backend tracker follows the transaction to one of five outcomes, confirmed, reverted, replaced, dropped or reorged and checked again, and the phone shows the same versioned status on screen, in the activity feed and in push notifications",
      svg: () => {
        let body = "";
        body += text(80, 200, "Blockchain transaction", {
          size: 50,
          weight: 700,
        });
        body += text(80, 262, "lifecycle in mobile dApps", {
          size: 50,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          320,
          "What happens after the wallet hands back a hash.",
          {
            size: 22,
            fill: C.muted,
          },
        );
        ["Pending", "Replaced", "Dropped", "Reverted", "Reorged"].forEach(
          (l, i) => {
            body += pill(80 + i * 150, 380, l, { size: 15, w: 136 });
          },
        );
        body += text(80, 486, "One tracker decides the status.", {
          size: 19,
          fill: C.muted,
        });
        body += text(
          80,
          522,
          "Screen, feed and push all read the same version.",
          {
            size: 19,
            fill: C.muted,
          },
        );
        // Phone outline with three status rows.
        body += `<rect x="1080" y="140" width="300" height="600" rx="40" fill="${C.card}" stroke="${C.stroke}" stroke-width="2"/>`;
        body += `<rect x="1185" y="162" width="90" height="10" rx="5" fill="${C.stroke}"/>`;
        const rows = [
          ["Swap 1.2 ETH → USDC", "Confirmed · v4", C.green],
          ["Approve USDC", "Replaced: sped up · v3", C.amber],
          ["Mint pass", "Reverted · fee paid · v2", C.red],
        ];
        rows.forEach(([t, s, col], i) => {
          const y = 220 + i * 130;
          body += `<rect x="1105" y="${y}" width="250" height="104" rx="14" fill="${C.card2}" stroke="${C.stroke}"/>`;
          body += `<circle cx="1130" cy="${y + 32}" r="7" fill="${col}"/>`;
          body += text(1148, y + 38, t, { size: 16, weight: 600 });
          body += text(1123, y + 74, s, { size: 14, fill: C.muted });
        });
        body += text(1230, 660, "same status everywhere", {
          size: 14,
          fill: C.muted,
          anchor: "middle",
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Architecture
    {
      file: "mobile-dapp-transaction-tracking-architecture.webp",
      placement: 'H2 "Where a Transaction\'s Status Lives in a Mobile dApp"',
      alt: "Mobile dApp transaction tracking architecture: the wallet signs and returns a hash to the mobile app, which registers it with the backend API; a tracker worker reconciles each record against RPC nodes every block, checking receipts, the account nonce and block hashes, and writes versioned records and events to a database; events flow to a live stream for the open app, to a push service that sends content-free alerts through APNs and FCM, and to the activity feed; when the app resumes it asks the API for changes since its last version",
      svg: () => {
        let body = "";
        body += box(80, 200, 300, 130, {
          kicker: "WALLET",
          title: "Signs, broadcasts",
          sub: "Returns a hash; may later speed up or cancel",
          titleSize: 20,
          subSize: 14,
        });
        body += box(80, 420, 300, 300, {
          kicker: "MOBILE APP",
          title: "Shows the newest version",
          sub: "Live stream while open · catch-up on resume · push opens the screen and refetches",
          titleSize: 20,
          subSize: 14,
        });
        body += arrow(230, 334, 230, 416, { label: "hash", lx: 34 });
        body += box(560, 200, 480, 150, {
          kicker: "BACKEND API",
          title: "Register hash · changes since version N · live stream",
          sub: "Authenticated, per-user, rate-limited",
          titleSize: 19,
          subSize: 14,
        });
        body += box(560, 420, 480, 170, {
          kicker: "TRACKER WORKER",
          title: "reconcile() every block",
          sub: "Receipt → nonce → replacement → pool · block-hash reorg check · stops at final",
          titleSize: 20,
          subSize: 14,
          accent: true,
        });
        body += box(560, 650, 480, 90, {
          title: "Records + events (version, idempotency key)",
          titleSize: 17,
        });
        body += arrow(800, 354, 800, 416, { both: true });
        body += arrow(800, 594, 800, 646);
        body += box(1220, 420, 300, 170, {
          kicker: "CHAIN",
          title: "RPC nodes",
          sub: "One node per check · fail over between checks · safe / finalized tags",
          titleSize: 20,
          subSize: 14,
        });
        body += arrow(1044, 505, 1216, 505, { both: true });
        body += box(1220, 650, 300, 90, {
          kicker: "PUSH",
          title: "APNs · FCM, deduped by key",
          titleSize: 16,
        });
        body += arrow(1044, 695, 1216, 695);
        body += arrow(384, 470, 556, 320, {
          both: true,
          label: "register / catch up",
          lx: -70,
          ly: -10,
        });
        body += arrow(556, 695, 384, 640, {
          color: C.muted,
          dash: "6 6",
          label: "live events",
          ly: 26,
        });
        body += path(
          [
            [1370, 744],
            [1370, 800],
            [230, 800],
            [230, 724],
          ],
          { color: C.muted, dash: "6 6" },
        );
        body += text(
          800,
          824,
          "push: a short alert; the app refetches on tap",
          {
            size: 16,
            fill: C.muted,
            anchor: "middle",
          },
        );
        return frame({
          kicker: K,
          title: "One tracker decides; everything else reads",
          body,
        });
      },
    },
    // 3 ─ State diagram
    {
      file: "evm-transaction-lifecycle-states.webp",
      placement:
        'H2 "The Blockchain Transaction Lifecycle, as Your App Sees It"',
      alt: "EVM transaction lifecycle states as an app tracks them: pending leads to confirmed if the hash has a successful receipt, to reverted if the receipt failed, to replaced if another transaction used the same nonce, classified as repriced, cancelled or replaced, and to dropped if no node has it after a grace period; dropped returns to pending if the signed transaction is rebroadcast; confirmed, reverted and replaced return to pending if a reorg removes their block; each included outcome becomes final once the block passes the chain's finality rule",
      svg: () => {
        let body = "";
        body += box(80, 400, 240, 110, {
          title: "Pending",
          sub: "Nonce not used yet",
          titleSize: 24,
          subSize: 15,
          accent: true,
        });
        const outs = [
          ["Confirmed", "Receipt: success", C.green, 190],
          ["Reverted", "Receipt: failed · fee paid", C.red, 340],
          [
            "Replaced",
            "Same nonce, other hash · repriced / cancelled / replaced",
            C.amber,
            490,
          ],
          ["Dropped", "No node has it after a grace period", C.muted, 660],
        ];
        outs.forEach(([t, s, col, y]) => {
          body += box(620, y, 400, 110, {
            title: t,
            sub: s,
            titleSize: 22,
            subSize: 14,
          });
          body += `<rect x="620" y="${y}" width="8" height="110" rx="3" fill="${col}"/>`;
          body += arrow(324, 455, 616, y + 55);
        });
        body += box(1260, 300, 280, 230, {
          kicker: "FINAL",
          title: "Block past the finality rule",
          sub: "finalized tag, or your confirmation depth · stop checking",
          titleSize: 20,
          subSize: 14,
          accent: true,
        });
        [245, 395, 545].forEach((y) => (body += arrow(1024, y, 1256, 415)));
        // Back-edges.
        body += path(
          [
            [820, 774],
            [820, 820],
            [200, 820],
            [200, 514],
          ],
          { color: C.blue, dash: "6 6" },
        );
        body += text(510, 846, "rebroadcast of the same signed bytes", {
          size: 15,
          fill: C.blue,
          anchor: "middle",
        });
        body += path(
          [
            [620, 172],
            [200, 172],
            [200, 396],
          ],
          { color: C.red, dash: "6 6" },
        );
        body += text(
          410,
          160,
          "reorg: recorded block hash no longer canonical",
          {
            size: 15,
            fill: C.red,
            anchor: "middle",
          },
        );
        return frame({
          kicker: K,
          title: "Outcomes a tracker must tell apart",
          body,
        });
      },
    },
    // 4 ─ Sync sequence
    {
      file: "mobile-dapp-transaction-status-sync-sequence.webp",
      placement:
        'H2 "Getting the Status to the Phone: Foreground, Background and Resume"',
      alt: "Sequence of status delivery to a phone: the app registers the hash and receives version 1 pending over the live stream; the user locks the phone and the stream closes; the tracker sees a receipt and records version 2 confirmed, and the push service sends one deduplicated alert; a delayed duplicate event is suppressed; when the user opens the app it asks for changes since version 1 and receives version 2; a late version 1 event arriving afterwards is ignored because its version is older",
      svg: () => {
        const parts = [
          { id: "a", label: "Mobile app", sub: "Shows newest version" },
          { id: "api", label: "Backend API", sub: "Stream · catch-up" },
          { id: "t", label: "Tracker", sub: "reconcile()", accent: true },
          { id: "p", label: "Push service", sub: "Dedup by key" },
          { id: "c", label: "Chain", sub: "RPC node" },
        ];
        const msgs = [
          { from: "a", to: "api", label: "register hash" },
          { from: "t", to: "c", label: "receipt? nonce? block hash?" },
          {
            from: "api",
            to: "a",
            label: "v1 pending (live stream)",
            dash: "6 6",
            color: C.muted,
          },
          {
            from: "a",
            self: true,
            label: "phone locked · stream closed",
            color: C.muted,
          },
          { from: "t", self: true, label: "v2 confirmed", color: C.green },
          { from: "t", to: "p", label: "event key …:confirmed:0xab…" },
          {
            from: "p",
            to: "a",
            label: "one alert via APNs / FCM",
            dash: "6 6",
          },
          {
            from: "t",
            to: "p",
            label: "same key again (retry)",
            color: C.muted,
          },
          { from: "p", self: true, label: "suppressed", color: C.red },
          { from: "a", to: "api", label: "app opened: changes since v1" },
          {
            from: "api",
            to: "a",
            label: "v2 confirmed",
            dash: "6 6",
            color: C.green,
          },
        ];
        let body = sequence(parts, msgs, {
          x0: 210,
          x1: 1390,
          y: 170,
          rowH: 52,
          headH: 76,
        });
        body += text(
          80,
          872,
          "A late v1 event after this is ignored: only a higher version can change the screen",
          { size: 17, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Foreground, background and resume",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-transaction-lifecycle-mobile-dapps.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain transaction lifecycle in mobile dApps: pending, replaced, dropped, reverted and reorged",
      svg: () => {
        let body = text(80, 200, "Blockchain transaction", {
          size: 52,
          weight: 700,
        });
        body += text(80, 264, "lifecycle in mobile dApps", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          324,
          "Pending, replaced, dropped, reverted and reorged",
          {
            size: 22,
            fill: C.muted,
          },
        );
        ["Nonce tracking", "Reorg checks", "One versioned status"].forEach(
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
