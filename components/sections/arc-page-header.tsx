"use client";
/* Preview wiring for Arc UI (uiarc.dev), MIT licence. The section itself is the exact Arc source. */
import { PageHeader } from "@/components/arc-blocks/blocks/page-header/page-header";
import "@/lib/arc-foundation.css";

export interface ArcPageHeaderProps {
  /** Extra classes on the root. */
  className?: string;
}

/** A project header that folds as you scroll. */
export function ArcPageHeader({ className }: ArcPageHeaderProps) {
  return (
    <div className={className ? `arc-scope ${className}` : "arc-scope"}>
      <PageHeader />
    </div>
  );
}
