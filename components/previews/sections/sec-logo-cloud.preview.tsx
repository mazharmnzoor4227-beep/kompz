"use client";
import { SecLogoCloud } from "@/components/sections/sec-logo-cloud";
import { useCustomize } from "@/lib/customize";
export function SecLogoCloudPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <SecLogoCloud color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
