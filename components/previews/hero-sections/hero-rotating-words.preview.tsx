"use client";
import { HeroRotatingWords } from "@/components/heroes/hero-rotating-words";
import { useCustomize } from "@/lib/customize";
export function HeroRotatingWordsPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <HeroRotatingWords color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
