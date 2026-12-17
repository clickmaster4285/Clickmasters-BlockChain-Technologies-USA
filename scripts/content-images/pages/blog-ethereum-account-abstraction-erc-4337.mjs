import { C, frame, box, text, pill, arrow, sequence } from "../lib.mjs";

// Blog post: /blogs/ethereum-account-abstraction-erc-4337
// Images are written to public/images/blogs/ethereum-account-abstraction-erc-4337/.
// Specification diagrams only: no contract addresses, no vendor logos, no client data.
const K = "Guide · Ethereum Account Abstraction";

export default {
  slug: "blogs/ethereum-account-abstraction-erc-4337",
  contentDir: "blog-ethereum-account-abstraction-erc-4337-seo",
  images: [
    // 1 ─ Hero
    {
      file: "ethereum-account-abstraction-erc-4337-hero.webp",
      placement: "Hero",
      alt: "Ethereum account abstraction with ERC-4337: a smart account signs a UserOperation, a bundler submits it to the EntryPoint contract, and an optional paymaster pays the gas",
      svg: () => {
        let body = "";
        body += text(80, 200, "Ethereum account", { size: 52, weight: 700 });
        body += text(80, 264, "abstraction", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          322,
          "ERC-4337 smart accounts, paymasters and bundlers",
          {
            size: 23,
            fill: C.muted,
          },
        );
        ["UserOperations", "Bundlers", "EntryPoint", "Paymasters"].forEach(
          (l, i) => {
            body += pill(80 + (i % 2) * 300, 380 + Math.floor(i / 2) * 56, l, {
              size: 15,
              w: 280,
            });
          },
        );
        body += text(
          80,
          560,
          "The account's own code decides what a valid signature is.",
          {
            size: 19,
            fill: C.muted,
          },
        );
        const nodes = [
          ["Smart account", "Signs a UserOperation"],
          ["Bundler", "Simulates, then bundles"],
          ["EntryPoint", "Validates, then executes"],
          ["Paymaster (optional)", "Pays gas under its own rules"],
        ];
        nodes.forEach(([t, s], i) => {
          const y = 150 + i * 165;
          body += box(1010, y, 420, 120, {
            title: t,
            sub: s,
            titleSize: 24,
            subSize: 17,
            accent: i === 2,
            dash: i === 3 ? "6 5" : undefined,
          });
          if (i < 2) body += arrow(1220, y + 124, 1220, y + 161);
        });
        body += arrow(1220, 150 + 2 * 165 + 161, 1220, 150 + 2 * 165 + 124, {
          dash: "6 5",
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ UserOperation lifecycle
    {
      file: "ethereum-account-abstraction-erc-4337-lifecycle.webp",
      placement: 'H2 "The UserOperation Lifecycle, Step by Step"',
      alt: "ERC-4337 UserOperation lifecycle: the application estimates gas with the bundler, the paymaster approves sponsorship, the user signs, the application sends the UserOperation, the bundler simulates it against the validation rules and calls handleOps on the EntryPoint, the EntryPoint runs a verification loop (deploy account if needed, validateUserOp, nonce, paymaster validation) and then an execution loop (account executes, paymaster postOp), and the application reads the receipt. Simplified sequence based on ERC-4337 with EntryPoint v0.7 and later",
      svg: () => {
        const parts = [
          { id: "app", label: "Application", sub: "Wallet or dApp" },
          { id: "bun", label: "Bundler", sub: "Alt mempool + RPC" },
          {
            id: "ep",
            label: "EntryPoint",
            sub: "Singleton contract",
            accent: true,
          },
          { id: "acc", label: "Smart account", sub: "Your contract" },
          { id: "pm", label: "Paymaster", sub: "Optional" },
        ];
        const msgs = [
          {
            from: "app",
            to: "bun",
            label: "1–2  eth_estimateUserOperationGas",
          },
          {
            from: "app",
            to: "pm",
            label: "3  Request sponsorship (off-chain)",
            dash: "6 5",
          },
          {
            from: "app",
            self: true,
            label: "4  Signer approves the UserOperation",
          },
          { from: "app", to: "bun", label: "5  eth_sendUserOperation" },
          { from: "bun", self: true, label: "6  Simulate + ERC-7562 rules" },
          { from: "bun", to: "ep", label: "7  handleOps(bundle, beneficiary)" },
          {
            from: "ep",
            to: "acc",
            label: "8  Deploy if needed, validateUserOp",
          },
          {
            from: "ep",
            to: "pm",
            label: "8  validatePaymasterUserOp",
            color: C.green,
          },
          { from: "ep", to: "acc", label: "9  Execute callData" },
          {
            from: "ep",
            to: "pm",
            label: "9  postOp (if requested)",
            color: C.green,
          },
          {
            from: "bun",
            to: "app",
            label: "10  eth_getUserOperationReceipt",
            dash: "6 5",
          },
        ];
        let body = sequence(parts, msgs, {
          x0: 215,
          x1: 1385,
          y: 150,
          rowH: 52,
          headH: 76,
        });
        body += text(
          80,
          860,
          "Simplified. Verification loop runs for every operation in the bundle before any execution starts.",
          {
            size: 16,
            fill: C.muted,
            maxWidth: 1300,
          },
        );
        return frame({ kicker: K, title: "The UserOperation lifecycle", body });
      },
    },
    // 3 ─ OG
    {
      file: "og-ethereum-account-abstraction-erc-4337.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Ethereum account abstraction: ERC-4337 smart accounts, paymasters and bundlers",
      svg: () => {
        let body = text(80, 200, "Ethereum account", { size: 54, weight: 700 });
        body += text(80, 266, "abstraction", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          326,
          "ERC-4337 smart accounts, paymasters and bundlers",
          { size: 22, fill: C.muted },
        );
        ["UserOperations", "Paymasters", "ERC-4337 vs EIP-7702"].forEach(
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
