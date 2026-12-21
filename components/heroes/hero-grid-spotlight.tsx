"use client";

import { motion, useReducedMotion } from "motion/react";
import { useMemo, useState } from "react";
import { KitButton, KitRoot, Rise, useLoop } from "@/components/kits/premium-kit";
import { EASE_OUT } from "@/lib/ease";
import { cn } from "@/lib/utils";

export interface HeroGridSpotlightProps {
  /** Accent colour for actions and highlights. Default: "#0f766e" */
  color?: string;
  /** Scale of the layout. Default: 1 */
  size?: number;
  /** Corner radius in pixels. Default: 16 */
  radius?: number;
  /** Spacing density multiplier. Default: 1 */
  density?: number;
  /** Motion speed multiplier. Default: 1 */
  speed?: number;
  /** Headline or brand text. Default: "Grid Spotlight Hero" */
  text?: string;
  /** Preview theme. Default: "system" */
  theme?: "light" | "dark" | "system";
  /** Extra classes on the root. */
  className?: string;
}


const WORDS = ["ship", "tune", "copy", "launch"];

/** A hero on a grid where a spotlight follows the pointer. Kompz Original. */
export function HeroGridSpotlight({
  color = "#0f766e",
  size = 1,
  radius = 16,
  density = 1,
  speed = 1,
  text = "Grid Spotlight Hero",
  theme = "system",
  className,
}: HeroGridSpotlightProps) {
  const reduce = useReducedMotion();
  const tick = useLoop(1800, speed);
  const [query, setQuery] = useState("");
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);
  const [spot, setSpot] = useState({ x: 40, y: 30 });
  const word = WORDS[tick % WORDS.length];
  const tone = useMemo(() => ({ color, radius, density, speed, theme }), [color, radius, density, speed, theme]);

  return (
    <KitRoot tone={tone} className={cn("relative", className)}>
      <section
        className="relative overflow-hidden px-5 py-10"
        style={{ transform: `scale(${size})`, transformOrigin: "top center" }}
        onPointerMove={(event) => {
          const box = event.currentTarget.getBoundingClientRect();
          setSpot({ x: event.clientX - box.left, y: event.clientY - box.top });
        }}
      >
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute size-56 rounded-full opacity-40 blur-3xl"
          style={{ background: color, left: spot.x - 80, top: spot.y - 80 }}
          animate={reduce ? undefined : { x: [0, 18, 0], y: [0, 10, 0] }}
          transition={reduce ? undefined : { duration: 7 / speed, repeat: Infinity, ease: EASE_OUT }}
        />
        <Rise speed={speed}>
          <p className="relative text-[11px] uppercase tracking-[0.18em] text-[var(--kit-muted)]">spot hero</p>
          <h1 className="relative mt-3 max-w-xl text-3xl font-medium tracking-tight">
            {text === 'Grid Spotlight Hero' ? 'A spotlight that follows the pointer.' : text}
          </h1>
          <p className="relative mt-3 max-w-lg text-sm text-[var(--kit-muted)]">A hero on a grid where a spotlight follows the pointer.</p>
        </Rise>
        { false ? (
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search the library"
            className="relative mt-5 w-full max-w-md rounded-full border border-[var(--kit-line)] bg-[var(--kit-surface)] px-4 py-2 text-sm outline-none"
          />
        ) : null}
        { false ? (
          <form
            className="relative mt-5 flex max-w-md gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              if (email.includes("@")) setJoined(true);
            }}
          >
            <input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email" className="min-w-0 flex-1 rounded-full border border-[var(--kit-line)] bg-[var(--kit-surface)] px-3 py-2 text-sm" />
            <KitButton type="submit">{joined ? "Joined" : "Join"}</KitButton>
          </form>
        ) : (
          <div className="relative mt-5 flex flex-wrap gap-2">
            <KitButton>Browse</KitButton>
            <KitButton tone="ghost">Watch</KitButton>
          </div>
        )}
        <div className="relative mt-6 grid gap-2 sm:grid-cols-3">
          {["Hover", "Press", "Focus"].map((item, i) => (
            <div
              key={item}
              className="rounded-[var(--kit-radius)] border border-[var(--kit-line)] bg-[var(--kit-surface)] px-3 py-4 text-xs"
              style={{ outline: i === tick % 3 ? `1px solid ${color}` : undefined }}
            >
              {item}
            </div>
          ))}
        </div>
      </section>
    </KitRoot>
  );
}
