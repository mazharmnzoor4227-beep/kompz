"use client";
import "@/lib/bencho-tokens.css";
import { AsciiWake } from "@/components/motion/bencho-ascii-wake";
export function BenchoAsciiWakePreview() {
  return (
    <div className="bencho-scope" style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <AsciiWake />
    </div>
  );
}
