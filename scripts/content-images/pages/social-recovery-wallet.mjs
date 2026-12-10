import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Social Recovery Wallet";

export default {
  slug: "social-recovery-wallet",
  contentDir: "social-recovery-wallet-seo",
  images: [
    // 1 ─ Hero
    {
      file: "social-recovery-wallet-overview.webp",
      placement: "Hero",
      alt: "Social recovery wallet: a smart account holds the funds and accepts transactions from one signing key; guardians, such as the owner's other device, a trusted person and a recovery service, can together approve replacing a lost key but cannot spend; after the threshold is met a recovery delay runs during which the owner is alerted and can cancel, then the new key controls the same account address",
      svg: () => {
        let body = "";
        body += text(80, 236, "Lose the phone,", { size: 46, weight: 700 });
        body += text(80, 292, "keep the account", { size: 46, weight: 700, fill: C.amber });
        body += text(80, 350, "Guardians who can replace a lost key\nbut never spend, a delay the owner can\ncancel, and alerts that reach them.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "You own contracts + keys"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 300 });
        });
        const gs = [
          ["Own device", "Tablet or laptop"],
          ["Trusted person", "Their wallet"],
          ["Service", "Email guardian"],
        ];
        gs.forEach(([t, s], i) => {
          const x = 640 + i * 300;
          body += box(x, 150, 270, 100, { title: t, sub: s, titleSize: 21, subSize: 16 });
          body += arrow(x + 135, 254, 1060, 330);
        });
        body += box(820, 336, 480, 110, { title: "2 of 3 approve a new key", sub: "Guardians cannot move funds", titleSize: 23, subSize: 17, accent: true });
        body += arrow(1060, 450, 1060, 500);
        body += box(820, 506, 480, 110, { title: "Recovery delay", sub: "Owner alerted, can cancel", titleSize: 23, subSize: 17 });
        body += arrow(1060, 620, 1060, 660);
        body += pill(1060, 666, "New key, same address and funds", { size: 16, w: 420, anchor: "middle" });
        body += text(640, 760, "Facts checked 10 Dec 2026 · not legal advice", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ How it works
    {
      file: "social-recovery-wallet-how-it-works.webp",
      heading: "How a Social Recovery Wallet Works",
      placement: 'H2 "How a Social Recovery Wallet Works"',
      alt: "How a social recovery wallet recovers a lost key in four steps: the owner loses the phone and the new phone creates a new signing key; guardians approve replacing the old key with the new one, and when the threshold is reached the recovery delay starts; the wallet alerts the owner's other devices and email, and the owner can cancel if they did not ask for it; when the delay ends anyone can finish the recovery and the new key controls the same account, address and funds",
      svg: () => {
        let body = "";
        const steps = [
          ["Phone lost", "New phone creates\na new signing key"],
          ["Guardians approve", "Threshold met,\ndelay starts"],
          ["Owner alerted", "Cancel if this\nwas not you"],
          ["Delay ends", "New key controls\nthe same account"],
        ];
        const w = 320, gap = 46;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          body += numCircle(x + 30, 220, i + 1);
          body += box(x, 254, w, 150, { title: t, sub: s, titleSize: 24, subSize: 18, top: true, accent: i === 3 });
          if (i < 3) body += arrow(x + w + 4, 330, x + w + gap - 4, 330);
        });
        body += rect(80, 460, 680, 250, { r: 12, stroke: C.stroke, fill: C.card });
        body += text(110, 506, "Guardians can", { size: 22, weight: 700, fill: C.green });
        body += text(110, 548, "Approve replacing the signing key\nwith a new one the owner supplies", { size: 19, fill: C.text, lh: 30 });
        body += text(110, 640, "They never see the new key", { size: 19, fill: C.muted });
        body += rect(840, 460, 680, 250, { r: 12, stroke: C.stroke, fill: C.card, dash: "6 5" });
        body += text(870, 506, "Guardians cannot", { size: 22, weight: 700, fill: C.red });
        body += text(870, 548, "Send funds or sign transactions\nfor the account", { size: 19, fill: C.text, lh: 30 });
        body += text(870, 640, "The address and funds stay the same", { size: 19, fill: C.muted });
        body += text(80, 780, "Enough guardians can still take over after the delay if nobody cancels: the delay and alerts matter.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Recovering a lost key in four steps", body });
      },
    },
    // 3 ─ Protects / does not
    {
      file: "social-recovery-wallet-protects-against.webp",
      heading: "What Social Recovery Protects Against, and What It Does Not",
      placement: 'H2 "What Social Recovery Protects Against, and What It Does Not"',
      alt: "What social recovery protects against: a lost, broken or reset phone and a lost seed phrase or backup, yes; colluding or hacked guardians, partly, because the delay and alerts give the owner time to cancel; a stolen signing key, not on its own, because a thief can drain the account at once and cancel the recovery, so spending limits and a delay on large transfers are needed; a transaction the owner was tricked into approving, no; and guardians who cannot be reached, no",
      svg: () => {
        let body = "";
        const rows = [
          ["Phone lost, broken or reset", "Guardians move control to a new key", "Yes", C.green],
          ["Seed phrase or backup lost", "The guardians are the backup", "Yes", C.green],
          ["Guardians collude or are hacked", "Delay and alerts give the owner time to cancel", "Partly", C.amber],
          ["Signing key stolen", "Thief drains at once; needs limits and transfer delays", "Not alone", C.red],
          ["Owner tricked into approving", "The owner's key signed it", "No", C.red],
          ["Guardians unreachable", "Recovery needs the threshold", "No", C.red],
        ];
        rows.forEach(([t, s, tag, col], i) => {
          const y = 196 + i * 94;
          const good = col === C.green;
          body += rect(80, y, 1180, 78, { r: 12, stroke: good ? C.amber : C.stroke, fill: good ? "#1f2033" : C.card, dash: col === C.red ? "6 5" : undefined });
          body += text(110, y + 34, t, { size: 22, weight: 700 });
          body += text(110, y + 62, s, { size: 17, fill: C.muted });
          body += pill(1300, y + 20, tag, { size: 16, w: 220, color: col, fill: "rgba(255,255,255,0.04)" });
        });
        body += text(80, 790, "Social recovery fixes a lost key, not a stolen one.", { size: 20, weight: 700, fill: C.amber });
        return frame({ kicker: K, title: "What social recovery does and does not fix", body });
      },
    },
    // 4 ─ Architectures
    {
      file: "social-recovery-wallet-architectures.webp",
      heading: "Recovery Architectures: Custom Account, Safe, ERC-7579 or EIP-7702",
      placement: 'H2 "Recovery Architectures: Custom Account, Safe, ERC-7579 or EIP-7702"',
      alt: "Four places social recovery logic can live: a custom ERC-4337 account with guardians written into its own contract, for flows no module offers, where all the code is new to audit; a Safe account with a recovery module such as Candide's module or Safe's recoverer with a delay, an existing audited path; an ERC-7579 modular account with an installed recovery module such as email recovery, so recovery methods can be swapped, though ERC-7579 is still a draft; and an EIP-7702 delegated address that keeps its existing address and gains guardians, but whose original private key keeps full control",
      svg: () => {
        let body = "";
        const cols = [
          ["Custom ERC-4337", "Guardians in your\nown account code", "Any recovery flow", "All new code\nto audit"],
          ["Safe + module", "Recovery module\nor recoverer + delay", "Existing audited path", "Module versions"],
          ["ERC-7579 account", "Installable recovery\nvalidator or executor", "Swap methods later", "Standard is a Draft;\ncheck module audits"],
          ["EIP-7702 address", "Existing address runs\naccount code", "No new address", "Original key keeps\nfull control"],
        ];
        const w = 335, gap = 33;
        cols.forEach(([t, s, good, watch], i) => {
          const x = 80 + i * (w + gap);
          body += box(x, 200, w, 160, { title: t, sub: s, titleSize: 25, subSize: 18, top: true, accent: i === 1 });
          body += rect(x, 390, w, 130, { r: 12, stroke: C.stroke, fill: C.card });
          body += text(x + 22, 430, "Gives you", { size: 17, weight: 700, fill: C.green });
          body += text(x + 22, 470, good, { size: 19, fill: C.text });
          body += rect(x, 550, w, 160, { r: 12, stroke: C.stroke, fill: C.card, dash: "6 5" });
          body += text(x + 22, 590, "Watch for", { size: 17, weight: 700, fill: C.amber });
          body += text(x + 22, 630, watch, { size: 19, fill: C.text, lh: 28 });
        });
        body += text(80, 780, "Whatever the architecture: delay guardian changes, alert the owner, plan every chain.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Where the recovery logic lives", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-social-recovery-wallet.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Social recovery wallet development: guardians, recovery delays and smart accounts",
      svg: () => {
        let body = text(80, 220, "Social Recovery", { size: 54, weight: 700 });
        body += text(80, 286, "Wallets", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Guardians, recovery delays and smart accounts", { size: 22, fill: C.muted });
        ["Guardians", "Recovery delay", "ERC-4337", "Safe modules", "EIP-7702 limits"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
