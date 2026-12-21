"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { EASE_OUT, SPRING_LAYOUT } from "@/lib/ease";
import { useMessages } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const odometerPricingMessages = {
  monthly: "Monthly",
  yearly: "Yearly",
  save: "Save 20%",
  choose: "Choose plan",
};

const PLANS = [
  { name: "Studio", monthly: 18, yearly: 14, note: "One seat, all primitives" },
  { name: "Atelier", monthly: 36, yearly: 29, note: "Team library and tokens", featured: true },
  { name: "House", monthly: 72, yearly: 58, note: "Private registry access" },
];

export interface OdometerPricingProps {
  /** Accent colour for the highlighted tier. Default: "#3f6212" */
  color?: string;
  /** Scale of the block. Default: 1 */
  size?: number;
  /** Corner radius of cards in pixels. Default: 20 */
  radius?: number;
  /** Motion speed multiplier. Default: 1 */
  speed?: number;
  /** Heading above the plans. Default: "Simple pricing" */
  text?: string;
  /** Extra classes on the root. */
  className?: string;
  /** Translated labels. */
  labels?: Partial<typeof odometerPricingMessages>;
}

function Digit({ value, reduce, speed }: { value: string; reduce: boolean | null; speed: number }) {
  const n = Number(value);
  return (
    <span className="relative inline-block h-[1.1em] w-[0.62em] overflow-hidden align-bottom">
      <motion.span
        className="absolute left-0 top-0 flex flex-col"
        animate={{ y: `${-n * 1.1}em` }}
        transition={reduce ? { duration: 0 } : { duration: 0.35 / speed, ease: EASE_OUT }}
      >
        {["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"].map((digit) => (
          <span key={digit} className="h-[1.1em] leading-[1.1em]">
            {digit}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

/** Monthly/yearly switcher with rolling price digits, a savings badge, and a raised featured tier. */
export function OdometerPricing({
  color = "#3f6212",
  size = 1,
  radius = 20,
  speed = 1,
  text = "Simple pricing",
  className,
  labels,
}: OdometerPricingProps) {
  const t = useMessages("odometerPricing", odometerPricingMessages, labels);
  const reduce = useReducedMotion();
  const [yearly, setYearly] = useState(false);

  return (
    <div
      className={cn("w-full max-w-xl overflow-hidden bg-[#fbfaf7] p-4 text-[#1c1917]", className)}
      style={{ transform: `scale(${size})`, transformOrigin: "center" }}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="font-serif text-xl">{text}</h3>
        <div className="relative flex rounded-full bg-[#efeae1] p-1 text-xs">
          <motion.span
            className="absolute inset-y-1 w-[calc(50%-4px)] rounded-full bg-white shadow-sm"
            animate={{ x: yearly ? "100%" : "0%" }}
            transition={reduce ? { duration: 0.16 } : SPRING_LAYOUT}
          />
          <button type="button" onClick={() => setYearly(false)} className="relative z-10 px-3 py-1">
            {t("monthly")}
          </button>
          <button type="button" onClick={() => setYearly(true)} className="relative z-10 px-3 py-1">
            {t("yearly")}
          </button>
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        {PLANS.map((plan) => {
          const price = String(yearly ? plan.yearly : plan.monthly).padStart(2, "0");
          return (
            <article
              key={plan.name}
              className={cn("border p-4", plan.featured ? "bg-[#f4f7ee] shadow-[0_18px_30px_-24px_rgba(63,98,18,0.7)]" : "bg-white")}
              style={{
                borderRadius: radius,
                borderColor: plan.featured ? color : "rgba(28,25,23,0.1)",
                transform: plan.featured ? "translateY(-4px)" : undefined,
              }}
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium">{plan.name}</p>
                {yearly ? (
                  <motion.span
                    initial={reduce ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-full px-2 py-0.5 text-[10px] text-white"
                    style={{ background: color }}
                  >
                    {t("save")}
                  </motion.span>
                ) : null}
              </div>
              <p className="mt-3 flex items-end font-serif text-3xl">
                <span className="mr-0.5 text-lg">$</span>
                <Digit key={`${plan.name}-tens`} value={price[0] ?? "0"} reduce={reduce} speed={speed} />
                <Digit key={`${plan.name}-ones`} value={price[1] ?? "0"} reduce={reduce} speed={speed} />
                <span className="mb-1 ml-1 text-xs text-[#78716c]">/mo</span>
              </p>
              <p className="mt-2 text-xs text-[#57534e]">{plan.note}</p>
              <button
                type="button"
                className="mt-4 w-full rounded-full py-2 text-xs font-medium"
                style={{
                  background: plan.featured ? color : "#1c1917",
                  color: "#fafaf9",
                }}
              >
                {t("choose")}
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
}
