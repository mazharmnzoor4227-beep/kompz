"use client";
import { KompSegmented } from "@/components/motion/komp-segmented";
import { useCustomize } from "@/lib/customize";
export function KompSegmentedPreview() {
  const c = useCustomize();
  return (
    <div style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <KompSegmented color={c.color} size={c.size} radius={c.radius} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} />
    </div>
  );
}
