"use client";
/* Preview wiring for Arc UI (uiarc.dev), MIT licence. The section itself is the exact Arc source. */
import { PlanComparison } from "@/components/arc-blocks/blocks/plan-comparison/plan-comparison";
import "@/lib/arc-foundation.css";

export interface ArcPlanComparisonProps {
  /** Extra classes on the root. */
  className?: string;
}

/** Plan differences across billing periods. */
export function ArcPlanComparison({ className }: ArcPlanComparisonProps) {
  return (
    <div className={className ? `arc-scope ${className}` : "arc-scope"}>
      <PlanComparison />
    </div>
  );
}
