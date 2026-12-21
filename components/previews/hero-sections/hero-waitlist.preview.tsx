"use client";
import { HeroWaitlist } from "@/components/heroes/hero-waitlist";
import { useCustomize } from "@/lib/customize";
export function HeroWaitlistPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <HeroWaitlist color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
