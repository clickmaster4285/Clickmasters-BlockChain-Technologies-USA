import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Biometric Wallet Authentication";

export default {
  slug: "biometric-wallet-authentication",
  contentDir: "biometric-wallet-authentication-seo",
  images: [
    // 1 ─ Hero
    {
      file: "biometric-wallet-authentication-passkeys-hub.webp",
      placement: "Hero",
      alt: "Biometric wallet authentication: Face ID, a fingerprint or a device PIN is checked inside the phone's secure hardware and never leaves the device; the check releases a key that either decrypts a conventional wallet seed, signs as a P-256 passkey owner of a smart account verified on-chain, or signs the user in to an embedded wallet provider, with recovery through a synced passkey, a second signer or guardians",
      svg: () => {
        let body = "";
        body += text(80, 236, "Face ID approves.", { size: 44, weight: 700 });
        body += text(80, 294, "The key signs.", { size: 44, weight: 700, fill: C.amber });
        body += text(80, 350, "Passkeys and device biometrics for\nwallets, with a recovery plan that\nworks when the phone is lost.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "You own code, keys, accounts"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 320 });
        });
        const b = [
          ["Biometric check", "Matched on the device;\nnever sent anywhere"],
          ["Secure hardware", "Secure Enclave, StrongBox\nor Android Keystore"],
          ["Passkey signer", "P-256 owner of a\nsmart account"],
          ["On-chain check", "EIP-7951 or RIP-7212\nprecompile at 0x100"],
          ["Seed unlock", "Wraps a secp256k1 or\nEd25519 wallet seed"],
          ["Recovery", "Synced passkey, second\nsigner or guardians"],
        ];
        b.forEach(([t, s], i) => {
          const x = 680 + (i % 2) * 430;
          const y = 170 + Math.floor(i / 2) * 165;
          body += box(x, y, 400, 140, { title: t, sub: s, titleSize: 23, subSize: 17, accent: i === 2 });
        });
        body += text(680, 690, "We never collect face or fingerprint data.\nThe operating system tells the app only whether the check passed.", { size: 16, fill: C.dim, lh: 24 });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Three patterns
    {
      file: "biometric-wallet-three-patterns.webp",
      heading: "What a Biometric Actually Does in a Wallet",
      placement: 'H2 "What a Biometric Actually Does in a Wallet"',
      alt: "Three ways a biometric works in a wallet: the biometric check on the device releases a key; in the first pattern it is a wrapping key that decrypts a conventional wallet seed for a moment so the app can sign on any chain; in the second it is a P-256 passkey that signs directly for a smart account which verifies the signature on-chain; in the third it is a login credential that signs the user in to an embedded wallet provider whose own key infrastructure signs",
      svg: () => {
        let body = "";
        body += rect(80, 190, 1440, 92, { r: 14, stroke: C.amber, fill: "#1f2033" });
        body += text(110, 230, "ON THE DEVICE", { size: 15, weight: 700, fill: C.amber, ls: 2 });
        body += text(110, 264, "Face ID, fingerprint or PIN is matched in secure hardware. The app receives only yes or no.", { size: 19, fill: C.text });
        const cols = [
          ["1  Wrapping key", "Decrypts the wallet seed\nfor one signature, then\nclears it from memory", "Any chain: Bitcoin,\nEthereum, Solana", "User still keeps a\nseed phrase backup"],
          ["2  Passkey signer", "P-256 passkey signs;\nthe smart account checks\nthe signature on-chain", "Ethereum and rollups\nwith P-256 support", "Needs the passkey domain\nand a recovery signer"],
          ["3  Login credential", "Passkey signs the user in;\nthe wallet provider's keys\nsign transactions", "Whatever the provider\nsupports", "Provider's key model and\nexport terms decide control"],
        ];
        const w = 456, gap = 36;
        cols.forEach(([t, how, chains, watch], i) => {
          const x = 80 + i * (w + gap);
          body += arrow(x + w / 2, 290, x + w / 2, 330, { sw: 2 });
          body += rect(x, 338, w, 400, { r: 14, stroke: i === 1 ? C.amber : C.stroke, fill: C.card });
          body += text(x + 26, 382, t, { size: 24, weight: 700 });
          body += text(x + 26, 428, how, { size: 18, fill: C.muted, lh: 27 });
          body += text(x + 26, 540, "WORKS ON", { size: 14, weight: 700, fill: C.green, ls: 2 });
          body += text(x + 26, 570, chains, { size: 18, fill: C.text, lh: 27 });
          body += text(x + 26, 650, "WATCH FOR", { size: 14, weight: 700, fill: C.red, ls: 2 });
          body += text(x + 26, 680, watch, { size: 18, fill: C.text, lh: 27 });
        });
        return frame({ kicker: K, title: "A biometric releases a key. Which key decides everything else.", subtitle: "Phone secure chips hold P-256 keys; Ethereum and Bitcoin addresses use secp256k1, Solana uses Ed25519", body });
      },
    },
    // 3 ─ Chain support
    {
      file: "p256-passkey-verification-by-chain.webp",
      heading: "P-256 Verification by Chain, December 2026",
      placement: 'H2 "P-256 Verification by Chain, December 2026"',
      alt: "P-256 passkey signature verification by network in December 2026: Ethereum mainnet has the EIP-7951 precompile at address 0x100 since the Fusaka upgrade on 3 December 2025 at 6,900 gas; OP Mainnet and Base have the RIP-7212 precompile since the Fjord upgrade on 10 July 2024 at 3,450 gas; Arbitrum One supports RIP-7212 from ArbOS 32; Polygon PoS since the Napoli fork in March 2024; other EVM chains vary and need a Solidity fallback verifier; Solana has a separate secp256r1 program; Bitcoin has no P-256 support",
      svg: () => {
        let body = "";
        const rows = [
          ["Ethereum mainnet", "EIP-7951 at 0x100", "Fusaka, 3 Dec 2025", "6,900 gas", C.green],
          ["OP Mainnet, Base", "RIP-7212 at 0x100", "Fjord, 10 Jul 2024", "3,450 gas", C.green],
          ["Arbitrum One", "RIP-7212", "ArbOS 32 Bianca", "Precompile", C.green],
          ["Polygon PoS", "RIP-7212 (PIP-27)", "Napoli, Mar 2024", "Precompile", C.green],
          ["Other EVM chains", "Varies by chain", "Check chain docs", "Fallback verifier", C.amber],
          ["Solana", "secp256r1 program", "SIMD-0075", "Low-s signatures", C.amber],
          ["Bitcoin", "No P-256", "Use seed unlock", "or provider wallet", C.red],
        ];
        const xs = [80, 480, 860, 1220];
        ["NETWORK", "VERIFICATION", "SINCE", "COST / NOTE"].forEach((h, i) => {
          body += text(xs[i] + 24, 200, h, { size: 14, weight: 700, fill: C.dim, ls: 2 });
        });
        rows.forEach(([n, v, s, g, col], i) => {
          const y = 222 + i * 76;
          body += rect(80, y, 1440, 64, { r: 10, stroke: C.stroke, fill: C.card });
          body += rect(80, y, 8, 64, { r: 4, stroke: col, fill: col });
          body += text(xs[0] + 24, y + 41, n, { size: 21, weight: 700 });
          body += text(xs[1] + 24, y + 41, v, { size: 19, fill: C.text });
          body += text(xs[2] + 24, y + 41, s, { size: 19, fill: C.muted });
          body += text(xs[3] + 24, y + 41, g, { size: 19, fill: C.muted });
        });
        return frame({ kicker: K, title: "Where a passkey can sign for a smart account", subtitle: "Sources: EIP-7951, RIP-7212, Ethereum Foundation, Optimism, Base, Arbitrum and Polygon docs. Status 8 December 2026", body });
      },
    },
    // 4 ─ Recovery
    {
      file: "passkey-wallet-recovery-paths.webp",
      heading: "Recovery When a Device Is Lost",
      placement: 'H2 "Recovery When a Device Is Lost"',
      alt: "Recovery paths for a passkey wallet when a phone is lost: a synced passkey returns when the user signs in to the same Apple, Google or password manager account on a new device; a second signer registered earlier, such as another device, a hardware wallet or an offline recovery key, can add a new passkey; guardians can approve replacing the lost signer after a time delay that the owner can cancel but cannot move funds; embedded wallet providers have their own recovery; before launch two cases are tested: losing the phone and the password manager account together, and an attacker taking over the user's Apple or Google account",
      svg: () => {
        let body = "";
        const steps = [
          ["Synced passkey", "Returns on a new device\nafter sign-in to the same\npassword manager"],
          ["Second signer", "Another device, a hardware\nwallet or an offline\nrecovery key"],
          ["Guardians + delay", "Approve a new signer;\nowner can cancel; cannot\nmove funds"],
          ["Provider recovery", "Embedded wallets only;\nread export and\nrecovery terms"],
        ];
        const w = 330, gap = 40, y = 230;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          body += numCircle(x + w / 2, y - 14, i + 1, { r: 21 });
          body += box(x, y + 22, w, 190, { title: t, sub: s, titleSize: 24, subSize: 17, accent: i === 0 });
          if (i < steps.length - 1) body += arrow(x + w + 4, y + 117, x + w + gap - 4, y + 117, { sw: 2 });
        });
        body += rect(80, 500, 700, 230, { r: 14, stroke: C.green, fill: C.card });
        body += text(110, 540, "OUR RULE", { size: 15, weight: 700, fill: C.green, ls: 2 });
        body += text(110, 582, "At least two independent ways back in,\nwritten down and agreed before code,\nand tested on real devices", { size: 19, fill: C.text, lh: 32 });
        body += rect(820, 500, 700, 230, { r: 14, stroke: C.red, fill: C.card });
        body += text(850, 540, "TESTED BEFORE LAUNCH", { size: 15, weight: 700, fill: C.red, ls: 2 });
        body += text(850, 582, "Phone and password manager lost together\nAttacker takes over the Apple or Google\naccount: recovery must not open for them", { size: 19, fill: C.text, lh: 32 });
        return frame({ kicker: K, title: "Removing the seed phrase moves recovery; it does not remove it", subtitle: "Every passkey account gets at least two of these paths", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-biometric-wallet-authentication.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Biometric wallet authentication: passkeys, Face ID and fingerprint unlock, P-256 smart account signers, chain support and recovery after a lost phone",
      svg: () => {
        let body = text(80, 220, "Biometric Wallet", { size: 54, weight: 700 });
        body += text(80, 286, "Authentication", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Passkeys and device biometrics for crypto wallets", { size: 22, fill: C.muted });
        ["Face ID unlock", "Passkey signers", "EIP-7951 / RIP-7212", "Smart accounts", "Recovery plans"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 330, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 310 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
