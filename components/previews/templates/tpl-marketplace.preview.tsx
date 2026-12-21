"use client";
import { TplMarketplace } from "@/components/templates/tpl-marketplace";
import { useCustomize } from "@/lib/customize";
export function TplMarketplacePreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplMarketplace color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
