"use client";
/* Preview wiring for Arc UI (uiarc.dev), MIT licence. The section itself is the exact Arc source. */
import { BlogGrid } from "@/components/arc-blocks/blocks/blog-grid/blog-grid";
import "@/lib/arc-foundation.css";

export interface ArcBlogGridProps {
  /** Extra classes on the root. */
  className?: string;
}

/** A blog index with filters and an in-place reader. */
export function ArcBlogGrid({ className }: ArcBlogGridProps) {
  return (
    <div className={className ? `arc-scope ${className}` : "arc-scope"}>
      <BlogGrid />
    </div>
  );
}
