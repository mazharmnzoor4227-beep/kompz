"use client";
import { HeroCountdown } from "@/components/heroes/hero-countdown";
import { useCustomize } from "@/lib/customize";
export function HeroCountdownPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <HeroCountdown color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
