import { C, frame, box, text, pill, arrow, rect, path } from "../lib.mjs";

// Blog post: /blogs/application-specific-blockchain-architecture-cosmos
// Images are written to public/images/blogs/application-specific-blockchain-architecture-cosmos/.
// Chain figures are from the article's snapshot of six public Cosmos chains (22 Dec 2026, 08:57 UTC).
// The settlement architecture is a hypothetical example.
const K = "Guide · Application-Specific Blockchain Architecture";

export default {
  slug: "blogs/application-specific-blockchain-architecture-cosmos",
  contentDir: "blog-application-specific-blockchain-architecture-cosmos-seo",
  images: [
    // 1 ─ Hero
    {
      file: "application-specific-blockchain-architecture-cosmos-hero.webp",
      placement: "Hero",
      alt: "Application-specific blockchain architecture on Cosmos: custom and standard SDK modules on top of CometBFT consensus, a validator set and IBC light clients connecting to other chains",
      svg: () => {
        let body = "";
        body += text(80, 190, "Application-specific", {
          size: 52,
          weight: 700,
        });
        body += text(80, 254, "blockchain architecture", {
          size: 52,
          weight: 700,
        });
        body += text(80, 318, "on Cosmos", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          374,
          "What six live chains show about modules, validators and IBC.",
          {
            size: 21,
            fill: C.muted,
          },
        );
        ["Modules", "CometBFT", "Genesis", "IBC clients"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 300, 420 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 280,
          });
        });
        // Stack
        body += box(920, 110, 500, 120, {
          title: "Custom modules",
          sub: "Your business logic",
          titleSize: 22,
          subSize: 15,
          accent: true,
        });
        body += box(920, 250, 500, 110, {
          title: "Standard SDK modules",
          sub: "auth, bank, staking, gov, upgrade, ibc",
          titleSize: 22,
          subSize: 15,
        });
        body += box(920, 380, 500, 90, {
          title: "ABCI 2.0",
          titleSize: 20,
        });
        body += box(920, 490, 500, 110, {
          title: "CometBFT consensus",
          sub: "Validators, blocks, finality",
          titleSize: 22,
          subSize: 15,
        });
        body += text(1490, 640, "IBC to other chains", {
          size: 16,
          fill: C.green,
          anchor: "middle",
        });
        body += path(
          [
            [1422, 305],
            [1490, 305],
            [1490, 610],
          ],
          { color: C.green },
        );
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Module composition
    {
      file: "cosmos-chain-module-composition.webp",
      placement: "What the module lists show",
      alt: "Module composition of six live Cosmos SDK chains: standard modules shared by all six, optional components such as fee grants, packet forwarding, CosmWasm and IBC rate limits, and custom modules such as the dYdX order book and Celestia blob modules",
      svg: () => {
        let body = "";
        const chains = [
          ["Cosmos Hub", 33, "provider, liquid, globalfee"],
          ["Osmosis", 44, "concentratedliquidity, poolmanager, superfluid"],
          ["dYdX", 41, "clob, perpetuals, prices"],
          ["Celestia", 34, "blob, signal, qgb"],
          ["Injective", 42, "exchange, oracle, evm"],
          ["Akash", 39, "deployment, market, escrow"],
        ];
        body += box(80, 200, 1440, 90, {
          title: "Standard on all six",
          sub: "auth · bank · staking · slashing · gov · upgrade · consensus · authz · ibc · transfer · interchainaccounts",
          titleSize: 20,
          subSize: 16,
        });
        chains.forEach(([name, n, custom], i) => {
          const x = 80 + (i % 3) * 490;
          const y = 330 + Math.floor(i / 3) * 210;
          body += box(x, y, 460, 180, {
            kicker: `${n} MODULES`,
            title: name,
            sub: `Chain-specific: ${custom}`,
            titleSize: 24,
            subSize: 16,
            accent: i === 2,
          });
        });
        body += text(
          80,
          800,
          "Optional: feegrant 5/6 · packet-forward middleware 4/6 · CosmWasm 4/6 · tokenfactory 3/6 · IBC rate limits 3/6",
          { size: 17, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Six chains, one framework, different compositions",
          subtitle:
            "Modules reported by each chain's upgrade module, 22 Dec 2026",
          body,
        });
      },
    },
    // 3 ─ IBC trusting periods
    {
      file: "ibc-light-client-trusting-periods.webp",
      placement: "Trusting periods: what 653 live clients show",
      alt: "IBC light client trusting periods across 653 live Tendermint clients: 70% use two-thirds of the unbonding period, 74 use less than half and 12 use 95% or more",
      svg: () => {
        let body = "";
        const rows = [
          [
            "Less than half of unbonding",
            74,
            C.red,
            "Includes 17 under one day: a one-day relayer outage can expire them",
          ],
          [
            "Two-thirds of unbonding",
            457,
            C.green,
            "The Hermes default for Cosmos SDK chains",
          ],
          [
            "Other, 50% to 95%",
            110,
            C.amber,
            "Between the default and the limit",
          ],
          [
            "95% or more of unbonding",
            12,
            C.red,
            "Almost no margin before the unbonding period",
          ],
        ];
        const bx = 560;
        const bw = 820;
        const max = 457;
        rows.forEach(([label, v, col, note], i) => {
          const y = 230 + i * 140;
          body += text(80, y + 34, label, { size: 21, weight: 600 });
          body += text(80, y + 66, note, {
            size: 15,
            fill: C.muted,
            maxWidth: 450,
          });
          body += rect(bx, y, bw, 60, { fill: C.card2 });
          const w = Math.max(18, (v / max) * bw);
          body += rect(bx, y, w, 60, { fill: col, stroke: col });
          body += text(bx + w + 16, y + 40, String(v), {
            size: 26,
            weight: 700,
            fill: col,
          });
        });
        body += text(
          80,
          820,
          "653 Tendermint light clients on the Cosmos Hub, Osmosis, dYdX and Akash. ICS-07 requires trusting period < unbonding period.",
          { size: 16, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "IBC light client trusting periods",
          subtitle:
            "Trusting period as a share of the counterparty's unbonding period",
          body,
        });
      },
    },
    // 4 ─ Hypothetical settlement appchain
    {
      file: "commodity-settlement-appchain-architecture.webp",
      placement: "A Worked Architecture: Commodity Trade Settlement Appchain",
      alt: "Hypothetical commodity trade settlement appchain: membership, receipts and settlement modules, standard Cosmos SDK modules, 10 equal-power member validators and an IBC channel with rate limits for stablecoin payments",
      svg: () => {
        let body = "";
        body += box(80, 190, 1000, 120, {
          kicker: "CUSTOM MODULES",
          title: "membership · receipts · settlement",
          sub: "Member checks in CheckTx; receipt lifecycle; escrow and atomic delivery versus payment",
          titleSize: 22,
          subSize: 15,
          accent: true,
        });
        body += box(80, 330, 1000, 110, {
          kicker: "FRAMEWORK MODULES",
          title:
            "auth · bank · feegrant · gov · upgrade · consensus · ibc · transfer · rate limit",
          titleSize: 19,
        });
        body += box(80, 460, 1000, 110, {
          kicker: "CONSENSUS",
          title: "CometBFT, 10 member validators, equal power",
          sub: "Needs 7 online; tolerates 3 offline",
          titleSize: 21,
          subSize: 15,
        });
        body += box(80, 600, 1000, 110, {
          kicker: "OFF-CHAIN",
          title: "Contracts, prices, documents",
          sub: "Kept off-chain; hashes and references on-chain",
          titleSize: 21,
          subSize: 15,
        });
        body += box(1200, 330, 320, 240, {
          kicker: "IBC",
          title: "Stablecoin chain",
          sub: "ICS-20 transfer over an allowlisted channel with a rate limit; light client trusting ≈ 2/3 of unbonding",
          titleSize: 21,
          subSize: 14,
        });
        body += arrow(1198, 450, 1082, 450, { color: C.green, both: true });
        body += text(80, 780, "Hypothetical example. Not a client project.", {
          size: 16,
          fill: C.muted,
        });
        return frame({
          kicker: K,
          title: "Hypothetical: commodity trade settlement appchain",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-application-specific-blockchain-architecture-cosmos.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Application-specific blockchain architecture on Cosmos: what six live chains show about modules, validators and IBC",
      svg: () => {
        let body = text(80, 190, "Application-specific", {
          size: 50,
          weight: 700,
        });
        body += text(80, 252, "blockchain architecture", {
          size: 50,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          310,
          "What six live Cosmos chains show about modules, validators and IBC",
          {
            size: 21,
            fill: C.muted,
          },
        );
        ["SDK modules", "Validators", "IBC clients"].forEach((l, i) => {
          body += pill(80 + i * 320, 380, l, { size: 15, w: 300 });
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
