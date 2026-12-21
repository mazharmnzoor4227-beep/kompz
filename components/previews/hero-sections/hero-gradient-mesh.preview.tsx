"use client";
import { HeroGradientMesh } from "@/components/heroes/hero-gradient-mesh";
import { useCustomize } from "@/lib/customize";
export function HeroGradientMeshPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <HeroGradientMesh color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
