"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { SPRING_LAYOUT, SPRING_PRESS } from "@/lib/ease";
import { useMessages } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const springControlSuiteMessages = {
  day: "Day",
  week: "Week",
  month: "Month",
  notify: "Notifications",
  volume: "Volume",
};

export interface SpringControlSuiteProps {
  /** Accent colour for the active pill and toggle. Default: "#0f766e" */
  color?: string;
  /** Scale of the suite. Default: 1 */
  size?: number;
  /** Corner radius of the card in pixels. Default: 24 */
  radius?: number;
  /** Motion speed multiplier. Default: 1 */
  speed?: number;
  /** Heading on the card. Default: "Controls" */
  text?: string;
  /** Extra classes on the root. */
  className?: string;
  /** Translated labels. */
  labels?: Partial<typeof springControlSuiteMessages>;
}

const SEGMENTS = ["day", "week", "month"] as const;

/** iOS-inspired segmented control, squishy toggle, and pill slider with a live state preview. */
export function SpringControlSuite({
  color = "#0f766e",
  size = 1,
  radius = 24,
  speed = 1,
  text = "Controls",
  className,
  labels,
}: SpringControlSuiteProps) {
  const t = useMessages("springControlSuite", springControlSuiteMessages, labels);
  const reduce = useReducedMotion();
  const [segment, setSegment] = useState<(typeof SEGMENTS)[number]>("week");
  const [on, setOn] = useState(true);
  const [volume, setVolume] = useState(62);

  return (
    <div
      className={cn("w-full max-w-sm overflow-hidden bg-[#f4f4f5] p-4 text-[#18181b]", className)}
      style={{ borderRadius: radius, transform: `scale(${size})`, transformOrigin: "center" }}
    >
      <p className="text-sm font-medium">{text}</p>
      <div className="relative mt-3 flex rounded-full bg-[#e4e4e7] p-1">
        <motion.span
          className="absolute inset-y-1 rounded-full bg-white shadow-sm"
          style={{ width: "calc(33.333% - 4px)" }}
          animate={{ x: `${SEGMENTS.indexOf(segment) * 100}%` }}
          transition={reduce ? { duration: 0.16 / speed } : SPRING_LAYOUT}
        />
        {SEGMENTS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setSegment(item)}
            className="relative z-10 flex-1 py-1.5 text-xs"
          >
            {t(item)}
          </button>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between rounded-2xl bg-white px-3 py-3">
        <span className="text-sm">{t("notify")}</span>
        <motion.button
          type="button"
          role="switch"
          aria-checked={on}
          aria-label={t("notify")}
          onClick={() => setOn((value) => !value)}
          whileTap={reduce ? undefined : { scale: 0.94 }}
          transition={SPRING_PRESS}
          className="relative h-8 w-14 rounded-full"
          style={{ background: on ? color : "#d4d4d8" }}
        >
          <motion.span
            className="absolute top-1 size-6 rounded-full bg-white shadow"
            animate={{ x: on ? 28 : 4, scaleX: on ? 1 : 1.08 }}
            transition={reduce ? { duration: 0.16 } : SPRING_PRESS}
          />
        </motion.button>
      </div>
      <label className="mt-4 block rounded-2xl bg-white px-3 py-3 text-sm">
        <span className="flex justify-between">
          {t("volume")}
          <span className="text-[#71717a]">{volume}%</span>
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={volume}
          aria-label={t("volume")}
          onChange={(event) => setVolume(Number(event.target.value))}
          className="mt-3 w-full"
          style={{ accentColor: color }}
        />
      </label>
      <p className="mt-3 text-xs text-[#71717a]">
        Showing {segment} view · alerts {on ? "on" : "off"} · volume {volume}
      </p>
    </div>
  );
}
