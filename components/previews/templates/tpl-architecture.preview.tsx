"use client";
import { TplArchitecture } from "@/components/templates/tpl-architecture";
import { useCustomize } from "@/lib/customize";
export function TplArchitecturePreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplArchitecture color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
