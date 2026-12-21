"use client";

import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { type PointerEvent, useState } from "react";
import { SPRING_MOUSE, SPRING_PRESS } from "@/lib/ease";
import { useHoverCapable } from "@/lib/hooks/use-hover-capable";
import { useMessages } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const holographicFoilCardMessages = {
  flip: "Flip membership card",
  front: "Member card front",
  back: "Member card back",
};

export interface HolographicFoilCardProps {
  /** Accent colour for the member mark. Default: "#7c2d12" */
  color?: string;
  /** Scale of the card. Default: 1 */
  size?: number;
  /** Corner radius in pixels. Default: 22 */
  radius?: number;
  /** Motion speed multiplier. Default: 1 */
  speed?: number;
  /** Member name on the front. Default: "Mira Chen" */
  text?: string;
  /** Extra classes on the root. */
  className?: string;
  /** Translated labels. */
  labels?: Partial<typeof holographicFoilCardMessages>;
}

/** Pointer-reactive foil card with metallic sheen, 3D tilt, and tap-to-flip. */
export function HolographicFoilCard({
  color = "#7c2d12",
  size = 1,
  radius = 22,
  speed = 1,
  text = "Mira Chen",
  className,
  labels,
}: HolographicFoilCardProps) {
  const t = useMessages("holographicFoilCard", holographicFoilCardMessages, labels);
  const reduce = useReducedMotion();
  const hover = useHoverCapable();
  const [flipped, setFlipped] = useState(false);
  const rx = useSpring(0, SPRING_MOUSE);
  const ry = useSpring(0, SPRING_MOUSE);
  const mx = useMotionValue(50);
  const my = useMotionValue(40);
  const sheen = useMotionTemplate`radial-gradient(180px circle at ${mx}% ${my}%, rgba(255,255,255,0.75), transparent 42%), linear-gradient(115deg, #f8fafc, #fde68a, #fbcfe8, #bfdbfe, #f8fafc)`;

  const onMove = (event: PointerEvent<HTMLButtonElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - box.left) / box.width;
    const py = (event.clientY - box.top) / box.height;
    mx.set(px * 100);
    my.set(py * 100);
    if (!hover || reduce) return;
    ry.set((px - 0.5) * 16);
    rx.set((0.5 - py) * 14);
  };

  return (
    <div
      className={cn("flex w-full max-w-sm items-center justify-center overflow-hidden bg-[#ece7df] p-6 text-[#1c1917]", className)}
      style={{ perspective: 900, transform: `scale(${size})`, transformOrigin: "center" }}
    >
      <motion.button
        type="button"
        aria-label={t("flip")}
        onClick={() => setFlipped((value) => !value)}
        onPointerMove={onMove}
        onPointerLeave={() => {
          rx.set(0);
          ry.set(0);
        }}
        whileTap={reduce ? undefined : { scale: 0.98 }}
        transition={SPRING_PRESS}
        className="relative h-[210px] w-[320px] max-w-full text-left"
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
      >
        <motion.div
          className="absolute inset-0"
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.45 / speed, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformStyle: "preserve-3d" }}
        >
          <div
            className="absolute inset-0 overflow-hidden border border-white/70 p-5 text-[#1c1917] shadow-[0_20px_40px_-28px_rgba(28,25,23,0.55)]"
            style={{ borderRadius: radius, backfaceVisibility: "hidden", background: "#f8f5ef" }}
            aria-hidden={flipped}
          >
            <motion.div className="absolute inset-0 opacity-70 mix-blend-color-dodge" style={{ background: sheen }} />
            <p className="relative text-[11px] uppercase tracking-[0.24em]" style={{ color }}>
              {t("front")}
            </p>
            <p className="relative mt-16 font-serif text-2xl">{text}</p>
            <p className="relative mt-2 text-xs text-[#57534e]">Founding member · 0142</p>
          </div>
          <div
            className="absolute inset-0 overflow-hidden border border-[#1c1917]/10 bg-[#1c1917] p-5 text-[#f6f1e8]"
            style={{ borderRadius: radius, backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
            aria-hidden={!flipped}
          >
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#f6f1e8]/60">{t("back")}</p>
            <p className="mt-10 text-sm leading-6">Access the archive, press nights, and member editions.</p>
            <p className="mt-8 font-mono text-xs tracking-[0.3em]">ACCT-000036</p>
          </div>
        </motion.div>
      </motion.button>
    </div>
  );
}
