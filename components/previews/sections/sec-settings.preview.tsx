"use client";
import { SecSettings } from "@/components/sections/sec-settings";
import { useCustomize } from "@/lib/customize";
export function SecSettingsPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <SecSettings color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
