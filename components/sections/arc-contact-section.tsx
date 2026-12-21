"use client";
/* Preview wiring for Arc UI (uiarc.dev), MIT licence. The section itself is the exact Arc source. */
import { ContactSection } from "@/components/arc-blocks/blocks/contact-section/contact-section";
import "@/lib/arc-foundation.css";

export interface ArcContactSectionProps {
  /** Extra classes on the root. */
  className?: string;
}

/** A contact form that morphs into a confirmation. */
export function ArcContactSection({ className }: ArcContactSectionProps) {
  return (
    <div className={className ? `arc-scope ${className}` : "arc-scope"}>
      <ContactSection />
    </div>
  );
}
