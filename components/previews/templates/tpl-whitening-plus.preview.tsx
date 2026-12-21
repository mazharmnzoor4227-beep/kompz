"use client";
import { TplWhiteningPlus } from "@/components/templates/tpl-whitening-plus";
import { useCustomize } from "@/lib/customize";
export function TplWhiteningPlusPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplWhiteningPlus color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
