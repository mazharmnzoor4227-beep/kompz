"use client";
import { HeroCentredMinimal } from "@/components/heroes/hero-centred-minimal";
import { useCustomize } from "@/lib/customize";
export function HeroCentredMinimalPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <HeroCentredMinimal color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
