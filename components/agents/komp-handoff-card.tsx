"use client";

import { motion, useReducedMotion } from "motion/react";
import { EASE_OUT } from "@/lib/ease";
import { cn } from "@/lib/utils";

export interface KompHandoffCardProps {
  /** Accent colour for the handoff rail. Default: "#2563eb" */
  color?: string;
  /** Scale of the card. Default: 1 */
  size?: number;
  /** Corner radius in pixels. Default: 16 */
  radius?: number;
  /** Motion speed multiplier. Default: 1 */
  speed?: number;
  /** Heading text. Default: "Kompz" */
  text?: string;
  /** Extra classes on the root. */
  className?: string;
}

/** Multi-agent handoff card with a travelling pulse. */
export function KompHandoffCard({
  color = "#2563eb",
  size = 1,
  radius = 16,
  speed = 1,
  text = "Kompz",
  className,
}: KompHandoffCardProps) {
  const reduce = useReducedMotion();
  return (
    <div
      className={cn("w-full max-w-sm border border-border bg-card p-4", className)}
      style={{ borderRadius: radius, transform: `scale(${size})` }}
    >
      <p className="text-sm font-medium">{text} handoff</p>
      <div className="mt-4 flex items-center gap-3">
        <span className="rounded-full bg-muted px-3 py-1 text-xs">Research</span>
        <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-muted">
          <motion.span
            className="absolute inset-y-0 w-1/3 rounded-full"
            style={{ background: color }}
            animate={reduce ? { x: "80%" } : { x: ["-20%", "220%"] }}
            transition={reduce ? { duration: 0 } : { duration: 1.4 / speed, repeat: Infinity, ease: EASE_OUT }}
          />
        </div>
        <span className="rounded-full px-3 py-1 text-xs text-white" style={{ background: color }}>Writer</span>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">Sources packed. Drafting the reply.</p>
    </div>
  );
}
