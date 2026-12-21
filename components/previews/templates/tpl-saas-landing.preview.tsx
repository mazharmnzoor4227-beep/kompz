"use client";
import { TplSaasLanding } from "@/components/templates/tpl-saas-landing";
import { useCustomize } from "@/lib/customize";
export function TplSaasLandingPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplSaasLanding color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
