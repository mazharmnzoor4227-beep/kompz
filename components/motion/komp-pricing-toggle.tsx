"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { SPRING_LAYOUT } from "@/lib/ease";
import { cn } from "@/lib/utils";

const PLANS = [
  { id: "starter", name: "Starter", monthly: 12, yearly: 9 },
  { id: "studio", name: "Studio", monthly: 29, yearly: 22 },
  { id: "scale", name: "Scale", monthly: 59, yearly: 45 },
];

export interface KompPricingToggleProps {
  /** Accent colour for the highlighted plan. Default: "#2563eb" */
  color?: string;
  /** Scale of the block. Default: 1 */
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

/** Pricing cards with a monthly and yearly toggle. */
export function KompPricingToggle({
  color = "#2563eb",
  size = 1,
  radius = 16,
  speed = 1,
  text = "Kompz",
  className,
}: KompPricingToggleProps) {
  const reduce = useReducedMotion();
  const [yearly, setYearly] = useState(true);
  return (
    <div className={cn("w-full max-w-lg", className)} style={{ transform: `scale(${size})` }}>
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-medium">{text} pricing</p>
        <div className="relative flex rounded-full bg-muted p-1 text-xs">
          {(["Monthly", "Yearly"] as const).map((label) => {
            const on = (label === "Yearly") === yearly;
            return (
              <button key={label} type="button" onClick={() => setYearly(label === "Yearly")} className="relative px-3 py-1">
                {on ? (
                  <motion.span
                    layoutId={reduce ? undefined : "komp-bill"}
                    className="absolute inset-0 rounded-full bg-background shadow-sm"
                    transition={{ ...SPRING_LAYOUT, stiffness: 420 * speed }}
                  />
                ) : null}
                <span className="relative">{label}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="grid gap-2 sm:grid-cols-3">
        {PLANS.map((plan) => (
          <div key={plan.id} className="border border-border bg-card p-3" style={{ borderRadius: radius, outline: plan.id === "studio" ? `2px solid ${color}` : undefined }}>
            <p className="text-xs text-muted-foreground">{plan.name}</p>
            <p className="mt-1 text-2xl font-medium">${yearly ? plan.yearly : plan.monthly}</p>
            <p className="text-[11px] text-muted-foreground">per month</p>
          </div>
        ))}
      </div>
    </div>
  );
}
