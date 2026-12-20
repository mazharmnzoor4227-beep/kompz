"use client";

import { motion, useReducedMotion } from "motion/react";
import { EASE_OUT } from "@/lib/ease";
import { cn } from "@/lib/utils";

const STATS = [
  { label: "Components", value: "370+" },
  { label: "Install", value: "1 line" },
  { label: "License", value: "MIT" },
];

export interface KompHeroStatsProps {
  /** Accent colour for the stats band. Default: "#2563eb" */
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

/** Hero with a stats band that rises in. */
export function KompHeroStats({
  color = "#2563eb",
  size = 1,
  radius = 16,
  speed = 1,
  text = "Kompz",
  className,
}: KompHeroStatsProps) {
  const reduce = useReducedMotion();
  return (
    <section
      className={cn("w-full max-w-lg border border-border bg-card px-6 py-8", className)}
      style={{ borderRadius: radius, transform: `scale(${size})` }}
    >
      <h2 className="text-3xl font-medium tracking-tight">{text} for product teams.</h2>
      <p className="mt-2 text-sm text-muted-foreground">Animated React components with live previews and copy-paste source.</p>
      <div className="mt-6 grid grid-cols-3 gap-2">
        {STATS.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 / speed, delay: reduce ? 0 : index * 0.05, ease: EASE_OUT }}
            className="rounded-xl bg-muted px-3 py-3"
          >
            <p className="text-lg font-medium" style={{ color }}>{stat.value}</p>
            <p className="text-[11px] text-muted-foreground">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
