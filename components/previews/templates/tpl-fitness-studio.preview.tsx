"use client";
import { TplFitnessStudio } from "@/components/templates/tpl-fitness-studio";
import { useCustomize } from "@/lib/customize";
export function TplFitnessStudioPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplFitnessStudio color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
