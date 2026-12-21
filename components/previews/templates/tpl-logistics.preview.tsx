"use client";
import { TplLogistics } from "@/components/templates/tpl-logistics";
import { useCustomize } from "@/lib/customize";
export function TplLogisticsPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplLogistics color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
