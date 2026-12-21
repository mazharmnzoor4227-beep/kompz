"use client";
import { KompHeroAurora } from "@/components/motion/komp-hero-aurora";
import { useCustomize } from "@/lib/customize";
export function KompHeroAuroraPreview() {
  const c = useCustomize();
  return (
    <div style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <KompHeroAurora color={c.color} size={c.size} radius={c.radius} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} />
    </div>
  );
}
