"use client";
import { TplSaasOps } from "@/components/templates/tpl-saas-ops";
import { useCustomize } from "@/lib/customize";
export function TplSaasOpsPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplSaasOps color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
