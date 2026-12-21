"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Search } from "lucide-react";
import { useState } from "react";
import { EASE_OUT, SPRING_MORPH } from "@/lib/ease";
import { useMessages } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const islandNavbarMessages = {
  idle: "Studio",
  live: "Live session",
  search: "Search the studio",
  expand: "Open navigation",
  collapse: "Close navigation",
  work: "Work",
  journal: "Journal",
  contact: "Contact",
};

export interface IslandNavbarProps {
  /** Accent colour for the live pulse. Default: "#b45309" */
  color?: string;
  /** Scale of the bar. Default: 1 */
  size?: number;
  /** Corner radius of the expanded bar in pixels. Default: 22 */
  radius?: number;
  /** Motion speed multiplier. Default: 1 */
  speed?: number;
  /** Brand label on the idle pill. Default: "Atelier" */
  text?: string;
  /** Extra classes on the root. */
  className?: string;
  /** Translated labels. */
  labels?: Partial<typeof islandNavbarMessages>;
}

type IslandMode = "idle" | "live" | "open";

/** Compact floating pill that morphs between idle, live status, and an expanded nav. */
export function IslandNavbar({
  color = "#b45309",
  size = 1,
  radius = 22,
  speed = 1,
  text = "Atelier",
  className,
  labels,
}: IslandNavbarProps) {
  const t = useMessages("islandNavbar", islandNavbarMessages, labels);
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<IslandMode>("idle");
  const spring = reduce ? { duration: 0.16 / speed, ease: EASE_OUT } : { ...SPRING_MORPH, duration: 0.5 / speed };

  return (
    <div
      className={cn("relative w-full max-w-xl overflow-hidden rounded-[28px] bg-[#f3eee4] px-4 py-8 text-[#1c1917]", className)}
      style={{ transform: `scale(${size})`, transformOrigin: "center" }}
    >
      <div className="pointer-events-none absolute inset-x-8 top-4 h-px bg-[#1c1917]/10" />
      <p className="mb-6 text-center font-serif text-[11px] uppercase tracking-[0.28em] text-[#78716c]">
        Spring 26 collection
      </p>
      <div className="flex justify-center">
        <motion.div
          layout
          transition={spring}
          className="flex items-center overflow-hidden bg-[#1c1917] text-[#faf7f2] shadow-[0_18px_40px_-24px_rgba(28,25,23,0.7)]"
          style={{ borderRadius: mode === "open" ? radius : 999 }}
        >
          <AnimatePresence mode="wait" initial={false}>
            {mode === "idle" ? (
              <motion.button
                key="idle"
                type="button"
                layout
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 / speed, ease: EASE_OUT }}
                onClick={() => setMode("live")}
                aria-label={t("expand")}
                className="flex items-center gap-2 px-4 py-2.5 text-sm"
              >
                <span className="size-1.5 rounded-full bg-[#faf7f2]" />
                {text || t("idle")}
              </motion.button>
            ) : null}
            {mode === "live" ? (
              <motion.button
                key="live"
                type="button"
                layout
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 / speed, ease: EASE_OUT }}
                onClick={() => setMode("open")}
                aria-label={t("expand")}
                className="flex items-center gap-2.5 px-4 py-2.5 text-sm"
              >
                <motion.span
                  className="size-2 rounded-full"
                  style={{ background: color }}
                  animate={reduce ? undefined : { scale: [1, 1.35, 1], opacity: [1, 0.55, 1] }}
                  transition={reduce ? undefined : { duration: 1.4 / speed, repeat: Infinity, ease: EASE_OUT }}
                />
                {t("live")}
              </motion.button>
            ) : null}
            {mode === "open" ? (
              <motion.div
                key="open"
                layout
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 / speed, ease: EASE_OUT }}
                className="flex w-[min(100%,22rem)] flex-col gap-3 p-3"
              >
                <label className="flex items-center gap-2 rounded-full bg-white/8 px-3 py-2 text-sm text-[#faf7f2]/80">
                  <Search className="size-3.5" />
                  <input
                    aria-label={t("search")}
                    placeholder={t("search")}
                    className="w-full bg-transparent outline-none placeholder:text-[#faf7f2]/40"
                  />
                </label>
                <div className="flex items-center justify-between px-1 text-sm">
                  {[t("work"), t("journal"), t("contact")].map((item) => (
                    <button key={item} type="button" className="rounded-full px-2 py-1 hover:bg-white/10">
                      {item}
                    </button>
                  ))}
                  <button
                    type="button"
                    aria-label={t("collapse")}
                    onClick={() => setMode("idle")}
                    className="rounded-full bg-[#faf7f2] px-2.5 py-1 text-xs text-[#1c1917]"
                  >
                    Done
                  </button>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </motion.div>
      </div>
      <div className="mt-6 flex justify-center gap-2">
        {(["idle", "live", "open"] as const).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setMode(item)}
            className={cn(
              "rounded-full px-3 py-1 text-[11px] uppercase tracking-[0.16em]",
              mode === item ? "bg-[#1c1917] text-[#faf7f2]" : "bg-white/70 text-[#57534e]",
            )}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}
