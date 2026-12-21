"use client";
import { TplFoodDelivery } from "@/components/templates/tpl-food-delivery";
import { useCustomize } from "@/lib/customize";
export function TplFoodDeliveryPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplFoodDelivery color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
