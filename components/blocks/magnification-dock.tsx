"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { type PointerEvent, useRef, useState } from "react";
import { SPRING_MOUSE } from "@/lib/ease";
import { useHoverCapable } from "@/lib/hooks/use-hover-capable";
import { useMessages } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const magnificationDockMessages = {
  dock: "Application dock",
};

const APPS = [
  { id: "mail", label: "Mail", tone: "#c2410c" },
  { id: "notes", label: "Notes", tone: "#a16207" },
  { id: "maps", label: "Maps", tone: "#3f6212" },
  { id: "photos", label: "Photos", tone: "#0f766e" },
  { id: "music", label: "Music", tone: "#9f1239" },
];

export interface MagnificationDockProps {
  /** Accent colour for the active tooltip. Default: "#1c1917" */
  color?: string;
  /** Scale of the dock. Default: 1 */
  size?: number;
  /** Corner radius of the dock shell in pixels. Default: 22 */
  radius?: number;
  /** Motion speed multiplier. Default: 1 */
  speed?: number;
  /** Caption under the dock. Default: "Desktop" */
  text?: string;
  /** Extra classes on the root. */
  className?: string;
  /** Translated labels. */
  labels?: Partial<typeof magnificationDockMessages>;
}

function DockIcon({
  label,
  tone,
  mouseX,
  reduce,
  hover,
}: {
  label: string;
  tone: string;
  mouseX: ReturnType<typeof useMotionValue<number>>;
  reduce: boolean | null;
  hover: boolean;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const distance = useTransform(mouseX, (value) => {
    const box = ref.current?.getBoundingClientRect();
    if (!box) return 160;
    return value - box.left - box.width / 2;
  });
  const scaleSync = useTransform(distance, [-120, 0, 120], [1, 1.45, 1]);
  const scale = useSpring(scaleSync, SPRING_MOUSE);
  const [tip, setTip] = useState(false);

  return (
    <motion.button
      ref={ref}
      type="button"
      aria-label={label}
      onPointerEnter={() => setTip(true)}
      onPointerLeave={() => setTip(false)}
      style={{ scale: hover && !reduce ? scale : 1, background: tone }}
      className="relative size-11 rounded-2xl text-[10px] font-medium text-white"
    >
      {label.slice(0, 1)}
      {tip ? (
        <motion.span
          initial={reduce ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute -top-8 left-1/2 -translate-x-1/2 rounded-md bg-[#1c1917] px-2 py-0.5 text-[10px] text-[#faf7f2]"
        >
          {label}
        </motion.span>
      ) : null}
    </motion.button>
  );
}

/** macOS-style dock whose icons magnify by cursor distance, with spring tooltips. */
export function MagnificationDock({
  color = "#1c1917",
  size = 1,
  radius = 22,
  speed = 1,
  text = "Desktop",
  className,
  labels,
}: MagnificationDockProps) {
  const t = useMessages("magnificationDock", magnificationDockMessages, labels);
  const reduce = useReducedMotion();
  const hover = useHoverCapable();
  const mouseX = useMotionValue(Number.POSITIVE_INFINITY);

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!hover) return;
    mouseX.set(event.clientX);
  };

  return (
    <div
      className={cn("flex w-full max-w-md flex-col items-center overflow-hidden bg-[#e8e2d6] px-4 pb-5 pt-10 text-[#1c1917]", className)}
      style={{ transform: `scale(${size})`, transformOrigin: "center" }}
    >
      <p className="mb-8 text-[11px] uppercase tracking-[0.22em] text-[#78716c]">{text}</p>
      <div
        role="toolbar"
        aria-label={t("dock")}
        onPointerMove={onMove}
        onPointerLeave={() => mouseX.set(Number.POSITIVE_INFINITY)}
        className="flex items-end gap-2 border border-white/50 bg-white/45 px-3 py-2 shadow-[0_16px_40px_-28px_rgba(28,25,23,0.55)] backdrop-blur-md"
        style={{ borderRadius: radius, transitionDuration: `${160 / speed}ms` }}
      >
        {APPS.map((app) => (
          <DockIcon key={app.id} label={app.label} tone={app.tone} mouseX={mouseX} reduce={reduce} hover={hover} />
        ))}
      </div>
      <span className="sr-only" style={{ color }}>
        {t("dock")}
      </span>
    </div>
  );
}
