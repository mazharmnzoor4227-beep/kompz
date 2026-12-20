"use client";

import { motion, useReducedMotion } from "motion/react";
import { EASE_OUT } from "@/lib/ease";
import { cn } from "@/lib/utils";

const TILES = [
  { id: "a", title: "Live preview", span: "sm:col-span-2" },
  { id: "b", title: "Copy source", span: "" },
  { id: "c", title: "Install", span: "" },
  { id: "d", title: "Agent docs", span: "sm:col-span-2" },
];

export interface KompFeatureBentoProps {
  /** Accent colour for tile highlights. Default: "#2563eb" */
  color?: string;
  /** Scale of the grid. Default: 1 */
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

/** Feature bento grid with hover lift. */
export function KompFeatureBento({
  color = "#2563eb",
  size = 1,
  radius = 16,
  speed = 1,
  text = "Kompz",
  className,
}: KompFeatureBentoProps) {
  const reduce = useReducedMotion();
  return (
    <div className={cn("w-full max-w-lg", className)} style={{ transform: `scale(${size})` }}>
      <p className="mb-3 text-sm font-medium">{text} features</p>
      <div className="grid gap-2 sm:grid-cols-3">
        {TILES.map((tile, index) => (
          <motion.div
            key={tile.id}
            whileHover={reduce ? undefined : { y: -3 }}
            transition={{ duration: 0.18 / speed, ease: EASE_OUT }}
            className={`border border-border bg-card p-4 ${tile.span}`}
            style={{ borderRadius: radius }}
          >
            <span className="mb-6 block size-2 rounded-full" style={{ background: index === 0 ? color : "var(--color-border)" }} />
            <p className="text-sm font-medium">{tile.title}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
