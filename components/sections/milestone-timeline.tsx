"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { EASE_OUT } from "@/lib/ease";
import { useMessages } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const milestoneTimelineMessages = {
  expand: "Show milestone details",
  collapse: "Hide milestone details",
};

const STEPS = [
  { id: "research", title: "Research", detail: "Interviews, site visits, and a one-page brief." },
  { id: "draft", title: "Draft", detail: "Type studies, paper stock, and a first layout." },
  { id: "proof", title: "Proof", detail: "Press check with the printer and a signed sheet." },
  { id: "ship", title: "Ship", detail: "Numbered copies leave the bindery on Friday." },
];

export interface MilestoneTimelineProps {
  /** Accent colour for the progress line. Default: "#c2410c" */
  color?: string;
  /** Scale of the timeline. Default: 1 */
  size?: number;
  /** Corner radius of detail cards in pixels. Default: 16 */
  radius?: number;
  /** Motion speed multiplier. Default: 1 */
  speed?: number;
  /** Heading above the steps. Default: "Issue path" */
  text?: string;
  /** Extra classes on the root. */
  className?: string;
  /** Translated labels. */
  labels?: Partial<typeof milestoneTimelineMessages>;
}

/** Progress stepper with a glowing line and expandable milestone cards. */
export function MilestoneTimeline({
  color = "#c2410c",
  size = 1,
  radius = 16,
  speed = 1,
  text = "Issue path",
  className,
  labels,
}: MilestoneTimelineProps) {
  const t = useMessages("milestoneTimeline", milestoneTimelineMessages, labels);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(1);
  const progress = ((active + 1) / STEPS.length) * 100;

  return (
    <div
      className={cn("w-full max-w-md overflow-hidden bg-[#f7f1e6] p-5 text-[#1c1917]", className)}
      style={{ transform: `scale(${size})`, transformOrigin: "center" }}
    >
      <p className="mb-4 text-[11px] uppercase tracking-[0.22em] text-[#78716c]">{text}</p>
      <div className="relative pl-6">
        <div className="absolute bottom-2 left-[7px] top-2 w-px bg-[#1c1917]/10" />
        <motion.div
          className="absolute left-[7px] top-2 w-px origin-top"
          style={{ background: color, boxShadow: `0 0 10px ${color}` }}
          animate={{ height: `${progress}%` }}
          transition={{ duration: 0.35 / speed, ease: EASE_OUT }}
        />
        <ol className="space-y-3">
          {STEPS.map((step, index) => {
            const open = index === active;
            return (
              <li key={step.id}>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-label={open ? t("collapse") : t("expand")}
                  onClick={() => setActive(index)}
                  className="flex w-full items-start gap-3 text-left"
                >
                  <span
                    className="relative z-10 mt-1 size-3.5 rounded-full border-2 bg-[#f7f1e6]"
                    style={{ borderColor: index <= active ? color : "#d6d3d1" }}
                  />
                  <span className="flex-1">
                    <span className="block text-sm font-medium">{step.title}</span>
                    <AnimatePresence initial={false}>
                      {open ? (
                        <motion.span
                          initial={reduce ? false : { height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 / speed, ease: EASE_OUT }}
                          className="mt-2 block overflow-hidden border border-[#1c1917]/10 bg-white/80 p-3 text-xs leading-5 text-[#57534e]"
                          style={{ borderRadius: radius }}
                        >
                          {step.detail}
                        </motion.span>
                      ) : null}
                    </AnimatePresence>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
