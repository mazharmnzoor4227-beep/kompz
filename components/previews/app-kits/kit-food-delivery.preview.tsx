"use client";
import { KitFoodDelivery } from "@/components/app-kits/kit-food-delivery";
import { useCustomize } from "@/lib/customize";
export function KitFoodDeliveryPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <KitFoodDelivery color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
