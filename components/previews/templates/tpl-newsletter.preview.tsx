"use client";
import { TplNewsletter } from "@/components/templates/tpl-newsletter";
import { useCustomize } from "@/lib/customize";
export function TplNewsletterPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplNewsletter color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
