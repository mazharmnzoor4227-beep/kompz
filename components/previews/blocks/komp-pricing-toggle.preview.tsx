"use client";
import { KompPricingToggle } from "@/components/motion/komp-pricing-toggle";
import { useCustomize } from "@/lib/customize";
export function KompPricingTogglePreview() {
  const c = useCustomize();
  return (
    <div style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <KompPricingToggle color={c.color} size={c.size} radius={c.radius} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} />
    </div>
  );
}
