"use client";
import { KitFitness } from "@/components/app-kits/kit-fitness";
import { useCustomize } from "@/lib/customize";
export function KitFitnessPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <KitFitness color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
