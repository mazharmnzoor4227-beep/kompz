"use client";
import { HeroCommand } from "@/components/heroes/hero-command";
import { useCustomize } from "@/lib/customize";
export function HeroCommandPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <HeroCommand color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
