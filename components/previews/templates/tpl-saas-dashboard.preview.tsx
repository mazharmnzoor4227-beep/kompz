"use client";
import { TplSaasDashboard } from "@/components/templates/tpl-saas-dashboard";
import { useCustomize } from "@/lib/customize";
export function TplSaasDashboardPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplSaasDashboard color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
