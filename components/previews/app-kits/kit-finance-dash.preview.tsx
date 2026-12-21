"use client";
import { KitFinanceDash } from "@/components/app-kits/kit-finance-dash";
import { useCustomize } from "@/lib/customize";
export function KitFinanceDashPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <KitFinanceDash color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
