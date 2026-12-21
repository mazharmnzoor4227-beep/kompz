"use client";
/* Preview wiring for Arc UI (uiarc.dev), MIT licence. The section itself is the exact Arc source. */
import { CtaSection } from "@/components/arc-blocks/blocks/cta-section/cta-section";
import "@/lib/arc-foundation.css";

export interface ArcCtaSectionProps {
  /** Extra classes on the root. */
  className?: string;
}

/** A closing call to action in three layouts. */
export function ArcCtaSection({ className }: ArcCtaSectionProps) {
  return (
    <div className={className ? `arc-scope ${className}` : "arc-scope"}>
      <CtaSection />
    </div>
  );
}
