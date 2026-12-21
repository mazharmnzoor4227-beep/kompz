"use client";
import "@/lib/bencho-tokens.css";
import { StackedBars } from "@/components/charts/bencho-stacked-bars";
export function BenchoStackedBarsPreview() {
  return (
    <div className="bencho-scope" style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <StackedBars />
    </div>
  );
}
