"use client";
import { SlotText } from "@/components/motion/arc-slot-text";
import "@/lib/arc-foundation.css";
export function ArcSlotTextPreview() {
  return (
    <div className="arc-scope" style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <SlotText value={12840} />
    </div>
  );
}
