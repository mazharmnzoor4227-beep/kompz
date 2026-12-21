"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useMemo, useRef, useState } from "react";
import { EASE_OUT, SPRING_PANEL } from "@/lib/ease";
import { useFocusTrap } from "@/lib/hooks/use-focus-trap";
import { useOnOpen } from "@/lib/hooks/use-on-open";
import { useRowCursor } from "@/lib/hooks/use-row-cursor";
import { useMessages } from "@/lib/i18n";
import { PresenceGate } from "@/lib/presence-gate";
import { cn } from "@/lib/utils";

export const glassCommandPaletteMessages = {
  open: "Open command palette",
  placeholder: "Search actions",
  empty: "No matching actions",
  close: "Close palette",
};

const ACTIONS = [
  { id: "new", group: "Create", label: "New brief", hint: "N" },
  { id: "invite", group: "Create", label: "Invite editor", hint: "I" },
  { id: "archive", group: "Library", label: "Archive issue", hint: "A" },
  { id: "export", group: "Library", label: "Export PDF", hint: "E" },
  { id: "theme", group: "View", label: "Toggle paper theme", hint: "T" },
];

export interface GlassCommandPaletteProps {
  /** Accent colour for the active row. Default: "#b45309" */
  color?: string;
  /** Scale of the stage. Default: 1 */
  size?: number;
  /** Corner radius of the modal in pixels. Default: 20 */
  radius?: number;
  /** Motion speed multiplier. Default: 1 */
  speed?: number;
  /** Label on the open button. Default: "Search" */
  text?: string;
  /** Extra classes on the root. */
  className?: string;
  /** Translated labels. */
  labels?: Partial<typeof glassCommandPaletteMessages>;
}

/** Contained glass command palette with live filter, grouped actions, and keyboard navigation. */
export function GlassCommandPalette({
  color = "#b45309",
  size = 1,
  radius = 20,
  speed = 1,
  text = "Search",
  className,
  labels,
}: GlassCommandPaletteProps) {
  const t = useMessages("glassCommandPalette", glassCommandPaletteMessages, labels);
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const panel = useRef<HTMLDivElement>(null);
  const rows = useMemo(
    () => ACTIONS.filter((item) => item.label.toLowerCase().includes(query.toLowerCase())),
    [query],
  );
  const { activeIndex, moveActive } = useRowCursor(rows, query);

  useOnOpen(open, () => {
    setQuery("");
  });
  useFocusTrap(open, panel, { onEscape: () => setOpen(false) });

  const groups = useMemo(() => {
    const map = new Map<string, typeof rows>();
    for (const row of rows) map.set(row.group, [...(map.get(row.group) ?? []), row]);
    return [...map.entries()];
  }, [rows]);

  return (
    <div
      className={cn("relative w-full max-w-md overflow-hidden bg-[#efe8dc] p-4 text-[#1c1917]", className)}
      style={{ minHeight: 280, transform: `scale(${size})`, transformOrigin: "center" }}
    >
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-full border border-[#1c1917]/10 bg-white/70 px-4 py-2 text-sm text-[#1c1917]"
      >
        {text} <span className="ml-2 text-xs text-[#78716c]">⌘K</span>
      </button>
      <AnimatePresence>
        {open ? (
          <PresenceGate>
            {({ gate }) => (
              <motion.div
                className="absolute inset-0 bg-[#1c1917]/20 p-4 backdrop-blur-[6px]"
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 / speed, ease: EASE_OUT }}
                {...gate}
              >
                <motion.div
                  ref={panel}
                  role="dialog"
                  aria-modal="true"
                  aria-label={t("open")}
                  tabIndex={-1}
                  initial={reduce ? false : { opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={reduce ? { duration: 0.16 } : SPRING_PANEL}
                  className="border border-white/60 bg-white/70 p-3 shadow-xl backdrop-blur-xl"
                  style={{ borderRadius: radius }}
                  onKeyDown={(event) => {
                    if (event.key === "ArrowDown") {
                      event.preventDefault();
                      moveActive(1);
                    }
                    if (event.key === "ArrowUp") {
                      event.preventDefault();
                      moveActive(-1);
                    }
                    if (event.key === "Enter" && activeIndex >= 0) {
                      setOpen(false);
                    }
                  }}
                >
                  <div className="flex items-center gap-2">
                    <input
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder={t("placeholder")}
                      aria-label={t("placeholder")}
                      className="w-full bg-transparent text-sm outline-none"
                    />
                    <button type="button" aria-label={t("close")} onClick={() => setOpen(false)} className="text-xs text-[#78716c]">
                      Esc
                    </button>
                  </div>
                  <div className="mt-3 max-h-44 overflow-auto">
                    {rows.length === 0 ? <p className="px-2 py-3 text-sm text-[#78716c]">{t("empty")}</p> : null}
                    {groups.map(([group, items]) => (
                      <div key={group} className="mb-2">
                        <p className="px-2 text-[10px] uppercase tracking-[0.18em] text-[#78716c]">{group}</p>
                        {items.map((item) => {
                          const index = rows.findIndex((row) => row.id === item.id);
                          const selected = index === activeIndex;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setOpen(false)}
                              className="flex w-full items-center justify-between rounded-xl px-2 py-2 text-left text-sm"
                              style={{ background: selected ? `${color}22` : "transparent" }}
                            >
                              {item.label}
                              <span className="rounded-md bg-[#1c1917]/8 px-1.5 py-0.5 text-[10px]">{item.hint}</span>
                            </button>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </PresenceGate>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
