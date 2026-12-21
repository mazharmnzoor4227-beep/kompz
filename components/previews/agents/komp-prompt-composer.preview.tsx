"use client";
import { KompPromptComposer } from "@/components/agents/komp-prompt-composer";
import { useCustomize } from "@/lib/customize";
export function KompPromptComposerPreview() {
  const c = useCustomize();
  return (
    <div style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <KompPromptComposer color={c.color} size={c.size} radius={c.radius} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} />
    </div>
  );
}
