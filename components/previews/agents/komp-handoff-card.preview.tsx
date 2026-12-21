"use client";
import { KompHandoffCard } from "@/components/agents/komp-handoff-card";
import { useCustomize } from "@/lib/customize";
export function KompHandoffCardPreview() {
  const c = useCustomize();
  return (
    <div style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <KompHandoffCard color={c.color} size={c.size} radius={c.radius} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} />
    </div>
  );
}
