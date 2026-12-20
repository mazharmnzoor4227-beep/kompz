"use client";
import { Countdown } from "@/components/motion/arc-countdown";
import "@/lib/arc-foundation.css";
export function ArcCountdownPreview() {
  return (
    <div className="arc-scope" style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <Countdown label="Launch in" target="2027-01-15T00:00:00Z" />
    </div>
  );
}
