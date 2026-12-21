"use client";
import { SecTeam } from "@/components/sections/sec-team";
import { useCustomize } from "@/lib/customize";
export function SecTeamPreview() {
  const c = useCustomize();
  return (
    <div className="w-full">
      <SecTeam color={c.color} size={c.size} radius={c.radius} density={c.density} speed={c.speed} text={c.text === "Kompz" ? undefined : c.text} theme={c.theme} />
    </div>
  );
}
