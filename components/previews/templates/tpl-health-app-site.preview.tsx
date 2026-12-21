"use client";
import { TplHealthAppSite } from "@/components/templates/tpl-health-app-site";
import { useCustomize } from "@/lib/customize";
export function TplHealthAppSitePreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplHealthAppSite color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
