"use client";
import { TplGaming } from "@/components/templates/tpl-gaming";
import { useCustomize } from "@/lib/customize";
export function TplGamingPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplGaming color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
