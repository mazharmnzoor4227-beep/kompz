"use client";
import { HeroGlass } from "@/components/heroes/hero-glass";
import { useCustomize } from "@/lib/customize";
export function HeroGlassPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <HeroGlass color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
