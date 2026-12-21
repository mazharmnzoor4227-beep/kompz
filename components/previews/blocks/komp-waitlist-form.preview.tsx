"use client";
import { KompWaitlistForm } from "@/components/motion/komp-waitlist-form";
import { useCustomize } from "@/lib/customize";
export function KompWaitlistFormPreview() {
  const c = useCustomize();
  return (
    <div style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <KompWaitlistForm color={c.color} size={c.size} radius={c.radius} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} />
    </div>
  );
}
