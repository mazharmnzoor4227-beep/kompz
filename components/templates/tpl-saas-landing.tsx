"use client";

import { useMemo, useState } from "react";
import { KitButton, KitRoot, Rise, useLoop } from "@/components/kits/premium-kit";
import { cn } from "@/lib/utils";

export interface TplSaasLandingProps {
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
  /** Headline or brand text. Default: "SaaS Landing" */
  text?: string;
  /** Preview theme. Default: "system" */
  theme?: "light" | "dark" | "system";
  /** Extra classes on the root. */
  className?: string;
}


const FEATURES = ["Workflows", "Approvals", "Audit", "Handoff"];
const PROOF = ["Northwind", "Fieldnote", "Lumen", "Harbor"];
const STEPS = ["Connect a source", "Invite the team", "Ship the board"];
const HEADLINE = "Ship the board your team already uses.";

/** A SaaS landing page with features, proof and pricing. Kompz Original. */
export function TplSaasLanding({
  color = "#2563eb",
  size = 1,
  radius = 16,
  density = 1,
  speed = 1,
  text = "SaaS Landing",
  theme = "system",
  className,
}: TplSaasLandingProps) {
  const tick = useLoop(2400, speed);
  const [menu, setMenu] = useState(false);
  const [yearly, setYearly] = useState(true);
  const [bag, setBag] = useState(0);
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");
  const price = yearly ? 18 : 24;
  const highlight = tick % FEATURES.length;
  const tone = useMemo(() => ({ color, radius, density, speed, theme }), [color, radius, density, speed, theme]);

  return (
    <KitRoot tone={tone} className={cn("text-[var(--kit-ink)]", className)}>
      <div style={{ transform: `scale(${size})`, transformOrigin: "top center" }}>
        <header className="flex items-center justify-between gap-3 border-b border-[var(--kit-line)] px-4 py-3">
          <strong className="text-sm tracking-tight">{text}</strong>
          <nav className="hidden items-center gap-3 text-xs text-[var(--kit-muted)] sm:flex">
            <button type="button" className="hover:text-[var(--kit-ink)]">Work</button>
            <button type="button" className="hover:text-[var(--kit-ink)]">Pricing</button>
            <button type="button" className="hover:text-[var(--kit-ink)]">Contact</button>
          </nav>
          <KitButton onClick={() => setMenu((v) => !v)}>{menu ? "Close" : "Menu"}</KitButton>
        </header>
        {menu ? (
          <div className="grid gap-2 border-b border-[var(--kit-line)] px-4 py-3 text-sm sm:hidden">
            <button type="button">Work</button>
            <button type="button">Pricing</button>
            <button type="button">Contact</button>
          </div>
        ) : null}

        <section className="grid gap-6 px-4 py-8 @md:grid-cols-2 @md:items-center">
          <Rise speed={speed}>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--kit-muted)]">saas · live template</p>
            <h1 className="mt-2 text-3xl font-medium tracking-tight">{HEADLINE}</h1>
            <p className="mt-3 max-w-md text-sm text-[var(--kit-muted)]">A SaaS landing page with features, proof and pricing.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <KitButton onClick={() => setBag((n) => n + 1)}>Start free</KitButton>
              <KitButton tone="ghost">See the work</KitButton>
            </div>
          </Rise>
          <Rise delay={0.06} speed={speed}>
            <div className="rounded-[var(--kit-radius)] border border-[var(--kit-line)] bg-[var(--kit-surface)] p-4">
              <div className="flex items-center justify-between text-xs text-[var(--kit-muted)]">
                <span>saas preview</span>
                <span>{bag} saved</span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {FEATURES.map((item, i) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setBag((n) => n + 1)}
                    className="rounded-xl border px-3 py-4 text-left text-xs"
                    style={{
                      borderColor: i === highlight ? color : "var(--kit-line)",
                      background: i === highlight ? `${color}14` : "transparent",
                    }}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </Rise>
        </section>

        <section className="border-y border-[var(--kit-line)] px-4 py-4">
          <div className="flex flex-wrap gap-4 text-xs text-[var(--kit-muted)]">
            {PROOF.map((item) => (
              <span key={item} className="opacity-70 transition-opacity hover:opacity-100">{item}</span>
            ))}
          </div>
        </section>

        <section className="grid gap-3 px-4 py-8 sm:grid-cols-3">
          {STEPS.map((item, i) => (
            <article key={item} className="rounded-[var(--kit-radius)] border border-[var(--kit-line)] bg-[var(--kit-surface)] p-4">
              <p className="text-[11px] text-[var(--kit-muted)]">0{i + 1}</p>
              <h2 className="mt-2 text-sm font-medium">{item}</h2>
              <p className="mt-1 text-xs text-[var(--kit-muted)]">A SaaS landing page with features, proof and pricing.</p>
            </article>
          ))}
        </section>

        <section className="px-4 pb-8">
          <div className="rounded-[var(--kit-radius)] border border-[var(--kit-line)] bg-[var(--kit-surface)] p-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-sm font-medium">Pricing</h2>
              <button type="button" className="text-xs text-[var(--kit-muted)]" onClick={() => setYearly((v) => !v)}>
                {yearly ? "Yearly" : "Monthly"}
              </button>
            </div>
            <p className="mt-3 text-3xl font-medium">${price}<span className="text-sm text-[var(--kit-muted)]"> / seat</span></p>
            <form
              className="mt-4 flex flex-col gap-2 sm:flex-row"
              onSubmit={(event) => {
                event.preventDefault();
                if (email.includes("@")) setSent(true);
              }}
            >
              <input
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@studio.com"
                className="min-w-0 flex-1 rounded-full border border-[var(--kit-line)] bg-transparent px-3 py-2 text-sm outline-none"
              />
              <KitButton type="submit">{sent ? "You are in" : "Get access"}</KitButton>
            </form>
          </div>
        </section>

        <footer className="flex items-center justify-between border-t border-[var(--kit-line)] px-4 py-4 text-xs text-[var(--kit-muted)]">
          <span>{text}</span>
          <span>Kompz Original</span>
        </footer>
      </div>
    </KitRoot>
  );
}
