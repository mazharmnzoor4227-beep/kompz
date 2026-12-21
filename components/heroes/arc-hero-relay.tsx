"use client";
/* Preview wiring for Arc UI (uiarc.dev), MIT licence. The hero itself is the exact Arc source. */
import { HeroSection } from "@/components/arc-blocks/blocks/hero-section/hero-section";
import "@/lib/arc-foundation.css";

export interface ArcHeroRelayProps {
  /** Extra classes on the root. */
  className?: string;
}

/** Split workflow hero, copied from Arc UI. */
export function ArcHeroRelay({ className }: ArcHeroRelayProps) {
  return (
    <div className={className ? `arc-scope ${className}` : "arc-scope"}>
      <HeroSection variant="split" />
    </div>
  );
}
