"use client";
import { TplPhotoStudio } from "@/components/templates/tpl-photo-studio";
import { useCustomize } from "@/lib/customize";
export function TplPhotoStudioPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplPhotoStudio color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
