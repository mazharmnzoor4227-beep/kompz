"use client";
import { HeroOrbit } from "@/components/heroes/hero-orbit";
import { useCustomize } from "@/lib/customize";
export function HeroOrbitPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <HeroOrbit color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
