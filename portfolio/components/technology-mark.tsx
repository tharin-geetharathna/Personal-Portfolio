import Image from "next/image";
import { Braces, ChartNoAxesCombined, CodeXml, Zap } from "lucide-react";
import { platformGroups, type PlatformTool, type ToolSymbol } from "@/lib/portfolio";

const symbols = {
  inference: Zap,
  api: Braces,
} satisfies Record<ToolSymbol, typeof Zap>;

const stackLogos: Record<string, string> = {
  Express: "express",
  Gemini: "gemini",
  LangChain: "langchain",
  "MongoDB Atlas": "mongodb",
  "shadcn/ui": "shadcn",
  "Tailwind CSS": "tailwindcss",
  Vercel: "vercel",
};

const knownTools = new Map(platformGroups.flatMap((group) => group.tools.map((tool) => [tool.name, tool] as const)));
const forecastingTools = new Set(["XGBoost", "LightGBM", "Prophet", "SARIMA"]);

export function stackTechnology(name: string): PlatformTool {
  return knownTools.get(name) ?? { name, logo: stackLogos[name] };
}

export function TechnologyMark({ tool }: { tool: PlatformTool }) {
  if (tool.logo) {
    return (
      <span className="technology-mark" aria-hidden="true">
        <Image src={`/brands/${tool.logo}.svg`} alt="" width={22} height={22} />
      </span>
    );
  }

  const Icon = tool.symbol ? symbols[tool.symbol] : forecastingTools.has(tool.name) ? ChartNoAxesCombined : CodeXml;
  return <span className="technology-mark technology-symbol" aria-hidden="true"><Icon size={20} strokeWidth={1.7} /></span>;
}
