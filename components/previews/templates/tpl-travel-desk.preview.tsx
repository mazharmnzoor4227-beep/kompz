"use client";
import { TplTravelDesk } from "@/components/templates/tpl-travel-desk";
import { useCustomize } from "@/lib/customize";
export function TplTravelDeskPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplTravelDesk color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
