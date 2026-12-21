"use client";
import { SecIntegrations } from "@/components/sections/sec-integrations";
import { useCustomize } from "@/lib/customize";
export function SecIntegrationsPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <SecIntegrations color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
