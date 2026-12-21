"use client";
import { TplRealEstate } from "@/components/templates/tpl-real-estate";
import { useCustomize } from "@/lib/customize";
export function TplRealEstatePreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplRealEstate color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
