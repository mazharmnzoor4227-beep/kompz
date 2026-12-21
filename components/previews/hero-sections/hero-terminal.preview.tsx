"use client";
import { HeroTerminal } from "@/components/heroes/hero-terminal";
import { useCustomize } from "@/lib/customize";
export function HeroTerminalPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <HeroTerminal color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
