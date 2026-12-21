"use client";
import { KitNotes } from "@/components/app-kits/kit-notes";
import { useCustomize } from "@/lib/customize";
export function KitNotesPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <KitNotes color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
