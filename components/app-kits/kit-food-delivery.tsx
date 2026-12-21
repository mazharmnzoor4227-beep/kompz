"use client";

import { useMemo, useState } from "react";
import { KitButton, KitRoot, PhoneFrame, Rise } from "@/components/kits/premium-kit";
import { cn } from "@/lib/utils";

export interface KitFoodDeliveryProps {
  /** Accent colour for actions and highlights. Default: "#c2410c" */
  color?: string;
  /** Scale of the layout. Default: 1 */
  size?: number;
  /** Corner radius in pixels. Default: 16 */
  radius?: number;
  /** Spacing density multiplier. Default: 1 */
  density?: number;
  /** Motion speed multiplier. Default: 1 */
  speed?: number;
  /** Headline or brand text. Default: "Food Delivery App" */
  text?: string;
  /** Preview theme. Default: "system" */
  theme?: "light" | "dark" | "system";
  /** Extra classes on the root. */
  className?: string;
}


const TABS = ["Menu", "Bag", "Track"];
const ROWS = {"Menu": ["Food Delivery App: Menu · open", "Food Delivery App: Menu · next", "Food Delivery App: Menu · later"], "Bag": ["Food Delivery App: Bag · open", "Food Delivery App: Bag · next", "Food Delivery App: Bag · later"], "Track": ["Food Delivery App: Track · open", "Food Delivery App: Track · next", "Food Delivery App: Track · later"]};

/** A food app with a menu, bag and order status. Kompz Original. */
export function KitFoodDelivery({
  color = "#c2410c",
  size = 1,
  radius = 16,
  density = 1,
  speed = 1,
  text = "Food Delivery App",
  theme = "system",
  className,
}: KitFoodDeliveryProps) {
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
              <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--kit-muted)]">food</p>
              <h2 className="mt-1 text-lg font-medium">{text}</h2>
              <p className="mt-1 text-xs text-[var(--kit-muted)]">A food app with a menu, bag and order status.</p>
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
