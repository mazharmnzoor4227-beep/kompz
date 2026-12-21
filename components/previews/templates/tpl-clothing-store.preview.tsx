"use client";
import { TplClothingStore } from "@/components/templates/tpl-clothing-store";
import { useCustomize } from "@/lib/customize";
export function TplClothingStorePreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplClothingStore color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
