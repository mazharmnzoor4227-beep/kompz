"use client";
/* Preview wiring for Arc UI (uiarc.dev), MIT licence. The section itself is the exact Arc source. */
import { SiteFooter } from "@/components/arc-blocks/blocks/site-footer/site-footer";
import "@/lib/arc-foundation.css";

export interface ArcSiteFooterProps {
  /** Extra classes on the root. */
  className?: string;
}

/** A footer with link columns and a newsletter. */
export function ArcSiteFooter({ className }: ArcSiteFooterProps) {
  return (
    <div className={className ? `arc-scope ${className}` : "arc-scope"}>
      <SiteFooter />
    </div>
  );
}
