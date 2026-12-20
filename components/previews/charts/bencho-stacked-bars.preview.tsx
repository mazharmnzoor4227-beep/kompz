"use client";
import { StackedBars } from "@/components/charts/bencho-stacked-bars";
export function BenchoStackedBarsPreview() {
  return (
    <div style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <StackedBars />
    </div>
  );
}
