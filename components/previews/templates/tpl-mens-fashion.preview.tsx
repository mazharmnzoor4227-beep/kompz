"use client";
import { TplMensFashion } from "@/components/templates/tpl-mens-fashion";
import { useCustomize } from "@/lib/customize";
export function TplMensFashionPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplMensFashion color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
