"use client";
import { MetricCard } from "@/components/motion/arc-metric-card";
import "@/lib/arc-foundation.css";
export function ArcMetricCardPreview() {
  return (
    <div className="arc-scope" style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <MetricCard label="Weekly installs" value={12840} context="vs last week" change="+12%" />
    </div>
  );
}
