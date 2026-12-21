"use client";

import { motion, useReducedMotion } from "motion/react";
import { type CSSProperties, type ReactNode, useEffect, useState } from "react";
import { EASE_OUT, SPRING_PRESS } from "@/lib/ease";
import { cn } from "@/lib/utils";

export type KitTone = {
  color: string;
  radius: number;
  density: number;
  speed: number;
  theme: "light" | "dark" | "system";
};

export const kitDefaults: KitTone = {
  color: "#2563eb",
  radius: 16,
  density: 1,
  speed: 1,
  theme: "system",
};

export function kitVars(tone: Partial<KitTone> = {}): CSSProperties {
  const t = { ...kitDefaults, ...tone };
  const forced = t.theme === "light" || t.theme === "dark";
  const dark = t.theme === "dark";
  return {
    ["--kit-accent" as string]: t.color,
    ["--kit-radius" as string]: `${t.radius}px`,
    ["--kit-pad" as string]: `${Math.round(16 * t.density)}px`,
    ["--kit-gap" as string]: `${Math.round(12 * t.density)}px`,
    ["--kit-bg" as string]: forced ? (dark ? "#0b0d12" : "#f7f6f3") : "var(--background)",
    ["--kit-surface" as string]: forced ? (dark ? "#141821" : "#ffffff") : "var(--card)",
    ["--kit-ink" as string]: forced ? (dark ? "#f4f1ea" : "#161513") : "var(--foreground)",
    ["--kit-muted" as string]: forced ? (dark ? "#a8b0bf" : "#5c584f") : "var(--muted-foreground)",
    ["--kit-line" as string]: forced ? (dark ? "rgba(255,255,255,.1)" : "rgba(22,21,19,.1)") : "var(--border)",
    color: "var(--kit-ink)",
    background: "var(--kit-bg)",
    borderRadius: t.radius,
  };
}

export function KitRoot({
  tone,
  className,
  children,
}: {
  tone?: Partial<KitTone>;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("@container w-full overflow-hidden border border-[var(--kit-line)]", className)} style={kitVars(tone)}>
      {children}
    </div>
  );
}

export function KitButton({
  children,
  tone = "solid",
  onClick,
  type = "button",
}: {
  children: ReactNode;
  tone?: "solid" | "ghost";
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  const reduce = useReducedMotion();
  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileTap={reduce ? undefined : { scale: 0.97 }}
      transition={SPRING_PRESS}
      className="inline-flex items-center justify-center px-3.5 py-2 text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-[var(--kit-accent)]"
      style={{
        borderRadius: 999,
        background: tone === "solid" ? "var(--kit-accent)" : "transparent",
        color: tone === "solid" ? "#fff" : "var(--kit-ink)",
        border: tone === "ghost" ? "1px solid var(--kit-line)" : "1px solid transparent",
      }}
    >
      {children}
    </motion.button>
  );
}

export function useLoop(ms: number, speed = 1) {
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setTick((n) => n + 1), Math.max(900, ms / speed));
    return () => window.clearInterval(id);
  }, [ms, speed, reduce]);
  return tick;
}

export function Rise({ children, delay = 0, speed = 1 }: { children: ReactNode; delay?: number; speed?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 / speed, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

export function PhoneFrame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className="mx-auto w-[min(100%,320px)] rounded-[32px] border border-[var(--kit-line)] bg-[var(--kit-surface)] p-2 shadow-sm">
      <div className="mb-2 flex items-center justify-between px-3 pt-1 text-[10px] text-[var(--kit-muted)]">
        <span>9:41</span>
        <span>{label}</span>
      </div>
      <div className="flex h-[520px] flex-col overflow-hidden rounded-[24px] bg-[var(--kit-bg)]">{children}</div>
    </div>
  );
}
