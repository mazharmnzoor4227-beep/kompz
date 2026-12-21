"use client";
import { TplConference } from "@/components/templates/tpl-conference";
import { useCustomize } from "@/lib/customize";
export function TplConferencePreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <TplConference color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
