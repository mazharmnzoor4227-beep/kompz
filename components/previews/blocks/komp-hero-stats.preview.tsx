"use client";
import { KompHeroStats } from "@/components/motion/komp-hero-stats";
import { useCustomize } from "@/lib/customize";
export function KompHeroStatsPreview() {
  const c = useCustomize();
  return (
    <div style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <KompHeroStats color={c.color} size={c.size} radius={c.radius} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} />
    </div>
  );
}
