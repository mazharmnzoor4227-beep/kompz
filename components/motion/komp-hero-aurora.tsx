"use client";

import { motion, useReducedMotion } from "motion/react";
import { EASE_OUT } from "@/lib/ease";
import { cn } from "@/lib/utils";

export interface KompHeroAuroraProps {
  /** Accent colour for the primary action. Default: "#2563eb" */
  color?: string;
  /** Scale of the hero. Default: 1 */
  size?: number;
  /** Corner radius in pixels. Default: 16 */
  radius?: number;
  /** Motion speed multiplier. Default: 1 */
  speed?: number;
  /** Headline text. Default: "Kompz" */
  text?: string;
  /** Extra classes on the root. */
  className?: string;
}

/** Premium hero with a slow aurora wash and one primary action. */
export function KompHeroAurora({
  color = "#2563eb",
  size = 1,
  radius = 16,
  speed = 1,
  text = "Kompz",
  className,
}: KompHeroAuroraProps) {
  const reduce = useReducedMotion();
  return (
    <section
      className={cn("relative w-full max-w-lg overflow-hidden border border-border bg-card px-6 py-10", className)}
      style={{ borderRadius: radius, transform: `scale(${size})` }}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -left-10 -top-16 size-48 rounded-full opacity-40 blur-3xl"
        style={{ background: color }}
        animate={reduce ? undefined : { x: [0, 24, 0], y: [0, 12, 0] }}
        transition={reduce ? undefined : { duration: 8 / speed, repeat: Infinity, ease: EASE_OUT }}
      />
      <p className="relative text-xs uppercase tracking-[0.18em] text-muted-foreground">New library</p>
      <h2 className="relative mt-3 max-w-sm text-3xl font-medium tracking-tight">{text} ships motion that feels finished.</h2>
      <p className="relative mt-3 max-w-sm text-sm text-muted-foreground">Copy the source, keep the springs, and install one component at a time.</p>
      <button type="button" className="relative mt-6 rounded-full px-4 py-2 text-sm font-medium text-white" style={{ background: color }}>
        Browse components
      </button>
    </section>
  );
}
