"use client";
import { KitShop } from "@/components/app-kits/kit-shop";
import { useCustomize } from "@/lib/customize";
export function KitShopPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <KitShop color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
