"use client";
import { HeroSearch } from "@/components/heroes/hero-search";
import { useCustomize } from "@/lib/customize";
export function HeroSearchPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <HeroSearch color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
