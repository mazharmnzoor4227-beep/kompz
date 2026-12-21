"use client";
import { KitSettings } from "@/components/app-kits/kit-settings";
import { useCustomize } from "@/lib/customize";
export function KitSettingsPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <KitSettings color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
