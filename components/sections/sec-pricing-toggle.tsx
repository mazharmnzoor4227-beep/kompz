"use client";

import { useMemo, useState } from "react";
import { KitButton, KitRoot, Rise } from "@/components/kits/premium-kit";
import { cn } from "@/lib/utils";

export interface SecPricingToggleProps {
  /** Accent colour for actions and highlights. Default: "#2563eb" */
  color?: string;
  /** Scale of the layout. Default: 1 */
  size?: number;
  /** Corner radius in pixels. Default: 16 */
  radius?: number;
  /** Spacing density multiplier. Default: 1 */
  density?: number;
  /** Motion speed multiplier. Default: 1 */
  speed?: number;
  /** Headline or brand text. Default: "Pricing Toggle Section" */
  text?: string;
  /** Preview theme. Default: "system" */
  theme?: "light" | "dark" | "system";
  /** Extra classes on the root. */
  className?: string;
}


const ROWS = ["Overview", "Motion", "Install", "Licence"];

/** Three plans with a monthly and yearly toggle. Kompz Original. */
export function SecPricingToggle({
  color = "#2563eb",
  size = 1,
  radius = 16,
  density = 1,
  speed = 1,
  text = "Pricing Toggle Section",
  theme = "system",
  className,
}: SecPricingToggleProps) {
  const [open, setOpen] = useState(0);
  const [on, setOn] = useState(true);
  const [yearly, setYearly] = useState(false);
  const [query, setQuery] = useState("");
  const [done, setDone] = useState(false);
  const tone = useMemo(() => ({ color, radius, density, speed, theme }), [color, radius, density, speed, theme]);
  const shown = ROWS.filter((row) => row.toLowerCase().includes(query.toLowerCase()));

  return (
    <KitRoot tone={tone} className={className}>
      <section className="px-4 py-6" style={{ transform: `scale(${size})`, transformOrigin: "top center" }}>
        <Rise speed={speed}>
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--kit-muted)]">price</p>
              <h2 className="mt-1 text-xl font-medium tracking-tight">{text}</h2>
            </div>
            <KitButton onClick={() => setOn((v) => !v)}>{on ? "On" : "Off"}</KitButton>
          </div>
          <p className="mt-2 text-sm text-[var(--kit-muted)]">Three plans with a monthly and yearly toggle.</p>
        </Rise>
        { false ? (
          <div className="mt-4 grid gap-2">
            {ROWS.map((row, i) => (
              <button
                key={row}
                type="button"
                onClick={() => setOpen(i)}
                className="rounded-[var(--kit-radius)] border border-[var(--kit-line)] bg-[var(--kit-surface)] px-3 py-3 text-left text-sm"
              >
                <span className="font-medium">{row}</span>
                {open === i ? <p className="mt-1 text-xs text-[var(--kit-muted)]">{row} stays interactive, including keyboard focus.</p> : null}
              </button>
            ))}
          </div>
        ) : null}
        { true ? (
          <div className="mt-4">
            <button type="button" className="text-xs" onClick={() => setYearly((v) => !v)}>{yearly ? "Yearly" : "Monthly"}</button>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {["Starter", "Studio", "Scale"].map((plan, i) => (
                <div key={plan} className="rounded-[var(--kit-radius)] border p-3" style={{ borderColor: i === 1 ? color : "var(--kit-line)" }}>
                  <p className="text-sm font-medium">{plan}</p>
                  <p className="mt-2 text-2xl">${yearly ? 16 + i * 10 : 20 + i * 12}</p>
                </div>
              ))}
            </div>
          </div>
        ) : null}
        { false ? (
          <form
            className="mt-4 flex flex-col gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              setDone(true);
            }}
          >
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Type to try it" className="rounded-full border border-[var(--kit-line)] bg-[var(--kit-surface)] px-3 py-2 text-sm" />
            <KitButton type="submit">{done ? "Saved" : "Continue"}</KitButton>
            {shown.map((row) => (
              <p key={row} className="text-xs text-[var(--kit-muted)]">{row}</p>
            ))}
          </form>
        ) : (
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {ROWS.map((row, i) => (
              <button
                key={row}
                type="button"
                onClick={() => setOpen(i)}
                className="rounded-[var(--kit-radius)] border border-[var(--kit-line)] bg-[var(--kit-surface)] px-3 py-4 text-left text-sm"
                style={{ borderColor: open === i ? color : undefined }}
              >
                {row}
              </button>
            ))}
          </div>
        )}
      </section>
    </KitRoot>
  );
}
