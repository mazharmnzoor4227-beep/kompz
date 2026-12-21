"use client";
/* Preview wiring for Arc UI (uiarc.dev), MIT licence. The section itself is the exact Arc source. */
import { EmptyStates } from "@/components/arc-blocks/blocks/empty-states/empty-states";
import "@/lib/arc-foundation.css";

export interface ArcEmptyStatesProps {
  /** Extra classes on the root. */
  className?: string;
}

/** Empty states whose illustration morphs by tab. */
export function ArcEmptyStates({ className }: ArcEmptyStatesProps) {
  return (
    <div className={className ? `arc-scope ${className}` : "arc-scope"}>
      <EmptyStates />
    </div>
  );
}
