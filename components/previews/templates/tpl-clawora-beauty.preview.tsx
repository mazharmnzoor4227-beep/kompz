"use client";
import { TplClaworaBeauty } from "@/components/templates/tpl-clawora-beauty";
import { useCustomize } from "@/lib/customize";
export function TplClaworaBeautyPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplClaworaBeauty color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
