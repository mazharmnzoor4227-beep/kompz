"use client";

import { useMemo, useState } from "react";
import { KitButton, KitRoot, PhoneFrame, Rise } from "@/components/kits/premium-kit";
import { cn } from "@/lib/utils";

export interface KitFitnessProps {
  /** Accent colour for actions and highlights. Default: "#dc2626" */
  color?: string;
  /** Scale of the layout. Default: 1 */
  size?: number;
  /** Corner radius in pixels. Default: 16 */
  radius?: number;
  /** Spacing density multiplier. Default: 1 */
  density?: number;
  /** Motion speed multiplier. Default: 1 */
  speed?: number;
  /** Headline or brand text. Default: "Fitness Tracker" */
  text?: string;
  /** Preview theme. Default: "system" */
  theme?: "light" | "dark" | "system";
  /** Extra classes on the root. */
  className?: string;
}


const TABS = ["Today", "Train", "Log"];
const ROWS = {"Today": ["Fitness Tracker: Today · open", "Fitness Tracker: Today · next", "Fitness Tracker: Today · later"], "Train": ["Fitness Tracker: Train · open", "Fitness Tracker: Train · next", "Fitness Tracker: Train · later"], "Log": ["Fitness Tracker: Log · open", "Fitness Tracker: Log · next", "Fitness Tracker: Log · later"]};

/** A fitness app with rings, sessions and a log. Kompz Original. */
export function KitFitness({
  color = "#dc2626",
  size = 1,
  radius = 16,
  density = 1,
  speed = 1,
  text = "Fitness Tracker",
  theme = "system",
  className,
}: KitFitnessProps) {
  const [tab, setTab] = useState<keyof typeof ROWS>(TABS[0] as keyof typeof ROWS);
  const [note, setNote] = useState("");
  const [liked, setLiked] = useState(false);
  const tone = useMemo(() => ({ color, radius, density, speed, theme }), [color, radius, density, speed, theme]);

  return (
    <KitRoot tone={tone} className={cn("bg-transparent", className)}>
      <div className="p-3" style={{ transform: `scale(${size})`, transformOrigin: "top center" }}>
        <PhoneFrame label={text}>
          <div className="flex min-h-0 flex-1 flex-col">
          <Rise speed={speed}>
            <div className="px-4 pt-4">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--kit-muted)]">fit</p>
              <h2 className="mt-1 text-lg font-medium">{text}</h2>
              <p className="mt-1 text-xs text-[var(--kit-muted)]">A fitness app with rings, sessions and a log.</p>
            </div>
          </Rise>
          <div className="mt-4 grid min-h-0 flex-1 gap-2 overflow-auto px-4">
            {ROWS[tab].map((row) => (
              <button
                key={row}
                type="button"
                onClick={() => setLiked((v) => !v)}
                className="rounded-2xl border border-[var(--kit-line)] bg-[var(--kit-surface)] px-3 py-3 text-left text-sm"
              >
                {row}{liked ? " · saved" : ""}
              </button>
            ))}
            <input
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="Search"
              className="rounded-full border border-[var(--kit-line)] bg-[var(--kit-surface)] px-3 py-2 text-sm"
            />
            <KitButton>{note ? "Go" : "Open"}</KitButton>
          </div>
          <div className="mt-auto grid grid-cols-3 border-t border-[var(--kit-line)] bg-[var(--kit-surface)]">
            {TABS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setTab(item as keyof typeof ROWS)}
                className="py-3 text-xs"
                style={{ color: tab === item ? color : "var(--kit-muted)" }}
              >
                {item}
              </button>
            ))}
          </div>
          </div>
        </PhoneFrame>
      </div>
    </KitRoot>
  );
}
