"use client";
import { TplMobileApp } from "@/components/templates/tpl-mobile-app";
import { useCustomize } from "@/lib/customize";
export function TplMobileAppPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplMobileApp color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
