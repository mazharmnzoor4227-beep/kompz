"use client";
import { SecGallery } from "@/components/sections/sec-gallery";
import { useCustomize } from "@/lib/customize";
export function SecGalleryPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <SecGallery color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
