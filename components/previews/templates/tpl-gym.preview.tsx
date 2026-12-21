"use client";
import { TplGym } from "@/components/templates/tpl-gym";
import { useCustomize } from "@/lib/customize";
export function TplGymPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplGym color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
