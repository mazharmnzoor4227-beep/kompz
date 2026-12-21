"use client";
import { TplAdminCloud } from "@/components/templates/tpl-admin-cloud";
import { useCustomize } from "@/lib/customize";
export function TplAdminCloudPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplAdminCloud color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
