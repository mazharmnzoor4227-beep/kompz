"use client";
import { SecPricingToggle } from "@/components/sections/sec-pricing-toggle";
import { useCustomize } from "@/lib/customize";
export function SecPricingTogglePreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <SecPricingToggle color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
