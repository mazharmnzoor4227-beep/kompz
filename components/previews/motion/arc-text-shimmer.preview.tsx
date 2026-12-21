"use client";
import { TextShimmer } from "@/components/motion/arc-text-shimmer";
import "@/lib/arc-foundation.css";
export function ArcTextShimmerPreview() {
  return (
    <div className="arc-scope" style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <TextShimmer>Premium motion, ready to copy</TextShimmer>
    </div>
  );
}
