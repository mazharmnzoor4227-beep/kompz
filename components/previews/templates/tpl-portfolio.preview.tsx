"use client";
import { TplPortfolio } from "@/components/templates/tpl-portfolio";
import { useCustomize } from "@/lib/customize";
export function TplPortfolioPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplPortfolio color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
