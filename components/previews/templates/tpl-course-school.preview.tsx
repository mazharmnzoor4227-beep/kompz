"use client";
import { TplCourseSchool } from "@/components/templates/tpl-course-school";
import { useCustomize } from "@/lib/customize";
export function TplCourseSchoolPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplCourseSchool color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
