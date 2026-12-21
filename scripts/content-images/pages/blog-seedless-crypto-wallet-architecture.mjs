import { C, frame, box, text, pill, arrow, path, rect } from "../lib.mjs";

// Blog post: /blogs/seedless-crypto-wallet-architecture
// Images are written to public/images/blogs/seedless-crypto-wallet-architecture/.
// Diagrams only: no wallet or vendor logos.
const K = "Guide · Seedless Crypto Wallet Architecture";

export default {
  slug: "blogs/seedless-crypto-wallet-architecture",
  contentDir: "blog-seedless-crypto-wallet-architecture-seo",
  images: [
    // 1 ─ Hero
    {
      file: "seedless-crypto-wallet-architecture-hero.webp",
      placement: "Hero",
      alt: "Seedless crypto wallet architecture: a smart account holds the funds and enforces spending policies; a primary passkey unlocked by a biometric signs everyday transactions, a second device and a recovery key replace lost signers, and guardians approve a replacement only after a delay the owner can cancel",
      svg: () => {
        let body = "";
        body += text(80, 200, "Seedless crypto", { size: 52, weight: 700 });
        body += text(80, 264, "wallet architecture", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          322,
          "Passkeys, biometrics, social recovery and policies",
          {
            size: 23,
            fill: C.muted,
          },
        );
        [
          "Signer roles",
          "Spending policies",
          "Delayed recovery",
          "Multi-chain sync",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 330, 380 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 310,
          });
        });
        body += text(
          80,
          560,
          "No seed phrase to lose. Several signers, each with one job.",
          { size: 19, fill: C.muted },
        );
        body += box(980, 360, 420, 110, {
          kicker: "SMART ACCOUNT",
          title: "Funds and policies",
          titleSize: 22,
          accent: true,
        });
        const signers = [
          [880, 150, "Primary passkey", "Everyday, within limits"],
          [1220, 150, "Second device", "Large transfers, new device"],
          [880, 600, "Recovery key", "Replaces lost signers"],
          [1220, 600, "Guardians", "After a delay"],
        ];
        signers.forEach(([x, y, t, s]) => {
          body += box(x, y, 300, 90, {
            title: t,
            sub: s,
            titleSize: 18,
            subSize: 14,
          });
        });
        body += arrow(1030, 244, 1100, 356);
        body += arrow(1370, 244, 1290, 356);
        body += arrow(1030, 596, 1100, 474);
        body += arrow(1370, 596, 1290, 474, { dash: "6 5" });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Three jobs
    {
      file: "authentication-authorization-recovery.webp",
      placement:
        'H2 "Authentication, Authorization and Recovery Are Different Jobs"',
      alt: "Authentication, authorization and recovery in a seedless wallet: the biometric is checked locally on the device and only unlocks the key; the passkey key signs a challenge that commits to the exact transaction; the smart account verifies the signature on-chain; recovery is a separate path in which another signer or guardians replace a lost key",
      svg: () => {
        let body = "";
        const steps = [
          [
            "AUTHENTICATION",
            "Biometric or PIN",
            "Checked on the device; sets the UV flag",
          ],
          [
            "AUTHORIZATION",
            "Passkey signs",
            "Challenge commits to the exact transaction",
          ],
          ["VERIFICATION", "Smart account", "Checks the signature on-chain"],
        ];
        steps.forEach(([k, t, s], i) => {
          const x = 80 + i * 490;
          if (i) body += arrow(x - 56, 285, x - 4, 285);
          body += box(x, 210, 430, 150, {
            kicker: k,
            title: t,
            sub: s,
            titleSize: 22,
            subSize: 15,
            accent: i === 1,
          });
        });
        body += text(
          80,
          410,
          "The biometric never leaves the device and is never a key.",
          {
            size: 18,
            fill: C.text,
          },
        );
        body += rect(80, 470, 1400, 180, {
          r: 16,
          fill: C.bg1,
          stroke: C.green,
          sw: 1.5,
          dash: "8 6",
        });
        body += text(110, 510, "RECOVERY · A SEPARATE PATH", {
          size: 14,
          weight: 700,
          fill: C.green,
          ls: 2,
        });
        [
          ["Synced passkey", "Restored from the provider"],
          ["Second signer", "Device or recovery key"],
          ["Guardians", "Threshold, then a delay"],
        ].forEach(([t, s], i) => {
          body += box(110 + i * 460, 530, 420, 96, {
            title: t,
            sub: s,
            titleSize: 19,
            subSize: 14,
          });
        });
        body += text(
          80,
          720,
          "Recovery replaces a lost signer. It does not stop a thief who still holds a working one.",
          { size: 17, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Three different jobs",
          body,
        });
      },
    },
    // 3 ─ Signer set and policies
    {
      file: "seedless-wallet-signer-set.webp",
      placement: 'H2 "A Reference Signer Set for a Seedless Smart Account"',
      alt: "Reference signer set for a seedless smart account: the primary passkey can spend up to a limit; transfers above the limit wait for a delay and alert every device, or need a second signer; the recovery key and guardians can only replace signers, and signer changes are delayed so the owner can cancel",
      svg: () => {
        let body = "";
        body += box(80, 190, 360, 100, {
          title: "Transaction request",
          sub: "Signed by the primary passkey",
          titleSize: 20,
          subSize: 14,
        });
        body += arrow(444, 240, 516, 240);
        body += box(520, 180, 420, 120, {
          kicker: "POLICY CHECK",
          title: "Within the signer's limit?",
          titleSize: 21,
          accent: true,
        });
        body += path([
          [944, 220],
          [1040, 220],
        ]);
        body += box(1044, 170, 460, 100, {
          kicker: "YES",
          title: "Executes now",
          titleSize: 20,
          stroke: C.green,
        });
        body += path([
          [730, 304],
          [730, 360],
          [1270, 360],
          [1270, 386],
        ]);
        body += box(1044, 390, 460, 120, {
          kicker: "NO",
          title: "Delay with alerts, or a second signer",
          sub: "Owner can cancel from another device",
          titleSize: 19,
          subSize: 14,
          stroke: C.red,
        });
        body += text(80, 600, "SIGNER CHANGES", {
          size: 14,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        [
          ["Add a device", "Existing signer approves; alerts sent"],
          ["Remove a signer", "Delayed; other signers can cancel"],
          ["Guardian recovery", "Threshold, delay, cancel, alerts"],
        ].forEach(([t, s], i) => {
          body += box(80 + i * 480, 620, 440, 96, {
            title: t,
            sub: s,
            titleSize: 19,
            subSize: 14,
          });
        });
        body += text(
          80,
          780,
          "The account contract enforces every rule, so a compromised app cannot grant itself more power.",
          { size: 16, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Signers and spending policies",
          body,
        });
      },
    },
    // 4 ─ Recovery timeline
    {
      file: "guardian-recovery-timeline.webp",
      placement: 'H2 "The Account Lifecycle: From First Device to Recovery"',
      alt: "Guardian recovery timeline for a seedless wallet: guardians reach the threshold and a recovery starts, every registered device and contact is alerted, the owner can cancel with any surviving signer during the delay, the new signer takes effect after the delay, and clean-up removes old signers, cancels pending actions and repeats the change on every chain",
      svg: () => {
        let body = "";
        const steps = [
          ["Guardians approve", "Threshold reached"],
          ["Alerts sent", "Every device and contact"],
          ["Delay", "Owner can cancel"],
          ["New signer active", "Old signer replaced"],
          ["Clean-up", "Every chain"],
        ];
        steps.forEach(([t, s], i) => {
          const x = 80 + i * 292;
          if (i) body += arrow(x - 38, 300, x - 4, 300);
          body += box(x, 250, 254, 100, {
            title: t,
            sub: s,
            titleSize: 18,
            subSize: 14,
            accent: i === 2,
          });
        });
        body += path(
          [
            [791, 354],
            [791, 430],
          ],
          { color: C.red },
        );
        body += box(600, 434, 382, 96, {
          kicker: "CANCELLED",
          title: "Owner still has a signer",
          titleSize: 18,
          stroke: C.red,
        });
        body += text(80, 620, "CLEAN-UP AFTER RECOVERY", {
          size: 14,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        [
          "Remove old signers and session keys",
          "Cancel pending transfers",
          "Review guardians",
          "Add a second recovery path",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 560, 642 + Math.floor(i / 2) * 50, l, {
            size: 14,
            w: 520,
          });
        });
        return frame({
          kicker: K,
          title: "Guardian recovery, step by step",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-seedless-crypto-wallet-architecture.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Seedless crypto wallet architecture: passkeys, biometrics, social recovery and signer policies",
      svg: () => {
        let body = text(80, 200, "Seedless crypto", { size: 54, weight: 700 });
        body += text(80, 266, "wallet architecture", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 326, "Passkeys, social recovery and signer policies", {
          size: 22,
          fill: C.muted,
        });
        ["Passkeys", "Social recovery", "Policies"].forEach((l, i) => {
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
