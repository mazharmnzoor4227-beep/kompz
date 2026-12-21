"use client";
import { KompRunTimeline } from "@/components/agents/komp-run-timeline";
import { useCustomize } from "@/lib/customize";
export function KompRunTimelinePreview() {
  const c = useCustomize();
  return (
    <div style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <KompRunTimeline color={c.color} size={c.size} radius={c.radius} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} />
    </div>
  );
}
