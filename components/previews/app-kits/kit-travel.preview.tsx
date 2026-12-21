"use client";
import { KitTravel } from "@/components/app-kits/kit-travel";
import { useCustomize } from "@/lib/customize";
export function KitTravelPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <KitTravel color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
