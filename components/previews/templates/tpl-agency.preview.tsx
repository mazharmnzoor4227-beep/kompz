"use client";
import { TplAgency } from "@/components/templates/tpl-agency";
import { useCustomize } from "@/lib/customize";
export function TplAgencyPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplAgency color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
