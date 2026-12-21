"use client";
import { SlopeChart } from "@/components/charts/arc-slope-chart";
import "@/lib/arc-foundation.css";
export function ArcSlopeChartPreview() {
  return (
    <div className="arc-scope" style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <div style={{ width: "min(420px,100%)" }}>
        <SlopeChart
          label="Conversion by channel"
          startLabel="Q1"
          endLabel="Q2"
          highlightKey="search"
          data={[
            { key: "search", label: "Search", start: 3.2, end: 4.1 },
            { key: "direct", label: "Direct", start: 2.4, end: 2.2 },
            { key: "social", label: "Social", start: 1.8, end: 2.6 },
            { key: "email", label: "Email", start: 2.9, end: 3.4 },
          ]}
        />
      </div>
    </div>
  );
}
