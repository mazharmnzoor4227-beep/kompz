"use client";
import { HeroPricing } from "@/components/heroes/hero-pricing";
import { useCustomize } from "@/lib/customize";
export function HeroPricingPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <HeroPricing color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
