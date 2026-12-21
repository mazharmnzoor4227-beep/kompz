"use client";

import { motion, type PanInfo, useReducedMotion } from "motion/react";
import { useState } from "react";
import { EASE_OUT, SPRING_PANEL } from "@/lib/ease";
import { useMessages } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const physicsCardDeckMessages = {
  next: "Next card",
  prev: "Previous card",
  hint: "Drag or flick the top card",
};

const CARDS = [
  { title: "Clay studio", note: "Morning light, unglazed bowls", tone: "#d6b59a" },
  { title: "Harbour walk", note: "Low tide and wet stone", tone: "#9bb0a5" },
  { title: "Paper room", note: "Uncut sheets and brass rules", tone: "#cfc3ae" },
  { title: "Night kiln", note: "Last firing of the week", tone: "#b08978" },
];

export interface PhysicsCardDeckProps {
  /** Accent colour for the controls. Default: "#44403c" */
  color?: string;
  /** Scale of the deck. Default: 1 */
  size?: number;
  /** Corner radius of each card in pixels. Default: 24 */
  radius?: number;
  /** Motion speed multiplier. Default: 1 */
  speed?: number;
  /** Caption under the deck. Default: "Field notes" */
  text?: string;
  /** Extra classes on the root. */
  className?: string;
  /** Translated labels. */
  labels?: Partial<typeof physicsCardDeckMessages>;
}

/** Stacked cards you can drag and flick, with depth scaling and next/prev controls. */
export function PhysicsCardDeck({
  color = "#44403c",
  size = 1,
  radius = 24,
  speed = 1,
  text = "Field notes",
  className,
  labels,
}: PhysicsCardDeckProps) {
  const t = useMessages("physicsCardDeck", physicsCardDeckMessages, labels);
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const card = CARDS[index % CARDS.length] ?? CARDS[0];

  const go = (dir: number) => setIndex((value) => (value + dir + CARDS.length) % CARDS.length);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -80 || info.velocity.x < -400) go(1);
    else if (info.offset.x > 80 || info.velocity.x > 400) go(-1);
  };

  return (
    <div
      className={cn("flex w-full max-w-sm flex-col items-center overflow-hidden bg-[#efe8dc] px-4 py-6 text-[#1c1917]", className)}
      style={{ transform: `scale(${size})`, transformOrigin: "center" }}
    >
      <p className="mb-4 text-[11px] uppercase tracking-[0.22em] text-[#78716c]">{text}</p>
      <div className="relative h-[240px] w-[210px]">
        {[2, 1, 0].map((depth) => {
          const item = CARDS[(index + depth) % CARDS.length] ?? CARDS[0];
          const top = depth === 0;
          return (
            <motion.article
              key={`${item.title}-${index}-${depth}`}
              drag={top && !reduce ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragEnd={top ? onDragEnd : undefined}
              className="absolute inset-0 cursor-grab border border-[#1c1917]/10 p-4 shadow-[0_16px_30px_-20px_rgba(28,25,23,0.45)] active:cursor-grabbing"
              style={{
                borderRadius: radius,
                background: item.tone,
                zIndex: 3 - depth,
              }}
              animate={{
                y: depth * 12,
                scale: 1 - depth * 0.05,
                rotate: depth === 0 ? 0 : depth === 1 ? -3 : 3,
              }}
              transition={reduce ? { duration: 0.16 / speed, ease: EASE_OUT } : SPRING_PANEL}
            >
              {top ? (
                <>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#1c1917]/60">{t("hint")}</p>
                  <h3 className="mt-16 font-serif text-2xl text-[#1c1917]">{card.title}</h3>
                  <p className="mt-2 text-sm text-[#1c1917]/70">{card.note}</p>
                </>
              ) : null}
            </motion.article>
          );
        })}
      </div>
      <div className="mt-5 flex gap-2">
        <button
          type="button"
          aria-label={t("prev")}
          onClick={() => go(-1)}
          className="rounded-full px-4 py-2 text-sm text-[#faf7f2]"
          style={{ background: color }}
        >
          Prev
        </button>
        <button
          type="button"
          aria-label={t("next")}
          onClick={() => go(1)}
          className="rounded-full border border-[#1c1917]/15 bg-[#faf7f2] px-4 py-2 text-sm text-[#1c1917]"
        >
          Next
        </button>
      </div>
    </div>
  );
}
