"use client";

import { motion, useReducedMotion } from "motion/react";
import { EASE_OUT } from "@/lib/ease";
import { cn } from "@/lib/utils";

const STEPS = [
  { id: "plan", label: "Plan the change" },
  { id: "search", label: "Search the repo" },
  { id: "edit", label: "Edit three files" },
  { id: "check", label: "Run checks" },
];

export interface KompRunTimelineProps {
  /** Accent colour for the active step. Default: "#2563eb" */
  color?: string;
  /** Scale of the timeline. Default: 1 */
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

/** Agent run timeline with staggered step reveals. */
export function KompRunTimeline({
  color = "#2563eb",
  size = 1,
  radius = 16,
  speed = 1,
  text = "Kompz",
  className,
}: KompRunTimelineProps) {
  const reduce = useReducedMotion();
  return (
    <ol
      className={cn("w-full max-w-sm border border-border bg-card p-4", className)}
      style={{ borderRadius: radius, transform: `scale(${size})` }}
    >
      <li className="mb-3 text-sm font-medium">{text} run</li>
      {STEPS.map((step, index) => (
        <motion.li
          key={step.id}
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 / speed, delay: reduce ? 0 : index * 0.06, ease: EASE_OUT }}
          className="flex items-start gap-3 py-1.5"
        >
          <span className="mt-1 size-2.5 rounded-full" style={{ background: index < 3 ? color : "var(--color-border)" }} />
          <span className="text-sm">{step.label}</span>
        </motion.li>
      ))}
    </ol>
  );
}
