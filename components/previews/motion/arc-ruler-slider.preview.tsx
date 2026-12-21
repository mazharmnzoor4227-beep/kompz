"use client";
import { RulerSlider } from "@/components/motion/arc-ruler-slider";
import "@/lib/arc-foundation.css";
export function ArcRulerSliderPreview() {
  return (
    <div className="arc-scope" style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <div style={{ width: "min(360px,100%)" }}>
        <RulerSlider label="Exposure" defaultValue={40} />
      </div>
    </div>
  );
}
