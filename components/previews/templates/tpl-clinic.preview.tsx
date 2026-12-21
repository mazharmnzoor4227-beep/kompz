"use client";
import { TplClinic } from "@/components/templates/tpl-clinic";
import { useCustomize } from "@/lib/customize";
export function TplClinicPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplClinic color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
