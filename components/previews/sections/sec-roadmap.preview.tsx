"use client";
import { SecRoadmap } from "@/components/sections/sec-roadmap";
import { useCustomize } from "@/lib/customize";
export function SecRoadmapPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <SecRoadmap color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
