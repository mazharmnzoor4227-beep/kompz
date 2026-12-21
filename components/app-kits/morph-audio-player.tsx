"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { EASE_OUT, SPRING_MORPH } from "@/lib/ease";
import { useMessages } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const morphAudioPlayerMessages = {
  play: "Play",
  pause: "Pause",
  expand: "Expand player",
  collapse: "Collapse player",
  seek: "Seek timeline",
};

const BARS = [
  { id: "a", height: 8 },
  { id: "b", height: 16 },
  { id: "c", height: 11 },
  { id: "d", height: 20 },
  { id: "e", height: 14 },
  { id: "f", height: 18 },
  { id: "g", height: 9 },
  { id: "h", height: 15 },
];

export interface MorphAudioPlayerProps {
  /** Accent colour for the play control and progress. Default: "#9f1239" */
  color?: string;
  /** Scale of the player. Default: 1 */
  size?: number;
  /** Corner radius in pixels. Default: 24 */
  radius?: number;
  /** Motion speed multiplier. Default: 1 */
  speed?: number;
  /** Track title. Default: "Low Tide" */
  text?: string;
  /** Extra classes on the root. */
  className?: string;
  /** Translated labels. */
  labels?: Partial<typeof morphAudioPlayerMessages>;
}

/** Mini player that spring-expands into a full player with equalizer bars and a scrubbable timeline. */
export function MorphAudioPlayer({
  color = "#9f1239",
  size = 1,
  radius = 24,
  speed = 1,
  text = "Low Tide",
  className,
  labels,
}: MorphAudioPlayerProps) {
  const t = useMessages("morphAudioPlayer", morphAudioPlayerMessages, labels);
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(38);

  return (
    <div
      className={cn("flex w-full max-w-sm justify-center overflow-hidden bg-[#f3ece3] p-4 text-[#1c1917]", className)}
      style={{ transform: `scale(${size})`, transformOrigin: "center" }}
    >
      <motion.div
        layout
        className="w-full overflow-hidden bg-[#2a211c] text-[#f6f1e8] shadow-[0_18px_40px_-28px_rgba(42,33,28,0.8)]"
        style={{ borderRadius: radius }}
        transition={reduce ? { duration: 0.16 / speed, ease: EASE_OUT } : SPRING_MORPH}
      >
        <div className="flex items-center gap-3 p-3">
          <button
            type="button"
            aria-label={playing ? t("pause") : t("play")}
            onClick={() => setPlaying((value) => !value)}
            className="grid size-10 place-items-center rounded-full text-sm text-white"
            style={{ background: color }}
          >
            {playing ? "❚❚" : "▶"}
          </button>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{text}</p>
            <p className="text-xs text-[#f6f1e8]/55">Harbour Sessions</p>
          </div>
          <div className="flex h-6 items-end gap-0.5">
            {BARS.map((bar, order) => (
              <motion.span
                key={bar.id}
                className="w-1 rounded-full bg-[#f6f1e8]/80"
                animate={{ height: playing && !reduce ? [bar.height * 0.4, bar.height, bar.height * 0.6] : 6 }}
                transition={
                  playing && !reduce
                    ? { duration: 0.6 / speed, repeat: Infinity, delay: order * 0.05, ease: EASE_OUT }
                    : { duration: 0.16 }
                }
              />
            ))}
          </div>
          <button
            type="button"
            aria-label={open ? t("collapse") : t("expand")}
            onClick={() => setOpen((value) => !value)}
            className="rounded-full bg-white/10 px-2 py-1 text-[11px]"
          >
            {open ? "Mini" : "Full"}
          </button>
        </div>
        {open ? (
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            className="px-4 pb-4"
          >
            <div className="mx-auto mb-4 h-28 w-28 rounded-2xl bg-[#3f342c]" />
            <label className="block text-xs text-[#f6f1e8]/60">
              {t("seek")}
              <input
                type="range"
                min={0}
                max={100}
                value={progress}
                aria-label={t("seek")}
                onChange={(event) => setProgress(Number(event.target.value))}
                className="mt-2 w-full accent-[#9f1239]"
                style={{ accentColor: color }}
              />
            </label>
            <div className="mt-1 flex justify-between text-[11px] text-[#f6f1e8]/50">
              <span>1:24</span>
              <span>3:42</span>
            </div>
          </motion.div>
        ) : null}
      </motion.div>
    </div>
  );
}
