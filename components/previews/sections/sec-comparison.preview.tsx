"use client";
import { SecComparison } from "@/components/sections/sec-comparison";
import { useCustomize } from "@/lib/customize";
export function SecComparisonPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <SecComparison color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
