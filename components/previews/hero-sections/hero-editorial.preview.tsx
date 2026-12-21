"use client";
import { HeroEditorial } from "@/components/heroes/hero-editorial";
import { useCustomize } from "@/lib/customize";
export function HeroEditorialPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <HeroEditorial color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
