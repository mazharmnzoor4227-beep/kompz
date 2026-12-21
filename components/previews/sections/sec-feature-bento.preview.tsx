"use client";
import { SecFeatureBento } from "@/components/sections/sec-feature-bento";
import { useCustomize } from "@/lib/customize";
export function SecFeatureBentoPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <SecFeatureBento color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
