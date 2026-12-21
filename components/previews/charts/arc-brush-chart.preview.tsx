"use client";
import { BrushChart } from "@/components/charts/arc-brush-chart";
import "@/lib/arc-foundation.css";
const data = Array.from({ length: 48 }, (_, i) => ({
  date: Date.UTC(2026, 0, 1) + i * 86400000,
  value: 40 + Math.round(18 * Math.sin(i / 4) + (i % 7) * 2),
}));
export function ArcBrushChartPreview() {
  return (
    <div className="arc-scope" style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <div style={{ width: "min(480px,100%)" }}>
        <BrushChart label="Daily active users" unit="users" data={data} />
      </div>
    </div>
  );
}
