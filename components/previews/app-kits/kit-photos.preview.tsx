"use client";
import { KitPhotos } from "@/components/app-kits/kit-photos";
import { useCustomize } from "@/lib/customize";
export function KitPhotosPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <KitPhotos color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
