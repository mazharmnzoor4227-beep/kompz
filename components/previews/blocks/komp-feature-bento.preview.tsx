"use client";
import { KompFeatureBento } from "@/components/motion/komp-feature-bento";
import { useCustomize } from "@/lib/customize";
export function KompFeatureBentoPreview() {
  const c = useCustomize();
  return (
    <div style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <KompFeatureBento color={c.color} size={c.size} radius={c.radius} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} />
    </div>
  );
}
