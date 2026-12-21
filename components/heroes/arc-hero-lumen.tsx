"use client";
/* Preview wiring for Arc UI (uiarc.dev), MIT licence. The hero itself is the exact Arc source. */
import { HeroSection } from "@/components/arc-blocks/blocks/hero-section/hero-section";
import "@/lib/arc-foundation.css";

export interface ArcHeroLumenProps {
  /** Extra classes on the root. */
  className?: string;
}

/** Dashboard hero over a drifting mesh, copied from Arc UI. */
export function ArcHeroLumen({ className }: ArcHeroLumenProps) {
  return (
    <div className={className ? `arc-scope ${className}` : "arc-scope"}>
      <HeroSection variant="centered" />
    </div>
  );
}
