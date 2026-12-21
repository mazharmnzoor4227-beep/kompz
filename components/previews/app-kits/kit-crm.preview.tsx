"use client";
import { KitCrm } from "@/components/app-kits/kit-crm";
import { useCustomize } from "@/lib/customize";
export function KitCrmPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <KitCrm color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
