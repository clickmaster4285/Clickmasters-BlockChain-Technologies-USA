import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Crypto Wallet Push Notifications";

export default {
  slug: "crypto-wallet-push-notifications",
  contentDir: "crypto-wallet-push-notifications-seo",
  images: [
    // 1 ─ Hero
    {
      file: "crypto-wallet-push-notifications-overview.webp",
      placement: "Hero",
      alt: "Crypto wallet push notifications: a server watches the blockchain for transfers and contract events, checks each event, drops duplicates, spam and reorged transactions, matches the address to the users who watch it and sends a short alert through APNs, FCM or Web Push; the alert names no amount or address, and the app fetches the details on the device",
      svg: () => {
        let body = "";
        body += text(80, 236, "Alerts that arrive,", { size: 46, weight: 700 });
        body += text(80, 292, "and leak nothing", { size: 46, weight: 700, fill: C.amber });
        body += text(80, 350, "Watch the chain on a server, confirm\nbefore you alert, and keep amounts and\naddresses out of the push itself.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "You own service + keys"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 300 });
        });
        body += box(820, 150, 480, 96, { title: "Blockchain", sub: "Transfers and contract events", titleSize: 23, subSize: 17 });
        body += arrow(1060, 250, 1060, 300);
        body += box(820, 306, 480, 110, { title: "Your notification service", sub: "Verify, dedupe, drop spam + reorgs", titleSize: 23, subSize: 17, accent: true });
        body += arrow(1060, 420, 1060, 470);
        body += box(820, 476, 480, 96, { title: "APNs · FCM · Web Push", sub: "Short alert, no amounts", titleSize: 23, subSize: 17 });
        body += arrow(1060, 576, 1060, 626);
        body += pill(1060, 632, "App fetches details on the device", { size: 16, w: 420, anchor: "middle" });
        body += text(640, 760, "Facts checked 10 Dec 2026 · not legal advice", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Pipeline
    {
      file: "crypto-wallet-push-notifications-pipeline.webp",
      heading: "How Crypto Wallet Push Notifications Work",
      placement: 'H2 "How Crypto Wallet Push Notifications Work"',
      alt: "How a crypto wallet push notification travels in four steps: a transaction touching a watched address is included in a block; a chain watcher, either your own node or a provider webhook, sees it and the event processor verifies it, drops duplicates, spam and reorged events and matches the address to users; the push sender sends each of their devices a short alert through APNs, FCM or Web Push and removes dead registrations; the app fetches the transaction details from your API and opens the right screen",
      svg: () => {
        let body = "";
        const steps = [
          ["In a block", "Transaction touches\na watched address"],
          ["Watcher + processor", "Verify, dedupe, drop\nspam and reorgs"],
          ["Push sender", "APNs, FCM or Web Push;\nprune dead devices"],
          ["App on device", "Fetches details,\nopens the screen"],
        ];
        const w = 320, gap = 46;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          body += numCircle(x + 30, 220, i + 1);
          body += box(x, 254, w, 150, { title: t, sub: s, titleSize: 24, subSize: 18, top: true, accent: i === 1 });
          if (i < 3) body += arrow(x + w + 4, 330, x + w + gap - 4, 330);
        });
        body += rect(80, 460, 680, 250, { r: 12, stroke: C.stroke, fill: C.card });
        body += text(110, 506, "The push carries", { size: 22, weight: 700, fill: C.green });
        body += text(110, 548, "\"Wallet activity\" and an opaque\nreference the app can look up", { size: 19, fill: C.text, lh: 30 });
        body += text(110, 640, "Or details encrypted for the device", { size: 19, fill: C.muted });
        body += rect(840, 460, 680, 250, { r: 12, stroke: C.stroke, fill: C.card, dash: "6 5" });
        body += text(870, 506, "The push leaves out", { size: 22, weight: 700, fill: C.red });
        body += text(870, 548, "Amounts, assets and addresses\nin plain text", { size: 19, fill: C.text, lh: 30 });
        body += text(870, 640, "They pass through Apple or Google", { size: 19, fill: C.muted });
        body += text(80, 780, "Phones do not watch the chain in the background: every reliable wallet alert starts on a server.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "From block to phone in four steps", body });
      },
    },
    // 3 ─ Confirmation stages
    {
      file: "crypto-wallet-push-notifications-confirmation-stages.webp",
      heading: "When to Alert: Pending, Confirmed and Final",
      placement: 'H2 "When to Alert: Pending, Confirmed and Final"',
      alt: "Three stages of a wallet transaction and which alerts belong to each: pending, submitted but not yet in a block, for in-app status only and a push only if it is dropped or replaced; included in a block that a reorganization could still replace, for security alerts, outgoing confirmations and small incoming transfers; final, in a finalized block or past a chosen depth, for large incoming transfers and anything the business credits or acts on; if an event is removed by a reorg, the app shows a correction and nothing is credited",
      svg: () => {
        let body = "";
        const cols = [
          ["Pending", "Submitted, not\nin a block yet", "In-app status;\npush only if dropped\nor replaced", C.muted],
          ["Included", "In a block; a reorg\ncould still replace it", "Security alerts,\noutgoing confirmations,\nsmall incoming", C.amber],
          ["Final", "Finalized block, or\npast a chosen depth", "Large incoming,\nanything you credit\nor act on", C.green],
        ];
        const w = 440, gap = 60;
        cols.forEach(([t, s, use, col], i) => {
          const x = 80 + i * (w + gap);
          body += box(x, 200, w, 150, { title: t, sub: s, titleSize: 28, subSize: 19, top: true, accent: i === 1 });
          if (i < 2) body += arrow(x + w + 6, 275, x + w + gap - 6, 275);
          body += rect(x, 390, w, 200, { r: 12, stroke: C.stroke, fill: C.card });
          body += text(x + 26, 432, "Use it for", { size: 18, weight: 700, fill: col });
          body += text(x + 26, 474, use, { size: 20, fill: C.text, lh: 30 });
        });
        body += rect(80, 630, 1440, 90, { r: 12, stroke: C.red, fill: C.card, dash: "6 5" });
        body += text(110, 670, "Removed by a reorg?", { size: 21, weight: 700, fill: C.red });
        body += text(110, 702, "The app shows a correction and your backend never credits it.", { size: 19, fill: C.text });
        body += text(80, 790, "Set the rule per alert type and per chain, not one confirmation count everywhere.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "When a transaction is real enough to alert", body });
      },
    },
    // 4 ─ Privacy
    {
      file: "crypto-wallet-push-notifications-privacy.webp",
      heading: "Privacy: What Apple, Google and Your Server Learn",
      placement: 'H2 "Privacy: What Apple, Google and Your Server Learn"',
      alt: "What each party learns from wallet push notifications: your server links addresses to devices, accounts and IP addresses, so store the minimum, encrypt it and delete it when the user removes the address; a webhook provider sees every address you ask it to watch, in effect a list of your users; Apple and Google see which app got a notification, when, on which device and account, and the text unless it is encrypted, so send alerts without amounts or addresses or encrypt the details for the device; even an empty push can be matched to a public transaction by its timing",
      svg: () => {
        let body = "";
        const rows = [
          ["Your server", "Address ↔ device, account and IP address", "Minimize, encrypt, delete"],
          ["Webhook provider", "Every address you ask it to watch", "Choose with care, or self-host"],
          ["Apple and Google", "App, time, device, account, and the text", "No amounts, or encrypt"],
        ];
        rows.forEach(([who, sees, fix], i) => {
          const y = 200 + i * 150;
          body += rect(80, y, 1440, 124, { r: 12, stroke: i === 2 ? C.amber : C.stroke, fill: i === 2 ? "#1f2033" : C.card });
          body += text(110, y + 52, who, { size: 26, weight: 700 });
          body += text(110, y + 94, "Learns: " + sees, { size: 20, fill: C.muted });
          body += pill(1090, y + 38, fix, { size: 17, w: 400, color: C.green, fill: "rgba(255,255,255,0.04)" });
        });
        body += text(80, 700, "Even an empty push can be matched to a public transaction by its timing.", { size: 20, weight: 700, fill: C.amber });
        body += text(80, 750, "Treat the address-to-device table like the keys: it ties a public address to a person.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Who learns what from a wallet alert", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-crypto-wallet-push-notifications.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Crypto wallet push notifications: transaction alerts, security alerts and privacy",
      svg: () => {
        let body = text(80, 220, "Crypto Wallet Push", { size: 54, weight: 700 });
        body += text(80, 286, "Notifications", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Transaction alerts, security alerts and privacy", { size: 22, fill: C.muted });
        ["APNs + FCM", "Web Push", "Reorg-safe", "Security alerts", "Private payloads"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
