"use client";
import { TplCafe } from "@/components/templates/tpl-cafe";
import { useCustomize } from "@/lib/customize";
export function TplCafePreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplCafe color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
