"use client";
/* Preview wiring for Arc UI (uiarc.dev), MIT licence. The section itself is the exact Arc source. */
import { ChangelogFeed } from "@/components/arc-blocks/blocks/changelog-feed/changelog-feed";
import "@/lib/arc-foundation.css";

export interface ArcChangelogFeedProps {
  /** Extra classes on the root. */
  className?: string;
}

/** Release notes you can filter and open. */
export function ArcChangelogFeed({ className }: ArcChangelogFeedProps) {
  return (
    <div className={className ? `arc-scope ${className}` : "arc-scope"}>
      <ChangelogFeed />
    </div>
  );
}
