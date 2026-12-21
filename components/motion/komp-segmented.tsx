"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { SPRING_LAYOUT } from "@/lib/ease";
import { cn } from "@/lib/utils";

const OPTIONS = ["Preview", "Usage", "Code"];

export interface KompSegmentedProps {
  /** Accent colour for the active segment. Default: "#2563eb" */
  color?: string;
  /** Scale of the control. Default: 1 */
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

/** Segmented control with a sliding pill. */
export function KompSegmented({
  color = "#2563eb",
  size = 1,
  radius = 16,
  speed = 1,
  text = "Kompz",
  className,
}: KompSegmentedProps) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState("Preview");
  return (
    <div className={cn("flex flex-col items-center gap-3", className)} style={{ transform: `scale(${size})` }}>
      <p className="text-xs text-muted-foreground">{text}</p>
      <div className="relative flex bg-muted p-1" style={{ borderRadius: radius }}>
        {OPTIONS.map((option) => {
          const on = option === active;
          return (
            <button key={option} type="button" onClick={() => setActive(option)} className="relative px-3 py-1.5 text-xs">
              {on ? (
                <motion.span
                  layoutId={reduce ? undefined : "komp-seg"}
                  className="absolute inset-0"
                  style={{ borderRadius: radius - 4, background: color }}
                  transition={{ ...SPRING_LAYOUT, stiffness: 420 * speed }}
                />
              ) : null}
              <span className={`relative ${on ? "text-white" : "text-muted-foreground"}`}>{option}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
