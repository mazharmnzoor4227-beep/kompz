"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { SPRING_PRESS } from "@/lib/ease";
import { useMessages } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const kompWaitlistFormMessages = {
  email: "Email address",
  join: "Join the waitlist",
  joined: "You are on the list",
};

export interface KompWaitlistFormProps {
  /** Accent colour for the submit button. Default: "#2563eb" */
  color?: string;
  /** Scale of the form. Default: 1 */
  size?: number;
  /** Corner radius in pixels. Default: 16 */
  radius?: number;
  /** Motion speed multiplier. Default: 1 */
  speed?: number;
  /** Heading text. Default: "Kompz" */
  text?: string;
  /** Extra classes on the root. */
  className?: string;
  /** Translated labels. */
  labels?: Partial<typeof kompWaitlistFormMessages>;
}

/** Waitlist form with a success state. */
export function KompWaitlistForm({
  color = "#2563eb",
  size = 1,
  radius = 16,
  speed = 1,
  text = "Kompz",
  className,
  labels,
}: KompWaitlistFormProps) {
  const t = useMessages("kompWaitlistForm", kompWaitlistFormMessages, labels);
  const reduce = useReducedMotion();
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  return (
    <form
      className={cn("w-full max-w-sm border border-border bg-card p-4", className)}
      style={{ borderRadius: radius, transform: `scale(${size})` }}
      onSubmit={(event) => {
        event.preventDefault();
        if (email.includes("@")) setDone(true);
      }}
    >
      <p className="text-sm font-medium">{text} waitlist</p>
      {done ? (
        <p className="mt-3 text-sm text-muted-foreground">{t("joined")}</p>
      ) : (
        <div className="mt-3 flex gap-2">
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder={t("email")}
            aria-label={t("email")}
            className="h-9 flex-1 rounded-full border border-border bg-background px-3 text-sm outline-none"
          />
          <motion.button
            type="submit"
            whileTap={reduce ? undefined : { scale: 0.97 }}
            transition={{ ...SPRING_PRESS, stiffness: 500 * speed }}
            className="h-9 rounded-full px-3 text-xs font-medium text-white"
            style={{ background: color }}
          >
            {t("join")}
          </motion.button>
        </div>
      )}
    </form>
  );
}
