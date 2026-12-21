"use client";
import { TplDashboardStarter } from "@/components/templates/tpl-dashboard-starter";
import { useCustomize } from "@/lib/customize";
export function TplDashboardStarterPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplDashboardStarter color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
