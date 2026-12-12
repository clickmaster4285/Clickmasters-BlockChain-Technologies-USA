import { C, frame, box, arrow, text, pill, rect, numCircle } from "../lib.mjs";

// Blog post: /blogs/crypto-wallet-security-testing-checklist
// Images are written to public/images/blogs/crypto-wallet-security-testing-checklist/.
const K = "Guide · Crypto Wallet Security Testing";

export default {
  slug: "blogs/crypto-wallet-security-testing-checklist",
  contentDir: "blog-crypto-wallet-security-testing-checklist-seo",
  images: [
    // 1 ─ Hero
    {
      file: "crypto-wallet-security-testing-checklist-hero.webp",
      placement: "Hero",
      alt: "Crypto wallet security testing checklist: define the custody and threat model, then test key generation, derivation, key storage, signing previews, replay and nonces, recovery, MPC and multisig, smart accounts, network failures, the mobile app and the backend before release",
      svg: () => {
        let body = "";
        body += text(80, 210, "Crypto wallet", { size: 50, weight: 700 });
        body += text(80, 272, "security testing", {
          size: 50,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 330, "A checklist before real funds arrive", {
          size: 22,
          fill: C.muted,
        });
        ["Keys", "Recovery", "Signing", "Transactions"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 300, 400 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 280,
          });
        });
        body += text(
          80,
          640,
          "Test against the threat model,\nnot the feature list.",
          { size: 18, lh: 27, fill: C.muted },
        );
        const steps = [
          ["Custody and threat model", "Who can sign, and what can go wrong"],
          ["Keys and derivation", "Secure randomness, official test vectors"],
          ["Storage and signing", "What users see is what they sign"],
          ["Replay, nonces, recovery", "Every path restored end to end"],
          [
            "Release acceptance",
            "Evidence for each gate, plus independent review",
          ],
        ];
        steps.forEach(([t, s], i) => {
          const y = 150 + i * 116;
          body += numCircle(890, y + 44, i + 1);
          body += rect(940, y, 560, 92, {
            r: 14,
            fill: C.card,
            stroke: i === 3 ? C.amber : undefined,
            sw: 2,
          });
          body += text(968, y + 40, t, { size: 21, weight: 700 });
          body += text(968, y + 72, s, { size: 16, fill: C.muted });
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Test focus by custody model
    {
      file: "wallet-security-tests-by-custody-model.webp",
      placement: 'H2 "Define the Custody Model and Threat Model First"',
      alt: "Where wallet security testing effort goes for each custody model: non-custodial, custodial HSM, MPC, multisig, ERC-4337 smart account and embedded provider wallets",
      svg: () => {
        let body = "";
        const models = [
          [
            "NON-CUSTODIAL",
            "Key generation, derivation, device storage, backup and restore",
          ],
          [
            "CUSTODIAL (HSM)",
            "HSM access, signing authorization, withdrawal policies, insiders",
          ],
          [
            "MPC",
            "Share backup, threshold with parties offline, re-sharing, policy engine",
          ],
          [
            "MULTISIG",
            "Threshold, signer changes, PSBT or proposal flow, modules",
          ],
          [
            "SMART ACCOUNT (EVM)",
            "validateUserOp, modules, recovery, paymaster, EntryPoint version",
          ],
          [
            "EMBEDDED PROVIDER",
            "Integration, sessions, export to self-custody, provider outage",
          ],
        ];
        models.forEach(([k, t], i) => {
          const x = 80 + (i % 2) * 730;
          const y = 170 + Math.floor(i / 2) * 200;
          body += box(x, y, 700, 170, {
            kicker: k,
            title: t,
            titleSize: 20,
            accent: k === "MPC",
          });
        });
        body += text(
          80,
          810,
          "Every threat maps to a control, and every control to a test. A threat with no test is an assumption.",
          { size: 16, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "What to test depends on who can sign",
          body,
        });
      },
    },
    // 3 ─ Signing preview verification
    {
      file: "wallet-signing-preview-verification.webp",
      placement: 'H2 "Validate Transaction Previews and Signing"',
      alt: "What the user sees must be what they sign: the wallet builds the transaction, decodes the payload, shows the preview, checks network and chain ID, signs only the decoded payload, then verifies the signed bytes match the preview in automated tests",
      svg: () => {
        let body = "";
        const steps = [
          ["Build", "Transaction or EIP-712 request"],
          ["Decode", "Recipient, amount, asset, call, approval"],
          ["Preview", "Shown from the decoded payload"],
          ["Check network", "Chain ID and domain match"],
          ["Sign", "Only after explicit user action"],
          ["Verify in tests", "Signed bytes match the preview"],
        ];
        steps.forEach(([t, s], i) => {
          const col = i % 3;
          const row = Math.floor(i / 3);
          const x = 80 + col * 490;
          const y = 190 + row * 260;
          body += numCircle(x + 30, y + 60, i + 1);
          body += rect(x + 70, y, 380, 130, {
            r: 14,
            fill: C.card,
            stroke: i === 5 ? C.amber : i === 3 ? C.red : undefined,
            sw: 2,
          });
          body += text(x + 96, y + 54, t, { size: 23, weight: 700 });
          body += text(x + 96, y + 92, s, { size: 16, fill: C.muted });
          if (col < 2) body += arrow(x + 455, y + 65, x + 485, y + 65);
        });
        body += text(
          80,
          790,
          "Never build the preview from a description the dApp supplies. Block or strongly warn on anything the wallet can't decode.",
          { size: 16, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "What users see must be what they sign",
          body,
        });
      },
    },
    // 4 ─ OG
    {
      file: "og-crypto-wallet-security-testing-checklist.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Crypto wallet security testing checklist: key generation, recovery, signing and transactions",
      svg: () => {
        let body = text(80, 200, "Crypto wallet security", {
          size: 54,
          weight: 700,
        });
        body += text(80, 266, "testing checklist", {
          size: 50,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 322, "Keys, recovery, signing and transactions", {
          size: 22,
          fill: C.muted,
        });
        ["Keys", "Recovery", "Signing", "Release"].forEach((l, i) => {
          body += pill(80 + i * 250, 390, l, { size: 15, w: 230 });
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
