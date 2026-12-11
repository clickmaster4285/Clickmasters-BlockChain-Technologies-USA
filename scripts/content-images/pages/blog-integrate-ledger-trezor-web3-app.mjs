import { C, frame, box, arrow, text, pill, rect, numCircle } from "../lib.mjs";

// Blog post: /blogs/integrate-ledger-trezor-web3-app
// Images are written to public/images/blogs/integrate-ledger-trezor-web3-app/ (nested dir).
const K = "Guide · Integrate Ledger and Trezor";

export default {
  slug: "blogs/integrate-ledger-trezor-web3-app",
  contentDir: "blog-integrate-ledger-trezor-web3-app-seo",
  images: [
    // 1 ─ Hero
    {
      file: "integrate-ledger-trezor-web3-app-hero.webp",
      placement: "Hero",
      alt: "How to integrate Ledger and Trezor into a Web3 app in 2026: a web app connects either through the user's wallet with EIP-6963 and WalletConnect, through Ledger Wallet Provider, or directly with Ledger's Device Management Kit over WebHID and Trezor Connect 10 through Trezor Suite, and the device shows and signs the transaction",
      svg: () => {
        let body = "";
        body += text(80, 210, "Integrate Ledger", { size: 52, weight: 700 });
        body += text(80, 274, "and Trezor", { size: 52, weight: 700, fill: C.amber });
        body += text(80, 330, "into a Web3 app: the 2026 developer guide", { size: 22, fill: C.muted });
        ["Ledger DMK", "Ledger Wallet Provider", "Trezor Connect 10", "EIP-6963 + WalletConnect"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 300, 400 + Math.floor(i / 2) * 56, l, { size: 15, w: 280 });
        });
        body += text(80, 620, "With TypeScript examples type-checked against\nDMK 1.14.0 and Trezor Connect 10.0.1.", { size: 18, lh: 27 });
        const x = 840;
        body += box(x, 170, 640, 92, { kicker: "YOUR WEB APP", title: "Wallet, exchange, custody console or dApp", titleSize: 20 });
        const paths = [
          ["THROUGH THE WALLET", "EIP-6963 · WalletConnect"],
          ["LEDGER PROVIDER", "EIP-1193 via EIP-6963"],
          ["DIRECT SDKS", "DMK (WebHID) · Connect 10 (Suite)"],
        ];
        paths.forEach(([k, t], i) => {
          const px = x + i * 220;
          body += box(px, 330, 200, 130, { kicker: k, title: t, titleSize: 16, accent: i === 2 });
          body += arrow(px + 100, 266, px + 100, 326);
          body += arrow(px + 100, 464, px + 100, 556);
        });
        body += rect(x, 560, 640, 150, { r: 20, stroke: C.amber, sw: 2, fill: "#1a1f33", filter: "glow" });
        body += text(x + 320, 610, "HARDWARE WALLET", { size: 14, weight: 700, fill: C.amber, anchor: "middle", ls: 2 });
        body += text(x + 320, 650, "Keys stay on the device", { size: 22, anchor: "middle" });
        body += text(x + 320, 684, "The user reads and approves on its screen", { size: 18, fill: C.muted, anchor: "middle" });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Choose the path
    {
      file: "hardware-wallet-integration-path-chooser.webp",
      placement: 'H2 "Choose Your Integration Path First"',
      alt: "Choosing a hardware wallet integration path: if you are a dApp, use EIP-6963 and WalletConnect and let the wallet talk to the device; if you want Ledger's connect flow on desktop web without device code, use Ledger Wallet Provider, which needs an API key and does not support mobile browsers; if you are the wallet or the device approves withdrawals, treasury payments or admin actions, integrate directly with Ledger's Device Management Kit and Trezor Connect 10",
      svg: () => {
        let body = "";
        const rows = [
          ["Are you a dApp?", "Through the user's wallet", "EIP-6963 discovery + WalletConnect. No device SDK in your bundle. Make transactions readable with EIP-712 and ERC-7730", C.green],
          ["Want Ledger's own connect flow on desktop web?", "Ledger Wallet Provider", "Web component that pairs the device and announces an EIP-1193 provider. Needs an API key; no mobile browsers", C.blue],
          ["Are you the wallet, or approving platform actions?", "Direct SDKs", "Ledger DMK over WebHID and Trezor Connect 10 via Trezor Suite: withdrawals, treasury payments, contract admin", C.amber],
        ];
        rows.forEach(([q, a, sub, col], i) => {
          const y = 200 + i * 200;
          body += box(80, y, 520, 160, { title: q, titleSize: 24, align: "left" });
          body += arrow(604, y + 80, 676, y + 80);
          body += rect(680, y, 840, 160, { r: 16, fill: C.card, stroke: col, sw: 2 });
          body += text(710, y + 52, a, { size: 26, weight: 700, fill: col });
          body += text(710, y + 94, sub, { size: 19, fill: C.muted, maxWidth: 780, lh: 27 });
        });
        body += text(80, 836, "Air-gapped QR signers such as Keystone are a fourth path, compared on the hardware wallet integration service page.", { size: 16, fill: C.muted });
        return frame({ kicker: K, title: "Choose your integration path first", body });
      },
    },
    // 3 ─ DMK action states
    {
      file: "ledger-dmk-device-action-states.webp",
      placement: 'H2 "Ledger: The Device Management Kit Step by Step"',
      alt: "Ledger Device Management Kit flow: build one DMK instance with the WebHID transport, discover and connect to get a session ID, build the Ethereum signer, then each action such as getAddress, signTransaction or signTypedData returns an observable that moves from NotStarted to Pending, where requiredUserInteraction says unlock-device, confirm-open-app, verify-address, sign-transaction or sign-typed-data, and ends in Completed with the output, Error or Stopped",
      svg: () => {
        let body = "";
        const steps = [
          ["Build once", "DeviceManagementKitBuilder + webHidTransportFactory"],
          ["Discover + connect", "startDiscovering → connect → sessionId"],
          ["Signer", "SignerEthBuilder({ dmk, sessionId })"],
          ["Action", "getAddress · signTransaction · signTypedData"],
        ];
        steps.forEach(([t, sub], i) => {
          const x = 80 + i * 370;
          body += box(x, 180, 340, 130, { title: t, sub, titleSize: 22, subSize: 15, subMono: true });
          if (i < 3) body += arrow(x + 342, 245, x + 368, 245);
        });
        body += text(80, 380, "EACH ACTION RETURNS { observable, cancel }", { size: 15, weight: 700, fill: C.amber, ls: 2 });
        const states = [["NotStarted", C.muted], ["Pending", C.amber], ["Completed", C.green], ["Error", C.red], ["Stopped", C.red]];
        body += pill(80, 410, "NotStarted", { size: 16, w: 200, color: C.muted, fill: "rgba(255,255,255,0.04)" });
        body += arrow(284, 426, 344, 426);
        body += pill(350, 410, "Pending", { size: 16, w: 200 });
        [["Completed → output", C.green, 360], ["Error → error", C.red, 430], ["Stopped → cancelled", C.red, 500]].forEach(([l, col, y]) => {
          body += arrow(554, 426, 640, y + 16, { color: col === C.green ? C.green : C.muted });
          body += pill(646, y, l, { size: 16, w: 290, color: col, fill: "rgba(255,255,255,0.04)" });
        });
        body += rect(80, 580, 1440, 210, { r: 16, fill: C.card });
        body += text(110, 625, "WHILE PENDING: intermediateValue.requiredUserInteraction", { size: 15, weight: 700, fill: C.amber, ls: 1 });
        const ui = [["unlock-device", "Unlock your Ledger"], ["confirm-open-app", "Open the Ethereum app"], ["verify-address", "Check the address on screen"], ["sign-transaction", "Review and approve"], ["sign-typed-data", "Review the message"]];
        ui.forEach(([v, copy], i) => {
          const x = 110 + i * 282;
          body += text(x, 675, v, { size: 18, weight: 700, mono: true });
          body += text(x, 715, `“${copy}”`, { size: 17, fill: C.muted, maxWidth: 260 });
        });
        body += text(80, 840, "Values from @ledgerhq/device-management-kit 1.14.0 type definitions. Map each one to plain copy in your interface.", { size: 16, fill: C.muted });
        return frame({ kicker: K, title: "Ledger DMK: from session to signature", body });
      },
    },
    // 4 ─ Trezor Connect 10 flow
    {
      file: "trezor-connect-10-suite-flow.webp",
      placement: 'H2 "Trezor: Trezor Connect 10 Step by Step"',
      alt: "Trezor Connect 10 flow: your web app calls TrezorConnect with a manifest that includes appName, the call is handed to Trezor Suite desktop over a local WebSocket or to Suite Web in a popup on connect.trezor.io, Suite handles the device, PIN and passphrase, and the result returns as success with a payload or an error with code and message; the site must allow https://suite.trezor.io in its Content Security Policy frame-src and use a Cross-Origin-Opener-Policy that allows popups",
      svg: () => {
        let body = "";
        body += box(80, 200, 380, 190, { kicker: "YOUR WEB APP", title: "TrezorConnect.init({ manifest: { appName, appUrl, email } })", titleSize: 18, align: "left" });
        body += rect(560, 180, 470, 230, { r: 18, fill: "#1f2033", stroke: C.amber, sw: 2, filter: "glow" });
        body += text(590, 222, "TREZOR SUITE HOSTS THE CONNECT CORE", { size: 14, weight: 700, fill: C.amber, ls: 1.5 });
        body += text(590, 268, "Suite desktop (local WebSocket)", { size: 20 });
        body += text(590, 302, "or Suite Web popup on connect.trezor.io", { size: 20 });
        body += text(590, 350, "Handles device, PIN and passphrase", { size: 18, fill: C.muted });
        body += box(1130, 200, 390, 190, { kicker: "DEVICE", title: "User reviews and approves on the Trezor", titleSize: 20 });
        body += arrow(464, 295, 556, 295, { label: "call", lx: 0, ly: -14 });
        body += arrow(1034, 295, 1126, 295);
        body += rect(80, 470, 690, 280, { r: 16, fill: C.card });
        body += text(110, 515, "RESULT", { size: 14, weight: 700, fill: C.amber, ls: 2 });
        body += text(110, 560, "{ success: true, payload: { ... } }", { size: 20, mono: true, fill: C.green });
        body += text(110, 605, "{ success: false, error: { code, message } }", { size: 20, mono: true, fill: C.red });
        body += text(110, 660, "Map Method_Cancel, Device_NotFound and\nDesktop_ConnectionMissing to their own messages.", { size: 18, fill: C.muted, lh: 27 });
        body += rect(830, 470, 690, 280, { r: 16, fill: C.card, stroke: C.red, dash: "6 6" });
        body += text(860, 515, "YOUR SERVER MUST SEND", { size: 14, weight: 700, fill: C.red, ls: 2 });
        body += text(860, 562, "Content-Security-Policy:", { size: 19, weight: 700 });
        body += text(860, 596, "frame-src https://suite.trezor.io", { size: 18, mono: true, fill: C.muted });
        body += text(860, 646, "Cross-Origin-Opener-Policy:", { size: 19, weight: 700 });
        body += text(860, 680, "same-origin-allow-popups", { size: 18, mono: true, fill: C.muted });
        body += text(860, 724, "Otherwise: handshake timeout", { size: 17, fill: C.red });
        body += text(80, 836, "Source: Trezor Connect 10 documentation and migration guide; @trezor/connect-web 10.0.1 types.", { size: 16, fill: C.muted });
        return frame({ kicker: K, title: "Trezor Connect 10: Suite does the device work", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-integrate-ledger-trezor-web3-app.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "How to integrate Ledger and Trezor into a Web3 app: 2026 developer guide with Ledger DMK, Ledger Wallet Provider and Trezor Connect 10",
      svg: () => {
        let body = text(80, 200, "Integrate Ledger", { size: 56, weight: 700 });
        body += text(80, 268, "and Trezor", { size: 56, weight: 700, fill: C.amber });
        body += text(80, 324, "A 2026 developer guide for Web3 apps, with code", { size: 22, fill: C.muted });
        ["Ledger DMK", "Wallet Provider", "Trezor Connect 10", "EIP-6963"].forEach((l, i) => {
          body += pill(80 + i * 250, 390, l, { size: 15, w: 230 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain · Guide", body });
      },
    },
  ],
};
