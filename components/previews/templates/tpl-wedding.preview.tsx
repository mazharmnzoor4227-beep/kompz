"use client";
import { TplWedding } from "@/components/templates/tpl-wedding";
import { useCustomize } from "@/lib/customize";
export function TplWeddingPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplWedding color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
