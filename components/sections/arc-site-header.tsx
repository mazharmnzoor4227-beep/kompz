"use client";
/* Preview wiring for Arc UI (uiarc.dev), MIT licence. The section itself is the exact Arc source. */
import { SiteHeader } from "@/components/arc-blocks/blocks/site-header/site-header";
import "@/lib/arc-foundation.css";

export interface ArcSiteHeaderProps {
  /** Extra classes on the root. */
  className?: string;
}

/** A sticky header with a mega menu and mobile sheet. */
export function ArcSiteHeader({ className }: ArcSiteHeaderProps) {
  return (
    <div className={className ? `arc-scope ${className}` : "arc-scope"}>
      <SiteHeader />
    </div>
  );
}
