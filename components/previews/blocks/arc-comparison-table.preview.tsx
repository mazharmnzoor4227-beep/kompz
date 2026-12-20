"use client";
import { ComparisonTable } from "@/components/motion/arc-comparison-table";
import "@/lib/arc-foundation.css";
export function ArcComparisonTablePreview() {
  return (
    <div className="arc-scope" style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <div style={{ width: "min(520px,100%)" }}>
        <ComparisonTable />
      </div>
    </div>
  );
}
