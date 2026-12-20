"use client";
import { WaffleChart } from "@/components/charts/arc-waffle-chart";
import "@/lib/arc-foundation.css";
export function ArcWaffleChartPreview() {
  return (
    <div className="arc-scope" style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <div style={{ width: "min(420px,100%)" }}>
        <WaffleChart
          label="Traffic sources"
          unit="visits"
          data={[
            { key: "search", label: "Search", value: 46 },
            { key: "direct", label: "Direct", value: 28 },
            { key: "social", label: "Social", value: 16 },
            { key: "other", label: "Other", value: 10 },
          ]}
        />
      </div>
    </div>
  );
}
