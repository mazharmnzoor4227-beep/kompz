"use client";
import { HeroAppStore } from "@/components/heroes/hero-app-store";
import { useCustomize } from "@/lib/customize";
export function HeroAppStorePreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <HeroAppStore color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
