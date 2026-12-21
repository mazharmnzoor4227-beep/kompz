"use client";
import { HeroGridSpotlight } from "@/components/heroes/hero-grid-spotlight";
import { useCustomize } from "@/lib/customize";
export function HeroGridSpotlightPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <HeroGridSpotlight color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
