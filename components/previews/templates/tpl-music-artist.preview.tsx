"use client";
import { TplMusicArtist } from "@/components/templates/tpl-music-artist";
import { useCustomize } from "@/lib/customize";
export function TplMusicArtistPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplMusicArtist color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
