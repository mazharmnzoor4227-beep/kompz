"use client";
import { TplRestaurant } from "@/components/templates/tpl-restaurant";
import { useCustomize } from "@/lib/customize";
export function TplRestaurantPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplRestaurant color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
