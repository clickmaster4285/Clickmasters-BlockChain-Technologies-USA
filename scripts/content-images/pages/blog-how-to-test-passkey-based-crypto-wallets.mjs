import { C, frame, box, text, pill, rect, arrow, path } from "../lib.mjs";

// Blog post: /blogs/how-to-test-passkey-based-crypto-wallets
// Images are written to public/images/blogs/how-to-test-passkey-based-crypto-wallets/.
// Diagrams only: no fingerprint or face imagery, no product screenshots.
const K = "Guide · Testing Passkey-Based Crypto Wallets";

// Column card: title, then a checklist of short lines.
function column(x, y, w, h, title, role, lines, o = {}) {
  let s = rect(x, y, w, h, {
    r: 14,
    fill: o.accent ? "#1f2033" : C.card,
    stroke: o.accent ? C.amber : C.stroke,
    sw: o.accent ? 2 : 1.5,
  });
  s += text(x + 22, y + 44, title, {
    size: 24,
    weight: 700,
    fill: o.accent ? C.amber : C.text,
  });
  s += text(x + 22, y + 74, role, { size: 15, fill: C.muted });
  lines.forEach(([mark, l], i) => {
    const col = mark === "✓" ? C.green : mark === "✕" ? C.red : C.muted;
    s += text(x + 22, y + 122 + i * 40, mark + "  " + l, {
      size: 17,
      fill: col,
    });
  });
  return s;
}

export default {
  slug: "blogs/how-to-test-passkey-based-crypto-wallets",
  contentDir: "blog-how-to-test-passkey-based-crypto-wallets-seo",
  images: [
    // 1 ─ Hero
    {
      file: "how-to-test-passkey-based-crypto-wallets-hero.webp",
      placement: "Hero",
      alt: "Testing a passkey-based crypto wallet in four layers: the WebAuthn ceremony, the transaction the signature commits to, the P-256 signature verifier, and the smart account's validation logic, each with its own negative tests",
      svg: () => {
        let body = "";
        body += text(80, 200, "How to test", { size: 52, weight: 700 });
        body += text(80, 264, "passkey-based crypto wallets", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          322,
          "A security testing checklist for WebAuthn and smart accounts",
          { size: 23, fill: C.muted },
        );
        [
          "Ceremony checks",
          "Transaction binding",
          "P-256 verifier",
          "Signer lifecycle",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 300, 380 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 280,
          });
        });
        body += text(
          80,
          560,
          "A valid assertion is not yet a valid transaction approval",
          { size: 19, fill: C.muted },
        );
        const nodes = [
          ["WebAuthn ceremony", "Challenge, origin, RP ID, UP / UV"],
          ["Transaction intent", "Account, chain, nonce, call data"],
          ["P-256 verifier", "Precompile or contract fallback"],
          ["Smart account", "Validation, signers, rotation"],
        ];
        nodes.forEach(([t, s], i) => {
          const y = 150 + i * 165;
          body += box(1010, y, 420, 120, {
            title: t,
            sub: s,
            titleSize: 24,
            subSize: 17,
            accent: i === 1,
          });
          if (i < 3) body += arrow(1220, y + 124, 1220, y + 161);
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Who checks what
    {
      file: "passkey-wallet-verifier-responsibility-map.webp",
      placement: 'H2 "Map the Passkey Wallet Authentication Flow"',
      alt: "Passkey wallet flow and who checks what: the wallet interface builds the transaction and shows recipient, amount and network; the authenticator verifies the user with a biometric or PIN and signs the authenticator data and a hash of the client data; a backend verifier checks origin, RP ID hash, challenge, session, UP and UV flags and the counter; a smart account checks that the challenge equals the operation hash, the ceremony type, the flags and the P-256 signature, and often does not check origin or RP ID",
      svg: () => {
        let body = "";
        const cols = [
          [
            "Wallet interface",
            "Builds and displays the operation",
            [
              ["•", "Recipient, amount, token"],
              ["•", "Network from trusted config"],
              ["•", "Hashes the exact intent"],
              ["•", "Passes hash as challenge"],
            ],
          ],
          [
            "Authenticator",
            "Device or security key",
            [
              ["•", "UP: a person interacted"],
              ["•", "UV: biometric or PIN"],
              ["•", "Signs authData + data hash"],
              ["✕", "Does not show the amount"],
            ],
          ],
          [
            "Backend verifier",
            "If the design has one",
            [
              ["✓", "Exact origin allowlist"],
              ["✓", "RP ID hash"],
              ["✓", "Challenge, single use"],
              ["✓", "Session and account"],
              ["✓", "UP / UV, counter policy"],
            ],
          ],
          [
            "Smart account",
            "On-chain validation",
            [
              ["✓", "Challenge = op hash"],
              ["✓", "Type webauthn.get"],
              ["✓", "UP / UV flags"],
              ["✓", "P-256 signature"],
              ["✕", "Often no origin / RP ID"],
            ],
          ],
        ];
        cols.forEach(([t, r, lines], i) => {
          const x = 80 + i * 370;
          body += column(x, 190, 330, 340, t, r, lines, { accent: i === 3 });
          if (i < 3) body += arrow(x + 334, 236, x + 366, 236);
        });
        body += rect(80, 580, 1440, 110, {
          r: 14,
          fill: "#1f2033",
          stroke: C.amber,
          sw: 2,
        });
        body += text(
          115,
          630,
          "List every WebAuthn field against every verifier.",
          {
            size: 24,
            weight: 700,
            fill: C.amber,
          },
        );
        body += text(
          115,
          666,
          "A field that no layer checks, without a written reason, is a finding.",
          { size: 19, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Who checks what in a passkey wallet",
          body,
        });
      },
    },
    // 3 ─ Transaction binding
    {
      file: "passkey-transaction-authorization-binding.webp",
      placement: 'H2 "Test Transaction Authorization, Not Just Wallet Login"',
      alt: "How a passkey signature authorises a specific transaction: the account, chain ID, verifying contract, nonce, call data, fee fields and validity window are hashed into a digest; the digest becomes the WebAuthn challenge inside the client data; the authenticator signs it with P-256; the verifier recomputes the digest from the operation it is about to execute and compares. Changing the recipient, amount, chain, nonce or call data, or reusing a login assertion, must fail",
      svg: () => {
        let body = "";
        // Intent card
        body += rect(80, 190, 380, 330, { r: 14 });
        body += text(102, 232, "Transaction intent", {
          size: 23,
          weight: 700,
        });
        [
          "Account",
          "Chain ID",
          "Verifying contract",
          "Nonce",
          "Call data: to, amount, token",
          "Fee and gas fields",
          "Validity window",
        ].forEach((l, i) => {
          body += text(102, 276 + i * 34, "•  " + l, {
            size: 17,
            fill: C.muted,
          });
        });
        body += arrow(464, 355, 536, 355, { label: "hash" });
        body += box(540, 270, 300, 170, {
          title: "Digest",
          sub: "EIP-712, ERC-4337 userOpHash or a custom hash",
          titleSize: 24,
          subSize: 16,
        });
        body += arrow(844, 355, 916, 355, { label: "is the" });
        body += box(920, 270, 300, 170, {
          title: "WebAuthn challenge",
          sub: "Inside clientDataJSON with type and origin",
          titleSize: 22,
          subSize: 16,
        });
        body += arrow(1224, 355, 1276, 355, { label: "signs" });
        body += box(1280, 270, 240, 170, {
          title: "P-256 signature",
          sub: "Over authData and the client data hash",
          titleSize: 22,
          subSize: 16,
        });
        // Verifier
        body += path(
          [
            [1400, 444],
            [1400, 555],
          ],
          {},
        );
        body += rect(80, 560, 1440, 100, {
          r: 14,
          fill: "#1f2033",
          stroke: C.amber,
          sw: 2,
        });
        body += text(
          115,
          604,
          "Verifier recomputes the digest from the operation it will execute",
          {
            size: 22,
            weight: 700,
            fill: C.amber,
          },
        );
        body += text(
          115,
          638,
          "and requires it to equal the signed challenge before checking the P-256 signature.",
          { size: 18, fill: C.muted },
        );
        // Tamper tests
        body += text(
          80,
          712,
          "Tamper tests: keep the signature, change one thing. Each must fail.",
          {
            size: 19,
            weight: 600,
          },
        );
        [
          "Recipient changed",
          "Amount changed",
          "Other chain",
          "Nonce reused",
          "Call data swapped",
          "Login assertion reused",
        ].forEach((l, i) => {
          body += pill(80 + i * 240, 734, "✕ " + l, {
            size: 14,
            w: 225,
            color: C.red,
            fill: "#3a1d24",
          });
        });
        return frame({
          kicker: K,
          title: "What the passkey signature must commit to",
          body,
        });
      },
    },
    // 4 ─ OG
    {
      file: "og-how-to-test-passkey-based-crypto-wallets.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "How to test passkey-based crypto wallets: a security testing checklist for WebAuthn and smart account transactions",
      svg: () => {
        let body = text(80, 200, "How to test", { size: 54, weight: 700 });
        body += text(80, 266, "passkey-based crypto wallets", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          326,
          "WebAuthn and smart account security testing checklist",
          { size: 22, fill: C.muted },
        );
        ["Ceremony checks", "Transaction binding", "P-256 verifier"].forEach(
          (l, i) => {
            body += pill(80 + i * 300, 390, l, { size: 15, w: 280 });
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
