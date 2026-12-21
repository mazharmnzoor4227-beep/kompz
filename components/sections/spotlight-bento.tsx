"use client";

import { motion, useReducedMotion } from "motion/react";
import { type PointerEvent, useState } from "react";
import { EASE_OUT } from "@/lib/ease";
import { useMessages } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const spotlightBentoMessages = {
  live: "Live throughput",
  orbit: "Integrations",
  spark: "Weekly signups",
  sync: "Auto sync",
};

export interface SpotlightBentoProps {
  /** Accent colour for beams and the active toggle. Default: "#0f766e" */
  color?: string;
  /** Scale of the grid. Default: 1 */
  size?: number;
  /** Corner radius of each cell in pixels. Default: 20 */
  radius?: number;
  /** Motion speed multiplier. Default: 1 */
  speed?: number;
  /** Heading above the grid. Default: "Studio OS" */
  text?: string;
  /** Extra classes on the root. */
  className?: string;
  /** Translated labels. */
  labels?: Partial<typeof spotlightBentoMessages>;
}

const SPARK = [18, 28, 22, 36, 30, 44, 38, 52];

/** Asymmetric bento with live cell animations and a pointer-tracking border spotlight. */
export function SpotlightBento({
  color = "#0f766e",
  size = 1,
  radius = 20,
  speed = 1,
  text = "Studio OS",
  className,
  labels,
}: SpotlightBentoProps) {
  const t = useMessages("spotlightBento", spotlightBentoMessages, labels);
  const reduce = useReducedMotion();
  const [spot, setSpot] = useState({ x: 40, y: 40 });
  const [on, setOn] = useState(true);

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    setSpot({ x: event.clientX - box.left, y: event.clientY - box.top });
  };

  return (
    <div
      className={cn("w-full max-w-xl overflow-hidden bg-[#f4f1ea] p-4 text-[#1c1917]", className)}
      style={{ transform: `scale(${size})`, transformOrigin: "center" }}
    >
      <p className="mb-3 text-[11px] uppercase tracking-[0.24em] text-[#78716c]">{text}</p>
      <div
        onPointerMove={onMove}
        className="relative grid grid-cols-2 gap-3 md:grid-cols-3"
        style={{
          background: `radial-gradient(180px circle at ${spot.x}px ${spot.y}px, ${color}33, transparent 55%)`,
        }}
      >
        <article className="relative col-span-2 overflow-hidden border border-[#1c1917]/10 bg-[#fffdf8] p-4" style={{ borderRadius: radius }}>
          <p className="text-xs text-[#78716c]">{t("live")}</p>
          <p className="mt-1 font-serif text-3xl">1,284</p>
          <div className="relative mt-4 h-10 overflow-hidden rounded-full bg-[#efeae1]">
            <motion.div
              className="absolute inset-y-0 w-16 rounded-full"
              style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }}
              animate={reduce ? { x: 40 } : { x: ["-20%", "120%"] }}
              transition={reduce ? undefined : { duration: 2.2 / speed, repeat: Infinity, ease: "linear" }}
            />
          </div>
        </article>
        <article className="relative overflow-hidden border border-[#1c1917]/10 bg-[#1c1917] p-4 text-[#f6f1e8]" style={{ borderRadius: radius }}>
          <p className="text-xs text-[#f6f1e8]/60">{t("orbit")}</p>
          <div className="relative mx-auto mt-3 size-20">
            <div className="absolute inset-3 rounded-full border border-white/15" />
            <motion.div
              className="absolute inset-0"
              animate={reduce ? undefined : { rotate: 360 }}
              transition={reduce ? undefined : { duration: 8 / speed, repeat: Infinity, ease: "linear" }}
            >
              <span className="absolute left-1/2 top-0 size-2.5 -translate-x-1/2 rounded-full" style={{ background: color }} />
              <span className="absolute bottom-1 right-1 size-2 rounded-full bg-[#f6f1e8]" />
            </motion.div>
          </div>
        </article>
        <article className="relative overflow-hidden border border-[#1c1917]/10 bg-[#fffdf8] p-4" style={{ borderRadius: radius }}>
          <p className="text-xs text-[#78716c]">{t("spark")}</p>
          <svg viewBox="0 0 120 48" className="mt-3 h-12 w-full" aria-hidden="true">
            <motion.polyline
              fill="none"
              stroke={color}
              strokeWidth="2.5"
              points={SPARK.map((value, index) => `${index * 16},${48 - value}`).join(" ")}
              initial={reduce ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8 / speed, ease: EASE_OUT }}
            />
          </svg>
        </article>
        <article className="relative col-span-2 overflow-hidden border border-[#1c1917]/10 bg-[#fffdf8] p-4 md:col-span-2" style={{ borderRadius: radius }}>
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs text-[#78716c]">{t("sync")}</p>
              <p className="mt-1 text-sm">{on ? "Mirroring every 12 seconds" : "Paused until you resume"}</p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={on}
              aria-label={t("sync")}
              onClick={() => setOn((value) => !value)}
              className="relative h-7 w-12 rounded-full"
              style={{ background: on ? color : "#d6d3d1" }}
            >
              <motion.span
                className="absolute top-0.5 size-6 rounded-full bg-white shadow"
                animate={{ x: on ? 22 : 2 }}
                transition={{ type: "spring", stiffness: 500, damping: 30, mass: 0.6 }}
              />
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}
