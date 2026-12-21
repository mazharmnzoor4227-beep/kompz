"use client";
/* Preview wiring for Arc UI (uiarc.dev), MIT licence. The section itself is the exact Arc source. */
import { FaqSection } from "@/components/arc-blocks/blocks/faq-section/faq-section";
import "@/lib/arc-foundation.css";

export interface ArcFaqSectionProps {
  /** Extra classes on the root. */
  className?: string;
}

/** FAQ accordion, topic rail or searchable list. */
export function ArcFaqSection({ className }: ArcFaqSectionProps) {
  return (
    <div className={className ? `arc-scope ${className}` : "arc-scope"}>
      <FaqSection />
    </div>
  );
}
