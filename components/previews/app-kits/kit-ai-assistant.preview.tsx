"use client";
import { KitAiAssistant } from "@/components/app-kits/kit-ai-assistant";
import { useCustomize } from "@/lib/customize";
export function KitAiAssistantPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <KitAiAssistant color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
