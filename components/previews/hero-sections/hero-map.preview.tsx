"use client";
import { HeroMap } from "@/components/heroes/hero-map";
import { useCustomize } from "@/lib/customize";
export function HeroMapPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <HeroMap color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
