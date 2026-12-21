"use client";
import { SecChangelog } from "@/components/sections/sec-changelog";
import { useCustomize } from "@/lib/customize";
export function SecChangelogPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <SecChangelog color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
