"use client";
import { TplMusicLabel } from "@/components/templates/tpl-music-label";
import { useCustomize } from "@/lib/customize";
export function TplMusicLabelPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplMusicLabel color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
