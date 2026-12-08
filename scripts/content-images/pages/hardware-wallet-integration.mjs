import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Hardware Wallet Integration";

export default {
  slug: "hardware-wallet-integration",
  contentDir: "hardware-wallet-integration-seo",
  images: [
    // 1 ─ Hero
    {
      file: "hardware-wallet-integration-hub.webp",
      placement: "Hero",
      alt: "Hardware wallet integration in four parts: transport through USB, Bluetooth, QR or relay; addresses derived with BIP-32 and BIP-44 and confirmed on the device; transaction and message signing with EIP-712 typed data and Bitcoin PSBTs; and clear signing with ERC-7730 descriptors so the device shows what is approved; private keys never leave the device",
      svg: () => {
        let body = "";
        body += text(80, 236, "Keys stay on the device.", { size: 48, weight: 700 });
        body += text(80, 296, "Users see what they sign.", { size: 48, weight: 700, fill: C.amber });
        body += text(80, 352, "Ledger, Trezor, QR and relay signers,\nintegrated into wallets, exchanges,\ncustody consoles and dApps.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "You own code + accounts"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 280 });
        });
        const b = [
          ["Transport", "USB · Bluetooth · QR · relay"],
          ["Addresses", "BIP-32/44 · verify on device"],
          ["Signing", "EIP-712 · PSBT · transactions"],
          ["Clear signing", "ERC-7730 descriptors"],
        ];
        b.forEach(([t, s], i) => {
          const x = 720 + (i % 2) * 420;
          const y = 200 + Math.floor(i / 2) * 200;
          body += box(x, y, 390, 170, { title: t, sub: s, titleSize: 24, subSize: 18, accent: i === 3 });
        });
        body += text(720, 640, "Current SDKs: Ledger DMK 1.x · Trezor Connect 10 (December 2026)", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ 2025–2026 changes
    {
      file: "hardware-wallet-changes-2025-2026.webp",
      heading: "What Changed in 2025 and 2026",
      placement: 'H2 "What Changed in 2025 and 2026"',
      alt: "Hardware wallet integration changes in 2025 and 2026: Bybit theft of about $1.5 billion on 21 February 2025 through a disguised transaction; Ledger Generic Parser on ERC-7730 on 7 April 2025; Trezor Safe 7 with Bluetooth on 21 October 2025; Ledger Nano Gen5 and the Ledger Wallet rename on 23 October 2025; Ledger Device Management Kit 1.0.0 on 9 January 2026; Ethereum Foundation stewardship of clear signing in May 2026; LedgerJS transports deprecated on npm on 30 June 2026; LedgerJS stops working for EIP-712 signing in September 2026; Trezor Connect 10 removes the web popup on 22 September 2026; FIPS 140-2 validations move to the historical list in September 2026",
      svg: () => {
        let body = "";
        const ev = [
          ["21 Feb 2025", "Bybit theft", "Disguised transaction approved"],
          ["7 Apr 2025", "Ledger Generic Parser", "Built on ERC-7730"],
          ["21 Oct 2025", "Trezor Safe 7", "Bluetooth via Suite"],
          ["23 Oct 2025", "Ledger Nano Gen5", "Ledger Live → Ledger Wallet"],
          ["9 Jan 2026", "Ledger DMK 1.0.0", "Stable integration path"],
          ["May 2026", "Clear signing to EF", "ERC-7730 v2, shared registry"],
          ["30 Jun 2026", "LedgerJS transports", "Deprecated on npm"],
          ["Sep 2026", "LedgerJS EIP-712", "Stops working: migrate"],
          ["22 Sep 2026", "Trezor Connect 10", "Popup removed; Suite required"],
          ["Sep 2026", "FIPS 140-2 historical", "New HSMs: FIPS 140-3"],
        ];
        ev.forEach(([d, t, s], i) => {
          const col = i % 5;
          const row = Math.floor(i / 5);
          const x = 80 + col * 292;
          const y = 200 + row * 260;
          const hi = i === 7 || i === 8;
          body += rect(x, y, 272, 220, { r: 14, stroke: hi ? C.amber : C.stroke, fill: hi ? "#1f2033" : C.card });
          body += text(x + 22, y + 44, d, { size: 17, weight: 700, fill: C.amber, ls: 1 });
          body += text(x + 22, y + 92, t, { size: 21, weight: 700, maxWidth: 232, lh: 27 });
          body += text(x + 22, y + 170, s, { size: 16, fill: C.muted, maxWidth: 232, lh: 22 });
        });
        return frame({ kicker: K, title: "What changed in 2025 and 2026", subtitle: "Sources: FBI, Safe, Ledger, Trezor, npm, Ethereum Foundation, NIST", body });
      },
    },
    // 3 ─ Four connection paths
    {
      file: "hardware-wallet-connection-paths.webp",
      heading: "Four Ways to Connect a Hardware Wallet",
      placement: 'H2 "Four Ways to Connect a Hardware Wallet"',
      alt: "Four ways to connect a hardware wallet to an app: direct SDK over USB or Bluetooth with Ledger's Device Management Kit or Trezor Connect through Trezor Suite; through a wallet app using EIP-1193, EIP-6963 or WalletConnect; air-gapped QR signing with Uniform Resources and ERC-4527, as used by Keystone; and an encrypted relay after one-time pairing, as used by GridPlus Lattice1; in every path the key stays on the device and the user confirms on its screen",
      svg: () => {
        let body = "";
        body += box(80, 330, 260, 180, { kicker: "YOUR PRODUCT", title: "Wallet, exchange,\nconsole or dApp", titleSize: 22 });
        const paths = [
          ["Direct SDK", "Ledger DMK (WebHID, BLE) · Trezor Connect 10 via Suite", true],
          ["Through a wallet app", "EIP-1193 · EIP-6963 · WalletConnect"],
          ["Air-gapped QR", "Uniform Resources · ERC-4527 · e.g. Keystone"],
          ["Relay", "Encrypted relay after pairing · e.g. Lattice1"],
        ];
        paths.forEach(([t, s, a], i) => {
          const y = 190 + i * 125;
          body += arrow(340, 420, 450, y + 50, { color: C.muted });
          body += box(460, y, 560, 100, { title: t, sub: s, titleSize: 22, subSize: 16, accent: a });
          body += arrow(1020, y + 50, 1150, 420, { color: C.muted });
        });
        body += box(1160, 300, 360, 240, { kicker: "SIGNING DEVICE", title: "Key never leaves", sub: "Address shown on device\nTransaction shown on device\nUser presses confirm", titleSize: 26, subSize: 17, accent: true });
        body += text(80, 760, "Most products support two or three paths. Plan the fallback order: WebHID where available, wallet app or WalletConnect elsewhere, QR for air-gapped users.", { size: 17, fill: C.muted, maxWidth: 1440 });
        return frame({ kicker: K, title: "Four ways to reach the device", body });
      },
    },
    // 4 ─ Clear vs blind signing
    {
      file: "hardware-wallet-clear-vs-blind-signing.webp",
      heading: "Clear Signing vs. Blind Signing",
      placement: 'H2 "Clear Signing vs. Blind Signing"',
      alt: "Clear signing versus blind signing on a hardware wallet: with clear signing the app sends EIP-712 typed data and an ERC-7730 descriptor, and the device shows the function, recipient and amounts so the user can check them against the app; with blind signing the app sends a pre-hashed message or unknown contract call, and the device shows only a hash, so a compromised interface can get a malicious transaction approved",
      svg: () => {
        let body = "";
        const lanes = [
          { y: 200, label: "CLEAR SIGNING", good: true, steps: [
            ["App sends", "EIP-712 typed data\n+ ERC-7730 descriptor"],
            ["Device decodes", "Function, recipient,\namounts, network"],
            ["User compares", "Device screen\nmatches the app"],
            ["Approve or reject", "An informed decision"],
          ] },
          { y: 470, label: "BLIND SIGNING", good: false, steps: [
            ["App sends", "Pre-hashed message\nor unknown call"],
            ["Device shows", "A hash only"],
            ["User cannot check", "Interface could be\ncompromised"],
            ["Approve anyway", "Funds at risk"],
          ] },
        ];
        lanes.forEach(({ y, label, good, steps }) => {
          body += text(80, y - 16, label, { size: 18, weight: 700, fill: good ? C.green : C.red, ls: 2 });
          steps.forEach(([t, s], i) => {
            const x = 80 + i * 365;
            body += rect(x, y, 330, 190, { r: 14, stroke: good ? C.stroke : C.red, fill: C.card });
            body += numCircle(x + 38, y + 41, i + 1);
            body += text(x + 76, y + 48, t, { size: 22, weight: 700 });
            body += text(x + 24, y + 110, s, { size: 17, fill: C.muted, lh: 24 });
            if (i < steps.length - 1) body += arrow(x + 332, y + 95, x + 363, y + 95, { color: good ? C.amber : C.red });
          });
        });
        body += text(80, 760, "Bybit, 21 Feb 2025: signers approved a disguised transaction proposed through a compromised interface.", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "The device protects the key. Clear signing protects the decision.", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-hardware-wallet-integration.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Hardware wallet integration: Ledger, Trezor and QR signers, with clear signing",
      svg: () => {
        let body = text(80, 220, "Hardware Wallet", { size: 54, weight: 700 });
        body += text(80, 286, "Integration", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Ledger, Trezor and QR signers, with clear signing", { size: 22, fill: C.muted });
        ["Ledger DMK", "Trezor Connect 10", "QR signing", "ERC-7730", "PSBT"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
