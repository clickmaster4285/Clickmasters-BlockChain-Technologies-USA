import {
  C,
  frame,
  box,
  arrow,
  text,
  pill,
  rect,
  path,
  numCircle,
} from "../lib.mjs";

const K = "Crypto Wallet Development";

/** Phone frame. content(x, y, w, h) returns inner SVG for the screen area. */
function phone(x, y, w, h, content) {
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="44" fill="#05070d" stroke="#3a4766" stroke-width="3"/>`;
  s += `<rect x="${x + 12}" y="${y + 12}" width="${w - 24}" height="${h - 24}" rx="34" fill="#0d1426"/>`;
  s += `<rect x="${x + w / 2 - 50}" y="${y + 24}" width="100" height="26" rx="13" fill="#05070d"/>`;
  s += text(x + 36, y + 44, "9:41", { size: 14, weight: 600, fill: C.text });
  s += content(x + 12, y + 64, w - 24, h - 88);
  s += `<rect x="${x + w / 2 - 60}" y="${y + h - 26}" width="120" height="5" rx="2.5" fill="#4b5878"/>`;
  return s;
}

function row(x, y, w, k, v, o = {}) {
  return (
    text(x, y, k, { size: o.size ?? 15, fill: C.muted }) +
    text(x + w, y, v, {
      size: o.size ?? 15,
      fill: o.fill ?? C.text,
      anchor: "end",
      weight: o.weight ?? 600,
    })
  );
}

function button(x, y, w, label, primary = true, h = 48) {
  return (
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${primary ? C.amber : "transparent"}" stroke="${primary ? C.amber : C.stroke}" stroke-width="1.5"/>` +
    text(x + w / 2, y + h / 2 + 6, label, {
      size: 16,
      weight: 700,
      anchor: "middle",
      fill: primary ? "#111" : C.text,
    })
  );
}

/** Transaction preview screen (hero). */
function previewScreen(x, y, w, h) {
  const p = 22;
  let s = text(x + p, y + 34, "Review transaction", { size: 22, weight: 700 });
  s += pill(x + p, y + 50, "Ethereum", {
    size: 12,
    w: 104,
    color: C.blue,
    fill: "rgba(96,165,250,0.12)",
  });
  s += rect(x + p, y + 96, w - p * 2, 168, { fill: C.card, r: 16 });
  s += text(x + p + 18, y + 126, "You send", { size: 14, fill: C.muted });
  s += text(x + p + 18, y + 160, "250.00 USDC", { size: 26, weight: 700 });
  s += `<line x1="${x + p + 18}" y1="${y + 180}" x2="${x + w - p - 18}" y2="${y + 180}" stroke="${C.stroke}"/>`;
  s += text(x + p + 18, y + 206, "To", { size: 14, fill: C.muted });
  s += text(x + p + 18, y + 238, "0x8F3a…C21b", {
    size: 18,
    weight: 600,
    mono: true,
  });
  s += text(x + w - p - 18, y + 238, "✓ Valid address", {
    size: 13.5,
    weight: 600,
    fill: C.green,
    anchor: "end",
  });
  s += row(x + p, y + 296, w - p * 2, "Network", "Ethereum");
  s += row(x + p, y + 328, w - p * 2, "Asset", "USDC · ERC-20");
  s += row(x + p, y + 360, w - p * 2, "Fee", "Estimate + maximum");
  s += row(x + p, y + 392, w - p * 2, "Contract call", "Token transfer");
  s += `<circle cx="${x + p + 8}" cy="${y + 426}" r="6" fill="${C.amber}"/>`;
  s += text(x + p + 24, y + 431, "Awaiting signature", {
    size: 14,
    weight: 600,
    fill: C.amber,
  });
  s += button(x + p, y + h - 122, w - p * 2, "Confirm with Face ID");
  s += button(x + p, y + h - 64, w - p * 2, "Reject", false);
  return s;
}

/** Card with a numbered badge on its top edge, title and a labelled detail. */
function stepCard(x, y, w, h, n, title, sub, o = {}) {
  let s = rect(x, y, w, h, {
    fill: o.accent ? "#1f2033" : C.card,
    stroke: o.accent ? C.amber : C.stroke,
    sw: o.accent ? 2 : 1.5,
  });
  s += numCircle(x + w / 2, y, n, { r: o.r ?? 21 });
  const ts = o.ts ?? 19;
  const titleLines = text(x + w / 2, y + 52, title, {
    size: ts,
    weight: 600,
    anchor: "middle",
    maxWidth: w - 28,
    lh: ts * 1.22,
  });
  s += titleLines;
  const tl = Math.max(1, (title.length * ts * 0.53) / (w - 28));
  const nLines = (
    titleLines.match(/<tspan/g) || []
  ).length;
  let cy = y + 52 + (nLines - 1) * ts * 1.22 + 26;
  if (o.subKicker) {
    s += text(x + w / 2, cy + 4, o.subKicker, {
      size: 12,
      weight: 700,
      fill: C.amber,
      anchor: "middle",
      ls: 1.5,
    });
    cy += 26;
  }
  s += text(x + w / 2, cy, sub, {
    size: o.ss ?? 15,
    fill: C.muted,
    anchor: "middle",
    maxWidth: w - 28,
    lh: (o.ss ?? 15) * 1.35,
  });
  void tl;
  return s;
}

export default {
  slug: "crypto-wallet-development",
  contentDir: "crypto-wallet-development-seo",
  images: [
    // 1. HERO
    {
      file: "crypto-wallet-development-hero.webp",
      placement: "Hero",
      alt: "Crypto wallet development: wallet types by key control, plus a transaction preview with recipient, network and fee",
      svg: () => {
        let body = "";
        body += text(80, 226, "Wallets built around", { size: 40, weight: 700 });
        body += text(80, 276, "who controls the keys", {
          size: 40,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 322, "The first decision, and the hardest to change later.", {
          size: 19,
          fill: C.muted,
        });
        [
          ["Self-custody wallets", "Mobile and in-app embedded wallets"],
          ["Custodial infrastructure", "For exchanges and payment platforms"],
          ["MPC and multisig approvals", "Shared control for businesses"],
          ["ERC-4337 smart accounts", "Gasless transactions, seedless recovery"],
        ].forEach(([t, d], i) => {
          const y = 380 + i * 104;
          body += numCircle(104, y + 30, i + 1, { r: 20 });
          body += text(142, y + 26, t, { size: 21, weight: 600 });
          body += text(142, y + 52, d, { size: 16.5, fill: C.muted });
        });
        // Core treatment callouts
        body += text(660, 214, "EVERY WALLET GETS", {
          size: 14,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        const notes = [
          ["Fitting key management", "Matches your risk and regulatory profile"],
          ["Chain-correct transactions", "Handled per network you support"],
          ["Understandable signing", "Every signature is readable before approval"],
        ];
        notes.forEach(([t, d], i) => {
          const y = 240 + i * 190;
          body += box(660, y, 380, 150, {
            title: t,
            sub: d,
            align: "left",
            pad: 24,
            titleSize: 21,
            subSize: 16,
            accent: i === 2,
          });
          const ty = [330, 540, 760][i];
          body += arrow(1044, y + 75, 1128, ty, {
            color: C.muted,
            dash: "5 5",
            sw: 2,
          });
        });
        body += phone(1120, 150, 400, 670, previewScreen);
        return frame({
          kicker: K,
          title: "Secure, multi-chain crypto wallet development",
          body,
        });
      },
    },
    // 2. WHAT IS – three layers
    {
      file: "crypto-wallet-architecture-layers.webp",
      placement: '"What Is Crypto Wallet Development?" (H2)',
      alt: "The three layers of a crypto wallet: wallet interface, key management and blockchain connectivity",
      svg: () => {
        let body = "";
        const layers = [
          [
            "Wallet interface",
            "The mobile, web or embedded app people use to view balances, send, receive and approve",
            "Whether users understand what they're doing",
          ],
          [
            "Key management",
            "Where keys are generated, stored and used: the user's device, an HSM, MPC shares, multisig signers or a smart account's rules",
            "Who is responsible for security and recovery",
          ],
          [
            "Blockchain connectivity",
            "Node and RPC access, transaction building, fee estimation, broadcasting, confirmation tracking and indexing per network",
            "Whether balances are accurate and transactions actually land",
          ],
        ];
        body += text(80, 228, "LAYER", {
          size: 13,
          weight: 700,
          fill: C.muted,
          ls: 2,
        });
        body += text(1150, 228, "WHY IT MATTERS: IT DETERMINES…", {
          size: 13,
          weight: 700,
          fill: C.muted,
          ls: 2,
        });
        layers.forEach(([t, d, why], i) => {
          const y = 250 + i * 196;
          body += box(80, y, 960, 160, {
            kicker: `LAYER ${i + 1}`,
            title: t,
            sub: d,
            align: "left",
            pad: 30,
            titleSize: 26,
            subSize: 17,
            accent: i === 1,
          });
          if (i === 1)
            body += pill(1040 - 30 - 220, y + 22, "THE HEART OF EVERY WALLET", {
              size: 12,
              w: 220,
            });
          body += arrow(1044, y + 80, 1146, y + 80, {
            color: C.muted,
            sw: 2,
          });
          body += box(1150, y + 20, 370, 120, {
            title: why,
            titleSize: 19,
            align: "left",
            pad: 24,
            fill: C.card2,
          });
          if (i < 2)
            body += arrow(560, y + 163, 560, y + 193, { both: true, sw: 2.5 });
        });
        return frame({
          kicker: K,
          title: "The three layers of a crypto wallet",
          subtitle:
            "A wallet doesn't hold coins. It manages the private keys that prove ownership and authorize transactions.",
          body,
        });
      },
    },
    // 3. CUSTODY MODELS
    {
      file: "crypto-wallet-custody-models-comparison.webp",
      placement: '"Which model fits your product?" (H3 under "Custodial vs Non-Custodial Wallet Development")',
      alt: "Comparison of who controls the keys in non-custodial, custodial, MPC and smart account crypto wallets",
      svg: () => {
        let body = "";
        const x0 = 80,
          lw = 230,
          cw = 295,
          cg = 10;
        const cols = [
          ["Non-custodial", "The user controls the keys"],
          ["Custodial", "Your business controls the keys"],
          ["MPC (shared control)", "Shares split between parties, e.g. user, your service, a backup"],
          ["Smart account (EVM)", "The account contract's rules decide"],
        ];
        cols.forEach(([t, d], i) => {
          const x = x0 + lw + i * (cw + cg);
          body += box(x, 180, cw, 132, {
            kicker: "WHO CONTROLS THE KEYS",
            title: t,
            sub: d,
            titleSize: 21,
            subSize: 15,
            pad: 14,
            accent: true,
          });
        });
        const rows = [
          [
            "Typical products",
            [
              "Consumer wallets, DeFi wallets",
              "Exchanges, brokers, payment apps",
              "Institutional custody, treasury, embedded wallets",
              "Consumer and DeFi apps wanting gasless, seedless UX",
            ],
          ],
          [
            "Recovery",
            [
              "Recovery phrase or backup",
              "Account recovery through your support process",
              "Share backup and re-sharing",
              "Guardians, passkeys, recovery modules",
            ],
          ],
          [
            "Your operational burden",
            [
              "Low for funds, high for UX",
              "High: security operations, compliance",
              "Medium to high",
              "Medium: contracts, bundler and paymaster infrastructure",
            ],
            [1, 3, 2.5, 2],
          ],
          [
            "Regulatory exposure",
            [
              "Generally lower, but jurisdiction-specific",
              "Generally higher",
              "Depends on who can sign",
              "Depends on control arrangements",
            ],
          ],
        ];
        rows.forEach(([lbl, vals, meter], r) => {
          const y = 328 + r * 124;
          body += rect(x0, y, 1440, 112, {
            fill: r % 2 ? "rgba(21,31,54,0.35)" : "rgba(21,31,54,0.75)",
            r: 12,
            stroke: "transparent",
          });
          body += text(x0 + 22, y + 56, lbl, {
            size: 19,
            weight: 700,
            vcenter: true,
            maxWidth: lw - 40,
          });
          vals.forEach((v, i) => {
            const x = x0 + lw + i * (cw + cg);
            body += text(x + 18, meter ? y + 42 : y + 56, v, {
              size: 16.5,
              maxWidth: cw - 36,
              vcenter: !meter,
            });
            if (meter) {
              for (let d = 0; d < 3; d++) {
                const fillAmt = Math.max(0, Math.min(1, meter[i] - d));
                body += `<rect x="${x + 18 + d * 44}" y="${y + 88}" width="36" height="8" rx="4" fill="${C.stroke}"/>`;
                if (fillAmt > 0)
                  body += `<rect x="${x + 18 + d * 44}" y="${y + 88}" width="${36 * fillAmt}" height="8" rx="4" fill="${C.amber}"/>`;
              }
            }
          });
        });
        body += text(
          x0,
          846,
          "Many products combine models. Review the custody decision with your legal counsel.",
          { size: 16, fill: C.muted, italic: true },
        );
        return frame({
          kicker: K,
          title: "Which custody model fits your product?",
          body,
        });
      },
    },
    // 4. MPC vs MULTISIG
    {
      file: "mpc-vs-multisig-wallet-signing.webp",
      placement: '"MPC and Multi-Signature Wallet Development" (H2, near "MPC vs multisig vs smart accounts")',
      alt: "How 2-of-3 MPC threshold signing differs from a 2-of-3 on-chain multisig wallet",
      svg: () => {
        let body = "";
        const panel = (x, o) => {
          let s = rect(x, 180, 700, 640, {
            fill: o.acc ? "#1a1f33" : "rgba(21,31,54,0.6)",
            stroke: o.acc ? C.amber : C.stroke,
            r: 20,
          });
          s += text(x + 32, 230, o.title, {
            size: 27,
            weight: 700,
            fill: o.acc ? C.amber : C.text,
          });
          s += pill(x + 700 - 32 - o.tagW, 206, o.tag, {
            size: 12,
            w: o.tagW,
            color: o.tagCol,
            fill: o.tagFill,
          });
          s += text(x + 32, 262, o.sub, { size: 16.5, fill: C.muted });
          // three signers
          o.signers.forEach(([t, d], i) => {
            const bx = x + 32 + i * 218;
            const used = i < 2;
            s += box(bx, 292, 200, 96, {
              title: t,
              sub: d,
              titleSize: 18.5,
              subSize: 14.5,
              pad: 12,
              dash: used ? undefined : "6 5",
              stroke: used ? C.amber : C.stroke,
            });
            if (used)
              s += arrow(bx + 100, 392, x + 350 + (i ? 60 : -60), 450, {
                label: o.edge,
                lsize: 14,
                lx: i ? 46 : -46,
                ly: -2,
              });
            else
              s += text(bx + 100, 414, "not needed to sign", {
                size: 14,
                fill: C.dim,
                anchor: "middle",
                italic: true,
              });
          });
          s += box(x + 120, 454, 460, 122, {
            title: o.mid,
            sub: o.midSub,
            titleSize: 21,
            subSize: 15.5,
            fill: C.card2,
          });
          s += arrow(x + 350, 580, x + 350, 620);
          s += box(x + 120, 624, 460, 70, {
            title: o.out,
            titleSize: 20,
            accent: true,
          });
          o.facts.forEach(([k, v], i) => {
            const fy = 724 + i * 34;
            s += text(x + 32, fy, k, { size: 15.5, weight: 700, fill: C.muted });
            s += text(x + 232, fy, v, { size: 15.5 });
          });
          return s;
        };
        body += panel(80, {
          title: "MPC wallet",
          tag: "OFF-CHAIN RULE",
          tagW: 150,
          tagCol: C.blue,
          tagFill: "rgba(96,165,250,0.12)",
          sub: "Key shares from distributed key generation",
          signers: [
            ["Share 1", "e.g. the user"],
            ["Share 2", "e.g. your service"],
            ["Share 3", "e.g. a backup"],
          ],
          edge: "share",
          mid: "Threshold protocol (2 of 3)",
          midSub: "The complete private key is never created, stored or reassembled",
          out: "One ordinary signature",
          acc: true,
          facts: [
            ["Chain sees", "One normal signature"],
            ["Change signers", "Re-share keys; address unchanged"],
            ["Main risks", "Implementation flaws, share compromise"],
          ],
        });
        body += panel(820, {
          title: "Multisig wallet",
          tag: "ON-CHAIN RULE",
          tagW: 146,
          tagCol: C.green,
          tagFill: "rgba(52,211,153,0.12)",
          sub: "Several independent keys, any key type",
          signers: [
            ["Key A", "e.g. hardware wallet"],
            ["Key B", "Independent signer"],
            ["Key C", "Independent signer"],
          ],
          edge: "signs",
          mid: "Script or contract checks 2 of 3",
          midSub: "Bitcoin script with PSBT signing, or an EVM smart contract account",
          out: "Transaction executes",
          facts: [
            ["Chain sees", "Multiple signatures or a contract call"],
            ["Change signers", "Needs an on-chain transaction"],
            ["Main risks", "Contract or script bugs, signer keys"],
          ],
        });
        body +=
          `<circle cx="800" cy="500" r="30" fill="${C.bg1}" stroke="${C.amber}" stroke-width="2"/>` +
          text(800, 507, "vs", {
            size: 20,
            weight: 700,
            anchor: "middle",
            fill: C.amber,
          });
        return frame({
          kicker: K,
          title: "MPC vs multisig: where the 2-of-3 rule lives",
          body,
        });
      },
    },
    // 5. ERC-4337
    {
      file: "erc-4337-smart-account-wallet-flow.webp",
      placement: '"How ERC-4337 works" (H3 under "Smart Contract Wallets and Account Abstraction")',
      alt: "ERC-4337 flow: wallet UserOperation to bundler, EntryPoint and smart account, with paymaster and account factory",
      svg: () => {
        let body = "";
        const bw = 250,
          bg = 147,
          by = 260,
          bh = 190;
        const xs = [0, 1, 2, 3].map((i) => 80 + i * (bw + bg));
        const main = [
          ["Wallet app", "Creates a UserOperation describing what the account should do"],
          ["Bundler", "Specialized node: collects UserOperations, simulates them, submits in batches"],
          ["EntryPoint contract", "One audited contract per network: verifies with the account, then executes"],
          ["Smart account", "Your programmed rules define which signatures are valid"],
        ];
        main.forEach(([t, d], i) => {
          body += box(xs[i], by, bw, bh, {
            kicker: `STEP ${i + 1}`,
            title: t,
            sub: d,
            titleSize: 21,
            subSize: 15,
            pad: 16,
            accent: i === 2,
          });
        });
        const labels = ["UserOperation", "in batches", "verify, execute"];
        labels.forEach((l, i) => {
          body += arrow(xs[i] + bw + 4, by + bh / 2, xs[i + 1] - 4, by + bh / 2, {
            label: l,
            ly: -14,
            lsize: 15,
            lfill: C.text,
          });
        });
        // paymaster + factory
        body += box(xs[2], 590, bw, 170, {
          title: "Paymaster",
          sub: "Pays gas for the user: your app sponsors fees, or users pay in a token such as USDC",
          titleSize: 21,
          subSize: 15,
          pad: 16,
          stroke: C.green,
        });
        body += arrow(xs[2] + bw / 2, 586, xs[2] + bw / 2, by + bh + 4, {
          color: C.green,
          label: "pays gas",
          lfill: C.green,
          lx: 50,
          ly: 4,
        });
        body += box(xs[3], 590, bw, 170, {
          title: "Account factory",
          sub: "Deploys the smart account on first use, with no separate setup transaction",
          titleSize: 21,
          subSize: 15,
          pad: 16,
        });
        body += arrow(xs[3] + bw / 2, 586, xs[3] + bw / 2, by + bh + 4, {
          label: "deploys",
          lx: 44,
          ly: 4,
        });
        // capabilities
        body += rect(80, 560, 647, 230, {
          fill: "rgba(21,31,54,0.6)",
          r: 18,
        });
        body += text(108, 600, "WHAT SMART ACCOUNTS MAKE POSSIBLE", {
          size: 14,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        const caps = [
          "Gasless transactions",
          "Batched actions",
          "Passkey sign-in",
          "Session keys",
          "Social recovery",
          "Spending policies",
          "Modular upgrades",
        ];
        let px = 108,
          py = 622;
        caps.forEach((c) => {
          const w = c.length * 15 * 0.6 + 34;
          if (px + w > 705) {
            px = 108;
            py += 48;
          }
          body += pill(px, py, c, { size: 15, w });
          px += w + 12;
        });
        body += text(108, 772, "EVM networks only: not Bitcoin or Solana", {
          size: 15.5,
          fill: C.muted,
          italic: true,
        });
        return frame({
          kicker: K,
          title: "How an ERC-4337 smart account transaction works",
          body,
        });
      },
    },
    // 6. MULTI-CHAIN
    {
      file: "multi-chain-wallet-key-derivation.webp",
      placement: '"Multi-Chain Crypto Wallet Development" (H2)',
      alt: "One BIP-39 recovery phrase deriving keys for Ethereum, Bitcoin and Solana, with each chain's path, signatures and fees",
      svg: () => {
        let body = "";
        body += box(80, 300, 320, 200, {
          kicker: "ONE BACKUP",
          title: "BIP-39 recovery phrase",
          sub: "12 or 24 words; BIP-32 derives keys for each chain through its own path",
          titleSize: 23,
          subSize: 15.5,
          accent: true,
        });
        body += box(80, 560, 320, 210, {
          title: "Shared EVM engine",
          sub: "Ethereum, Polygon and other EVM networks share logic; each keeps its own chain ID, which stops a signature being replayed on another network",
          titleSize: 20,
          subSize: 15,
          align: "left",
          pad: 20,
        });
        const chains = [
          {
            name: "Ethereum & EVM",
            tokens: "ERC-20, ERC-721, ERC-1155",
            p: ["m/44'/60'/0'/0/n"],
            facts: [
              ["SIGNATURES", "ECDSA on secp256k1"],
              ["ACCOUNT MODEL", "Accounts with a sequential nonce"],
              ["FEES", "Base fee plus priority fee (EIP-1559)"],
              ["STUCK TRANSACTIONS", "Replace with same nonce, higher fee"],
            ],
          },
          {
            name: "Bitcoin",
            tokens: "Native BTC",
            p: ["m/84'/0'/0'/0/n  SegWit", "m/86'/0'/0'/0/n  Taproot"],
            facts: [
              ["SIGNATURES", "ECDSA, or Schnorr for Taproot"],
              ["ACCOUNT MODEL", "Unspent transaction outputs (UTXOs)"],
              ["FEES", "Fee rate per virtual byte"],
              ["STUCK TRANSACTIONS", "Fee bumping (RBF or CPFP)"],
            ],
          },
          {
            name: "Solana",
            tokens: "SPL tokens",
            p: ["m/44'/501'/n'/0'", "varies between wallets"],
            facts: [
              ["SIGNATURES", "Ed25519"],
              ["ACCOUNT MODEL", "Accounts owned by programs"],
              ["FEES", "Per-signature base fee + optional priority fee"],
              ["EXPIRED TRANSACTIONS", "~150 slots (about a minute); re-sign"],
            ],
          },
        ];
        chains.forEach((c, i) => {
          const y = 180 + i * 216;
          const cx = 520,
            cw = 1000,
            ch = 196;
          body += rect(cx, y, cw, ch, { fill: C.card, r: 16 });
          body += text(cx + 28, y + 44, c.name, { size: 24, weight: 700 });
          body += text(cx + 28, y + 72, c.tokens, { size: 15.5, fill: C.muted });
          c.p.forEach((pp, j) => {
            const mono = !pp.startsWith("varies");
            body += text(cx + 28, y + 118 + j * 30, pp, {
              size: mono ? 17 : 15,
              mono,
              fill: mono ? C.amber : C.muted,
              italic: !mono,
            });
          });
          body += `<line x1="${cx + 340}" y1="${y + 22}" x2="${cx + 340}" y2="${y + ch - 22}" stroke="${C.stroke}"/>`;
          c.facts.forEach(([k, v], j) => {
            const fx = cx + 368 + (j % 2) * 316,
              fy = y + 44 + Math.floor(j / 2) * 84;
            body += text(fx, fy, k, {
              size: 12.5,
              weight: 700,
              fill: C.amber,
              ls: 1.5,
            });
            body += text(fx, fy + 26, v, {
              size: 16,
              maxWidth: 296,
              lh: 20,
            });
          });
          body += path([
            [404, 400],
            [460, 400],
            [460, y + ch / 2],
            [516, y + ch / 2],
          ]);
        });
        return frame({
          kicker: K,
          title: "One recovery phrase, a separate engine per chain",
          body,
        });
      },
    },
    // 7. SECURITY CONTROLS
    {
      file: "crypto-wallet-security-controls-vs-risks.webp",
      placement: '"Matching controls to risks" (H3 under "Wallet Security and Private Key Management")',
      alt: "Nine crypto wallet security controls, each showing the threat it protects against and what it doesn't do alone",
      svg: () => {
        let body = "";
        const ctrls = [
          ["Secure key generation", "Predictable or weak keys", "Protect keys after they're created"],
          ["Hardware security modules", "Extraction of custodial keys from servers", "Stop a legitimate-looking malicious signing request"],
          ["MPC threshold signing", "One compromised server or device exposing the whole key", "Replace policies, share protection or monitoring"],
          ["Multisig", "One compromised or rogue signer moving funds", "Hide the signer set, or work on chains without multisig"],
          ["Hardware wallets", "Malware on a computer or phone stealing keys", "Protect a user approving a transaction they can't read"],
          ["Secure Enclave / Android Keystore", "Theft of the encrypted seed from a lost phone", "Store secp256k1 or Ed25519 keys natively"],
          ["Encryption at rest and in transit", "Database, backup and network exposure", "Protect keys while they're being used"],
          ["Authentication and access control", "Unauthorized use of an unlocked device or admin console", "Prevent social engineering of staff on its own"],
          ["Transaction policies", "Large or unusual transfers by a compromised account", "Detect fraud the policy didn't anticipate"],
        ];
        const w = 458,
          g = 33,
          h = 196;
        ctrls.forEach(([t, prot, not], i) => {
          const x = 80 + (i % 3) * (w + g),
            y = 184 + Math.floor(i / 3) * (h + 18);
          body += rect(x, y, w, h, {
            fill: C.card,
            stroke: i === 2 || i === 8 ? C.amber : C.stroke,
          });
          body += text(x + 24, y + 38, t, { size: 20, weight: 700 });
          body += text(x + 24, y + 70, "✓ PROTECTS AGAINST", {
            size: 12.5,
            weight: 700,
            fill: C.green,
            ls: 1.5,
          });
          body += text(x + 24, y + 93, prot, {
            size: 15.5,
            maxWidth: w - 48,
            lh: 20,
          });
          body += text(x + 24, y + 140, "✕ DOESN'T, ON ITS OWN", {
            size: 12.5,
            weight: 700,
            fill: C.red,
            ls: 1.5,
          });
          body += text(x + 24, y + 163, not, {
            size: 15.5,
            maxWidth: w - 48,
            fill: C.muted,
            lh: 20,
          });
        });
        return frame({
          kicker: K,
          title: "No single control secures a wallet",
          body,
        });
      },
    },
    // 8. TRANSACTION PIPELINE
    {
      file: "crypto-wallet-transaction-lifecycle.webp",
      placement: '"Transaction infrastructure that keeps working" (H3 under "Wallet Architecture and Technology Stack")',
      alt: "Nine-step crypto wallet transaction pipeline: build, simulate, estimate fees, nonces, sign, broadcast, track, recover, reconcile",
      svg: () => {
        let body = "";
        const steps = [
          ["Build", "Assemble the transaction for the specific chain"],
          ["Simulate", "Check it will succeed before asking for a signature"],
          ["Estimate fees", "Live network data: likely cost and a maximum"],
          ["Manage nonces", "Assign safely; critical for custodial hot wallets"],
          ["Sign", "With the chosen key model and its policy checks"],
          ["Broadcast", "To several RPC providers, with automatic failover"],
          ["Track", "Until confirmation or finality; watch for reorgs"],
          ["Recover", "Speed up or cancel EVM, bump Bitcoin fees, re-sign expired Solana"],
          ["Reconcile", "Match on-chain results to the ledger or indexed history"],
        ];
        const w = 256,
          g = 40,
          h = 200;
        const xOf = (c) => 80 + c * (w + g);
        const pos = steps.map((_, i) =>
          i < 5 ? [xOf(i), 220] : [xOf(4 - (i - 5)), 540],
        );
        steps.forEach(([t, d], i) => {
          const [x, y] = pos[i];
          body += stepCard(x, y, w, h, i + 1, t, d, {
            ts: 22,
            ss: 16,
            accent: i === 4,
          });
        });
        for (let i = 0; i < 4; i++)
          body += arrow(pos[i][0] + w + 4, 320, pos[i + 1][0] - 4, 320);
        body += path([
          [xOf(4) + w / 2 + 60, 424],
          [xOf(4) + w / 2 + 60, 506],
        ]);
        for (let i = 5; i < 8; i++)
          body += arrow(pos[i][0] - 4, 640, pos[i + 1][0] + w + 4, 640);
        body += box(80, 540, w, h, {
          kicker: "NON-CUSTODIAL RULE",
          title: "The backend never receives private keys or recovery phrases",
          titleSize: 17,
          sub: "It serves public data and relays signed transactions",
          subSize: 14.5,
          pad: 18,
          dash: "6 5",
          fill: "rgba(21,31,54,0.5)",
        });
        return frame({
          kicker: K,
          title: "Transaction infrastructure that keeps working",
          body,
        });
      },
    },
    // 9. PROCESS
    {
      file: "crypto-wallet-development-process.webp",
      placement: '"Our Wallet Development Process" (H2)',
      alt: "Eleven-stage crypto wallet development process from discovery to monitoring, with the deliverables of each stage",
      svg: () => {
        let body = "";
        const st = [
          ["Discovery and requirements", "Requirements, risk register, scope and estimate"],
          ["Custody model and architecture", "Architecture decision record, key-management design"],
          ["Security and threat modeling", "Threat model, security requirements, recovery design"],
          ["Blockchain and network selection", "Network matrix: paths, fee models, confirmations"],
          ["UI/UX planning", "User flows, wireframes, transaction-state map"],
          ["Wallet frontend development", "Working app builds on test networks"],
          ["Backend and key management", "Key-management services, APIs, indexing, consoles"],
          ["Blockchain and wallet integrations", "Integrated build covering every network"],
          ["Testing and security validation", "Test reports, review findings and fixes"],
          ["Deployment and infrastructure", "Infrastructure as code, release builds, runbooks"],
          ["Monitoring and maintenance", "Dashboards, alerting, maintenance plan"],
        ];
        const w = 222,
          g = (1440 - 6 * 222) / 5,
          h = 248;
        st.forEach(([t, d], i) => {
          const r = i < 6 ? 0 : 1;
          const c = r ? i - 6 : i;
          const x = 80 + c * (w + g) + (r ? (w + g) / 2 : 0);
          const y = r ? 562 : 222;
          body += stepCard(x, y, w, h, i + 1, t, d, {
            ts: 18.5,
            ss: 15,
            subKicker: "DELIVERABLES",
            accent: i === 1,
          });
          if (c < (r ? 4 : 5))
            body += arrow(x + w + 3, y + 12, x + w + g - 3, y + 12, { sw: 2 });
        });
        // connector row 1 -> row 2
        const x6 = 80 + 5 * (w + g) + w / 2;
        const x7 = 80 + (w + g) / 2 + w / 2;
        body += path([
          [x6, 474],
          [x6, 512],
          [x7, 512],
          [x7, 530],
        ]);
        return frame({
          kicker: K,
          title: "Our 11-stage wallet development process",
          body,
        });
      },
    },
    // 10. OG
    {
      file: "crypto-wallet-development-og.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Crypto wallet development by ClickMasters: non-custodial, custodial, MPC and smart account wallets",
      svg: () => {
        let body = text(80, 236, "Crypto Wallet", { size: 60, weight: 700 });
        body += text(80, 308, "Development", {
          size: 60,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 362, "Custody-first · Multi-chain · Secure keys", {
          size: 22,
          fill: C.muted,
        });
        body += text(80, 430, "Ethereum & EVM · Bitcoin · Solana", {
          size: 19,
          fill: C.text,
          weight: 600,
        });
        body += text(660, 150, "WHO CONTROLS THE KEYS?", {
          size: 14,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        const m = [
          ["Non-custodial", "The user"],
          ["Custodial", "Your business"],
          ["MPC", "Shared key shares"],
          ["Smart account", "Contract rules"],
        ];
        m.forEach(([t, d], i) => {
          const x = 660 + (i % 2) * 235,
            y = 172 + Math.floor(i / 2) * 170;
          body += box(x, y, 220, 150, {
            title: t,
            sub: d,
            titleSize: 22,
            subSize: 16,
            accent: i === 2,
          });
        });
        return frame({
          w: 1200,
          h: 630,
          kicker: "ClickMasters Blockchain",
          body,
        });
      },
    },
  ],
};
