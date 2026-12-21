"use client";
import { TplDevtools } from "@/components/templates/tpl-devtools";
import { useCustomize } from "@/lib/customize";
export function TplDevtoolsPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplDevtools color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
