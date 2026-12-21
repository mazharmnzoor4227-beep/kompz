"use client";
import { HeroDashboard } from "@/components/heroes/hero-dashboard";
import { useCustomize } from "@/lib/customize";
export function HeroDashboardPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <HeroDashboard color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
