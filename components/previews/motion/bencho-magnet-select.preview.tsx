"use client";
import "@/lib/bencho-tokens.css";
import { MagneticSelect } from "@/components/motion/bencho-magnet-select";
export function BenchoMagnetSelectPreview() {
  return (
    <div className="bencho-scope" style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <MagneticSelect />
    </div>
  );
}
