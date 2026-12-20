"use client";
import "@/lib/bencho-tokens.css";
import { BudgetDonut } from "@/components/charts/bencho-budget-donut";
export function BenchoBudgetDonutPreview() {
  return (
    <div className="bencho-scope" style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <BudgetDonut />
    </div>
  );
}
