"use client";
import { TplFashionHouse } from "@/components/templates/tpl-fashion-house";
import { useCustomize } from "@/lib/customize";
export function TplFashionHousePreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplFashionHouse color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
