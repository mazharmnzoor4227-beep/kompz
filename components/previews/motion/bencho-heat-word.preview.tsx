"use client";
import "@/lib/bencho-tokens.css";
import { HeatWord } from "@/components/motion/bencho-heat-word";
export function BenchoHeatWordPreview() {
  return (
    <div className="bencho-scope" style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <HeatWord />
    </div>
  );
}
