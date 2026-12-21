"use client";
import { HeroVoice } from "@/components/heroes/hero-voice";
import { useCustomize } from "@/lib/customize";
export function HeroVoicePreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <HeroVoice color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
