"use client";
import { TplAiAgentLanding } from "@/components/templates/tpl-ai-agent-landing";
import { useCustomize } from "@/lib/customize";
export function TplAiAgentLandingPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplAiAgentLanding color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
