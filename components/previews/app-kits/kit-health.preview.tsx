"use client";
import { KitHealth } from "@/components/app-kits/kit-health";
import { useCustomize } from "@/lib/customize";
export function KitHealthPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <KitHealth color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
