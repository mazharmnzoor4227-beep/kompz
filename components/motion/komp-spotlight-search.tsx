"use client";

import { Search } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useMemo, useState } from "react";
import { EASE_OUT } from "@/lib/ease";
import { useMessages } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const kompSpotlightSearchMessages = {
  search: "Search components",
};

const ITEMS = ["Prompt composer", "Run timeline", "Model picker", "Pricing toggle", "Waitlist form"];

export interface KompSpotlightSearchProps {
  /** Accent colour for the active row. Default: "#2563eb" */
  color?: string;
  /** Scale of the search. Default: 1 */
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
  labels?: Partial<typeof kompSpotlightSearchMessages>;
}

/** Spotlight search with filtered results. */
export function KompSpotlightSearch({
  color = "#2563eb",
  size = 1,
  radius = 16,
  speed = 1,
  text = "Kompz",
  className,
  labels,
}: KompSpotlightSearchProps) {
  const t = useMessages("kompSpotlightSearch", kompSpotlightSearchMessages, labels);
  const reduce = useReducedMotion();
  const [query, setQuery] = useState("");
  const shown = useMemo(
    () => ITEMS.filter((item) => item.toLowerCase().includes(query.toLowerCase())),
    [query],
  );
  return (
    <div
      className={cn("w-full max-w-sm border border-border bg-card p-3", className)}
      style={{ borderRadius: radius, transform: `scale(${size})` }}
    >
      <p className="mb-2 text-xs text-muted-foreground">{text}</p>
      <label className="flex items-center gap-2 rounded-full border border-border px-3 py-2">
        <Search className="size-4 text-muted-foreground" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t("search")}
          aria-label={t("search")}
          className="w-full bg-transparent text-sm outline-none"
        />
      </label>
      <ul className="mt-2">
        {shown.map((item, index) => (
          <motion.li
            key={item}
            initial={reduce ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16 / speed, delay: reduce ? 0 : index * 0.03, ease: EASE_OUT }}
            className="rounded-lg px-2 py-1.5 text-sm"
            style={{ color: index === 0 ? color : undefined }}
          >
            {item}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
