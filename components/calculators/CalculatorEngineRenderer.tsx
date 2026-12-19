import dynamic from "next/dynamic";

import {
  getCalculatorEngineType,
  type CalculatorData,
  type CalculatorEngineType,
} from "@/lib/calculators";

/* =========================================================
   Lazy-loaded Calculator Engines
========================================================= */

const BlockchainGasCalculator = dynamic(
  () => import("./engines/BlockchainGasCalculator"),
);

const DefiYieldCalculator = dynamic(
  () => import("./engines/DefiYieldCalculator"),
);

const NFTRarityCalculator = dynamic(
  () => import("./engines/NFTRarityCalculator"),
);

const ExchangeVolumeCalculator = dynamic(
  () => import("./engines/ExchangeVolumeCalculator"),
);

const EthereumGasCalculator = dynamic(
  () => import("./engines/EthereumGasCalculator"),
);

const SupplyChainROICalculator = dynamic(
  () => import("./engines/SupplyChainROICalculator"),
);

const TokenEconomicsSimulator = dynamic(
  () => import("./engines/TokenEconomicsSimulator"),
);

/* =========================================================
   Props
========================================================= */

type CalculatorEngineRendererProps = {
  calculator: CalculatorData;
};

/* =========================================================
   Main Renderer
========================================================= */

export default function CalculatorEngineRenderer({
  calculator,
}: CalculatorEngineRendererProps) {
  const engineType = getCalculatorEngineType(calculator.slug);

  if (!engineType) {
    return <UnsupportedCalculatorEngine title={calculator.title} />;
  }

  // The tool panel heading uses the calculator's short name (the part before
  // " — "); the full SEO title is already the page's H1 and <title>.
  return renderCalculatorEngine(
    engineType,
    calculator.title.split(/\s[—–]\s/)[0],
  );
}

/* =========================================================
   Engine Resolver
========================================================= */

function renderCalculatorEngine(
  engineType: NonNullable<CalculatorEngineType>,
  title: string,
) {
  switch (engineType) {
    case "blockchain-gas":
      return <BlockchainGasCalculator title={title} />;

    case "defi-yield":
      return <DefiYieldCalculator title={title} />;

    case "nft-rarity":
      return <NFTRarityCalculator title={title} />;

    case "exchange-volume":
      return <ExchangeVolumeCalculator title={title} />;

    case "ethereum-gas":
      return <EthereumGasCalculator title={title} />;

    case "supply-chain-roi":
      return <SupplyChainROICalculator title={title} />;

    case "token-economics":
      return <TokenEconomicsSimulator title={title} />;
  }
}

/* =========================================================
   Unsupported State
========================================================= */

function UnsupportedCalculatorEngine({ title }: { title: string }) {
  return (
    <div className="rounded-[2rem] border border-amber-400/20 bg-amber-400/10 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.12)] sm:p-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-amber-400/20 bg-amber-400/10 text-lg font-black text-amber-300">
          !
        </span>

        <div>
          <p className="text-xs font-black uppercase tracking-[0.18em] text-amber-300">
            Calculator unavailable
          </p>

          <h2 className="mt-3 text-2xl font-black text-white">{title}</h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            The interactive engine for this resource has not been configured.
            Check the calculator slug and confirm that its engine component
            exists.
          </p>
        </div>
      </div>
    </div>
  );
}
