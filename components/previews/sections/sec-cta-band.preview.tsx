"use client";
import { SecCtaBand } from "@/components/sections/sec-cta-band";
import { useCustomize } from "@/lib/customize";
export function SecCtaBandPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <SecCtaBand color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
