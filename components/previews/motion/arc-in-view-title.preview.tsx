"use client";
import { InViewTitle } from "@/components/motion/arc-in-view-title";
import "@/lib/arc-foundation.css";
export function ArcInViewTitlePreview() {
  return (
    <div className="arc-scope" style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <InViewTitle text="Built to move" />
    </div>
  );
}
