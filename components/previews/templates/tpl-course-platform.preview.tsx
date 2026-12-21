"use client";
import { TplCoursePlatform } from "@/components/templates/tpl-course-platform";
import { useCustomize } from "@/lib/customize";
export function TplCoursePlatformPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplCoursePlatform color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
