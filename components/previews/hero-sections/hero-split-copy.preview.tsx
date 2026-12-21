"use client";
import { HeroSplitCopy } from "@/components/heroes/hero-split-copy";
import { useCustomize } from "@/lib/customize";
export function HeroSplitCopyPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <HeroSplitCopy color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
