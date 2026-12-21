"use client";
import { TplCharity } from "@/components/templates/tpl-charity";
import { useCustomize } from "@/lib/customize";
export function TplCharityPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplCharity color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
