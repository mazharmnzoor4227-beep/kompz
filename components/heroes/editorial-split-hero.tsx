"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { type PointerEvent, useRef } from "react";
import { EASE_OUT, SPRING_MOUSE, SPRING_PRESS } from "@/lib/ease";
import { useHoverCapable } from "@/lib/hooks/use-hover-capable";
import { useMessages } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const editorialSplitHeroMessages = {
  cta: "Read the issue",
  badge: "Issue 14",
};

const LINES = ["Quiet rooms,", "loud ideas,", "one printed page."];

export interface EditorialSplitHeroProps {
  /** Accent colour for the primary action. Default: "#9a3412" */
  color?: string;
  /** Scale of the hero. Default: 1 */
  size?: number;
  /** Corner radius in pixels. Default: 0 */
  radius?: number;
  /** Motion speed multiplier. Default: 1 */
  speed?: number;
  /** Masthead label. Default: "North Review" */
  text?: string;
  /** Extra classes on the root. */
  className?: string;
  /** Translated labels. */
  labels?: Partial<typeof editorialSplitHeroMessages>;
}

/** Light alabaster editorial hero with masked line reveals, a magnetic CTA, and a parallax badge. */
export function EditorialSplitHero({
  color = "#9a3412",
  size = 1,
  radius = 0,
  speed = 1,
  text = "North Review",
  className,
  labels,
}: EditorialSplitHeroProps) {
  const t = useMessages("editorialSplitHero", editorialSplitHeroMessages, labels);
  const reduce = useReducedMotion();
  const hover = useHoverCapable();
  const root = useRef<HTMLElement>(null);
  const x = useSpring(0, SPRING_MOUSE);
  const y = useSpring(0, SPRING_MOUSE);
  const badgeX = useMotionValue(0);
  const badgeY = useMotionValue(0);

  const onMove = (event: PointerEvent<HTMLElement>) => {
    if (!hover || reduce || !root.current) return;
    const box = root.current.getBoundingClientRect();
    badgeX.set(((event.clientX - box.left) / box.width - 0.5) * 12);
    badgeY.set(((event.clientY - box.top) / box.height - 0.5) * 10);
  };

  const onCtaMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (!hover || reduce) return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - box.left - box.width / 2) * 0.28);
    y.set((event.clientY - box.top - box.height / 2) * 0.28);
  };

  return (
    <section
      ref={root}
      onPointerMove={onMove}
      onPointerLeave={() => {
        badgeX.set(0);
        badgeY.set(0);
      }}
      className={cn("w-full max-w-2xl overflow-hidden bg-[#f6f1e8] text-[#1c1917]", className)}
      style={{ borderRadius: radius, transform: `scale(${size})`, transformOrigin: "center" }}
    >
      <div className="grid gap-0 md:grid-cols-[1.15fr_0.85fr]">
        <div className="px-6 py-8 md:px-8 md:py-10">
          <p className="text-[11px] uppercase tracking-[0.32em] text-[#78716c]">{text}</p>
          <h2 className="mt-5 font-serif text-[2rem] leading-[1.05] tracking-tight md:text-[2.35rem]">
            {LINES.map((line, index) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={reduce ? false : { y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.55 / speed, delay: reduce ? 0 : index * 0.08, ease: EASE_OUT }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h2>
          <p className="mt-4 max-w-xs text-sm leading-6 text-[#57534e]">
            A quarterly of interiors, type, and the people who still set pages by hand.
          </p>
          <motion.button
            type="button"
            onPointerMove={onCtaMove}
            onPointerLeave={() => {
              x.set(0);
              y.set(0);
            }}
            style={{ x, y, background: color }}
            whileTap={reduce ? undefined : { scale: 0.97 }}
            transition={SPRING_PRESS}
            className="mt-6 rounded-full px-5 py-2.5 text-sm font-medium text-[#fff7ed]"
          >
            {t("cta")}
          </motion.button>
        </div>
        <div className="relative min-h-[180px] bg-[#e7dfd2] md:min-h-full">
          <div className="absolute inset-4 border border-[#1c1917]/10" />
          <motion.div
            style={{ x: badgeX, y: badgeY }}
            className="absolute right-6 top-6 rounded-full border border-[#1c1917]/15 bg-[#f6f1e8] px-3 py-1 text-[11px] uppercase tracking-[0.2em]"
          >
            {t("badge")}
          </motion.div>
          <p className="absolute bottom-6 left-6 max-w-[10rem] font-serif text-lg leading-tight">
            Printed in small runs, sold by subscription.
          </p>
        </div>
      </div>
    </section>
  );
}
