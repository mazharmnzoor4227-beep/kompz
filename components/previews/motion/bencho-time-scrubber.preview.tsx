"use client";
import "@/lib/bencho-tokens.css";
import { Scrub } from "@/components/motion/bencho-time-scrubber";
export function BenchoTimeScrubberPreview() {
  return (
    <div className="bencho-scope" style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <Scrub />
    </div>
  );
}
