"use client";
import { SecNewsletter } from "@/components/sections/sec-newsletter";
import { useCustomize } from "@/lib/customize";
export function SecNewsletterPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <SecNewsletter color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
