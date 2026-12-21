"use client";
import { TplLaw } from "@/components/templates/tpl-law";
import { useCustomize } from "@/lib/customize";
export function TplLawPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplLaw color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
