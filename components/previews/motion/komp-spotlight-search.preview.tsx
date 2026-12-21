"use client";
import { KompSpotlightSearch } from "@/components/motion/komp-spotlight-search";
import { useCustomize } from "@/lib/customize";
export function KompSpotlightSearchPreview() {
  const c = useCustomize();
  return (
    <div style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <KompSpotlightSearch color={c.color} size={c.size} radius={c.radius} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} />
    </div>
  );
}
