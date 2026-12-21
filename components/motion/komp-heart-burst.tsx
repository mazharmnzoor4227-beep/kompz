"use client";

import { Heart } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { SPRING_PRESS } from "@/lib/ease";
import { useMessages } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const kompHeartBurstMessages = {
  like: "Like",
  liked: "Liked",
};

export interface KompHeartBurstProps {
  /** Accent colour for the filled heart. Default: "#2563eb" */
  color?: string;
  /** Scale of the control. Default: 1 */
  size?: number;
  /** Corner radius in pixels. Default: 16 */
  radius?: number;
  /** Motion speed multiplier. Default: 1 */
  speed?: number;
  /** Label text. Default: "Kompz" */
  text?: string;
  /** Extra classes on the root. */
  className?: string;
  /** Translated labels. */
  labels?: Partial<typeof kompHeartBurstMessages>;
}

/** Like button with a short heart burst. */
export function KompHeartBurst({
  color = "#e11d48",
  size = 1,
  radius = 16,
  speed = 1,
  text = "Kompz",
  className,
  labels,
}: KompHeartBurstProps) {
  const t = useMessages("kompHeartBurst", kompHeartBurstMessages, labels);
  const reduce = useReducedMotion();
  const [liked, setLiked] = useState(false);
  return (
    <motion.button
      type="button"
      aria-pressed={liked}
      aria-label={liked ? t("liked") : t("like")}
      onClick={() => setLiked((v) => !v)}
      whileTap={reduce ? undefined : { scale: 0.94 }}
      transition={{ ...SPRING_PRESS, stiffness: 500 * speed }}
      className={cn("relative inline-flex items-center gap-2 border border-border bg-card px-3 py-2 text-sm", className)}
      style={{ borderRadius: radius, transform: `scale(${size})` }}
    >
      <Heart className="size-4" fill={liked ? color : "none"} color={liked ? color : "currentColor"} />
      {text}
      <AnimatePresence>
        {liked && !reduce
          ? [0, 1, 2, 3].map((i) => (
              <motion.span
                key={i}
                className="absolute left-4 top-3 size-1.5 rounded-full"
                style={{ background: color }}
                initial={{ opacity: 1, x: 0, y: 0 }}
                animate={{ opacity: 0, x: (i - 1.5) * 14, y: -16 - i * 2 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28 / speed }}
              />
            ))
          : null}
      </AnimatePresence>
    </motion.button>
  );
}
