"use client";
import { TplHotel } from "@/components/templates/tpl-hotel";
import { useCustomize } from "@/lib/customize";
export function TplHotelPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplHotel color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
