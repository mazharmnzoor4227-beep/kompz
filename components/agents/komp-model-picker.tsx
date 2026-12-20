"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { SPRING_LAYOUT } from "@/lib/ease";
import { cn } from "@/lib/utils";

const MODELS = [
  { id: "fast", name: "Fast", badge: "Low latency" },
  { id: "smart", name: "Smart", badge: "Best quality" },
  { id: "cheap", name: "Lite", badge: "Lower cost" },
];

export interface KompModelPickerProps {
  /** Accent colour for the selected model. Default: "#2563eb" */
  color?: string;
  /** Scale of the picker. Default: 1 */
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

/** Model picker with badges and a sliding highlight. */
export function KompModelPicker({
  color = "#2563eb",
  size = 1,
  radius = 16,
  speed = 1,
  text = "Kompz",
  className,
}: KompModelPickerProps) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState("smart");
  return (
    <div className={cn("w-full max-w-sm", className)} style={{ transform: `scale(${size})` }}>
      <p className="mb-2 text-sm font-medium">{text} models</p>
      <div className="grid gap-2">
        {MODELS.map((model) => {
          const selected = model.id === active;
          return (
            <button
              key={model.id}
              type="button"
              onClick={() => setActive(model.id)}
              className="relative flex items-center justify-between border border-border bg-card px-3 py-2.5 text-left"
              style={{ borderRadius: radius }}
            >
              {selected ? (
                <motion.span
                  layoutId={reduce ? undefined : "komp-model"}
                  className="absolute inset-0"
                  style={{ borderRadius: radius, boxShadow: `inset 0 0 0 2px ${color}` }}
                  transition={{ ...SPRING_LAYOUT, stiffness: 420 * speed }}
                />
              ) : null}
              <span className="relative text-sm font-medium">{model.name}</span>
              <span className="relative rounded-full bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">{model.badge}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
