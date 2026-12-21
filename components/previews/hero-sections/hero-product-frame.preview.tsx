"use client";
import { HeroProductFrame } from "@/components/heroes/hero-product-frame";
import { useCustomize } from "@/lib/customize";
export function HeroProductFramePreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <HeroProductFrame color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
