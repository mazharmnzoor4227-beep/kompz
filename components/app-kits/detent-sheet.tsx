"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { EASE_DRAWER, SPRING_PANEL } from "@/lib/ease";
import { useMessages } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const detentSheetMessages = {
  handle: "Drag sheet",
  peek: "Peek",
  half: "Half",
  full: "Full",
};

const DETENTS = [
  { id: "peek", height: 92 },
  { id: "half", height: 188 },
  { id: "full", height: 292 },
] as const;

export interface DetentSheetProps {
  /** Accent colour for the active detent chip. Default: "#0f766e" */
  color?: string;
  /** Scale of the phone. Default: 1 */
  size?: number;
  /** Corner radius of the sheet in pixels. Default: 24 */
  radius?: number;
  /** Motion speed multiplier. Default: 1 */
  speed?: number;
  /** Title on the sheet. Default: "Nearby" */
  text?: string;
  /** Extra classes on the root. */
  className?: string;
  /** Translated labels. */
  labels?: Partial<typeof detentSheetMessages>;
}

/** Phone sheet with a drag handle and peek, half, and full snap detents. */
export function DetentSheet({
  color = "#0f766e",
  size = 1,
  radius = 24,
  speed = 1,
  text = "Nearby",
  className,
  labels,
}: DetentSheetProps) {
  const t = useMessages("detentSheet", detentSheetMessages, labels);
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(1);
  const detent = DETENTS[index] ?? DETENTS[1];
  const scale = 1 - index * 0.025;

  return (
    <div
      className={cn("mx-auto w-[260px] max-w-full overflow-hidden bg-[#d6d3d1] p-2 text-[#1c1917]", className)}
      style={{ borderRadius: 32, transform: `scale(${size})`, transformOrigin: "center" }}
    >
      <div className="relative h-[340px] overflow-hidden bg-[#f5f5f4]" style={{ borderRadius: 26 }}>
        <motion.div
          className="absolute inset-0 bg-[#e7e5e4] p-4"
          animate={{ scale, borderRadius: index === 0 ? 0 : 18 }}
          transition={reduce ? { duration: 0.16 / speed } : SPRING_PANEL}
        >
          <p className="text-xs text-[#78716c]">Map</p>
          <div className="mt-3 h-24 rounded-2xl bg-[#d6d3d1]" />
          <div className="mt-3 h-16 rounded-2xl bg-[#e7e5e4]" />
        </motion.div>
        <motion.div
          drag={reduce ? false : "y"}
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={0.12}
          onDragEnd={(_, info) => {
            if (info.offset.y < -40) setIndex((value) => Math.min(2, value + 1));
            if (info.offset.y > 40) setIndex((value) => Math.max(0, value - 1));
          }}
          className="absolute inset-x-0 bottom-0 bg-white px-4 pb-4 pt-2 shadow-[0_-12px_30px_-20px_rgba(28,25,23,0.45)]"
          style={{ borderTopLeftRadius: radius, borderTopRightRadius: radius }}
          animate={{ height: detent.height }}
          transition={reduce ? { duration: 0.18 / speed, ease: EASE_DRAWER } : SPRING_PANEL}
        >
          <button type="button" aria-label={t("handle")} className="mx-auto mb-3 block h-1.5 w-10 rounded-full bg-[#d6d3d1]" />
          <p className="font-medium">{text}</p>
          <p className="mt-1 text-xs text-[#78716c]">Three studios within a short walk.</p>
          <div className="mt-3 flex gap-2">
            {DETENTS.map((item, itemIndex) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setIndex(itemIndex)}
                className="rounded-full px-2.5 py-1 text-[11px]"
                style={{
                  background: itemIndex === index ? color : "#f5f5f4",
                  color: itemIndex === index ? "white" : "#44403c",
                }}
              >
                {t(item.id)}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
