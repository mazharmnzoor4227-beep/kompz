"use client";
import { KompModelPicker } from "@/components/agents/komp-model-picker";
import { useCustomize } from "@/lib/customize";
export function KompModelPickerPreview() {
  const c = useCustomize();
  return (
    <div style={{ display: "grid", placeItems: "center", width: "100%" }}>
      <KompModelPicker color={c.color} size={c.size} radius={c.radius} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} />
    </div>
  );
}
