"use client";
import { Ridgeline } from "@/components/charts/arc-ridgeline";
import "@/lib/arc-foundation.css";
const series = [
  { id: "mon", label: "Mon", values: [12, 14, 15, 18, 19, 21, 22, 24] },
  { id: "tue", label: "Tue", values: [10, 13, 16, 17, 18, 20, 23, 25] },
  { id: "wed", label: "Wed", values: [11, 12, 14, 16, 19, 22, 23, 26] },
  { id: "thu", label: "Thu", values: [9, 13, 15, 18, 20, 21, 24, 27] },
];
export function ArcRidgelinePreview() {
  return (
    <div className="arc-scope" style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <div style={{ width: "min(460px,100%)" }}>
        <Ridgeline label="Daily highs" unit="C" series={series} />
      </div>
    </div>
  );
}
