"use client";
import { HeroVideoStage } from "@/components/heroes/hero-video-stage";
import { useCustomize } from "@/lib/customize";
export function HeroVideoStagePreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <HeroVideoStage color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
