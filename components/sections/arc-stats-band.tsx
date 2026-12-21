"use client";
/* Preview wiring for Arc UI (uiarc.dev), MIT licence. The section itself is the exact Arc source. */
import { StatsBand } from "@/components/arc-blocks/blocks/stats-band/stats-band";
import "@/lib/arc-foundation.css";

export interface ArcStatsBandProps {
  /** Extra classes on the root. */
  className?: string;
}

/** Headline numbers that count up in view. */
export function ArcStatsBand({ className }: ArcStatsBandProps) {
  return (
    <div className={className ? `arc-scope ${className}` : "arc-scope"}>
      <StatsBand />
    </div>
  );
}
