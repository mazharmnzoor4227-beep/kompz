"use client";
import { HeroTiltCard } from "@/components/heroes/hero-tilt-card";
import { useCustomize } from "@/lib/customize";
export function HeroTiltCardPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <HeroTiltCard color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
